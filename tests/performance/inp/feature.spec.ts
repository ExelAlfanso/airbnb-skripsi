import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Browser, Locator, Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

const apiUrl = "http://127.0.0.1:3101/properties";
const viewport = { width: 1350, height: 940 };
const thresholdMs = 16;
const frameworks = {
  vue: "http://127.0.0.1:3100/",
  svelte: "http://127.0.0.1:5174/",
} as const;
const scenarios = [
  "search",
  "advanced-filter",
  "sort",
  "load-more",
  "detail",
  "wishlist",
] as const;
type Scenario = (typeof scenarios)[number];
type Framework = keyof typeof frameworks;

interface CatalogResult {
  data: { title: string }[];
  meta: { total: number };
}

type Expected =
  | { kind: "list"; titles: string[]; total: number }
  | { kind: "detail"; title: string }
  | { kind: "wishlist" };

interface TimingEntry {
  duration: number;
  interactionId: number;
  name: string;
  startTime: number;
}

interface Measurement {
  clickToUiMs: number;
  entries: TimingEntry[];
  inpMs: number | null;
  inpStatus: "observed" | "below-reporting-threshold" | "unavailable";
}

interface Observation extends Measurement {
  framework: Framework;
  pair: number;
  position: number;
  scenario: Scenario;
}

type InstrumentedWindow = Window & { featureMeasurement?: Measurement };

test("benchmarks production Vue and Svelte feature interactions", async ({
  browser,
  request,
}) => {
  const pairs = Number(process.env.PERF_INP_PAIRS ?? 20);
  expect(Number.isInteger(pairs) && pairs > 0).toBe(true);

  async function catalog(params = {}): Promise<CatalogResult> {
    const response = await request.get(apiUrl, {
      params: { limit: 6, ...params },
    });
    expect(response.ok()).toBe(true);
    return response.json();
  }

  const initial = await catalog();
  expect(initial.meta.total).toBe(36);
  expect(initial.data).toHaveLength(6);
  const initialTitles = initial.data.map(({ title }) => title);
  const title = initialTitles[0];
  const pageTwo = await catalog({ page: 2 });
  const expectations: Record<Scenario, Expected> = {
    search: listResult(await catalog({ search: "Canggu" })),
    "advanced-filter": listResult(await catalog({ guests: 6 })),
    sort: listResult(await catalog({ sort: "price_asc" })),
    "load-more": listResult({
      data: [...initial.data, ...pageTwo.data],
      meta: initial.meta,
    }),
    detail: { kind: "detail", title },
    wishlist: { kind: "wishlist" },
  };
  for (const expected of Object.values(expectations)) {
    if (expected.kind === "list") {
      expect(expected.titles.length).toBeGreaterThan(0);
      expect(expected.titles).not.toEqual(initialTitles);
    }
  }

  const observations: Observation[] = [];
  for (let pair = 1; pair <= pairs; pair += 1) {
    const order: Framework[] = pair % 2 ? ["vue", "svelte"] : ["svelte", "vue"];
    for (const index of scenarios.keys()) {
      const rotatedScenario = scenarios[(index + pair - 1) % scenarios.length];
      for (const [position, framework] of order.entries()) {
        try {
          const measurement = await measure(
            browser,
            frameworks[framework],
            rotatedScenario,
            initialTitles,
            expectations[rotatedScenario]
          );
          observations.push({
            pair,
            scenario: rotatedScenario,
            framework,
            position: position + 1,
            ...measurement,
          });
        } catch (cause) {
          throw new Error(
            ["Pair", pair, framework, rotatedScenario].join(" "),
            { cause }
          );
        }
      }
    }
    console.log("Completed pair %d of %d", pair, pairs);
  }

  const summaries = scenarios.map((scenario) => {
    const rows = observations.filter((row) => row.scenario === scenario);
    const vue = rows.filter((row) => row.framework === "vue");
    const svelte = rows.filter((row) => row.framework === "svelte");
    expect(vue).toHaveLength(pairs);
    expect(svelte).toHaveLength(pairs);
    return {
      scenario,
      vue: summarize(vue),
      svelte: summarize(svelte),
      pairedVueMinusSvelteUiMs: distribution(
        vue.map((row, index) => row.clickToUiMs - svelte[index].clickToUiMs)
      ),
    };
  });

  const output = resolve(
    process.env.PERF_INP_OUTPUT ?? "artifacts/inp/feature-results.json"
  );
  mkdirSync(resolve(output, ".."), { recursive: true });
  writeFileSync(
    output,
    `${JSON.stringify(
      {
        metadata: {
          browser: browser.version(),
          generatedAt: new Date().toISOString(),
          datasetSize: initial.meta.total,
          viewport,
          pairs,
          eventThresholdMs: thresholdMs,
          cachePolicy: "fresh browser context for each feature observation",
          network:
            "local API; no shaping; block cross-origin external resources",
          cpu: "no throttling",
          clickToUi:
            "click event timestamp to first animation frame with expected DOM",
          inp: "Event Timing for one scripted pointer interaction",
          expectations,
        },
        observations,
        summaries,
      },
      null,
      2
    )}\n`
  );
  console.log("Results: %s", output);
});

