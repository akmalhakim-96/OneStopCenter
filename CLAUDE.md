# One Stop Center – peraturan kerja untuk Claude

Pemilik: admin Sekolah Tinta. **Balas dalam Bahasa Melayu, ringkas dan mudah.**

## Dua app
- **Rasmi:** `https://onestopcenter.sekolahtinta.my/` (custom domain; dulu akmalhakim-96.github.io/OneStopCenter/) = fail root di branch `main` (`index.html`, `app.js`, `styles.css`, `sw.js`, `manifest.webmanifest`).
- **OSC Admin:** `https://onestopcenter.admin.sekolahtinta.my/` (custom domain) = repo berasingan `akmalhakim-96/OSC-ADMIN`
  (klon di `/home/user/osc-admin`). Alamat berasingan supaya Android benarkan dua app dipasang serentak.
  Ia guna `<base href="https://onestopcenter.sekolahtinta.my/">` + `window.OSC_PREVIEW = true` dan menjalankan `preview/app.js` dari repo ini.
- `python3 scripts/make-preview.py` membina `preview/` (app.js, styles.css, release.json, _release/;
  `preview/index.html` hanya redirect) dan `preview/_admin/` (isi repo osc-admin).
- GitHub Pages deploy dari `main`. Branch kerja: `ccr-7f9db23c-y3z9lj`.

## Peraturan wajib
1. **Jangan sekali-kali ubah fail root rasmi di `main`.** Admin sendiri yang terbitkan melalui butang
   **Terbitkan ke umum** dalam OSC Admin (tab Versi App), yang menyalin fail dalam `preview/release.json`.
2. Kerja di branch `ccr-7f9db23c-y3z9lj`. Untuk kemas kini OSC Admin: jalankan `make-preview.py`, commit di ccr,
   kemudian hantar **hanya** `preview/` (+ `scripts/`, `CLAUDE.md`, aset baru) ke `main` melalui worktree:
   `git fetch origin main && git checkout -B main-preview origin/main && git checkout ccr-7f9db23c-y3z9lj -- preview scripts CLAUDE.md`
   → commit → `git push origin main-preview:main`. Selepas itu merge `origin/main` ke ccr.
   Jika `preview/_admin/` berubah: `cp -r preview/_admin/. /home/user/osc-admin/`, commit dan push `main` repo osc-admin.
3. **Jangan sentuh `data/links.json`, `data/config.json` atau fail `CNAME`** di kedua-dua repo (data sebenar + token tersulit admin).
   **Tiada apa yang masuk ke app rasmi secara terus, walau sekecil edit teks.** Semua perubahan kandungan
   (pautan, logo, pengumuman, info sekolah) masuk ke **`data/draft.json`** di `main` (draf OSC Admin;
   jika belum wujud, salin dari `data/links.json` dahulu). `links.json` hanya berubah bila admin tekan
   **Terbitkan ke umum**, yang menyalin draf → `links.json` (dan fail app jika versi berbeza) dalam satu commit.
   Perubahan kandungan tidak menaikkan versi app.
   **Pengecualian (atas permintaan admin):** butang 👁 sembunyi / tunjuk pautan dalam OSC Admin menukar
   bendera `hidden` pautan itu sahaja, terus dalam `links.json` dan `draft.json` (tanpa Terbitkan). Pautan baru
   dan semua perubahan lain tetap melalui draf + Terbitkan ke umum.
4. Jangan letak token/password dalam kod atau commit.

## Versi
- Versi **hanya naik selepas versi semasa diterbitkan**. Bandingkan `APP_VERSION` dengan versi rasmi
  (`git show origin/main:app.js | grep APP_VERSION`):
  - Rasmi < APP_VERSION (belum terbit) → **kekalkan versi**, tambah poin pada baris pertama `CHANGELOG`.
  - Rasmi == APP_VERSION (sudah terbit) → naikkan (1.8 → 1.9): `APP_VERSION`, baris baru `CHANGELOG`,
    `VERSION` dalam `sw.js`, `?v=` dan `VER x.y` dalam `index.html`, jadual versi dalam `README.md`.
- Baris pertama `CHANGELOG` = pengumuman automatik kepada pengguna (bahasa mudah, `{ en, ms, ar }`).
  **Pengumuman hanya untuk perkara yang pengguna nampak atau guna.** Apa-apa berkaitan admin
  (OSC Admin, Panel Admin, terbit, draf, password, token, AI, sejarah) TIDAK masuk pengumuman;
  letak dalam elemen ke-4 (nota khas admin, hanya dipaparkan dalam OSC Admin).
  Jika satu versi hanya ada perubahan admin, elemen ke-3 boleh kosong (`[]`): tiada pengumuman dibuat.

## Ujian
- Uji dengan Playwright (Chromium sedia ada) + mock `api.github.com`. Server: `python3 -m http.server` di root,
  atau di `/home/user` supaya laluan sama seperti `/OneStopCenter/` dan `/OneStopCenter/preview/`.
- Semak: tiada ralat konsol, halaman Utama muat satu skrin, PWA boleh dipasang.

## Commit
- Mesej commit ke `main` dalam Bahasa Melayu mudah (ia dipaparkan dalam tab **Sejarah** sebagai "AI").
- Mesej yang dimulakan "Kemas kini One Stop Center (", "Terbit versi", "Setup admin", "Tukar password",
  "Tukar token" dikhaskan untuk tindakan admin dalam app.

## Butang Tanya AI
`AI_URL` dalam `app.js` menunjuk ke sesi Claude Code ini. Kemas kini jika sesi bertukar.
