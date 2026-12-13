"""UEQ descriptives and exploratory paired tests for the thesis dataset."""

from pathlib import Path
import re

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from scipy import stats


DATA_PATH = Path(__file__).resolve().parents[2] / "apps" / "skripsi-exel" / "data_responden.csv"
PROTOTYPE = "Prototipe Sesi "
SCALES = {
    "Attractiveness": ("ATT", (1, 12, 14, 16, 24, 25)),
    "Perspicuity": ("PER", (2, 4, 13, 21)),
    "Efficiency": ("EFF", (9, 20, 22, 23)),
    "Dependability": ("DEP", (8, 11, 17, 19)),
    "Stimulation": ("STI", (5, 6, 7, 18)),
    "Novelty": ("NOV", (3, 10, 15, 26)),
}
TEST_SCALES = ("Efficiency", "Perspicuity", "Dependability")
POSITIVE_ON_RIGHT = {1, 2, 6, 7, 8, 11, 13, 14, 15, 16, 20, 22, 26}
ITEM_COLUMN = re.compile(r"^(\d{2})\.")


def _load_scores(csv_path: Path) -> pd.DataFrame:
    data = pd.read_csv(csv_path)
    item_columns = {
        int(match.group(1)): column
        for column in data.columns
        if (match := ITEM_COLUMN.match(column))
    }
    if set(item_columns) != set(range(1, 27)):
        raise ValueError("CSV harus memuat semua 26 butir UEQ bernomor 01–26")

    required = {"Nama Lengkap", PROTOTYPE, "Kelompok Urutan", "Strata Perangkat"}
    if missing := required.difference(data.columns):
        raise ValueError(f"Kolom CSV tidak tersedia: {sorted(missing)}")

    raw = data[list(item_columns.values())].apply(pd.to_numeric, errors="raise")
    if raw.isna().any().any() or ((raw < 1) | (raw > 7) | (raw % 1 != 0)).any().any():
        raise ValueError("Jawaban UEQ harus lengkap dan berupa bilangan 1–7")

    data["_participant"] = data["Nama Lengkap"].fillna("").astype(str).str.strip().str.casefold()
    if data["_participant"].eq("").any():
        raise ValueError("Setiap respons UEQ harus memiliki nama responden")

    prototypes = {"Prototipe A", "Prototipe B"}
    if not data[PROTOTYPE].isin(prototypes).all():
        raise ValueError("Prototipe harus berlabel Prototipe A atau Prototipe B")
    if data.duplicated(["_participant", PROTOTYPE]).any():
        raise ValueError("Ada lebih dari satu respons untuk responden dan prototipe yang sama")

    for _, pair in data.groupby("_participant", sort=False):
        if set(pair[PROTOTYPE]) != prototypes:
            raise ValueError("Ada pasangan UEQ yang tidak memiliki satu respons A dan satu respons B")
        for column in ("Kelompok Urutan", "Strata Perangkat"):
            if pair[column].nunique(dropna=False) != 1:
                raise ValueError(f"Metadata {column} tidak konsisten pada satu pasangan UEQ")

    for item, column in item_columns.items():
        values = raw[column]
        data[f"item_{item:02d}"] = values - 4 if item in POSITIVE_ON_RIGHT else 4 - values

    for scale, (_, items) in SCALES.items():
        data[scale] = data[[f"item_{item:02d}" for item in items]].mean(axis=1)
    return data


def _mean_ci(values: pd.Series) -> tuple[float, float]:
    n = len(values)
    mean = values.mean()
    margin = stats.t.ppf(0.975, n - 1) * stats.sem(values)
    return float(mean - margin), float(mean + margin)


def _holm_adjust(p_values: np.ndarray) -> np.ndarray:
    order = np.argsort(p_values)
    adjusted = np.empty(len(p_values), dtype=float)
    running_max = 0.0
    for rank, index in enumerate(order):
        running_max = max(running_max, (len(p_values) - rank) * p_values[index])
        adjusted[index] = min(running_max, 1.0)
    return adjusted


def _paired_scores(data: pd.DataFrame) -> pd.DataFrame:
    metadata = data.drop_duplicates("_participant").set_index("_participant")[["Kelompok Urutan", "Strata Perangkat"]]
    paired = pd.DataFrame(index=metadata.index)
    for scale in SCALES:
        wide = data.pivot(index="_participant", columns=PROTOTYPE, values=scale)
        paired[scale] = wide["Prototipe A"] - wide["Prototipe B"]
    return paired.join(metadata)


