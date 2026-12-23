# Enterprise Architecture (EA) Portal — Pemerintah Kota Samarinda

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-1E3A8A?style=flat-square&logo=github)](https://armageddon-romlok.github.io/UAS-EA/)
[![Framework](https://img.shields.io/badge/Framework-TOGAF%20ADM-2563EB?style=flat-square)](https://www.opengroup.org/togaf)
[![Regulasi](https://img.shields.io/badge/SPBE-Perpres%2095%2F2018-0D9488?style=flat-square)](https://peraturan.bpk.go.id/Details/96913/perpres-no-95-tahun-2018)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=0F172A)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.1-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

Aplikasi web interaktif bergaya *modern gov-tech dashboard* yang menyajikan perancangan **Enterprise Architecture (EA)** untuk **Pemerintah Kota Samarinda, Provinsi Kalimantan Timur** menggunakan kerangka kerja **TOGAF ADM** yang diselaraskan dengan **SPBE (Perpres No. 95 Tahun 2018)** dan **Satu Data Indonesia (Perpres No. 39 Tahun 2019)**. Portal ini menggantikan laporan statis menjadi dokumen presentasi digital yang visual, mudah dipindai, dan interaktif untuk kebutuhan evaluasi akademik.

> **Live Demo:** https://armageddon-romlok.github.io/UAS-EA/

---

## Identitas Akademik

> *Silakan sesuaikan baris berikut dengan identitas mahasiswa sebelum pengumpulan UAS.*

| Atribut | Keterangan |
| :--- | :--- |
| **Nama Mahasiswa** | `[Isi Nama Lengkap]` |
| **NIM** | `[Isi NIM]` |
| **Program Studi / Kelas** | `[Isi Program Studi / Kelas]` |
| **Mata Kuliah** | Enterprise Architecture (UAS) |
| **Studi Kasus** | Pemerintah Kota Samarinda, Provinsi Kalimantan Timur |

---

## Ringkasan & Cakupan Arsitektur

Perancangan ini menerapkan siklus **TOGAF ADM (Preliminary & Phase A–F)** yang dipetakan secara eksplisit terhadap domain **SPBE (Perpres No. 95 Tahun 2018 & Perpres No. 132 Tahun 2022)** serta prinsip **Satu Data Indonesia (Perpres No. 39 Tahun 2019)** pada **6 OPD strategis** Kota Samarinda (*Diskominfo, Disdukcapil, DPMPTSP, Bapenda/BPKAD, Bapperida/Bappeda,* dan *Inspektorat*).

### Fitur & Domain Utama Portal
- **Ringkasan Eksekutif (`TOGAF Phase A`):** Hero banner, 4 KPI strategis (*4 Domain Arsitektur, 6 OPD Inti, Konsolidasi 18 → 11 Aplikasi, 4 Fase Roadmap*), visi transformasi Smart City & 3 pilar strategis, ruang lingkup, serta matriks penyelarasan TOGAF ADM ↔ SPBE.
- **Arsitektur Bisnis (`TOGAF Phase B`):** Diagram *Public Sector Value Chain* interaktif (5 proses layanan publik utama `PB-01`–`PB-05` & 3 proses pendukung `PS-01`–`PS-03`) serta Direktori 6 OPD dengan filter fungsi (`Layanan Publik`, `Perencanaan`, `Pengawasan`).
- **Arsitektur Data (`TOGAF Phase C — Data`):** Peta keterkaitan **5 Master Data Domain** dengan **NIK sebagai *Single Source of Truth*** melalui *Portal Satu Data & SPLP Kota Samarinda*, 5 alur integrasi lintas OPD, dan tabel **Data Catalog** (12 entitas `DC-001`–`DC-012`) dengan fitur pencarian serta filter OPD, domain, dan status integrasi.
- **Arsitektur Aplikasi (`TOGAF Phase C — Application`):** Toggle interaktif **`As-Is (Saat Ini)` vs `To-Be (Target)`**, *Application Portfolio Diagram* yang membandingkan kondisi *silo* vs terintegrasi melalui *SPLP Kota Samarinda & SSO IAM*, serta Matriks Portofolio Aplikasi (11 kelompok aplikasi target `APP-01`–`APP-11` lintas 7 kategori) dengan pencarian dan filter.
- **Arsitektur Teknologi (`TOGAF Phase D`):** Diagram **5 lapisan infrastruktur** (16 komponen): *Layer 01 Pengguna & Kanal*, *Layer 02 Jaringan & Konektivitas*, *Layer 03 Platform & Integrasi (SPLP/SSO)*, *Layer 04 Komputasi & Penyimpanan (Pusat Data Daerah/Hybrid Cloud PDN)*, dan *Layer 05 Cross-Cutting Keamanan Siber & Tata Kelola*.
- **Gap Analysis & Migration Roadmap (`TOGAF Phase E–F`):** Matriks **12 Gap Analysis** (3 per domain: Bisnis, Data, Aplikasi, Teknologi) yang dapat dicari dan difilter berdasarkan domain serta prioritas, diikuti **Roadmap 4 Fase (2026–2030)** dengan **16 milestone** (`MS-101`–`MS-404`).
- **Referensi & Sumber Data:** Daftar terstruktur 12 sumber acuan yang mencakup regulasi pemerintah, framework/literatur, dan slot verifikasi dokumen resmi Pemkot Samarinda.
- **Interaktivitas & Presentasi:**
  - **Detail Drawer** (*slide-over panel*) saat mengklik proses bisnis, OPD, master data, baris katalog, aplikasi, komponen teknologi, gap, atau milestone.
  - **Light / Dark Mode Toggle** (tersimpan di `localStorage`).
  - **Sidebar Responsif** (desktop) + **Hamburger Menu** (mobile) serta navigasi cepat *Prev/Next* antar 7 bagian.
  - **Mode Cetak / Export PDF** (`PrintFriendlyView`) yang menyusun seluruh 7 bagian secara berurutan dengan styling ramah cetak (`@media print`).

---

## Struktur Direktori

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml                # Workflow GitHub Actions untuk build & deploy ke GitHub Pages
├── public/
│   └── favicon.svg                   # Favicon ikon perisai Kota Samarinda
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── DetailDrawer.tsx      # Slide-over panel detail metadata & keterkaitan lintas domain
│   │   │   ├── PrintFriendlyView.tsx # Tampilan laporan lengkap 7 bagian siap cetak / Export PDF
│   │   │   └── Sidebar.tsx           # Navigasi sidebar desktop, drawer mobile, toggle tema & cetak
│   │   ├── sections/
│   │   │   ├── OverviewSection.tsx      # Ringkasan Eksekutif (Phase A)
│   │   │   ├── BusinessSection.tsx      # Arsitektur Bisnis: Value Chain & Direktori OPD (Phase B)
│   │   │   ├── DataSection.tsx          # Arsitektur Data: Peta Master Data & Data Catalog (Phase C)
│   │   │   ├── ApplicationSection.tsx   # Arsitektur Aplikasi: Toggle As-Is/To-Be & Portfolio (Phase C)
│   │   │   ├── TechnologySection.tsx    # Arsitektur Teknologi: Diagram 5 Lapisan Infrastruktur (Phase D)
│   │   │   ├── GapRoadmapSection.tsx    # Gap Analysis & Roadmap 2026–2030 (Phase E–F)
│   │   │   └── ReferencesSection.tsx    # Referensi Regulasi, Framework & Slot Verifikasi Daerah
│   │   └── ui/
│   │       ├── Badge.tsx             # Komponen badge status/kategori
│   │       └── SectionHeader.tsx     # Header seragam tiap domain (TOGAF Phase & tag SPBE)
│   ├── data/                         # Data EA modular berbasis JSON (mudah direvisi/diganti daerah)
│   │   ├── index.ts                  # Export terketik seluruh dataset JSON
│   │   ├── overview.json             # Visi, KPI, ruang lingkup & matriks TOGAF-SPBE
│   │   ├── business.json             # 8 proses Value Chain & 6 OPD strategis
│   │   ├── dataArchitecture.json     # 5 Master Data Domain, 5 alur integrasi & 12 Data Catalog
│   │   ├── applications.json         # Metrik perbandingan & 11 kelompok aplikasi As-Is vs To-Be
│   │   ├── technology.json           # 5 lapisan arsitektur teknologi & 16 komponen infrastruktur
│   │   ├── gapRoadmap.json           # 12 Gap Analysis & 4 Fase Roadmap (16 milestone)
│   │   └── references.json           # 12 referensi terklasifikasi + catatan verifikasi
│   ├── types/
│   │   └── ea.ts                     # Definisi interface TypeScript untuk seluruh domain EA
│   ├── App.tsx                       # Shell aplikasi, state navigasi, tema & mode cetak
│   ├── index.css                     # Konfigurasi Tailwind CSS v4, tipografi & aturan @media print
│   └── main.tsx                      # Entry point React
├── index.html                        # HTML utama + Google Fonts (Inter, Plus Jakarta Sans, JetBrains Mono)
├── package.json                      # Dependency & npm scripts
└── vite.config.ts                    # Konfigurasi Vite (base: './' untuk kompatibilitas GitHub Pages)
```

> **Kemudahan Revisi:** Seluruh konten EA dipisahkan dari komponen antarmuka ke dalam berkas JSON pada `src/data/`. Perubahan data OPD, jumlah aplikasi, gap, milestone, atau adaptasi ke pemerintah kabupaten/kota lain cukup dilakukan pada file JSON terkait tanpa mengubah kode tampilan.

---

## Tech Stack

Berdasarkan `package.json`:

| Kategori | Teknologi | Versi |
| :--- | :--- | :--- |
| **UI Library** | React & React DOM | `^19.3.1` |
| **Bahasa** | TypeScript | `~7.1.2` |
| **Build Tool** | Vite (`@vitejs/plugin-react`) | `^8.4.5` (`^6.3.1`) |
| **Styling** | Tailwind CSS (`@tailwindcss/vite`) | `^4.3.5` |
| **Ikon** | Lucide React | `^1.95.0` |
| **Linter** | Oxlint | `^1.98.0` |

---

## Cara Menjalankan Secara Lokal

Pastikan **Node.js** (disarankan v22+ / LTS) dan **npm** sudah terpasang di perangkat Anda.

```bash
# 1. Clone repository
git clone https://github.com/Armageddon-romlok/UAS-EA.git
cd UAS-EA

# 2. Install dependency
npm install

# 3. Jalankan development server lokal
npm run dev

# 4. Build produksi (type-check TypeScript + bundle Vite ke folder dist/)
npm run build

# 5. (Opsional) Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## Deployment (GitHub Pages)

Repository ini dilengkapi workflow otomatis pada [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) dan konfigurasi `base: './'` pada `vite.config.ts` agar seluruh aset dapat dimuat dengan benar di subpath `/UAS-EA/`.

- **Pemicu Otomatis:** Setiap `push` ke branch `main` (atau dijalankan manual via `workflow_dispatch`) akan menjalankan proses `npm ci` → `npm run build` pada Node.js 22, mengunggah artefak folder `./dist`, lalu men-deploy ke **GitHub Pages** menggunakan `actions/deploy-pages@v4`.
- **Pengaturan Repository (1x aktivasi):** Pastikan pada menu **Settings → Pages → Build and deployment → Source** dipilih **GitHub Actions**.
- **URL Publik:** https://armageddon-romlok.github.io/UAS-EA/

---

## Referensi

Ringkasan sumber utama yang tercantum pada [`src/data/references.json`](src/data/references.json):

1. **Regulasi Pemerintah**
   - **Perpres RI No. 95 Tahun 2018** tentang Sistem Pemerintahan Berbasis Elektronik (SPBE).
   - **Perpres RI No. 39 Tahun 2019** tentang Satu Data Indonesia.
   - **Perpres RI No. 132 Tahun 2022** tentang Arsitektur SPBE Nasional.
   - **PermenPANRB No. 59 Tahun 2020** tentang Pemantauan dan Evaluasi SPBE.
   - **UU RI No. 27 Tahun 2022** tentang Pelindungan Data Pribadi (UU PDP) & **Perban BSSN No. 4/2021**.
2. **Framework & Literatur**
   - **The Open Group** — *The TOGAF® Standard, 10th Edition (Architecture Development Method / ADM)*.
   - Literatur perancangan Enterprise Architecture pemerintahan daerah berbasis TOGAF ADM & SPBE.
   - Standar teknis **ISO/IEC 27001** (SMKI), **OpenAPI**, dan **OGC WMS/WFS**.
3. **Dokumen Resmi Daerah (Slot Verifikasi)**
   - Portal Resmi Pemerintah Kota Samarinda (`samarindakota.go.id`).
   - Portal Diskominfo Kota Samarinda (`diskominfo.samarindakota.go.id`).
   - Dokumen RPJMD, Renstra OPD, dan Perwali Arsitektur/Peta Rencana SPBE Kota Samarinda *(perlu verifikasi nomor/dokumen terbaru)*.
   - Portal Satu Data & Layanan Mal Pelayanan Publik (MPP) Kota Samarinda *(perlu verifikasi data terkini)*.

---

## Catatan / Disclaimer

Perancangan Enterprise Architecture pada portal ini disusun sebagai **pemodelan konseptual untuk keperluan akademik (UAS Enterprise Architecture)** berdasarkan regulasi nasional dan referensi publik yang tersedia. Beberapa rincian kondisi eksisting (*As-Is*), angka konsolidasi aplikasi, serta target indikator pada dokumen resmi daerah disarankan untuk diverifikasi ulang terhadap publikasi dan regulasi resmi terbaru Pemerintah Kota Samarinda apabila akan digunakan sebagai dokumen kerja instansi.
