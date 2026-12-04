# One Stop Center – Sekolah Tinta

Portal pautan sekolah: semua laman web, borang dan portal rasmi Sekolah Tinta di satu tempat.
Berjalan **100% percuma di GitHub**: tiada Google Cloud, tiada Firebase, tiada server.

- **Cikgu / murid / ibu bapa:** buka link sahaja, tak perlu login. Boleh *Add to Home Screen* supaya jadi macam app.
- **Admin:** Tetapan → **Akses Admin** → masukkan password → tambah/edit/padam/susun pautan → **Simpan & Terbit**.
  Semua pengguna nampak perubahan dalam lebih kurang 1 minit.

## Bagaimana ia berfungsi

| Bahagian | Fail |
|---|---|
| Senarai pautan, pengumuman, info sekolah ("database") | `data/links.json` |
| Token GitHub admin (**disulitkan** dengan password admin) | `data/config.json` |
| App | `index.html`, `styles.css`, `app.js` |
| Boleh dipasang & guna offline | `manifest.webmanifest`, `sw.js` |

Bila admin tekan **Simpan & Terbit**, app menyimpan `data/links.json` terus ke repo ini melalui GitHub API.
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

**Selepas ubah kod app** (bukan data), naikkan `VERSION` dalam `sw.js` supaya telefon pengguna ambil versi baru.