function listResult(result: CatalogResult): Expected {
  return {
    kind: "list",
    titles: result.data.map(({ title }) => title),
    total: result.meta.total,
  };
}

async function measure(
  browser: Browser,
  baseUrl: string,
  scenario: Scenario,
  initialTitles: string[],
  expected: Expected
): Promise<Measurement> {
  const context = await browser.newContext({ locale: "id-ID", viewport });
  try {
    // Keep the shared local API and application assets. Remove third-party variance.
    await context.route(
      (url) =>
        url.origin !== new URL(baseUrl).origin &&
        url.origin !== new URL(apiUrl).origin,
      (route) => route.abort()
    );
    const page = await context.newPage();
    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    await expect(page.locator(".property-card__title")).toHaveText(
      initialTitles
    );
    await expect(
      page.getByRole("heading", { name: "36 properti ditemukan" })
    ).toBeVisible();
    const submit = page.getByRole("button", { name: "Cari properti" });
    await expect(submit).toBeEnabled();
    const target = await prepare(page, submit, scenario, initialTitles[0]);
    await target.scrollIntoViewIfNeeded();
    await armMeasurement(target, expected);
    await target.click();
    const result = await page.waitForFunction(
      () => (window as InstrumentedWindow).featureMeasurement ?? null,
      undefined,
      { timeout: 10_000 }
    );
    const measurement = await result.jsonValue();
    if (!measurement) {
      throw new Error("Browser did not return a feature measurement");
    }
    return measurement;
  } finally {
    await context.close();
  }
}

async function prepare(
  page: Page,
  submit: Locator,
  scenario: Scenario,
  title: string
): Promise<Locator> {
  switch (scenario) {
    case "search":
      await page.getByLabel("Cari", { exact: true }).fill("Canggu");
      return submit;
    case "advanced-filter":
      await page.getByText("Filter lanjutan", { exact: true }).click();
      await page.getByLabel("Tamu minimum").fill("6");
      return submit;
    case "sort":
      await page.getByLabel("Urutkan").selectOption("price_asc");
      return submit;
    case "load-more":
      return page.getByRole("button", { name: "Muat lebih banyak" });
    case "detail":
      return page
        .locator(".property-card__title")
        .and(page.getByRole("button", { name: title, exact: true }));
    case "wishlist":
      return page.getByRole("button", {
        name: `Simpan ${title} ke wishlist`,
      });
    default:
      throw new Error("Unknown scenario");
  }
}

