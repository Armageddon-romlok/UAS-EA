# Interactive Enterprise Architecture (EA) Portal — Pemerintah Kota Samarinda

Portal web interaktif bergaya *modern gov-tech dashboard* sebagai dokumen presentasi digital **Enterprise Architecture (EA)** untuk **Pemerintah Kota Samarinda, Provinsi Kalimantan Timur**, menggunakan kerangka kerja **TOGAF ADM** yang diselaraskan dengan **SPBE (Perpres No. 95 Tahun 2018)** dan **Satu Data Indonesia (Perpres No. 39 Tahun 2019)**.

## Demo Live (GitHub Pages)
Setelah GitHub Pages diaktifkan pada repositori ini, aplikasi dapat diakses di:
**https://armageddon-romlok.github.io/Enterprise-Architecture/**

## Cakupan Portal
- **Ringkasan Eksekutif (Overview):** Hero section, KPI arsitektur, visi transformasi digital Smart City, ruang lingkup, dan matriks penyelarasan TOGAF ADM ↔ SPBE.
- **Arsitektur Bisnis (TOGAF Phase B):** Diagram *Public Sector Value Chain* interaktif & Direktori 6 OPD Strategis (*Diskominfo, Disdukcapil, DPMPTSP, Bapenda/BPKAD, Bapperida/Bappeda, Inspektorat*) dengan filter fungsi.
- **Arsitektur Data (TOGAF Phase C — Data):** Peta keterkaitan Master Data (NIK sebagai *Single Source of Truth*) & tabel *Data Catalog* dengan pencarian dan filter status integrasi.
- **Arsitektur Aplikasi (TOGAF Phase C — Application):** Toggle interaktif **`As-Is` vs `To-Be`**, *Application Portfolio Diagram* (Silo vs *SPLP & SSO*), serta Matriks Aplikasi.
- **Arsitektur Teknologi (TOGAF Phase D):** Diagram 5 lapisan infrastruktur (*Pengguna & Kanal, Jaringan Intra, Platform SPLP/SSO, Komputasi Hybrid Cloud/PDN,* dan *Keamanan Siber Cross-Cutting*).
- **Gap Analysis & Migration Roadmap (TOGAF Phase E–F):** Matriks Gap Analysis filterable per domain & Roadmap 4 Fase (2026–2030).
- **Referensi & Sumber Data:** Regulasi pemerintah, framework/literatur, serta slot verifikasi dokumen resmi Pemkot Samarinda.
- **Fitur Presentasi:** Toggle **Light / Dark Mode**, panel **Detail Drawer**, navigasi cepat antar domain, dan **Mode Cetak / Export PDF** untuk seluruh 7 bagian.

## Struktur Data Modular
Seluruh konten EA tersimpan terpisah dalam format JSON di folder `src/data/` agar mudah direvisi atau diadaptasi untuk pemerintah daerah lain:
- `src/data/overview.json`
- `src/data/business.json`
- `src/data/dataArchitecture.json`
- `src/data/applications.json`
- `src/data/technology.json`
- `src/data/gapRoadmap.json`
- `src/data/references.json`

## Menjalankan secara Lokal
```bash
npm install
npm run dev
```

Build produksi:
```bash
npm run build
npm run preview
```

## Cara Mengaktifkan Hosting di GitHub Pages
Workflow otomatis sudah disiapkan pada `.github/workflows/deploy.yml`. Pastikan pengaturan berikut aktif satu kali di repositori GitHub:
1. Buka **Settings → Pages** di repositori GitHub.
2. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
3. Setiap kali ada push ke branch `main`, GitHub Actions akan otomatis membangun dan memublikasikan aplikasi ke URL GitHub Pages.
