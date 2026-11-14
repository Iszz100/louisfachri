# Phase 2 — Visual QA & design polish

> Catatan historis sebelum rilis. Screenshot dan laporan Lighthouse di `artifacts/visual-review/` disimpan lokal dan sengaja tidak disertakan dalam repository; tautan artefak hanya tersedia pada workspace QA.
Tanggal review: 15 November 2026 (Asia/Jakarta).

Status: selesai di production preview lokal, `http://127.0.0.1:4173`. Tidak ada commit, push, atau deployment production. Perubahan Phase 1 yang belum di-commit tetap dipertahankan.

## 1. Ringkasan audit visual

Identitas terminal/developer tampil lewat workspace navigation, metadata teknis, dan skill matrix; karakter ruang digital tampil lewat area SOC, network lab, dan trophy shelf. Tidak ada 3D runtime atau dependency aplikasi baru. Dark charcoal/navy, hijau dan cyan tetap menjadi sistem warna utama. Layout split, editorial, timeline, daftar skill, dan diagram tidak diseragamkan menjadi kartu identik.

Review mencakup hero, terminal/workspace/about, capabilities, skills, featured projects, Wazuh, jaringan, enam prestasi CTF, pengalaman PKL, pendidikan/timeline, preview sertifikasi, kontak/footer, `/projects`, `/sertifikasi`, serta UI 404. Konten bagian bawah juga diperiksa melalui capture section/page penuh, bukan hanya viewport awal.

## 2. Temuan dan perbaikan

| Prioritas | Temuan awal | Perbaikan dan hasil |
| --- | --- | --- |
| High | Hero mobile terlalu panjang; foto jauh di bawah CTA | Padding dan gap dikurangi, CTA sekunder dua kolom, gambar menjadi panel ringkas tanpa crop. Tinggi hero 390px turun dari 1.525 ke 1.147px (378px / sekitar 25%). Semua CTA tetap ada. |
| High | Suricata terlihat setara dengan perangkat fisik terpisah | WAN, LAN/bridge, Suricata dan CLIENT dibungkus dalam batas berlabel “OPNsense · fungsi internal”. Jalur management tetap dibedakan garis putus-putus. |
| Medium | “Perlu konteks” ditulis sebagai severity, padahal bukan tingkat keparahan | Status agent dan severity dipisah menjadi definition list. Severity belum dinilai/tidak berlaku; agent demo offline. Label ilustrasi tetap jelas, tanpa statistik fiktif. |
| Medium | Tombol shortcut dan Run terminal kurang nyaman disentuh | Tinggi minimum 44px; teks shortcut diperbesar; input mobile 16px untuk menghindari auto-zoom pada browser tertentu. |
| Medium | Riwayat terminal hanya nyaman digulir dengan pointer | Riwayat diberi nama aksesibel, `tabIndex=0`, serta focus ring agar bisa digulir via keyboard. |
| Medium | Heading/foto hero laptop memakan tinggi viewport | Ukuran heading dan portrait disesuaikan untuk laptop dengan tinggi <=850px. Foto menggunakan contain agar subjek utuh. |
| Medium | Prestasi utama kurang cepat dikenali | Badge peringkat besar dari judul sertifikat asli; Juara 1/2 diberi aksen emas, tautan detail rata bawah. |
| Medium | Tinggi minimum section lama memberi ruang kosong yang tidak mengikuti konten | Nilai minimum tetap pada wrapper featured/certification/contact dihapus; spacing mengikuti section. |
| Medium | Detail node mobile berulang dan jauh dari pilihan | Penjelasan tetap dekat node aktif; panel inspector duplikat disembunyikan di mobile. Desktop memakai inspector sticky. |
| Low | Alur pembelajaran Wazuh dan node kurang terbaca sebagai rangkaian | Konektor timeline diperjelas; tambahan penjelasan singkat untuk pembaca nonteknis. |

Tidak ditemukan fungsi kritis rusak pada pengujian final. Tidak ditemukan horizontal overflow, gambar route yang gagal dimuat, atau error JavaScript selama sesi QA. Penilaian ini terbatas pada halaman/state yang diuji, bukan jaminan semua kombinasi browser/perangkat.

## 3. File diubah dalam Phase 2

- `src/sections/HeroSection.jsx`: komposisi hero, class untuk breakpoint laptop/mobile, ukuran portrait.
- `src/sections/WorkspaceSection.jsx`: keyboard focus untuk log terminal.
- `src/sections/WazuhSection.jsx`: status agent/severity yang lebih jelas dan akurat.
- `src/sections/NetworkLabSection.jsx`: batas internal OPNsense, penjelasan nonteknis, penyederhanaan render node.
- `src/sections/AchievementsSection.jsx`: peringkat visual berbasis data sertifikat.
- `src/pages/HomePage.jsx`: menghapus tinggi minimum wrapper yang berlebihan.
- `src/index.css`: typography, touch target, ukuran mobile, status panel, timeline, diagram, alignment pencapaian.