async function armMeasurement(
  target: Locator,
  expected: Expected
): Promise<void> {
  await target.evaluate(
    (element, { expectedUi, threshold }) => {
      if (!PerformanceObserver.supportedEntryTypes.includes("event")) {
        throw new Error("Browser does not provide Event Timing");
      }
      const perf = performance as Performance & { interactionCount?: number };
      const initialInteractionCount = perf.interactionCount;
      const timings: PerformanceEventTiming[] = [];
      const observer = new PerformanceObserver((list) => {
        timings.push(...(list.getEntries() as PerformanceEventTiming[]));
      });
      observer.observe({
        type: "event",
        durationThreshold: threshold,
      } as PerformanceObserverInit);
      observer.observe({ type: "first-input", buffered: false });

      const inputTimes = new Map<string, number>();
      for (const name of ["pointerdown", "pointerup"]) {
        element.addEventListener(
          name,
          (event) => {
            inputTimes.set(name, event.timeStamp);
          },
          { capture: true, once: true }
        );
      }

      function uiMatches(): boolean {
        if (expectedUi.kind === "wishlist") {
          return element.getAttribute("aria-pressed") === "true";
        }
        if (expectedUi.kind === "detail") {
          const heading = document.querySelector(".detail h1");
          return heading?.textContent?.trim() === expectedUi.title;
        }
        const heading = document.querySelector("#results-title");
        const cards = document.querySelectorAll(".property-card__title");
        return (
          heading?.textContent?.trim() ===
            `${expectedUi.total} properti ditemukan` &&
          cards.length === expectedUi.titles.length &&
          Array.from(cards).every(
            (card, index) =>
              card.textContent?.trim() === expectedUi.titles[index]
          )
        );
      }

      element.addEventListener(
        "click",
        (event) => {
          const clickedAt = event.timeStamp;
          inputTimes.set("click", clickedAt);
          const nextFrame = () => {
            if (!uiMatches()) {
              requestAnimationFrame(nextFrame);
              return;
            }
            const clickToUiMs = performance.now() - clickedAt;
            // Allow Event Timing to finish after the browser paints the interaction.
            requestAnimationFrame(() =>
              requestAnimationFrame(() => {
                timings.push(
                  ...(observer.takeRecords() as PerformanceEventTiming[])
                );
                observer.disconnect();
                const entries = timings.flatMap((entry) => {
                  const inputTime = inputTimes.get(entry.name);
                  if (
                    inputTime === undefined ||
                    Math.abs(inputTime - entry.startTime) > 2 ||
                    entry.interactionId === 0
                  ) {
                    return [];
                  }
                  return [
                    {
                      duration: entry.duration,
                      interactionId: entry.interactionId,
                      name: entry.name,
                      startTime: entry.startTime,
                    },
                  ];
                });
                const observed = entries.some(
                  (entry) => entry.duration >= threshold
                );
                const counted =
                  initialInteractionCount !== undefined &&
                  perf.interactionCount === initialInteractionCount + 1;
                const unobservedStatus = counted
                  ? "below-reporting-threshold"
                  : "unavailable";
                (window as InstrumentedWindow).featureMeasurement = {
                  clickToUiMs,
                  entries,
                  inpMs: observed
                    ? Math.max(...entries.map(({ duration }) => duration))
                    : null,
                  inpStatus: observed ? "observed" : unobservedStatus,
                };
              })
            );
          };
          requestAnimationFrame(nextFrame);
        },
        { capture: true, once: true }
      );
    },
    { expectedUi: expected, threshold: thresholdMs }
  );
}

function summarize(rows: Measurement[]) {
  const observed = rows.flatMap(({ inpMs }) => (inpMs === null ? [] : [inpMs]));
  return {
    clickToUiMs: distribution(rows.map((row) => row.clickToUiMs)),
    inpObservedMs: observed.length ? distribution(observed) : null,
    inpObserved: observed.length,
    inpBelowThreshold: rows.filter(
      (row) => row.inpStatus === "below-reporting-threshold"
    ).length,
    inpUnavailable: rows.filter((row) => row.inpStatus === "unavailable")
      .length,
  };
}

function distribution(values: number[]) {
  const sorted = values.toSorted((left, right) => left - right);
  function percentile(p: number) {
    const position = (sorted.length - 1) * p;
    const lower = Math.floor(position);
    return (
      sorted[lower] +
      (sorted[Math.ceil(position)] - sorted[lower]) * (position - lower)
    );
  }
  const q1 = percentile(0.25);
  const q3 = percentile(0.75);
  return { median: percentile(0.5), q1, q3, iqr: q3 - q1 };
}
