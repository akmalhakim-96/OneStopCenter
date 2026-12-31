# One Stop Center – Sekolah Tinta

Portal pautan sekolah: semua laman web, borang dan portal rasmi Sekolah Tinta di satu tempat.
Berjalan **100% percuma di GitHub**: tiada Google Cloud, tiada Firebase, tiada server.

- **Cikgu / murid / ibu bapa:** buka link sahaja, tak perlu login. Boleh *Add to Home Screen* supaya jadi macam app.
- **Admin:** Tetapan → **Akses Admin** → masukkan password → tambah/edit/padam/susun pautan → **Simpan Data**.
  Semua pengguna nampak perubahan dalam lebih kurang 1 minit.

## Bagaimana ia berfungsi

| Bahagian | Fail |
|---|---|
| Senarai pautan, pengumuman, info sekolah ("database") | `data/links.json` |
| Token GitHub admin (**disulitkan** dengan password admin) | `data/config.json` |
| App | `index.html`, `styles.css`, `app.js` |
| Boleh dipasang & guna offline | `manifest.webmanifest`, `sw.js` |

Bila admin tekan **Simpan Data**, app menyimpan `data/links.json` terus ke repo ini melalui GitHub API.
GitHub Pages kemudian mengemas kini laman secara automatik. Setiap simpanan direkod dalam sejarah commit,
jadi apa-apa kesilapan boleh dikembalikan.

## Setup kali pertama (sekali sahaja)

### 1. Hidupkan GitHub Pages
Repo → **Settings** → **Pages** → *Build and deployment*:
- **Source:** Deploy from a branch
- **Branch:** `main` / `(root)` → **Save**

Selepas 1–2 minit, laman akan hidup di: `https://akmalhakim-96.github.io/OneStopCenter/`

### 2. Buat token GitHub (percuma)
1. Buka <https://github.com/settings/personal-access-tokens/new>
2. **Token name:** `One Stop Center`. **Expiration:** pilih tempoh (cth. 1 tahun)
3. **Repository access:** *Only select repositories* → `OneStopCenter`
4. **Permissions → Repository permissions → Contents:** *Read and write*
5. **Generate token**, kemudian salin token (`github_pat_…`)

### 3. Setup admin dalam app
Buka laman → **Tetapan** → **Akses Admin**. Paste token, pilih password admin (minimum 8 aksara) → **Simpan & Mula**.

Siap! Lepas ni admin hanya perlu password.

## Soalan lazim

**Lupa password?** Akses Admin → "Lupa password? Setup semula dengan token baru". Buat token baru (langkah 2) dan pilih password baru.

**Token dah luput?** Log masuk → tab **Keselamatan** → *Tukar token GitHub*. Kalau dah tak boleh simpan langsung, guna "Setup semula".

**Selamat ke letak token dalam repo public?** Token disulitkan (AES-256-GCM, kunci dari password melalui PBKDF2 310,000 pusingan).
Tanpa password, token tidak boleh digunakan. Token juga dihadkan kepada repo ini sahaja, jadi ia tidak boleh menyentuh repo atau akaun lain.
Guna password yang kuat.

**Kenapa repo kena public?** GitHub Pages percuma hanya untuk repo public. Jangan masukkan pautan sulit.

**Tukar logo?** Ganti fail dalam `assets/` (`logo.png`, `icon-*.png`, `apple-touch-icon.png`, `favicon.png`).

**Selepas ubah kod app** (bukan data), naikkan versi (lihat bahagian Versi di bawah) supaya telefon pengguna ambil versi baru.

## Versi

**Dua link:**
- **Rasmi (semua pengguna):** `https://onestopcenter.sekolahtinta.my/`
- **OSC Admin (admin sahaja):** `https://akmalhakim-96.github.io/OSC-ADMIN/` (repo `OSC-ADMIN`, alamat berasingan supaya dua app boleh dipasang serentak)

Preview guna data yang sama (`data/links.json`) tetapi menjalankan versi app yang baru. Ia dibina dengan
`python3 scripts/make-preview.py`, dan hanya folder `preview/` dihantar ke `main` semasa semakan.