File lain yang terlihat di Git status merupakan perubahan Phase 1; tidak dihapus atau direset.

## 4. File baru / artefak QA

- Laporan ini: `docs/PHASE-2-VISUAL-REVIEW.md`.
- [Galeri visual](../artifacts/visual-review/index.html): indeks screenshot yang dapat dibuka lokal.
- [Manifest capture](../artifacts/visual-review/capture-manifest.json): 140 screenshot dasar, ukuran layar, route dan hasil pemeriksaan overflow/gambar.
- [Hasil interaksi](../artifacts/visual-review/interaction-results.json): command, CV dan link kontak.
- `artifacts/visual-review/before/`: tiga baseline screenshot dan Lighthouse awal.
- `artifacts/visual-review/`: screenshot state interaktif, contact sheets, laporan Lighthouse HTML/JSON final.

Screenshot viewport memakai header normal. Screenshot `-full.png` menyembunyikan header fixed, skip link, dan overlay fixed **hanya selama capture**, agar tidak menutupi isi gambar panjang. Capture ini tidak mengubah kode aplikasi. Screenshot viewport final diambil terpisah untuk menghindari artefak pemulihan style screenshot. Mayoritas capture memakai reduced motion untuk hasil stabil; state animasi normal juga dicapture terpisah.

## 5. Validasi final

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run build` | Lulus |
| `npm run lint` | Lulus |
| `npm test` | 26/26 lulus, termasuk 21 regresi lama |
| `git diff --check` | Lulus |
| 1920 × 1080 | Homepage dan tiga route tambahan tanpa overflow horizontal |
| 1366 × 768 | Sama; CTA utama dan foto hero tetap terlihat |
| 768 × 1024 | Sama; grid skill/tablet dan diagram terbaca |
| 390 × 844 | Sama; komposisi CTA mobile lebih ringkas |
| 360 × 800 | Sama; tidak ada elemen melampaui lebar viewport |
| Terminal | whoami, cat about.txt, ls projects/, cat skills.txt, help, clear, command tidak dikenal; Enter dan batas history 10 entri |
| Skill matrix | Lima opsi filter, disclosure deskripsi, tautan konteks proyek |
| Wazuh | Ketiga skenario dapat diganti; disclosure simulasi tetap terlihat |
| Diagram | Tujuh node bisa dipilih lewat keyboard Enter; topology asli dapat dibuka/ditutup |
| CTF | Enam preview berhasil dibuka, image decode sukses, lalu ditutup |
| Galeri proyek | Detail OPNsense dibuka; lightbox berpindah dengan ArrowRight, ditutup Escape |
| Arsip sertifikat | Search JOINTS, tahun 2026, hasil kosong dan reset; 23 total sertifikat |
| Mobile navbar | Menu dibuka dan ditutup dengan Escape |
| CV | HTTP 200, `application/pdf` |
| Kontak | Email `louisfpj@gmail.com`, GitHub dan LinkedIn sesuai data profil; tidak mengirim pesan |
| Motion | Reduced-motion serta normal-motion entry/navigation diperiksa; tidak ada overflow |
| Console / images | Tidak ada error JS; semua gambar route yang terlihat berhasil dimuat |

Penjelajahan tambahan mencakup command tidak dikenal, history terminal lebih dari 10 input, hasil pencarian kosong, reset, dan route tidak dikenal. Tautan eksternal diperiksa tujuan URL-nya; email dan akun pihak ketiga tidak diakses untuk melakukan tindakan.

Preview Vite tidak meniru seluruh konfigurasi Netlify (HTTP status 404, CSP, cache/CDN). UI 404 dan metadata diuji lokal; status HTTP deployment perlu diverifikasi nanti setelah deployment diizinkan. Sitemap, robots, metadata, structured data, aset lama dan dependency proyek dipertahankan.

## 6. Screenshot desktop/laptop

- [Desktop overview](../artifacts/visual-review/review-sheet-desktop.jpg)
- [Laptop overview](../artifacts/visual-review/review-sheet-laptop.jpg)
- [Hero 1366×768](../artifacts/visual-review/laptop-hero.png)
- [Workspace](../artifacts/visual-review/desktop-workspace-full.png)
- [Skills](../artifacts/visual-review/desktop-skills-full.png)
- [Wazuh](../artifacts/visual-review/desktop-wazuh-full.png)
- [Network lengkap](../artifacts/visual-review/desktop-network-full.png)
- [CTF achievements](../artifacts/visual-review/laptop-achievements-full.png)
- [Experience & education](../artifacts/visual-review/desktop-experience-full.png)
- [Kontak/footer](../artifacts/visual-review/desktop-contact-full.png)

## 7. Screenshot tablet/mobile

- [Tablet overview](../artifacts/visual-review/review-sheet-tablet.jpg)
- [Mobile overview](../artifacts/visual-review/review-sheet-mobile.jpg)
- [360px overview](../artifacts/visual-review/review-sheet-small-mobile.jpg)
- [Hero mobile utuh](../artifacts/visual-review/mobile-hero-full.png)
- [Terminal aktif](../artifacts/visual-review/mobile-terminal-active.png)
- [Skill difilter](../artifacts/visual-review/mobile-skills-filtered.png)
- [Wazuh](../artifacts/visual-review/mobile-wazuh-full.png)
- [Diagram](../artifacts/visual-review/mobile-network-full.png)
- [Preview pencapaian dibuka](../artifacts/visual-review/mobile-achievement-open.png)
- [Timeline](../artifacts/visual-review/mobile-experience-full.png)
- [Kontak/footer](../artifacts/visual-review/mobile-contact-full.png)
- [Projects](../artifacts/visual-review/mobile-projects-full.png)
- [Galeri lightbox](../artifacts/visual-review/mobile-project-gallery.png)
- [Sertifikasi](../artifacts/visual-review/mobile-certifications-full.png)
- [404](../artifacts/visual-review/mobile-404.png)

## 8. Lighthouse dan performance

[Laporan Lighthouse final HTML](../artifacts/visual-review/lighthouse-mobile.report.html) · [JSON](../artifacts/visual-review/lighthouse-mobile.report.json).

Lighthouse 13.6.0, production build via Vite preview, mobile simulated throttling, viewport bawaan Lighthouse 412×823 (berbeda dari lima viewport screenshot), Chrome headless lokal.

| Kategori | Sebelum | Final |
| --- | ---: | ---: |
| Performance | 98 | 98 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Final: FCP 0,8 s; LCP 2,3 s; TBT 20 ms; CLS 0; Speed Index 1,1 s; initial transfer sekitar 183 KiB pada audit ini. Skor dapat berubah antar-run, mesin, jaringan, dan versi browser. Ini **bukan** field Core Web Vitals atau hasil audit domain production.

Bundle utama 392,88 kB / 128,05 kB gzip; HomePage 52,09 kB / 14,87 kB gzip; CSS 61,78 kB / 12,51 kB gzip. Angka per chunk dari build, bukan total transfer halaman. Masih ada sekitar 59 KiB JS yang tidak dipakai dalam initial-load audit, terutama kode vendor/interaksi; tidak dihapus dengan mengorbankan fitur. Tidak ada dependency aplikasi baru. Font memakai system stack; gambar lama tetap WebP/responsive dengan dimensi dan lazy loading. Tool Playwright/Lighthouse berada di `/tmp`.

## 9. Dokumentasi pemilik yang belum tersedia

Wazuh memerlukan screenshot asli yang sudah disensor serta langkah konfigurasi/analisis untuk menggantikan ilustrasi dengan studi kasus. Nama organisasi PKL, periode resmi, dan informasi yang boleh dipublikasikan belum tersedia. Tidak ada angka alert/endpoint/insiden atau pengalaman production yang ditambahkan.

## 10. Lima peningkatan berikutnya yang paling bernilai

1. Ganti ilustrasi Wazuh dengan studi kasus berbukti: screenshot tersensor, tujuan, langkah, serta kesimpulan analisis.
2. Lengkapi organisasi dan tanggal PKL yang boleh dipublikasikan agar recruiter dapat menilai konteks pengalaman.
3. Tambahkan write-up pilihan dari kompetisi CTF, menjelaskan kontribusi pribadi/tim tanpa membuka materi terbatas.
4. Lakukan uji perangkat fisik iOS Safari dan Android, serta screen reader nyata; emulasi Chromium dan audit otomatis belum menggantikan itu.
5. Setelah deployment mendapat izin, ukur field Core Web Vitals dan performa jaringan nyata untuk menentukan apakah pemisahan bundle tambahan diperlukan.

Tidak satu pun item ini dipenuhi dengan data rekaan. Semuanya merupakan pengembangan berikutnya; perbaikan Phase 2 pada kode dan QA lokal sudah selesai.