def _descriptive_table(data: pd.DataFrame) -> pd.DataFrame:
    rows = []
    for scale in SCALES:
        for prototype, label in (("Prototipe A", "Vue.js"), ("Prototipe B", "Svelte")):
            values = data.loc[data[PROTOTYPE] == prototype, scale]
            low, high = _mean_ci(values)
            rows.append(
                {
                    "Skala": scale,
                    "Prototipe": label,
                    "n": len(values),
                    "Mean": values.mean(),
                    "SD": values.std(ddof=1),
                    "Median": values.median(),
                    "IQR": values.quantile(0.75, interpolation="midpoint")
                    - values.quantile(0.25, interpolation="midpoint"),
                    "Min": values.min(),
                    "Maks": values.max(),
                    "CI 95% bawah": low,
                    "CI 95% atas": high,
                }
            )
    return pd.DataFrame(rows)


def _paired_difference_table(paired: pd.DataFrame) -> pd.DataFrame:
    groups = [("Keseluruhan", paired)]
    for device, subset in paired.groupby("Strata Perangkat", sort=True):
        groups.append((str(device).split("—")[-1].strip(), subset))
    for order in ("A", "B"):
        subset = paired[paired["Kelompok Urutan"] == f"Kelompok {order}"]
        if not subset.empty:
            groups.append((f"Kelompok urutan {order}", subset))

    rows = []
    for scope, subset in groups:
        row = {"Cakupan": scope, "n": len(subset)}
        for scale, (short, _) in SCALES.items():
            row[short] = subset[scale].mean()
        rows.append(row)
    return pd.DataFrame(rows)


def _inferential_table(paired: pd.DataFrame) -> pd.DataFrame:
    rows = []
    for scale in TEST_SCALES:
        differences = paired[scale].to_numpy(dtype=float)
        result = stats.ttest_1samp(differences, 0.0, alternative="two-sided")
        low, high = _mean_ci(pd.Series(differences))
        q1, q3 = np.quantile(differences, [0.25, 0.75])
        iqr = q3 - q1
        rows.append(
            {
                "Skala": scale,
                "n pasangan": len(differences),
                "Mean selisih Vue.js − Svelte": differences.mean(),
                "CI 95% bawah": low,
                "CI 95% atas": high,
                "t": result.statistic,
                "p mentah": result.pvalue,
                "Shapiro–Wilk p": stats.shapiro(differences).pvalue,
                "Pencilan >1,5×IQR": int(np.count_nonzero((differences < q1 - 1.5 * iqr) | (differences > q3 + 1.5 * iqr))),
                "Pencilan >3×IQR": int(np.count_nonzero((differences < q1 - 3 * iqr) | (differences > q3 + 3 * iqr))),
            }
        )

    table = pd.DataFrame(rows)
    table["p Holm"] = _holm_adjust(table["p mentah"].to_numpy(dtype=float))
    table["Keputusan α=0,05"] = np.where(table["p Holm"] < 0.05, "Signifikan", "Tidak signifikan")
    return table


def _qq_plot(paired: pd.DataFrame):
    figure, axes = plt.subplots(1, len(TEST_SCALES), figsize=(12, 4), sharey=True)
    for axis, scale in zip(axes, TEST_SCALES, strict=True):
        (theoretical, ordered), (slope, intercept, _) = stats.probplot(
            paired[scale].to_numpy(float), dist="norm", fit=True
        )
        axis.scatter(theoretical, ordered, color="#28577f", s=55)
        axis.plot(
            [min(theoretical), max(theoretical)],
            [slope * min(theoretical) + intercept, slope * max(theoretical) + intercept],
            color="#808080",
            linewidth=1.5,
        )
        axis.set_title(scale)
        axis.set_xlabel("Kuantil teoritis normal")
    axes[0].set_ylabel("Selisih skor Vue.js − Svelte")
    figure.tight_layout()
    return figure


def analyze_ueq(csv_path: Path = DATA_PATH) -> dict:
    """Return six-scale descriptives, paired differences, inference, and Q–Q plot."""
    data = _load_scores(Path(csv_path))
    paired = _paired_scores(data)
    return {
        "n_responses": len(data),
        "n_pairs": len(paired),
        "descriptive": _descriptive_table(data),
        "paired_differences": _paired_difference_table(paired),
        "inferential": _inferential_table(paired),
        "qq_plot": _qq_plot(paired),
    }