**Aliran kemas kini:**
1. Perubahan app dibuat di branch kerja, kemudian hanya folder `preview/` dihantar ke `main`, jadi app **OSC Admin** dapat versi baru, manakala app rasmi tidak berubah.
2. Admin cuba versi baru dalam OSC Admin.
3. Bila puas hati: tekan label oren **PREVIEW** (atau Tetapan → Akses Admin) → password → tab **Versi App** → **Terbitkan ke umum**.
   Butang ini menyalin fail dalam `preview/release.json` ke laman rasmi dalam satu commit.
4. Versi baru diumumkan secara automatik di loceng 🔔 bersama senarai apa yang baru (baris pertama `CHANGELOG`).

Versi semasa dipaparkan di splash screen, **Tetapan** (bawah sekali) dan **Tetapan → Tentang One Stop Center**.
**Bila versi naik:** hanya selepas versi semasa diterbitkan. Selagi belum diterbitkan, semua perubahan
masuk dalam versi yang sama (contoh: banyak kali ubah dalam OSC Admin, kekal 1.8). Selepas 1.8 diterbitkan,
perubahan seterusnya menjadi 1.9: `APP_VERSION` dan `CHANGELOG` dalam `app.js`, `VERSION` dalam `sw.js`,
dan `?v=` dalam `index.html`.

**Tanya AI:** butang ungu **✨ AI** dalam OSC Admin membuka sesi Claude Code yang membina app ini,
jadi semua permintaan direkod di satu tempat. **Sejarah:** Panel Admin → tab **Sejarah** menyenaraikan
30 perubahan terkini (oleh Admin atau AI).

| Versi | Tarikh | Perubahan |
|---|---|---|
| 3.1 | 2026-12-31 | Pautan baharu dalam loceng; susunan hanya oleh admin |
| 3.0 | 2026-12-31 | Ikon app berlatar lutsinar |
| 2.9 | 2026-12-30 | Ayat WhatsApp disiapkan selepas terbit |
| 2.8 | 2026-12-30 | Notifikasi telefon bila ada pautan atau pengumuman baharu |
| 2.7 | 2026-12-30 | Admin boleh muat naik dokumen PDF |
| 2.6 | 2026-12-28 | Tarik skrin ke bawah untuk refresh |
| 2.5 | 2026-12-24 | Laman diasingkan (Pautan Utama / Lain); animasi, transisi dan tulisan lebih kemas |
| 2.4 | 2026-12-13 | Video pengenalan baharu: satu kotak, banyak pautan (Sport Day) |
| 2.3 | 2026-12-11 | Admin boleh sembunyikan / tunjuk semula pautan |
| 2.2 | 2026-12-10 | Paparan pengguna baru (video pengenalan, pilih bahasa), boleh diubah dalam Panel Admin → Pengguna Baru |
| 2.1 | 2026-12-10 | Pengumuman pop-up selepas skrin pembuka (termasuk apa yang baru), pengumuman video; admin pilih Pop-up atau Loceng sahaja |
| 2.0 | 2026-12-08 | Video pengenalan One Stop Center (potret): keluar sebelum pasang app, dan dalam Tetapan |
| 1.9 | 2026-12-08 | English sebagai bahasa utama (+ Bahasa Melayu & Arab), animasi premium |
| 1.8 | 2026-12-08 | Pengumuman automatik di loceng; senarai "Apa yang baru" lebih jelas; OSC Admin: butang Terbitkan, Tanya AI, tab Sejarah |
| 1.7 | 2026-12-07 | Nombor versi di splash, Tetapan & About, serta senarai "Apa yang baru" |
| 1.6 | 2026-12-07 | Muat naik logo sendiri untuk setiap pautan |
| 1.5 | 2026-12-07 | Android: butang Pasang App terus keluar, tunggu Chrome sedia |
| 1.4 | 2026-12-07 | Telefon sentiasa ambil versi terbaru (tiada cache lama) |
| 1.3 | 2026-12-07 | Skrin "Pasang App" bila app belum dipasang |
| 1.2 | 2026-12-06 | Splash screen baru, gaya biru diraja |
| 1.1 | 2026-12-06 | Saiz lebih kecil, halaman Utama muat satu skrin, nama pautan penuh |
| 1.0 | 2026-12-04 | Versi pertama: pautan, kegemaran, tetapan, Panel Admin |
