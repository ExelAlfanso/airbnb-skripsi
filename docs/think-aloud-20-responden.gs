/** Aktifkan Services > Google Docs API (identifier: Docs), lalu jalankan fungsi ini. */
function buatOutlineThinkAloud() {
  if (typeof Docs === 'undefined') {
    throw new Error('Tambahkan Google Docs API dari Services (+) di Apps Script.');
  }

  // R01–R20 mengikuti kolom ID pada audit pasangan UEQ di workspace.
  const urutanSesiPertama = [
    'A', 'B', 'A', 'B', 'A', 'B', 'A', 'B', 'A', 'B',
    'A', 'A', 'B', 'A', 'B', 'A', 'B', 'B', 'A', 'A',
  ];
  const tugas = [
    ['TA-01', 'Cari akomodasi menurut lokasi dan jumlah tamu.'],
    ['TA-02', 'Terapkan filter lanjutan (harga, tipe, kapasitas, fasilitas).'],
    ['TA-03', 'Temukan properti dengan harga per malam paling rendah.'],
    ['TA-04', 'Simpan properti, kembali ke daftar, lalu cek status wishlist.'],
    ['TA-05', 'Muat pilihan tambahan melalui Muat lebih banyak, jika berlaku.'],
  ];
  const judul = 'Lembar Analisis Think Aloud — 20 Responden';
  const kodeResponden = urutanSesiPertama.map((_, index) =>
    `R${String(index + 1).padStart(2, '0')}`
  );
  const { documentId } = Docs.Documents.create({ title: judul });
  const { tabs } = Docs.Documents.get(documentId, {
    includeTabsContent: true,
    fields: 'tabs(tabProperties)',
  });
  const tabPanduan = tabs[0].tabProperties.tabId;
  Docs.Documents.batchUpdate({
    requests: [
      { updateDocumentTabProperties: {
        tabProperties: { tabId: tabPanduan, title: 'Panduan' },
        fields: 'title',
      } },
      ...kodeResponden.map((title, index) => ({
        addDocumentTab: { tabProperties: { title, index: index + 1 } },
      })),
    ],
  }, documentId);

  const doc = DocumentApp.openById(documentId);
  const tabMenurutJudul = new Map(doc.getTabs().map(tab => [tab.getTitle(), tab]));
  for (const nama of ['Panduan', ...kodeResponden]) {
    if (!tabMenurutJudul.has(nama)) throw new Error(`Tab ${nama} tidak ditemukan.`);
  }
  const heading = DocumentApp.ParagraphHeading;

  const panduan = tabMenurutJudul.get('Panduan').asDocumentTab().getBody();
  panduan.appendParagraph(judul).setHeading(heading.TITLE);
  panduan.appendParagraph('Evaluasi prototipe katalog properti · A = Vue.js · B = Svelte')
    .setHeading(heading.SUBTITLE);
  panduan.appendParagraph('Panduan pengisian').setHeading(heading.HEADING1);
  [
    'Kode R01–R20 mengikuti ID audit pasangan UEQ. Periksa label A/B sebelum mulai mengode. Gunakan kode responden saat menulis kutipan.',
    'Tinjau tiap tugas dari instruksi sampai hasil terlihat. Catat waktu pada rekaman asal; beri label file jika satu sesi terbagi dalam beberapa rekaman.',
    'Pisahkan ucapan dari tindakan yang terlihat. Catat respons layar secara konkret. Tambah catatan bertimestamp jika satu tugas memiliki beberapa kejadian.',
    'Jenis bantuan: tidak ada, instruksi rutin, atau bantuan pemulihan. Hasil tugas: selesai lancar, selesai setelah pemulihan sendiri, selesai setelah dibantu, gagal, tidak dijalankan, atau tidak bisa dinilai.',
    'Dampak: minor (keraguan tanpa menghalangi tugas), mayor (kesulitan yang membutuhkan pemulihan berarti), atau kritis (menghalangi penyelesaian). Isi “tanpa hambatan” bila tidak ada kejadian yang memenuhi kriteria.',
    'Tandai audio atau layar yang tidak tersedia sebagai keterbatasan bukti. Catat TA-05 sebagai tidak dijalankan apabila tugas memang tidak berlaku.',
    'Saat merekap, hitung satu responden per hambatan, tugas, dan prototipe. Laporkan jumlah kasus dan jumlah responden yang bisa dinilai.',
  ].forEach(teks => panduan.appendListItem(teks));

  urutanSesiPertama.forEach((awal, index) => {
    const kedua = awal === 'A' ? 'B' : 'A';
    const kode = kodeResponden[index];
    const body = tabMenurutJudul.get(kode).asDocumentTab().getBody();
    body.appendParagraph(`${kode} · ${awal} → ${kedua}`).setHeading(heading.HEADING1);
    body.appendParagraph('Tanggal sesi: ____   Moda: ____   Strata perangkat: ____');

    [awal, kedua].forEach((prototipe, posisi) => {
      const framework = prototipe === 'A' ? 'Vue.js' : 'Svelte';
      body.appendParagraph(`Sesi ${posisi + 1} · Prototipe ${prototipe} (${framework})`)
        .setHeading(heading.HEADING2);
      body.appendParagraph('Kode rekaman atau batas segmen: ____   Ketersediaan audio/layar: ____');
      const tabel = body.appendTable([
        ['Tugas', 'Timestamp dan ucapan', 'Tindakan dan respons layar', 'Bantuan moderator', 'Hasil, kode, dampak'],
        ...tugas.map(([id, deskripsi]) => [`${id} · ${deskripsi}`, '', '', '', '']),
      ]);
      for (let kolom = 0; kolom < 5; kolom += 1) {
        const sel = tabel.getCell(0, kolom);
        sel.setBackgroundColor('#e8eef6').editAsText().setBold(true);
      }
      body.appendParagraph('Catatan lain bertimestamp atau bagian yang tidak bisa dinilai: ____');
    });

    body.appendParagraph('Perbandingan dua sesi').setHeading(heading.HEADING2);
    body.appendParagraph('Hambatan atau bagian yang lancar pada A dan B: ____');
    body.appendParagraph('Petunjuk efek belajar, perbedaan bantuan, atau kondisi sesi: ____');
    body.appendParagraph('Kaitan dengan UEQ setelah pengodean, jika ada: ____');
  });

  const url = doc.getUrl();
  doc.saveAndClose();
  console.log(`Google Docs: ${url}`);
  return url;
}
