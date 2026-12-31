/* ==========================================================
   One Stop Center – Sekolah Tinta
   Static web app. Data lives in data/links.json in the GitHub
   repo. Admin edits are saved straight to GitHub using a token
   that is encrypted with the admin password (data/config.json).
   ========================================================== */
'use strict';

/* ---------------- Version ----------------
   Versi hanya naik SELEPAS versi semasa diterbitkan kepada umum.
   Selagi versi semasa belum diterbitkan, perubahan baru ditambah ke baris
   pertama CHANGELOG (versi sama). Bila sudah diterbitkan dan ada perubahan baru,
   naikkan APP_VERSION (1.8 -> 1.9), tambah baris baru di atas CHANGELOG, dan
   samakan VERSION dalam sw.js + ?v= dalam index.html.
   Baris pertama CHANGELOG = pengumuman automatik di loceng (bahasa mudah).
   Elemen ke-3 = HANYA perkara yang pengguna nampak/guna (tiada apa-apa tentang admin).
   Elemen ke-4 (pilihan) = nota khas admin, hanya dipaparkan dalam OSC Admin. */
const APP_VERSION = '3.1';
const PREVIEW = !!window.OSC_PREVIEW;
const LOGO = PREVIEW ? 'assets/icon-admin-512-t.png' : 'assets/logo.png'; // OSC Admin shows its own ADMIN logo
/* "Tanya AI" in OSC Admin opens the Claude Code session that builds this app,
   so every request is recorded in one place. Update this if the session changes. */
const AI_URL = 'https://claude.ai/code/session_01UFgzta7WBC7CW2XABZizmR'; // admin preview app at /preview/ (set in preview/index.html)
/* Storage keys for "installed" are kept apart, so the official app and the admin app don't mix up. */
const KEY_INSTALLED = PREVIEW ? 'osc.pv.installed' : 'osc.installed';
const KEY_LATER = PREVIEW ? 'osc.pv.installLater' : 'osc.installLater';
const CHANGELOG = [
  ['3.1', '2026-12-31', [
    { en: 'A pop-up now tells you when a new link or document is added', ms: 'Kini ada pop-up bila pautan atau dokumen baharu ditambah', ar: 'نافذة منبثقة تخبرك عند إضافة رابط أو مستند جديد' }
  ], []],
  ['3.0', '2026-12-31', [
    { en: 'Cleaner app icon with a transparent background (reinstall the app to see it)', ms: 'Ikon app lebih kemas dengan latar lutsinar (pasang semula app untuk melihatnya)', ar: 'أيقونة تطبيق أوضح بخلفية شفافة (أعد تثبيت التطبيق لرؤيتها)' }
  ], []],
  ['2.9', '2026-12-30', [], [
    'Selepas Terbitkan ke umum, ayat WhatsApp disiapkan (pautan / dokumen / pengumuman baharu). Butang juga ada di tab Pautan'
  ]],
  ['2.8', '2026-12-30', [
    { en: 'Phone notifications: get alerted when there is a new link or announcement (Settings → Notifications)', ms: 'Notifikasi telefon: dapat makluman bila ada pautan atau pengumuman baharu (Tetapan → Notifikasi)', ar: 'إشعارات الهاتف: تنبيه عند وجود رابط أو إعلان جديد (الإعدادات ← الإشعارات)' }
  ], [
    'Aktifkan dahulu: pasang skrip apps-script/Notifikasi.gs, tampal URL Web app di tab Sekolah, Simpan Data, Terbitkan ke umum'
  ]],
  ['2.7', '2026-12-30', [], [
    'Panel Admin → Pautan: butang "Muat naik dokumen PDF" (maksimum 20 MB). Dokumen keluar kepada cikgu selepas Terbitkan ke umum'
  ]],
  ['2.6', '2026-12-28', [
    { en: 'Pull down from the top of the screen to refresh and get the latest links', ms: 'Tarik skrin ke bawah dari atas untuk refresh dan dapatkan pautan terkini', ar: 'اسحب الشاشة إلى الأسفل من الأعلى للتحديث والحصول على أحدث الروابط' }
  ], []],
  ['2.5', '2026-12-24', [
    { en: 'Websites page: Main links now sit in one folder (tap the arrow to open), other links are listed below', ms: 'Halaman Laman: Pautan Utama kini dalam satu folder (tekan anak panah untuk buka), pautan lain disenaraikan di bawahnya', ar: 'صفحة المواقع: الروابط الرئيسية الآن في مجلد واحد (اضغط السهم لفتحه) والروابط الأخرى أسفله' },
    { en: 'Smoother animations, page transitions and cleaner lettering', ms: 'Animasi dan peralihan halaman lebih lancar, tulisan lebih kemas', ar: 'حركات وانتقالات أكثر سلاسة وخطوط أوضح' }
  ], [
    'Tambah dokumen / pautan biasa: biarkan "Pautan Utama" tidak ditanda, ia hanya muncul dalam tab Laman'
  ]],
  ['2.4', '2026-12-13', [
    { en: 'New introduction video: see how one box can hold many links (e.g. Sport Day)', ms: 'Video pengenalan baharu: lihat satu kotak boleh ada banyak pautan (contoh Sport Day)', ar: 'فيديو تعريفي جديد: مربع واحد يمكن أن يحتوي على روابط متعددة (مثل يوم الرياضة)' }
  ], []],
  ['2.3', '2026-12-11', [], [
    'Panel Admin → Pautan: butang 👁 untuk sembunyikan atau tunjuk semula pautan. Berlaku terus kepada cikgu (~1 minit) tanpa Terbitkan ke umum; pautan baru masih perlu diterbitkan',
    'Tab Sejarah: sembunyi / tunjuk pautan direkod sebagai tindakan Admin'
  ]],
  ['2.2', '2026-12-10', [
    { en: 'One box, many links: e.g. tap Sport Day to see Registration, Schedule and more', ms: 'Satu kotak, banyak pautan: contoh tekan Sport Day untuk lihat Pendaftaran, Jadual dan lain-lain', ar: 'صندوق واحد وروابط متعددة: مثلًا اضغط يوم الرياضة لترى التسجيل والجدول وغيرها' },
    { en: 'Cleaner cards and lists: category labels removed', ms: 'Kad dan senarai lebih kemas: label kategori dibuang', ar: 'بطاقات وقوائم أنظف: أُزيلت تسميات الفئات' },
    { en: 'A warm welcome for new users: a short introduction video, then choose your language', ms: 'Sambutan untuk pengguna baru: video pengenalan ringkas, kemudian pilih bahasa', ar: 'ترحيب بالمستخدمين الجدد: فيديو تعريفي قصير ثم اختيار اللغة' }
  ], [
    'Panel Admin → Pautan: satu kotak boleh ada banyak pautan (Tambah pautan); jika satu sahaja, kotak terus membuka pautan itu',
    'Panel Admin: butang Keluar ditukar jadi Tutup (password kekal diingati di telefon ini); Log keluar kini di tab Keselamatan',
    'One Stop Center hanya untuk guru: medan Kategori disembunyikan dalam borang pautan (data asal disimpan)',
    'Panel Admin → Pengguna Baru: susun paparan untuk pengguna baru (Video, Pilih bahasa, Mesej); tambah, susun, edit, padam dan cuba',
    'Pautan uji: tambah ?mula di hujung alamat untuk lihat paparan pengguna baru'
  ]],
  ['2.1', '2026-12-10', [
    { en: 'Important announcements now pop up when you open the app: read it, then tap OK', ms: 'Pengumuman penting kini terpapar sebaik app dibuka: baca, kemudian tekan OK', ar: 'تظهر الإعلانات المهمة الآن عند فتح التطبيق: اقرأها ثم اضغط حسنًا' },
    { en: 'What is new in each update is shown as soon as the app opens', ms: 'Apa yang baru dalam setiap kemas kini dipaparkan sebaik app dibuka', ar: 'يُعرض ما الجديد في كل تحديث فور فتح التطبيق' },
    { en: 'Announcements can now include a video', ms: 'Pengumuman kini boleh mengandungi video', ar: 'يمكن أن تتضمن الإعلانات الآن فيديو' }
  ], [
    'Panel Admin → Pengumuman: pilih cara paparan (Pop-up atau Loceng sahaja)',
    'Panel Admin → Pengumuman: muat naik video (MP4, maks. 25 MB); pengumuman video hanya keluar sebagai pop-up',
    'Tab Sejarah: muat naik video direkod sebagai tindakan Admin'
  ]],
  ['2.0', '2026-12-08', [
    { en: 'Quick Access now follows your exact order (Arrange), including wide cards', ms: 'Akses Pantas kini ikut susunan anda sepenuhnya (Susun), termasuk kad lebar', ar: 'الوصول السريع يتبع ترتيبك تمامًا (ترتيب)، بما في ذلك البطاقات العريضة' },
    { en: 'Feels like a real app: no accidental zooming, and the Home page stays still', ms: 'Rasa macam app sebenar: tidak ter-zoom, dan halaman Utama kekal tetap', ar: 'إحساس تطبيق حقيقي: لا تكبير عرضي، والصفحة الرئيسية ثابتة' },
    { en: 'New introduction video: meet One Stop Center (Settings → Introduction video)', ms: 'Video pengenalan baharu: kenali One Stop Center (Tetapan → Video pengenalan)', ar: 'فيديو تعريفي جديد بـ One Stop Center (الإعدادات ← فيديو تعريفي)' },
  ], [
    'Panel Admin → Pautan: pilih bentuk kad di halaman Utama (Petak, Lebar atau Auto), dengan peta kecil rupa Akses Pantas',
    'Label "Pilihan" kini hanya tanda pada kad lebar; bentuk kad ditetapkan berasingan'
  ]],
  ['1.9', '2026-12-08', [
    { en: 'Now in English, with Bahasa Melayu and Arabic (Settings → Language)', ms: 'Kini dalam English, dengan pilihan Bahasa Melayu dan Arab (Tetapan → Bahasa)', ar: 'التطبيق الآن بالإنجليزية مع الملايوية والعربية (الإعدادات ← اللغة)' },
    { en: 'A smoother, more premium look with new animations', ms: 'Paparan lebih premium dengan animasi baru yang licin', ar: 'مظهر أكثر فخامة مع حركات انسيابية جديدة' }
  ]],
  ['1.8', '2026-12-08', [
    { en: 'Automatic 🔔 announcement whenever the app is updated', ms: 'Pengumuman automatik di loceng 🔔 setiap kali app dikemas kini', ar: 'إعلان تلقائي 🔔 عند كل تحديث للتطبيق' },
    { en: 'New address: onestopcenter.sekolahtinta.my', ms: 'Alamat baru: onestopcenter.sekolahtinta.my', ar: 'العنوان الجديد: onestopcenter.sekolahtinta.my' }
  ], [
    'Menu Tetapan app rasmi lebih ringkas (Akses Admin dibuang)',
    'Butang "Tanya AI" dalam OSC Admin untuk minta perubahan terus kepada Claude',
    'Tab "Sejarah" dalam Panel Admin: senarai semua perubahan yang pernah dibuat',
    'Butang "Terbitkan ke umum" dalam OSC Admin',
    'OSC Admin kini di alamat sendiri (onestopcenter.admin.sekolahtinta.my), boleh dipasang bersama app rasmi',
    'Menu Akses Admin dibuang dari app rasmi; semua urusan admin dalam OSC Admin',
    'OSC Admin ingat password di telefon ini: masukkan sekali sahaja',
    'Semua perubahan (pautan, logo, pengumuman, info sekolah) disimpan sebagai draf dalam OSC Admin dan hanya keluar kepada umum selepas Terbitkan ke umum'
  ]],
  ['1.7', '2026-12-07', { en: "Version number on the splash, Settings & About, plus a \"What's new\" list", ms: "Nombor versi di splash, Tetapan & About, serta senarai \"Apa yang baru\"", ar: "رقم الإصدار في شاشة البداية والإعدادات وحول، مع قائمة \"ما الجديد\"" }],
  ['1.6', '2026-12-07', { en: "Links now show their own logos", ms: "Pautan kini dipaparkan dengan logo masing-masing", ar: "تظهر الروابط الآن بشعاراتها الخاصة" }],
  ['1.5', '2026-12-07', { en: "Android: the Install App button appears as soon as Chrome is ready", ms: "Android: butang Pasang App terus keluar, tunggu Chrome sedia", ar: "أندرويد: يظهر زر التثبيت فور جاهزية Chrome" }],
  ['1.4', '2026-12-07', { en: "Phones always get the latest version (no old cache)", ms: "Telefon sentiasa ambil versi terbaru (tiada cache lama)", ar: "الهواتف تحصل دائماً على أحدث إصدار" }],
  ['1.3', '2026-12-07', { en: "\"Install App\" screen when the app is not installed yet", ms: "Skrin \"Pasang App\" bila app belum dipasang", ar: "شاشة \"تثبيت التطبيق\" عندما لا يكون مثبتاً" }],
  ['1.2', '2026-12-06', { en: "New splash screen in royal blue", ms: "Splash screen baru, gaya biru diraja", ar: "شاشة بداية جديدة باللون الأزرق الملكي" }],
  ['1.1', '2026-12-06', { en: "Smaller sizes, Home fits one screen, full link names", ms: "Saiz lebih kecil, halaman Utama muat satu skrin, nama pautan penuh", ar: "أحجام أصغر، الرئيسية في شاشة واحدة، أسماء الروابط كاملة" }],
  ['1.0', '2026-12-04', { en: "First version: links, favorites and settings", ms: "Versi pertama: pautan, kegemaran dan tetapan", ar: "الإصدار الأول: الروابط والمفضلة والإعدادات" }]
];

/* ---------------- Icons (Lucide-style, 24x24 strokes) ---------------- */
const ICONS = {
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 19A2 2 0 0 0 6.3 22h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7 15h10"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2z"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  video: '<path d="m22 8-6 4 6 4V8z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  sparkle: '<path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9z"/><path d="M19 3v4M21 5h-4"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  bus: '<path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
  graduation: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  chart: '<path d="M12 20V10M18 20V4M6 20v-4"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
  smartphone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
  loader: '<path d="M21 12a9 9 0 1 1-6.22-8.56"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  heartpulse: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  form: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'
};
/* Icons the admin can choose from for a link */
const PICK_ICONS = ['globe', 'calendar', 'users', 'logout', 'flask', 'book', 'award', 'trophy', 'clipboard', 'form', 'file', 'folder',
  'image', 'video', 'mail', 'phone', 'megaphone', 'graduation', 'chart', 'bus', 'utensils', 'heartpulse', 'wallet', 'music',
  'shield', 'heart', 'star', 'link', 'home', 'smartphone'];
const COLORS = ['blue', 'sky', 'navy', 'violet', 'pink', 'rose', 'orange', 'amber', 'gold', 'green', 'teal', 'slate'];
const ACCENTS = { blue: '#1f6fe0', navy: '#1e3a8a', violet: '#6d4ce6', teal: '#0d8f86', rose: '#d8345f', orange: '#e0700f' };
const DEFAULT_CATS = ['SCHOOL', 'STAFF', 'STUDENT', 'PARENT'];

function icon(name, cls = '') {
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.link}</svg>`;
}

/* A link shows its uploaded logo if it has one, otherwise its icon. */
const safeImg = (src) => /^data:image\/(png|webp|jpeg|gif);base64,[a-z0-9+/=]+$/i.test(String(src || '')) ? src : '';
function linkIcon(l) {
  const img = safeImg(l.image);
  return img ? `<img class="li-img" src="${img}" alt="">` : icon(l.icon);
}
const iconCls = (l) => (safeImg(l.image) ? ' has-img' : '');

/* ---------------- Translations ---------------- */
const STR = {
  en: {
    home: 'Home', websites: 'Websites', favorites: 'Favorites', settings: 'Settings',
    searchPh: 'Search school websites, forms, portals…', mainLinks: 'Main links', otherLinks: 'Other links', quick: 'Quick Access', viewAll: 'View All', featured: 'Featured',
    arrange: 'Arrange', done: 'Done', results: 'Results', noResults: 'No results', noResultsSub: 'Try another keyword.',
    allWebsites: 'All school websites, forms & portals', all: 'All',
    favEmpty: 'No favorites yet', favEmptySub: 'Tap the ☆ star on any website to save it here.', favSub: 'Your saved websites',
    customize: 'Customize your experience', prefs: 'Preferences', info: 'Information', administrator: 'Administrator',
    appearance: 'Appearance', appearanceSub: 'Light/dark mode & theme accent color',
    notifications: 'Notifications', notificationsSub: 'Manage local alert preferences',
    language: 'Language', resetOrder: 'Reset Quick Access Order', resetOrderSub: 'Restore the default school order.',
    help: 'Help & Support', helpSub: 'FAQs & school office contact', about: 'About One Stop Center', aboutSub: 'One Stop Center directory portal',
    install: 'Install App', installSub: 'Add to your phone Home Screen',
    admin: 'Admin Access', adminSub: 'Management login for school administrators',
    theme: 'Theme', light: 'Light', dark: 'Dark', system: 'Auto', accent: 'Accent color',
    newLinkTag: 'New link', newLinksTitle: 'New in One Stop Center 🎉', pushTitle: 'Phone notifications', pushSub: 'Be alerted when there is a new link or announcement', pushAsk: 'Turn on notifications?', pushOn: 'Allow notifications', pushLater: 'Not now', pushOk: 'Notifications are on', pushBlocked: 'Notifications are blocked. Allow them in your phone settings.', showBadge: 'Show announcement badge', showBadgeSub: 'Show a dot on the bell when there is a new announcement',
    announcements: 'Announcements', noAnn: 'No announcements yet.',
    resetDone: 'Quick Access order restored', noLink: 'This link has not been set by the admin yet.',
    favAdded: 'Added to favorites', favRemoved: 'Removed from favorites',
    contact: 'School office contact', faq: 'Frequently asked questions', officeHours: 'Office hours', phone: 'Phone', email: 'Email',
    installHow: 'How to install',
    installAndroid: 'Android (Chrome): tap the ⋮ menu → "Add to Home screen" / "Install app".',
    installIos: 'iPhone (Safari): tap the Share button → "Add to Home Screen".',
    version: 'Version', aboutText: 'One Stop Center gathers every official Sekolah Tinta website, form and portal in one place, so teachers, students and parents can find what they need quickly.',
    installTitle: 'Install One Stop Center', installTitleAdmin: 'Install OSC Admin (preview)', installNow: 'Install App', continueWeb: 'Continue to website',
    alreadyInstalled: 'I have installed it', installed: 'Installed! Open it from your Home Screen.',
    benefit1: 'Open straight from your phone Home Screen', benefit2: 'Faster, full screen like a normal app', benefit3: 'Works even with a weak connection',
    iosStep1: 'In Safari, tap the Share button {share} at the bottom.', iosOther1: 'Tap the Share button {share} (top or bottom of the browser).',
    iosStep2: 'Scroll and choose <b>"Add to Home Screen"</b>.', iosStep3: 'Tap <b>"Add"</b> at the top right.',
    andStep1: 'Tap the menu <b>⋮</b> at the top right of the browser.', andStep2: 'Choose <b>"Install app"</b>. (Not "Add to Home screen", that is only a Chrome shortcut.)', andStep3: 'Tap <b>"Install"</b> to confirm.',
    inapp1: 'This page is open inside another app (e.g. WhatsApp).', inapp2: 'Tap <b>⋮</b> and choose <b>"Open in Chrome"</b> (iPhone: <b>"Open in Safari"</b>), or copy the link below.', inapp3: 'Then follow the install steps in that browser.',
    deskStep1: 'Click the install icon in the address bar, or the browser menu.', deskStep2: 'Choose <b>"Install One Stop Center"</b>.',
    preparing: 'Preparing…', preparingSub: 'Chrome is getting the app ready. Tap the screen and wait a moment, the button will change to "Install App".',
    readySub: 'Ready! Tap the button above to install.', slowSub: 'Still not ready? Use the manual steps below.', notReady: 'Not ready yet. Please wait a few more seconds.',
    nLinks: '{n} links', popOk: 'OK', popNext: 'Next', annOne: 'Announcement', skip: 'Skip', getStarted: 'Get started', chooseLang: 'Choose your language', chooseLangSub: 'You can change it later in Settings.',
    introVideo: 'Introduction video', introVideoSub: 'Meet One Stop Center (1 min)',
    introTitle: 'Meet One Stop Center 🎉', tapSound: 'Tap for sound', watchAgain: 'Watch again',
    copyLink: 'Copy link', linkCopied: 'Link copied. Paste it in Chrome or Safari.',
    whatsNew: "What's new", updatedTo: 'Updated to version', verAnnTitle: 'Version', appUpdate: 'App update', newLabel: 'NEW',
    close: 'Close'
  },
  ms: {
    home: 'Utama', websites: 'Laman', favorites: 'Kegemaran', settings: 'Tetapan',
    searchPh: 'Cari laman web sekolah, borang, portal…', mainLinks: 'Pautan Utama', otherLinks: 'Pautan Lain', quick: 'Akses Pantas', viewAll: 'Lihat Semua', featured: 'Pilihan',
    arrange: 'Susun', done: 'Siap', results: 'Hasil carian', noResults: 'Tiada hasil', noResultsSub: 'Cuba kata kunci lain.',
    allWebsites: 'Semua laman web, borang & portal sekolah', all: 'Semua',
    favEmpty: 'Belum ada kegemaran', favEmptySub: 'Tekan bintang ☆ pada mana-mana laman untuk simpan di sini.', favSub: 'Laman yang anda simpan',
    customize: 'Sesuaikan pengalaman anda', prefs: 'Pilihan', info: 'Maklumat', administrator: 'Pentadbir',
    appearance: 'Paparan', appearanceSub: 'Mod cerah/gelap & warna tema',
    notifications: 'Notifikasi', notificationsSub: 'Urus tetapan makluman',
    language: 'Bahasa', resetOrder: 'Set Semula Susunan', resetOrderSub: 'Kembali kepada susunan asal sekolah.',
    help: 'Bantuan & Sokongan', helpSub: 'Soalan lazim & hubungi pejabat sekolah', about: 'Tentang One Stop Center', aboutSub: 'Portal direktori One Stop Center',
    install: 'Pasang App', installSub: 'Tambah ke Skrin Utama telefon',
    admin: 'Akses Admin', adminSub: 'Log masuk pengurusan untuk pentadbir sekolah',
    theme: 'Tema', light: 'Cerah', dark: 'Gelap', system: 'Auto', accent: 'Warna tema',
    newLinkTag: 'Pautan baharu', newLinksTitle: 'Ada yang baharu 🎉', pushTitle: 'Notifikasi telefon', pushSub: 'Dapat makluman bila ada pautan atau pengumuman baharu', pushAsk: 'Pasang notifikasi?', pushOn: 'Benarkan notifikasi', pushLater: 'Bukan sekarang', pushOk: 'Notifikasi sudah dipasang', pushBlocked: 'Notifikasi disekat. Benarkan dalam tetapan telefon.', showBadge: 'Tunjuk tanda pengumuman', showBadgeSub: 'Tunjuk titik pada loceng bila ada pengumuman baru',
    announcements: 'Pengumuman', noAnn: 'Tiada pengumuman buat masa ini.',
    resetDone: 'Susunan Akses Pantas dikembalikan', noLink: 'Pautan ini belum ditetapkan oleh admin.',
    favAdded: 'Ditambah ke kegemaran', favRemoved: 'Dibuang dari kegemaran',
    contact: 'Hubungi pejabat sekolah', faq: 'Soalan lazim', officeHours: 'Waktu pejabat', phone: 'Telefon', email: 'E-mel',
    installHow: 'Cara pasang',
    installAndroid: 'Android (Chrome): tekan menu ⋮ → "Add to Home screen" / "Install app".',
    installIos: 'iPhone (Safari): tekan butang Share → "Add to Home Screen".',
    version: 'Versi', aboutText: 'One Stop Center menghimpunkan semua laman web, borang dan portal rasmi Sekolah Tinta di satu tempat, supaya guru, murid dan ibu bapa boleh mencari apa yang diperlukan dengan pantas.',
    installTitle: 'Pasang One Stop Center', installTitleAdmin: 'Pasang OSC Admin (preview)', installNow: 'Pasang App', continueWeb: 'Teruskan ke laman web',
    alreadyInstalled: 'Saya sudah pasang', installed: 'Berjaya dipasang! Buka dari Skrin Utama telefon.',
    benefit1: 'Buka terus dari Skrin Utama telefon', benefit2: 'Lebih pantas, skrin penuh macam app biasa', benefit3: 'Tetap boleh dibuka walaupun internet lemah',
    iosStep1: 'Di Safari, tekan butang Share {share} di bawah.', iosOther1: 'Tekan butang Share {share} (di atas atau bawah browser).',
    iosStep2: 'Scroll dan pilih <b>"Add to Home Screen"</b>.', iosStep3: 'Tekan <b>"Add"</b> di kanan atas.',
    andStep1: 'Tekan menu <b>⋮</b> di kanan atas browser.', andStep2: 'Pilih <b>"Install app"</b> / <b>"Pasang apl"</b>. (Bukan "Add to Home screen", itu hanya shortcut Chrome.)', andStep3: 'Tekan <b>"Install"</b> untuk sahkan.',
    inapp1: 'Laman ini dibuka di dalam app lain (cth. WhatsApp).', inapp2: 'Tekan <b>⋮</b> dan pilih <b>"Open in Chrome"</b> (iPhone: <b>"Open in Safari"</b>), atau salin link di bawah.', inapp3: 'Kemudian ikut langkah pasang di browser tersebut.',
    deskStep1: 'Klik ikon pasang di bar alamat, atau menu browser.', deskStep2: 'Pilih <b>"Install One Stop Center"</b>.',
    preparing: 'Menyediakan…', preparingSub: 'Chrome sedang menyediakan app. Sentuh skrin dan tunggu sebentar, butang akan bertukar jadi "Pasang App".',
    readySub: 'Sedia! Tekan butang di atas untuk pasang.', slowSub: 'Masih belum sedia? Guna cara manual di bawah.', notReady: 'Belum sedia. Sila tunggu beberapa saat lagi.',
    nLinks: '{n} pautan', popOk: 'OK', popNext: 'Seterusnya', annOne: 'Pengumuman', skip: 'Langkau', getStarted: 'Mula', chooseLang: 'Pilih bahasa anda', chooseLangSub: 'Boleh ditukar kemudian di Tetapan.',
    introVideo: 'Video pengenalan', introVideoSub: 'Kenali One Stop Center (1 minit)',
    introTitle: 'Kenali One Stop Center 🎉', tapSound: 'Tekan untuk bunyi', watchAgain: 'Tonton semula',
    copyLink: 'Salin link', linkCopied: 'Link disalin. Paste di Chrome atau Safari.',
    whatsNew: 'Apa yang baru', updatedTo: 'Dikemas kini ke versi', verAnnTitle: 'One Stop Center kini versi', appUpdate: 'Kemas kini app', newLabel: 'BARU',
    close: 'Tutup'
  },
  ar: {
    home: 'الرئيسية', websites: 'المواقع', favorites: 'المفضلة', settings: 'الإعدادات',
    searchPh: 'ابحث في مواقع المدرسة والنماذج والبوابات…', mainLinks: 'الروابط الرئيسية', otherLinks: 'روابط أخرى', quick: 'وصول سريع', viewAll: 'عرض الكل', featured: 'مميز',
    arrange: 'ترتيب', done: 'تم', results: 'النتائج', noResults: 'لا توجد نتائج', noResultsSub: 'جرّب كلمة بحث أخرى.',
    allWebsites: 'جميع مواقع المدرسة والنماذج والبوابات', all: 'الكل',
    favEmpty: 'لا توجد مفضلة بعد', favEmptySub: 'اضغط على النجمة ☆ في أي موقع لحفظه هنا.', favSub: 'المواقع التي حفظتها',
    customize: 'خصّص تجربتك', prefs: 'التفضيلات', info: 'معلومات', administrator: 'المسؤول',
    appearance: 'المظهر', appearanceSub: 'الوضع الفاتح/الداكن ولون السمة',
    notifications: 'الإشعارات', notificationsSub: 'إدارة تنبيهات الجهاز',
    language: 'اللغة', resetOrder: 'إعادة ترتيب الوصول السريع', resetOrderSub: 'استعادة الترتيب الافتراضي للمدرسة.',
    help: 'المساعدة والدعم', helpSub: 'الأسئلة الشائعة والتواصل مع مكتب المدرسة', about: 'حول One Stop Center', aboutSub: 'بوابة دليل One Stop Center',
    install: 'تثبيت التطبيق', installSub: 'أضِفه إلى الشاشة الرئيسية لهاتفك',
    admin: 'دخول المسؤول', adminSub: 'تسجيل دخول الإدارة لمسؤولي المدرسة',
    theme: 'السمة', light: 'فاتح', dark: 'داكن', system: 'تلقائي', accent: 'لون السمة',
    newLinkTag: 'رابط جديد', newLinksTitle: 'جديد في One Stop Center 🎉', pushTitle: 'إشعارات الهاتف', pushSub: 'تنبيه عند وجود رابط أو إعلان جديد', pushAsk: 'تفعيل الإشعارات؟', pushOn: 'السماح بالإشعارات', pushLater: 'ليس الآن', pushOk: 'تم تفعيل الإشعارات', pushBlocked: 'الإشعارات محظورة. اسمح بها من إعدادات الهاتف.', showBadge: 'إظهار علامة الإعلانات', showBadgeSub: 'إظهار نقطة على الجرس عند وجود إعلان جديد',
    announcements: 'الإعلانات', noAnn: 'لا توجد إعلانات حالياً.',
    resetDone: 'تمت استعادة ترتيب الوصول السريع', noLink: 'لم يقم المسؤول بتعيين هذا الرابط بعد.',
    favAdded: 'أُضيف إلى المفضلة', favRemoved: 'أُزيل من المفضلة',
    contact: 'التواصل مع مكتب المدرسة', faq: 'الأسئلة الشائعة', officeHours: 'ساعات العمل', phone: 'الهاتف', email: 'البريد الإلكتروني',
    installHow: 'طريقة التثبيت',
    installAndroid: 'أندرويد (Chrome): اضغط على القائمة ⋮ ← "Install app".',
    installIos: 'آيفون (Safari): اضغط زر المشاركة ← "Add to Home Screen".',
    version: 'الإصدار', aboutText: 'يجمع One Stop Center جميع المواقع والنماذج والبوابات الرسمية لمدرسة تينتا في مكان واحد، ليجد المعلمون والطلاب وأولياء الأمور ما يحتاجونه بسرعة.',
    installTitle: 'تثبيت One Stop Center', installTitleAdmin: 'تثبيت OSC Admin (معاينة)', installNow: 'تثبيت التطبيق', continueWeb: 'المتابعة إلى الموقع',
    alreadyInstalled: 'لقد قمت بالتثبيت', installed: 'تم التثبيت! افتحه من الشاشة الرئيسية.',
    benefit1: 'افتحه مباشرة من الشاشة الرئيسية لهاتفك', benefit2: 'أسرع، بشاشة كاملة مثل أي تطبيق', benefit3: 'يعمل حتى مع اتصال ضعيف',
    iosStep1: 'في Safari، اضغط زر المشاركة {share} في الأسفل.', iosOther1: 'اضغط زر المشاركة {share} (أعلى أو أسفل المتصفح).',
    iosStep2: 'مرّر واختر <b>"Add to Home Screen"</b>.', iosStep3: 'اضغط <b>"Add"</b> في الأعلى.',
    andStep1: 'اضغط القائمة <b>⋮</b> أعلى المتصفح.', andStep2: 'اختر <b>"Install app"</b>. (وليس "Add to Home screen"، فهو مجرد اختصار.)', andStep3: 'اضغط <b>"Install"</b> للتأكيد.',
    inapp1: 'هذه الصفحة مفتوحة داخل تطبيق آخر (مثل واتساب).', inapp2: 'اضغط <b>⋮</b> واختر <b>"Open in Chrome"</b> (آيفون: <b>"Open in Safari"</b>)، أو انسخ الرابط أدناه.', inapp3: 'ثم اتبع خطوات التثبيت في ذلك المتصفح.',
    deskStep1: 'انقر أيقونة التثبيت في شريط العنوان أو قائمة المتصفح.', deskStep2: 'اختر <b>"Install One Stop Center"</b>.',
    preparing: 'جارٍ التحضير…', preparingSub: 'يقوم Chrome بتجهيز التطبيق. المس الشاشة وانتظر قليلاً، وسيتحول الزر إلى "تثبيت التطبيق".',
    readySub: 'جاهز! اضغط الزر أعلاه للتثبيت.', slowSub: 'لم يجهز بعد؟ استخدم الخطوات اليدوية أدناه.', notReady: 'لم يجهز بعد. يرجى الانتظار بضع ثوانٍ.',
    nLinks: '{n} روابط', popOk: 'حسنًا', popNext: 'التالي', annOne: 'إعلان', skip: 'تخطي', getStarted: 'ابدأ', chooseLang: 'اختر لغتك', chooseLangSub: 'يمكنك تغييرها لاحقًا من الإعدادات.',
    introVideo: 'فيديو تعريفي', introVideoSub: 'تعرّف على One Stop Center (دقيقة واحدة)',
    introTitle: 'تعرّف على One Stop Center 🎉', tapSound: 'اضغط لتشغيل الصوت', watchAgain: 'شاهد مرة أخرى',
    copyLink: 'نسخ الرابط', linkCopied: 'تم نسخ الرابط. الصقه في Chrome أو Safari.',
    whatsNew: 'ما الجديد', updatedTo: 'تم التحديث إلى الإصدار', verAnnTitle: 'One Stop Center الإصدار', appUpdate: 'تحديث التطبيق', newLabel: 'جديد',
    close: 'إغلاق'
  }
};
const LANGS = { en: 'English', ms: 'Bahasa Melayu', ar: 'العربية' };
const LOCALE = { en: 'en-GB', ms: 'ms-MY', ar: 'ar-u-nu-latn' };
const t = (k) => (STR[S.prefs.lang] || STR.en)[k] || STR.en[k] || k;

const FAQ = {
  en: [
    ['How do I add this app to my phone?', 'Open Settings → Install App and follow the steps. It will appear on your Home Screen like a normal app.'],
    ['A link is wrong or not working. Who do I tell?', 'Please contact the school office or the One Stop Center admin. The admin can fix links straight from the app.'],
    ['Can I change the order of Quick Access?', 'Yes. On the Home page tap "Arrange" next to Quick Access. Your order is saved on this device only. Use "Reset Quick Access Order" in Settings to restore it.'],
    ['Are my favorites shared with others?', 'No. Favorites, theme and language are saved only on your own device.']
  ],
  ms: [
    ['Bagaimana nak tambah app ini ke telefon?', 'Buka Tetapan → Pasang App dan ikut langkahnya. Ia akan muncul di Skrin Utama seperti app biasa.'],
    ['Ada pautan salah atau tidak berfungsi. Siapa perlu saya maklumkan?', 'Sila hubungi pejabat sekolah atau admin One Stop Center. Admin boleh membetulkan pautan terus dari app.'],
    ['Boleh saya ubah susunan Akses Pantas?', 'Boleh. Di halaman Utama tekan "Susun" di sebelah Akses Pantas. Susunan disimpan di peranti anda sahaja. Guna "Set Semula Susunan" di Tetapan untuk kembalikan.'],
    ['Adakah kegemaran saya dikongsi dengan orang lain?', 'Tidak. Kegemaran, tema dan bahasa hanya disimpan di peranti anda sendiri.']
  ],
  ar: [
    ['كيف أضيف هذا التطبيق إلى هاتفي؟', 'افتح الإعدادات ← تثبيت التطبيق واتبع الخطوات. سيظهر على الشاشة الرئيسية مثل أي تطبيق.'],
    ['هناك رابط خاطئ أو لا يعمل. لمن أبلّغ؟', 'يرجى التواصل مع مكتب المدرسة أو مسؤول One Stop Center، ويمكن للمسؤول إصلاح الروابط مباشرة.'],
    ['هل يمكنني تغيير ترتيب الوصول السريع؟', 'نعم. في الصفحة الرئيسية اضغط "ترتيب" بجانب الوصول السريع. يُحفظ الترتيب على جهازك فقط، ويمكن استعادته من الإعدادات.'],
    ['هل تتم مشاركة المفضلة مع الآخرين؟', 'لا. المفضلة والسمة واللغة تُحفظ على جهازك فقط.']
  ]
};

/* ---------------- Helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full/blocked */ } };
const clone = (o) => JSON.parse(JSON.stringify(o));
const uid = () => Math.random().toString(36).slice(2, 9);
const safeUrl = (u) => /^(https?:\/\/|mailto:|tel:)/i.test(String(u || '').trim()) ? String(u).trim() : '';
const today = () => new Date().toISOString().slice(0, 10);
function fmtDate(d) {
  if (!d) return '';
  const dt = new Date(d + 'T00:00:00');
  return isNaN(dt) ? d : dt.toLocaleDateString(LOCALE[S.prefs.lang] || 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
let toastTimer;
function toast(msg, ms = 2600) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

/* ---------------- State ---------------- */
const S = {
  data: { school: {}, announcements: [], links: [] },
  tab: 'home', query: '', wQuery: '', cat: 'ALL', arranging: false, mainOpen: false,
  prefs: Object.assign({ theme: 'light', accent: 'blue', lang: 'en', badge: true }, load('osc.prefs', {})),
  favs: load('osc.favs', []),
  order: load('osc.order', null),
  seenAnn: load('osc.seenAnn', ''),
  config: null,
  installEvt: null
};
const school = () => Object.assign({ name: 'Sekolah Tinta', appName: 'One Stop Center', tagline: 'Learn • Grow • Make a Difference' }, S.data.school || {});

function applyPrefs() {
  const root = document.documentElement;
  const th = S.prefs.theme === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : S.prefs.theme;
  root.dataset.theme = th;
  root.dataset.accent = S.prefs.accent;
  if (!STR[S.prefs.lang]) S.prefs.lang = 'en';
  root.lang = S.prefs.lang;
  root.dir = S.prefs.lang === 'ar' ? 'rtl' : 'ltr'; // Arabic reads right-to-left
  $('meta[name="theme-color"]').setAttribute('content', ACCENTS[S.prefs.accent] || ACCENTS.blue);
  save('osc.prefs', S.prefs);
}

/* ---------------- Data ---------------- */
async function loadData() {
  try {
    let r = PREVIEW ? await fetch('data/draft.json', { cache: 'no-store' }).catch(() => null) : null; // OSC Admin shows the draft
    if (!r || !r.ok) r = await fetch('data/links.json', { cache: 'no-store' });
    if (!r.ok) throw new Error(r.status);
    const before = load('osc.cache', null);
    S.data = normalize(await r.json());
    save('osc.cache', S.data);
    if (!PREVIEW) noteNewLinks(before);
  } catch {
    const c = load('osc.cache', null);
    if (c) S.data = normalize(c);
  }
}
async function loadConfig() {
  try {
    const r = await fetch('data/config.json', { cache: 'no-store' });
    if (r.ok) S.config = await r.json();
  } catch { /* offline */ }
  if (!S.config) S.config = { repo: guessRepo(), vault: null };
  return S.config;
}
function guessRepo() {
  // https://<owner>.github.io/<repo>/
  const owner = location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] : '';
  const name = new URL(document.baseURI).pathname.split('/').filter(Boolean)[0] || ''; // OSC Admin: <base href="/OneStopCenter/">
  return { owner, name, branch: 'main' };
}
/* New users (first visit on a phone) go through these screens before the Home page.
   The admin sets them in Panel Admin → Pengguna Baru. Types: video, language, message. */
const DEFAULT_ONB = { enabled: true, steps: [
  { id: 'onb-video', type: 'video', title: 'Kenali One Stop Center 🎉', body: '', video: 'assets/osc-intro-v2.mp4' },
  { id: 'onb-lang', type: 'language' }
] };
const ONB_TYPES = { video: ['video', 'Video'], language: ['globe', 'Pilih bahasa'], message: ['megaphone', 'Mesej'] };
function normalize(d) {
  d = d || {};
  d.school = d.school || {};
  d.announcements = Array.isArray(d.announcements) ? d.announcements : [];
  d.onboarding = d.onboarding && Array.isArray(d.onboarding.steps) ? d.onboarding : clone(DEFAULT_ONB);
  d.links = (Array.isArray(d.links) ? d.links : []).map((l) => Object.assign(
    { id: uid(), title: '', description: '', url: '', category: 'SCHOOL', icon: 'globe', image: '', color: 'blue', quickAccess: true, featured: false, main: false }, l));
  return d;
}
/* Links the admin has hidden are not shown to teachers anywhere (Home, Laman, Favourites, search). */
const visLinks = () => S.data.links.filter((l) => !l.hidden);
const linkById = (id) => visLinks().find((l) => l.id === id);
function quickLinks() {
  const q = visLinks().filter((l) => l.quickAccess);
  if (!S.order) return q;
  const pos = (l) => { const i = S.order.indexOf(l.id); return i < 0 ? 1000 + q.indexOf(l) : i; };
  return [...q].sort((a, b) => pos(a) - pos(b));
}
function matches(l, q) {
  q = q.trim().toLowerCase();
  if (!q) return true;
  return [l.title, l.description, l.category, l.url, ...linkItems(l).map((it) => it.title)].some((v) => String(v || '').toLowerCase().includes(q));
}
const categories = () => [...new Set(visLinks().map((l) => l.category).filter(Boolean))];
/* A changelog item is plain text (Malay) or { en, ms, ar } for the user's language. */
const changeItems = (c) => (Array.isArray(c) ? c : [c]).map((x) => (x && typeof x === 'object' ? x[S.prefs.lang] || x.en || x.ms : x));
/* The newest version is announced automatically, together with what's new. */
function versionAnnouncement() {
  const [v, d, items] = CHANGELOG[0];
  if (!changeItems(items).length) return null; // admin-only version: nothing to announce to users
  return { id: 'ver-' + v, system: true, date: d, title: `${t('verAnnTitle')} ${v} 🎉`,
    body: `${t('whatsNew')}:\n` + changeItems(items).map((x) => '• ' + x).join('\n') };
}
/* Admin chooses per announcement: 'popup' (shown after the splash screen, then kept in the bell)
   or 'bell' (bell only). Announcements with a video are pop-up only. */
// Intro video: the old file name (saved in admin data before v2.3) is mapped to the newer video
const INTRO = 'assets/osc-intro-v2.mp4', INTRO_JPG = 'assets/osc-intro-v2.jpg';
const isIntro = (v) => /^assets\/osc-intro(-v2)?\.mp4$/.test(String(v || ''));
const safeVideo = (v) => (isIntro(v) ? INTRO : /^media\/[\w.-]+\.(mp4|webm|mov)$/i.test(String(v || '')) ? String(v) : '');
/* New links since this phone last looked: announced in the app (pop-up, then kept in the bell). */
const KEY_KNOWN = 'osc.knownLinks', KEY_NEWLINKS = 'osc.newLinks';
function linkKeys(links) { // every visible box, plus every address inside it
  const out = new Map();
  (links || []).filter((l) => !l.hidden).forEach((l) => {
    out.set(l.id, l.title);
    linkItems(l).forEach((it) => out.set(`${l.id}|${it.url}`, `${it.title || l.title} (dalam ${l.title})`));
  });
  return out;
}
function noteNewLinks(before) {
  const now = linkKeys(S.data.links);
  // first time: compare with what this phone showed last time; a brand-new user gets no pop-up
  const known = load(KEY_KNOWN, null) || (before ? [...linkKeys(before.links).keys()] : [...now.keys()]);
  const fresh = [...now.keys()].filter((k) => !known.includes(k));
  save(KEY_KNOWN, [...new Set([...known, ...now.keys()])].slice(-600));
  if (!fresh.length) return;
  const names = fresh.filter((k) => !k.includes('|') || !fresh.includes(k.split('|')[0])).map((k) => now.get(k));
  const last = load(KEY_NEWLINKS, null);
  const unread = last && !load(KEY_POP, []).includes(last.id) ? last.names : [];
  save(KEY_NEWLINKS, { id: 'new-' + Date.now().toString(36), date: today(), names: [...new Set([...unread, ...names])].slice(-12) });
}
function newLinksAnnouncement() {
  const n = load(KEY_NEWLINKS, null);
  return n && { id: n.id, links: true, date: n.date, title: t('newLinksTitle'), body: n.names.map((x) => '• ' + x).join('\n') };
}
const isPopup = (a) => !!safeVideo(a.video) || a.display === 'popup';
const KEY_POP = PREVIEW ? 'osc.pv.popSeen' : 'osc.popSeen';
function allAnnouncements() {
  const list = [versionAnnouncement(), newLinksAnnouncement(), ...S.data.announcements.filter((a) => !safeVideo(a.video))].filter(Boolean);
  return list.map((a, i) => ({ a, i })).sort((x, y) => String(y.a.date || '').localeCompare(String(x.a.date || '')) || x.i - y.i).map((x) => x.a);
}
const seenList = () => (Array.isArray(S.seenAnn) ? S.seenAnn : S.seenAnn ? [S.seenAnn] : []);
const hasNewAnn = () => S.prefs.badge && allAnnouncements().some((a) => !seenList().includes(a.id));

/* ---------------- Link markup ---------------- */
/* A box can hold several links (e.g. Sport Day: Pendaftaran, Jadual, ...). One link = opens straight away;
   two or more = tapping the box shows the list of titles. */
const linkItems = (l) => (Array.isArray(l.items) ? l.items.filter((it) => safeUrl(it.url)) : []);
const isGroup = (l) => linkItems(l).length >= 2;
const grpBadge = (l) => (isGroup(l) ? `<span class="grp-n">${icon('link')} ${t('nLinks').replace('{n}', linkItems(l).length)}</span>` : '');
function showGroup(id) {
  const l = linkById(id);
  if (!l) return;
  openSheet('grp', l.title, `${l.description ? `<p class="grp-desc">${esc(l.description)}</p>` : ''}
    <div class="card">${linkItems(l).map((it) => `<a class="item c-${esc(l.color)}" href="${esc(safeUrl(it.url))}" target="_blank" rel="noopener">
      <span class="item-ic">${icon('link')}</span><span class="item-txt"><b>${esc(it.title || it.url)}</b></span>${icon('right')}</a>`).join('')}</div>`);
}
function linkAttrs(l) {
  if (isGroup(l)) return `href="#" data-act="group" data-id="${esc(l.id)}"`;
  const u = safeUrl(l.url);
  return u ? `href="${esc(u)}" target="_blank" rel="noopener"` : `href="#" data-act="nolink"`;
}
function bigCard(l) {
  return `<a class="qcard c-${esc(l.color)} ${l.main ? 'has-main' : ''}" ${linkAttrs(l)}>
    ${l.main ? `<span class="main-badge">${icon('home')}MAIN</span>` : ''}
    <div class="qcard-top"><span class="qicon${iconCls(l)}">${linkIcon(l)}</span><span class="qgo">${icon('right')}</span></div>
    <h3>${esc(l.title)}</h3><p>${esc(l.description)}</p>${grpBadge(l)}</a>`;
}
function featCard(l, tag = true) {
  return `<a class="feat c-${esc(l.color)}" ${linkAttrs(l)}>
    ${l.main ? `<span class="main-badge">${icon('home')}MAIN</span>` : ''}
    <span class="feat-icon${iconCls(l)}">${linkIcon(l)}</span>
    <span class="feat-body"><h3>${esc(l.title)}${tag ? ` <span class="tag">${t('featured')}</span>` : ''}${grpBadge(l)}</h3><p>${esc(l.description)}</p></span>
    <span class="qgo">${icon('right')}</span></a>`;
}
function rowItem(l) {
  const fav = S.favs.includes(l.id);
  return `<div class="row c-${esc(l.color)}">
    <a class="row-main" ${linkAttrs(l)}><span class="qicon${iconCls(l)}">${linkIcon(l)}</span>
      <span class="row-txt"><b>${esc(l.title)}</b><span>${esc(l.description)}</span>${grpBadge(l)}</span></a>
    <button class="icon-btn ${fav ? 'on' : ''}" data-act="fav" data-id="${esc(l.id)}" aria-label="${t('favorites')}" aria-pressed="${fav}">${icon('star', fav ? 'fill' : '')}</button>
  </div>`;
}
const emptyBox = (ic, title, sub) => `<div class="empty">${icon(ic)}<b>${esc(title)}</b>${esc(sub)}</div>`;

/* ---------------- Views ---------------- */
function headerHtml() {
  const sc = school();
  const dot = hasNewAnn() ? '<span class="badge-dot"></span>' : '';
  if (S.tab === 'home') {
    return `<header class="hero"><div class="hero-in">
      <img class="hero-logo" src="${LOGO}" alt="Logo ${esc(sc.name)}">
      <div class="hero-text"><h1>${esc(sc.appName)}</h1><p>${esc(sc.tagline)}</p><span class="pill">${esc(sc.name.toUpperCase())}</span></div>
      <button class="bell" data-act="announcements" aria-label="${t('announcements')}">${icon('bell')}${dot}</button>
    </div></header>`;
  }
  return `<header class="bar"><img src="${LOGO}" alt="">
    <div class="t"><b>${esc(sc.appName)}</b><small>${esc(sc.name.toUpperCase())}</small><em>${esc(sc.tagline)}</em></div>
    <button class="bell" data-act="announcements" aria-label="${t('announcements')}">${icon('bell')}${dot}</button></header>`;
}

function viewHome() {
  return `<div class="page">
    <label class="search"><span class="sr">${t('searchPh')}</span>${icon('search')}
      <input id="q-home" type="search" placeholder="${t('searchPh')}" value="${esc(S.query)}" autocomplete="off">
      <button data-act="go-websites" aria-label="${t('websites')}">${icon('sliders')}</button></label>
    <div id="home-body">${homeBody()}</div></div>`;
}
function homeBody() {
  if (S.query.trim()) {
    const res = visLinks().filter((l) => matches(l, S.query));
    return `<div class="sec-head"><h2>${t('results')} (${res.length})</h2></div>` +
      (res.length ? `<div class="list">${res.map(rowItem).join('')}</div>` : emptyBox('search', t('noResults'), t('noResultsSub')));
  }
  const q = quickLinks();
  const head = `<div class="sec-head"><h2>${t('quick')}</h2><div class="sec-tools">
      ${q.length > 1 ? `<button class="lnk arr" data-act="arrange">${S.arranging ? t('done') : t('arrange')}</button>` : ''}
      <button class="lnk" data-act="go-websites">${t('viewAll')} (${visLinks().length}) ${icon('arrow')}</button></div></div>`;
  if (!q.length) return head + emptyBox('link', t('noResults'), '');
  if (S.arranging) {
    return head + `<div class="list">${q.map((l, i) => `<div class="row c-${esc(l.color)}">
      <span class="row-main"><span class="qicon${iconCls(l)}">${linkIcon(l)}</span><span class="row-txt"><b>${esc(l.title)}</b><span>${esc(l.description)}</span></span></span>
      <button class="icon-btn" data-act="qmove" data-id="${esc(l.id)}" data-dir="-1" ${i === 0 ? 'disabled' : ''} aria-label="Up">${icon('up')}</button>
      <button class="icon-btn" data-act="qmove" data-id="${esc(l.id)}" data-dir="1" ${i === q.length - 1 ? 'disabled' : ''} aria-label="Down">${icon('down')}</button>
    </div>`).join('')}</div>`;
  }
  return head + `<div class="grid" id="qgrid">${gridHtml(q, 2)}</div>`;
}
/* Cards follow the user's order exactly ("Susun"). Featured links are wide cards in their own place;
   a card left alone on its row (before a wide card or at the end) also becomes wide, so there are no gaps. */
/* Card shape on Home, set by admin: 'square' (petak), 'wide' (lebar) or 'auto'
   (petak, but becomes wide when it would sit alone on its row). Old links: Featured = wide. */
const shapeOf = (l) => l.shape || (l.featured ? 'wide' : 'auto');
function gridHtml(q, cols, sq = bigCard, wd = (l) => featCard(l, !!l.featured)) {
  let out = '', run = [];
  const flush = () => {
    const lone = run.length % cols === 1 && shapeOf(run[run.length - 1]) === 'auto' ? run.pop() : null;
    out += run.map(sq).join('') + (lone ? wd(lone) : '');
    run = [];
  };
  for (const l of q) {
    if (shapeOf(l) === 'wide') { flush(); out += wd(l); } else run.push(l);
  }
  flush();
  return out;
}
/* Small map of the Home page for the admin: shows which links are square and which are wide. */
function miniLayout(links) {
  const q = links.filter((l) => l.quickAccess && !l.hidden);
  if (!q.length) return '';
  const box = (l, w) => `<span class="mini-c c-${esc(l.color)} ${w ? 'w' : ''}"><b>${esc(l.title || '?')}</b><i>${w ? 'LEBAR' : 'PETAK'}</i></span>`;
  return `<div class="mini-wrap"><b class="mini-h">${icon('smartphone')} Rupa Akses Pantas di halaman Utama</b>
    <div class="mini">${gridHtml(q, 2, (l) => box(l, false), (l) => box(l, true))}</div></div>`;
}
/* Make the home page fit on one screen: step up density until nothing scrolls. */
function fitHome() {
  document.documentElement.classList.remove('lock');
  const g = $('#qgrid');
  if (!g || S.tab !== 'home') return;
  const q = quickLinks();
  const set = (lv, cols) => { g.classList.remove('d1', 'd2', 'd3'); if (lv.length) g.classList.add(...lv); g.innerHTML = gridHtml(q, cols); };
  document.documentElement.classList.remove('lock');
  const over = () => document.documentElement.scrollHeight > window.innerHeight + 1;
  const levels = [[[], 2], [['d1'], 2], [['d1', 'd2'], 3], [['d1', 'd2', 'd3'], 4]];
  for (const [lv, cols] of levels) {
    set(lv, cols);
    if (!over()) break;
  }
  // Home fits on one screen: lock it so it does not scroll or bounce.
  if (!over()) document.documentElement.classList.add('lock');
}

function viewWebsites() {
  return `<div class="page"><h1 class="page-title">${t('websites')}</h1><p class="page-sub">${t('allWebsites')}</p>
    <label class="search flat">${icon('search')}<span class="sr">${t('searchPh')}</span>
      <input id="q-web" type="search" placeholder="${t('searchPh')}" value="${esc(S.wQuery)}" autocomplete="off"></label>
    <div id="web-body">${webBody()}</div></div>`;
}
function webBody() {
  const res = visLinks().filter((l) => matches(l, S.wQuery)); // teachers only: no category filter
  if (!res.length) return emptyBox('search', t('noResults'), t('noResultsSub'));
  // Main links sit in one folder (closed until tapped) so they don't bury the other links
  const main = res.filter((l) => l.quickAccess), other = res.filter((l) => !l.quickAccess);
  const open = S.mainOpen || !!S.wQuery.trim(); // searching always shows the matches
  return (main.length ? `<div class="folder ${open ? 'open' : ''}">
      <button class="folder-head" data-act="main-folder" aria-expanded="${open}"><span class="folder-ic">${icon('folder')}</span>
        <span class="folder-txt"><b>${t('mainLinks')}</b><span>${t('nLinks').replace('{n}', main.length)}</span></span>
        <span class="folder-arrow">${icon('down')}</span></button>
      <div class="folder-body"><div class="folder-clip"><div class="list">${main.map(rowItem).join('')}</div></div></div></div>` : '')
    + (other.length ? `<div class="sec-head"><h2>${t('otherLinks')} (${other.length})</h2></div><div class="list">${other.map(freeItem).join('')}</div>` : '');
}
// A free link: title, with the address underneath when there is no description
function freeItem(l) {
  return rowItem(l.description || isGroup(l) ? l : { ...l, description: String(l.url || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') });
}

function viewFavorites() {
  const favs = S.favs.map(linkById).filter(Boolean);
  return `<div class="page"><h1 class="page-title">${t('favorites')}</h1><p class="page-sub">${t('favSub')}</p>
    ${favs.length ? `<div class="list">${favs.map(rowItem).join('')}</div>` : emptyBox('star', t('favEmpty'), t('favEmptySub'))}</div>`;
}

function settingsItem(act, ic, color, title, sub) {
  return `<button class="item c-${color}" data-act="${act}"><span class="item-ic">${icon(ic)}</span>
    <span class="item-txt"><b>${esc(title)}</b><span>${esc(sub)}</span></span>${icon('right')}</button>`;
}
function viewSettings() {
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  return `<div class="page"><h1 class="page-title">${t('settings')}</h1><p class="page-sub">${t('customize')}</p>
    <div class="grp-label">${t('prefs')}</div><div class="card">
      ${settingsItem('appearance', 'palette', 'amber', t('appearance'), t('appearanceSub'))}
      ${settingsItem('notif', 'bell', 'blue', t('notifications'), t('notificationsSub'))}
      ${settingsItem('lang', 'globe', 'green', t('language'), LANGS[S.prefs.lang] || 'English')}
      ${settingsItem('reset-order', 'rotate', 'slate', t('resetOrder'), t('resetOrderSub'))}
      ${settingsItem('intro', 'video', 'violet', t('introVideo'), t('introVideoSub'))}
      ${standalone ? '' : settingsItem('install', 'download', 'teal', t('install'), t('installSub'))}
    </div>
    <div class="grp-label">${t('info')}</div><div class="card">
      ${settingsItem('help', 'help', 'violet', t('help'), t('helpSub'))}
      ${settingsItem('about', 'info', 'navy', t('about'), t('aboutSub'))}
    </div>
    ${PREVIEW ? `<div class="grp-label">${t('administrator')}</div><div class="card">
      ${settingsItem('admin', 'lock', 'slate', 'Panel Admin', 'Pautan, pengumuman, info sekolah & terbit versi')}
      ${settingsItem('ask-ai', 'sparkle', 'violet', 'Tanya AI (Claude)', 'Minta perubahan app terus kepada Claude')}
    </div>` : '' /* the official app has no admin entry: everything is done in OSC Admin */}
    <p class="foot-note">${esc(school().appName)} • ${esc(school().name)} • ${t('version')} ${APP_VERSION}</p></div>`;
}

function navHtml() {
  const tabs = [['home', 'home', t('home')], ['websites', 'globe', t('websites')], ['favorites', 'star', t('favorites')], ['settings', 'settings', t('settings')]];
  const favCount = S.favs.filter(linkById).length;
  return `<div class="nav-in">${tabs.map(([id, ic, label]) => `<button class="nav-btn ${S.tab === id ? 'on' : ''}" data-act="tab" data-tab="${id}" ${S.tab === id ? 'aria-current="page"' : ''}>
    ${icon(ic, id === 'home' ? 'home-ic' : '')}${id === 'favorites' && favCount ? `<span class="nav-count">${favCount}</span>` : ''}<span>${esc(label)}</span></button>`).join('')}</div>`;
}

function render() {
  $('#hdr').innerHTML = headerHtml();
  $('#view').innerHTML = { home: viewHome, websites: viewWebsites, favorites: viewFavorites, settings: viewSettings }[S.tab]();
  $('#nav').innerHTML = navHtml();
  fitHome();
}
/* Motion: replay the "content rises in" animation when a page is opened. */
let enterTimer;
function animateView() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  ['#view', '#hdr'].forEach((s) => { const el = $(s); el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); });
  clearTimeout(enterTimer);
  enterTimer = setTimeout(() => ['#view', '#hdr'].forEach((s) => $(s).classList.remove('enter')), 1400);
}
/* Pull down from the top to refresh: reloads the app, so new links and a new version both arrive.
   Built by hand because the Home page is locked and has no native pull-to-refresh. */
(() => {
  const NEED = 80; // px the indicator must travel before letting go refreshes
  let start = null, dist = 0, el = null;
  const blocked = () => S.arranging || window.scrollY > 0 || $('#sheets [data-sheet]') || $('#splash') || $('#pop') || $('#onb') || $('#gate');
  const reset = () => {
    start = null; dist = 0;
    if (!el || el.classList.contains('spin')) return;
    const gone = el; el = null;
    gone.classList.add('back'); setTimeout(() => gone.remove(), 250);
  };
  addEventListener('touchstart', (e) => {
    start = e.touches.length === 1 && !blocked() ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  }, { passive: true });
  addEventListener('touchmove', (e) => {
    if (!start) return;
    const dx = e.touches[0].clientX - start.x, dy = e.touches[0].clientY - start.y;
    if (e.touches.length > 1 || blocked() || (!el && Math.abs(dx) > Math.abs(dy))) return reset();
    dist = Math.max(0, Math.min(120, (dy - 12) * .5));
    if (!dist && !el) return;
    if (!el) { el = document.createElement('div'); el.id = 'ptr'; el.innerHTML = icon('rotate'); document.body.appendChild(el); }
    el.style.transform = `translateY(${dist}px)`;
    el.style.opacity = Math.min(1, dist / 40);
    el.firstElementChild.style.transform = `rotate(${dist * 3}deg)`;
    el.classList.toggle('ready', dist >= NEED);
  }, { passive: true });
  addEventListener('touchend', () => {
    if (!el || dist < NEED) return reset();
    start = null;
    el.classList.add('spin');
    el.firstElementChild.style.transform = '';
    setTimeout(() => location.reload(), 350);
  });
  addEventListener('touchcancel', reset);
})();
/* Motion: ripple from the finger on buttons and cards. */
document.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('.btn, .qcard, .feat, .row-main, .item, .chip, .seg button, .lang-opt');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2.2;
  const rip = document.createElement('span');
  rip.className = 'rip';
  rip.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
  el.appendChild(rip);
  setTimeout(() => rip.remove(), 700);
}, { passive: true });
const TAB_ORDER = ['home', 'websites', 'favorites', 'settings'];
function setTab(tab) {
  const dir = TAB_ORDER.indexOf(tab) < TAB_ORDER.indexOf(S.tab) ? 'back' : 'fwd', moved = tab !== S.tab;
  S.tab = tab;
  S.arranging = false;
  const show = () => { render(); animateView(); window.scrollTo(0, 0); };
  // Pages slide in the direction of the tab (phones without View Transitions just fade in)
  if (moved && document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.dataset.dir = dir;
    document.startViewTransition(show);
  } else show();
  history.replaceState(null, '', location.pathname + (tab === 'home' ? '' : '#' + tab));
}

/* ---------------- Sheets (pop-up panels) ---------------- */
function openSheet(id, title, body, { full = false, foot = '', back = false } = {}) {
  closeSheet(id, true);
  const wrap = document.createElement('div');
  wrap.className = 'sheet-wrap';
  wrap.dataset.sheet = id;
  wrap.innerHTML = `<div class="sheet ${full ? 'full' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <div class="sheet-head">${back ? `<button class="icon-btn" data-act="close-sheet" data-id="${id}" aria-label="${t('close')}">${icon('left')}</button>` : ''}
      <h3>${esc(title)}</h3>${back ? '' : `<button class="icon-btn" data-act="close-sheet" data-id="${id}" aria-label="${t('close')}">${icon('x')}</button>`}</div>
    <div class="sheet-body">${body}</div>${foot ? `<div class="sheet-foot">${foot}</div>` : ''}</div>`;
  wrap.addEventListener('click', (e) => { if (e.target === wrap && !full) closeSheet(id); });
  $('#sheets').appendChild(wrap);
  document.body.style.overflow = 'hidden';
  return wrap;
}
function closeSheet(id, instant = false) {
  const el = id ? $(`[data-sheet="${id}"]`) : [...document.querySelectorAll('#sheets [data-sheet]')].pop();
  if (el) {
    if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) el.remove();
    else { // slide down and fade out; drop ids first so a newly opened sheet is never confused with this one
      el.removeAttribute('data-sheet');
      el.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'));
      el.querySelectorAll('video').forEach((v) => v.pause());
      el.classList.add('closing');
      setTimeout(() => { el.remove(); if (!$('#sheets').children.length) document.body.style.overflow = ''; }, 260);
    }
  }
  if (!$('#sheets [data-sheet]')) document.body.style.overflow = '';
}
const sheetBody = (id) => $(`[data-sheet="${id}"] .sheet-body`);

function showAppearance() {
  const body = () => `<div class="field"><span>${t('theme')}</span><div class="seg">
      ${[['light', 'sun'], ['dark', 'moon'], ['system', 'monitor']].map(([v, ic]) => `<button class="${S.prefs.theme === v ? 'on' : ''}" data-act="set-theme" data-v="${v}">${icon(ic)}${t(v)}</button>`).join('')}</div></div>
    <div class="field"><span>${t('accent')}</span><div class="pick">
      ${Object.entries(ACCENTS).map(([k, c]) => `<label><input type="radio" name="accent" value="${k}" ${S.prefs.accent === k ? 'checked' : ''} data-accent-pick><span class="sw"><span class="dotc" style="--c:${c}"></span></span></label>`).join('')}</div></div>`;
  openSheet('appearance', t('appearance'), body());
  showAppearance.refresh = () => { const b = sheetBody('appearance'); if (b) b.innerHTML = body(); };
}
/* ---------------- Phone notifications (Web Push) ----------------
   Sent by our own Google Apps Script (apps-script/Notifikasi.gs). Its address is set by the admin
   in the Sekolah tab, so nothing here is shown until it exists. */
const KEY_PUSH = 'osc.push', KEY_PUSH_ASKED = 'osc.pushAsked';
const pushUrl = () => {
  const u = String(school().notifUrl || '').trim();
  return /^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(u) ? u : '';
};
const pushReady = () => !PREVIEW && !!pushUrl() && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const pushIsOn = () => load(KEY_PUSH, false) && 'Notification' in window && Notification.permission === 'granted';
const b64uBytes = (s) => Uint8Array.from(atob((s + '==='.slice((s.length + 3) % 4)).replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
async function pushEnable() {
  const ask = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission(); // must follow a tap
  if (ask !== 'granted') { toast(t('pushBlocked'), 4500); return false; }
  try {
    const { kunci } = await (await fetch(pushUrl(), { cache: 'no-store' })).json();
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uBytes(kunci) });
    const res = await (await fetch(pushUrl(), { method: 'POST', body: JSON.stringify({ action: 'langgan', endpoint: sub.endpoint }) })).json();
    if (!res.ok) throw new Error('langgan');
    save(KEY_PUSH, true); toast(t('pushOk'));
    return true;
  } catch { toast(t('noLink'), 4000); return false; }
}
async function pushDisable() {
  save(KEY_PUSH, false);
  save(KEY_PUSH_ASKED, 'off'); // switched off on purpose: don't pop up again
  try {
    const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
    if (!sub) return;
    await fetch(pushUrl(), { method: 'POST', body: JSON.stringify({ action: 'henti', endpoint: sub.endpoint }) });
    await sub.unsubscribe();
  } catch { /* offline: the server drops dead subscriptions by itself */ }
}
/* Pop up once per app version (installed app, not switched on yet), so nobody has to dig into Settings. */
function askPush() {
  if (!pushReady() || !isStandalone() || Notification.permission === 'denied' || pushIsOn() || [APP_VERSION, 'off'].includes(load(KEY_PUSH_ASKED, ''))) return;
  if ($('#pop') || $('#onb') || $('#gate') || $('#splash') || $('#sheets [data-sheet]')) return;
  save(KEY_PUSH_ASKED, APP_VERSION);
  openSheet('pushask', t('pushAsk'), `<div class="push-ask">${icon('bell')}<p>${t('pushSub')}</p>
    <button class="btn block" data-act="push-on">${t('pushOn')}</button>
    <button class="btn ghost block" data-act="close-sheet" data-id="pushask">${t('pushLater')}</button></div>`);
}
function showNotif() {
  openSheet('notif', t('notifications'), `${pushReady() ? `<label class="check"><input type="checkbox" id="pref-push" ${pushIsOn() ? 'checked' : ''}>
      <div><b>${t('pushTitle')}</b><span>${t('pushSub')}</span></div></label>` : ''}
    <label class="check"><input type="checkbox" id="pref-badge" ${S.prefs.badge ? 'checked' : ''}>
    <div><b>${t('showBadge')}</b><span>${t('showBadgeSub')}</span></div></label>`);
  $('#pref-badge').addEventListener('change', (e) => { S.prefs.badge = e.target.checked; applyPrefs(); render(); });
  $('#pref-push')?.addEventListener('change', async (e) => {
    const box = e.target;
    if (box.checked) box.checked = await pushEnable(); else await pushDisable();
  });
}
function showLang() {
  openSheet('lang', t('language'), `<div class="lang-list">${Object.entries(LANGS).map(([k, name]) =>
    `<button class="lang-opt ${S.prefs.lang === k ? 'on' : ''}" data-act="set-lang" data-v="${k}" lang="${k}">
      <span>${name}</span>${S.prefs.lang === k ? icon('check') : ''}</button>`).join('')}</div>`);
}
function showAnnouncements() {
  const a = allAnnouncements();
  const seen = seenList();
  openSheet('ann', t('announcements'), a.map((x) => `<div class="ann ${x.system ? 'sys' : ''}">
    ${x.system ? `<span class="ann-tag">${icon('rotate')} ${t('appUpdate')}</span>` : x.links ? `<span class="ann-tag">${icon('link')} ${t('newLinkTag')}</span>` : ''}${seen.includes(x.id) ? '' : `<span class="ann-new">${t('newLabel')}</span>`}
    <b>${esc(x.title)}</b><p>${esc(x.body)}</p><small>${esc(fmtDate(x.date))}</small></div>`).join(''));
  S.seenAnn = a.map((x) => x.id);
  save('osc.seenAnn', S.seenAnn);
  $('#hdr').innerHTML = headerHtml();
}
/* ---------------- Pop-up announcements ----------------
   After the splash screen (and the install screen, if any): a new app version and every
   pop-up announcement the user has not seen yet, one by one. The user reads it and taps OK. */
function popupQueue() {
  const seen = load(KEY_POP, []);
  const q = [];
  if (S.verChanged) { const v = versionAnnouncement(); if (v && !seen.includes(v.id)) q.push(v); }
  const nl = newLinksAnnouncement();
  if (nl && !seen.includes(nl.id)) q.push(nl);
  for (const a of S.data.announcements) if (isPopup(a) && !seen.includes(a.id)) q.push(a);
  return q;
}
function showPopups() {
  if (!S.splashDone || !S.installChecked || $('#pop')) return;
  if ($('#gate')) { clearTimeout(S.popTimer); S.popTimer = setTimeout(showPopups, 800); return; }
  const q = popupQueue();
  const a = q[0];
  if (!a) { S.popTotal = 0; return; }
  S.popTotal = Math.max(S.popTotal || 0, q.length);
  const pos = S.popTotal - q.length + 1;
  const vid = safeVideo(a.video);
  const el = document.createElement('div');
  el.id = 'pop';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', a.title);
  el.innerHTML = `<div class="pop-card ${vid ? 'has-vid' : ''}">
    <div class="pop-top"><span class="ann-tag">${icon(a.system ? 'rotate' : a.links ? 'link' : 'megaphone')} ${a.system ? t('appUpdate') : a.links ? t('newLinkTag') : t('annOne')}</span>${S.popTotal > 1 ? `<small>${pos} / ${S.popTotal}</small>` : ''}</div>
    ${vid ? `<div class="pop-vid"><video id="pop-video" src="${esc(vid)}" playsinline muted autoplay preload="auto" controls></video>
      <button class="g-snd" id="pop-snd" data-act="pop-sound">🔊 ${t('tapSound')}</button></div>` : ''}
    <h2>${esc(a.title)}</h2>${a.body ? `<p>${esc(a.body)}</p>` : ''}
    <button class="btn block" data-act="pop-ok" data-id="${esc(a.id)}">${q.length > 1 ? `${t('popNext')} ${icon('right')}` : t('popOk')}</button>
  </div>`;
  document.body.appendChild(el);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => el.classList.add('show'));
}
function popOk(id) {
  const seen = load(KEY_POP, []);
  if (!seen.includes(id)) save(KEY_POP, [...seen, id].slice(-200));
  if (id.startsWith('ver-')) { S.verChanged = false; localStorage.removeItem('osc.verPending'); }
  if (!seenList().includes(id)) { S.seenAnn = [...seenList(), id]; save('osc.seenAnn', S.seenAnn); }
  const el = $('#pop');
  if (!el) return;
  $('#pop-video')?.pause();
  el.classList.remove('show');
  setTimeout(() => {
    el.remove();
    if (!$('#sheets').children.length) document.body.style.overflow = '';
    $('#hdr').innerHTML = headerHtml();
    showPopups();
  }, 250);
}
/* ---------------- New user screens (onboarding) ---------------- */
const KEY_ONB = PREVIEW ? 'osc.pv.onboarded' : 'osc.onboarded';
const onbSteps = (o) => (o && o.enabled !== false && Array.isArray(o.steps) ? o.steps : [])
  .filter((st) => ONB_TYPES[st.type] && (st.type !== 'video' || safeVideo(st.video)));
function needOnboarding() {
  if (/[?&]mula\b/.test(location.search)) return true; // test link: ...?mula always shows it
  if (load(KEY_ONB, false)) return false;
  if (!PREVIEW && S.hadVersion) return false; // already used the app before this feature existed
  return onbSteps(S.data.onboarding).length > 0;
}
function runOnboarding(cfg = S.data.onboarding) {
  return new Promise((resolve) => {
    const steps = onbSteps(cfg);
    if (!steps.length || $('#onb')) return resolve();
    const el = document.createElement('div');
    el.id = 'onb';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    let i = 0;
    const show = () => {
      const st = steps[i], last = i === steps.length - 1;
      const dots = steps.length > 1 ? `<div class="onb-dots">${steps.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'done' : ''}"></i>`).join('')}</div>` : '<div></div>';
      const next = `<button class="g-btn" data-act="onb-next">${last ? t('getStarted') : t('popNext')} ${icon('right')}</button>`;
      let body = '';
      if (st.type === 'video') {
        body = `${st.title ? `<h2>${esc(st.title)}</h2>` : ''}
          <div class="g-vid"><video id="onb-video" src="${esc(safeVideo(st.video))}" ${isIntro(st.video) ? `poster="${INTRO_JPG}"` : ''} playsinline muted autoplay preload="auto" data-act="onb-vtap"></video>
            <button class="g-snd" id="onb-snd" data-act="onb-sound">🔊 ${t('tapSound')}</button></div>
          ${st.body ? `<p class="g-sub">${esc(st.body)}</p>` : ''}`;
        S.onbVideoShown = true;
      } else if (st.type === 'language') {
        body = `<div class="onb-ic">${icon('globe')}</div><h2>${t('chooseLang')}</h2><p class="g-sub">${t('chooseLangSub')}</p>
          <div class="onb-langs">${Object.entries(LANGS).map(([k, name]) => `<button class="onb-lang ${S.prefs.lang === k ? 'on' : ''}" data-act="onb-lang" data-v="${k}" lang="${k}">
            <span>${name}</span>${S.prefs.lang === k ? icon('check') : ''}</button>`).join('')}</div>`;
      } else {
        body = `<div class="onb-ic">${icon('megaphone')}</div><h2>${esc(st.title || '')}</h2>${st.body ? `<p class="onb-msg">${esc(st.body)}</p>` : ''}`;
      }
      el.innerHTML = `<div class="g-in onb-in"><div class="onb-top">${dots}<button class="onb-skip" data-act="onb-skip">${t('skip')}</button></div>
        <div class="onb-body">${body}</div>${next}</div>`;
      const v = $('#onb-video');
      if (v) v.addEventListener('ended', () => { const b = $('#onb-snd'); if (b) { b.classList.remove('hidden'); b.textContent = '↻ ' + t('watchAgain'); } });
    };
    const finish = () => {
      $('#onb-video')?.pause();
      if (cfg === S.data.onboarding) save(KEY_ONB, true);
      el.classList.remove('show');
      setTimeout(() => { el.remove(); if (!$('#sheets').children.length) document.body.style.overflow = ''; resolve(); }, 300);
    };
    el._next = () => { $('#onb-video')?.pause(); if (++i >= steps.length) finish(); else show(); };
    el._skip = finish;
    el._show = show;
    show();
    document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => el.classList.add('show'));
  });
}
function showHelp() {
  const sc = school();
  const contact = [
    sc.phone && `<a class="item c-green" href="tel:${esc(sc.phone.replace(/\s/g, ''))}"><span class="item-ic">${icon('phone')}</span><span class="item-txt"><b>${esc(sc.phone)}</b><span>${t('phone')}</span></span>${icon('right')}</a>`,
    sc.email && `<a class="item c-blue" href="mailto:${esc(sc.email)}"><span class="item-ic">${icon('mail')}</span><span class="item-txt"><b>${esc(sc.email)}</b><span>${t('email')}</span></span>${icon('right')}</a>`,
    sc.address && `<div class="item c-rose"><span class="item-ic">${icon('home')}</span><span class="item-txt"><b>${esc(sc.name)}</b><span>${esc(sc.address)}</span></span></div>`,
    sc.officeHours && `<div class="item c-amber"><span class="item-ic">${icon('calendar')}</span><span class="item-txt"><b>${t('officeHours')}</b><span>${esc(sc.officeHours)}</span></span></div>`
  ].filter(Boolean).join('');
  openSheet('help', t('help'), `${contact ? `<div class="grp-label" style="margin-top:0">${t('contact')}</div><div class="card">${contact}</div>` : ''}
    <div class="grp-label">${t('faq')}</div>
    ${(FAQ[S.prefs.lang] || FAQ.en).map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}`);
}
function showAbout() {
  const sc = school();
  openSheet('about', t('about'), `<img class="about-logo" src="${LOGO}" alt="">
    <h2 class="center" style="margin:0">${esc(sc.appName)}</h2><p class="center" style="color:var(--muted);margin:4px 0 18px">${esc(sc.name)} • ${t('version')} ${APP_VERSION}</p>
    ${sc.motto ? `<p class="center" style="font:italic 700 20px var(--serif);color:var(--accent)">"${esc(sc.motto)}"</p>` : ''}
    <div class="note">${t('aboutText')}</div>
    <div class="grp-label">${t('whatsNew')}</div>
    <div class="card">${CHANGELOG.filter(([, , txt]) => changeItems(txt).length).map(([v, d, txt], i) => `<div class="item"><span class="ver-tag ${i ? '' : 'new'}">v${v}</span>
      <span class="item-txt">${changeItems(txt).map((x) => `<b style="font-size:13.5px;font-weight:600">${esc(x)}</b>`).join('')}<span>${esc(fmtDate(d))}</span></span></div>`).join('')}</div>`);
}
/* ---------------- Install (PWA) ---------------- */
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const UA = navigator.userAgent;
const isIOS = () => /iphone|ipad|ipod/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = () => /android/i.test(UA);
const isInApp = () => /FBAN|FBAV|Instagram|Line\/|; wv\)|WhatsApp|Telegram|TikTok|Messenger/i.test(UA);
const isIOSSafari = () => isIOS() && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(UA) && !isInApp();

/* Is One Stop Center already installed on this device? */
async function alreadyInstalled() {
  if (isStandalone()) return true;
  try {
    if (navigator.getInstalledRelatedApps) {
      const apps = await navigator.getInstalledRelatedApps();
      if (apps && apps.length) return true;
    }
  } catch { /* not supported */ }
  return false;
}
/* Wait a moment for the browser's "can install" signal (Chrome, Edge, Samsung Internet). */
function waitForInstallEvent(ms) {
  if (S.installEvt) return Promise.resolve();
  return new Promise((r) => {
    const tm = setTimeout(r, ms);
    window.addEventListener('beforeinstallprompt', () => { clearTimeout(tm); setTimeout(r, 0); }, { once: true });
  });
}
/* Runs on every visit: show the install screen only when the app is not installed. */
async function maybeShowInstall() {
  if (isStandalone()) { save(KEY_INSTALLED, true); return; }
  if (/[?&]pasang\b/.test(location.search)) { // test link: ...?pasang always shows the install screen
    sessionStorage.removeItem(KEY_LATER); localStorage.removeItem(KEY_INSTALLED);
    await waitForInstallEvent(1500);
    return showInstallGate();
  }
  if (sessionStorage.getItem(KEY_LATER)) return;
  if (await alreadyInstalled()) { save(KEY_INSTALLED, true); return; }
  if (S.installEvt) { localStorage.removeItem(KEY_INSTALLED); return showInstallGate('prompt'); } // browser says: not installed
  if (load(KEY_INSTALLED, false)) return;
  if (isInApp()) return showInstallGate('inapp');
  if (isIOS()) return showInstallGate(isIOSSafari() ? 'ios' : 'ios-other');
  // Android: show the Install button straight away; it becomes active as soon as Chrome is ready.
  if (isAndroid() || /mobile/i.test(UA)) return showInstallGate('android');
  // Desktop: only offer it if the browser says it can install.
  await waitForInstallEvent(4000);
  if (S.installEvt) showInstallGate('prompt');
}
function installMode() {
  if (S.installEvt) return 'prompt';
  if (isInApp()) return 'inapp';
  if (isIOS()) return isIOSSafari() ? 'ios' : 'ios-other';
  return isAndroid() ? 'android' : 'desktop';
}
const IOS_SHARE = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/></svg>';
function showInstallGate(mode = installMode(), introOnly = false) {
  if ($('#gate')) return;
  const sc = school();
  const step = (n, html) => `<li><span class="g-n">${n}</span><span>${html}</span></li>`;
  const steps = {
    ios: [t('iosStep1').replace('{share}', `<b class="g-ic">${IOS_SHARE}</b>`), t('iosStep2'), t('iosStep3')],
    'ios-other': [t('iosOther1').replace('{share}', `<b class="g-ic">${IOS_SHARE}</b>`), t('iosStep2'), t('iosStep3')],
    android: [t('andStep1'), t('andStep2'), t('andStep3')],
    inapp: [t('inapp1'), t('inapp2'), t('inapp3')],
    desktop: [t('deskStep1'), t('deskStep2')]
  }[mode];
  const benefits = [['home', t('benefit1')], ['arrow', t('benefit2')], ['shield', t('benefit3')]];
  const el = document.createElement('div');
  el.id = 'gate';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', t('installTitle'));
  const installHTML = `<div class="g-in">
    <div class="g-logo"><img src="assets/${PREVIEW ? 'icon-admin-192-t.png' : 'icon-192.png'}" alt=""></div>
    <h2>${PREVIEW ? t('installTitleAdmin') : t('installTitle')}</h2>
    <p class="g-sub">${esc(sc.appName)} • ${esc(sc.name)}</p>
    <ul class="g-ben">${benefits.map(([ic, txt]) => `<li>${icon(ic)}<span>${esc(txt)}</span></li>`).join('')}</ul>
    ${mode === 'prompt' || mode === 'android'
      ? `<button class="g-btn ${S.installEvt ? '' : 'wait'}" id="g-install" data-act="gate-install">${S.installEvt ? icon('download') + ' ' + t('installNow') : icon('loader') + ' ' + t('preparing')}</button>
         <p class="g-note" id="g-note">${S.installEvt ? '' : t('preparingSub')}</p>
         <div class="g-how hidden" id="g-how"><b>${t('installHow')}</b><ol>${[t('andStep1'), t('andStep2'), t('andStep3')].map((h, k) => step(k + 1, h)).join('')}</ol></div>`
      : `<div class="g-how"><b>${t('installHow')}</b><ol>${steps.map((h, k) => step(k + 1, h)).join('')}</ol></div>
         ${mode === 'ios' || mode === 'ios-other' ? `<button class="g-btn ghost" data-act="gate-done">${icon('check')} ${t('alreadyInstalled')}</button>` : ''}
         ${mode === 'inapp' ? `<button class="g-btn" data-act="gate-copy">${icon('link')} ${t('copyLink')}</button>` : ''}`}
    <button class="g-later" data-act="gate-later">${t('continueWeb')}</button>
  </div>`;
  // First page: the One Stop Center introduction video (plays muted; tap for sound).
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const videoHTML = `<div class="g-in g-intro">
    <h2>${t('introTitle')}</h2>
    <div class="g-vid">
      <video id="g-video" src="${INTRO}" poster="${INTRO_JPG}" playsinline muted ${saveData ? 'preload="none"' : 'autoplay preload="auto"'} data-act="gate-video"></video>
      <button class="g-snd" id="g-snd" data-act="gate-sound">🔊 ${t('tapSound')}</button>
    </div>
    ${introOnly
      ? `<button class="g-btn ghost" data-act="gate-close">${icon('x')} ${t('close')}</button>`
      : `<button class="g-btn" data-act="gate-next">${icon('download')} ${t('installNow')}</button>
    <button class="g-later" data-act="gate-later">${t('continueWeb')}</button>`}
  </div>`;
  el._install = installHTML;
  el.innerHTML = videoHTML;
  document.body.appendChild(el);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => el.classList.add('show'));
  if (!introOnly && S.onbVideoShown) return gateSteps(el); // the new-user screens already showed the video
  const v = $('#g-video');
  v.addEventListener('ended', () => { const b = $('#g-snd'); if (b) { b.classList.remove('hidden'); b.textContent = '↻ ' + t('watchAgain'); } });
}
/* "Install App" under the video: install straight away when the browser is ready, otherwise show the steps. */
function gateNext() {
  const el = $('#gate');
  if (!el) return;
  $('#g-video')?.pause();
  if (S.installEvt) return gateInstall();
  gateSteps(el);
}
function gateSteps(el) {
  el.innerHTML = el._install;
  if (!S.installEvt && $('#g-install')) {
    // Chrome may take a while (it wants a tap and some time on the page). If it never comes, show the manual way.
    setTimeout(() => {
      if (S.installEvt || !$('#g-how')) return;
      $('#g-how').classList.remove('hidden');
      $('#g-note').textContent = t('slowSub');
    }, 40000);
  }
}
/* Chrome said "this app can be installed": turn the button on. */
function gateReady() {
  const btn = $('#g-install');
  if (!btn) return;
  btn.classList.remove('wait');
  btn.innerHTML = icon('download') + ' ' + t('installNow');
  $('#g-note').textContent = t('readySub');
  $('#g-how')?.classList.add('hidden');
}
function closeGate(later = true) {
  const el = $('#gate');
  if (!el) return;
  if (later) sessionStorage.setItem(KEY_LATER, '1');
  el.classList.remove('show');
  setTimeout(() => { el.remove(); if (!$('#sheets').children.length) document.body.style.overflow = ''; showPopups(); }, 300);
}
async function gateInstall() {
  const evt = S.installEvt;
  if (!evt) {
    const note = $('#g-note');
    if (note) { note.textContent = t('notReady'); note.classList.add('flash'); setTimeout(() => note.classList.remove('flash'), 600); }
    return;
  }
  evt.prompt();
  const choice = await evt.userChoice.catch(() => null);
  S.installEvt = null;
  window.__bip = null;
  if (choice && choice.outcome === 'accepted') { save(KEY_INSTALLED, true); closeGate(false); toast(t('installed'), 3500); }
  else closeGate();
}
function showInstall() { sessionStorage.removeItem(KEY_LATER); showInstallGate(); }

/* =====================================================================
   ADMIN
   ===================================================================== */
const A = { token: null, password: null, draft: null, sha: null, cfgSha: null, dirty: false, tab: PREVIEW ? 'release' : 'links' };
const DATA_PATH = 'data/links.json';
/* OSC Admin never edits the live data. It saves to a draft (data/draft.json), which only
   becomes data/links.json when the admin presses "Terbitkan ke umum". */
const DRAFT_PATH = 'data/draft.json';
const EDIT_PATH = PREVIEW ? DRAFT_PATH : DATA_PATH;
const CONFIG_PATH = 'data/config.json';

/* --- Encoding & crypto (token is AES-GCM encrypted with a key from the password) --- */
const enc = new TextEncoder(), dec = new TextDecoder();
function bytesToB64(buf) {
  const b = new Uint8Array(buf); let s = '';
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
  return btoa(s);
}
const b64ToBytes = (s) => Uint8Array.from(atob(String(s).replace(/\s/g, '')), (c) => c.charCodeAt(0));
const textToB64 = (txt) => bytesToB64(enc.encode(txt));
const b64ToText = (b) => dec.decode(b64ToBytes(b));
async function deriveKey(password, salt, iterations) {
  const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function sealToken(token, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = 310000;
  const key = await deriveKey(password, salt, iter);
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(token));
  return { v: 1, kdf: 'PBKDF2-SHA256', iter, salt: bytesToB64(salt), iv: bytesToB64(iv), data: bytesToB64(ct) };
}
async function openToken(vault, password) {
  try {
    const key = await deriveKey(password, b64ToBytes(vault.salt), vault.iter);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBytes(vault.iv) }, key, b64ToBytes(vault.data));
    return dec.decode(pt);
  } catch { return null; } // wrong password
}

/* --- GitHub API --- */
class GhError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
async function gh(token, path, opts = {}) {
  let r;
  try {
    r = await fetch('https://api.github.com' + path, {
      ...opts,
      headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28', ...(opts.body ? { 'Content-Type': 'application/json' } : {}) }
    });
  } catch { throw new GhError(0, 'Tiada sambungan internet. Cuba lagi.'); }
  if (r.ok) return r.status === 204 ? null : r.json();
  let m = ''; try { m = (await r.json()).message || ''; } catch { /* no body */ }
  throw new GhError(r.status, ghMessage(r.status, m));
}
function ghMessage(status, m) {
  if (status === 401) return 'Token GitHub tidak sah atau sudah luput. Sila tukar token di tab Keselamatan (atau buat setup semula).';
  if (status === 403) return 'Token tiada kebenaran untuk tulis ke repo ini. Pastikan "Contents: Read and write" dipilih semasa buat token.';
  if (status === 404) return 'Repo atau branch tidak dijumpai. Semak nama owner, repo dan branch.';
  if (status === 409 || status === 422) return 'Data telah diubah di tempat lain sejak anda log masuk. Muat semula panel admin dan cuba lagi.';
  return `Ralat GitHub (${status}). ${m}`;
}
const repoPath = (c) => `/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(c.name)}`;
async function ghGetFile(token, repo, path) {
  try {
    const f = await gh(token, `${repoPath(repo)}/contents/${path}?ref=${encodeURIComponent(repo.branch)}`);
    return { text: b64ToText(f.content), sha: f.sha };
  } catch (e) { if (e.status === 404) return null; throw e; }
}
async function ghPutFile(token, repo, path, text, sha, message) {
  const body = { message, content: textToB64(text), branch: repo.branch };
  if (sha) body.sha = sha;
  const res = await gh(token, `${repoPath(repo)}/contents/${path}`, { method: 'PUT', body: JSON.stringify(body) });
  return res.content.sha;
}

/* --- Busy buttons --- */
async function busy(btn, fn) {
  if (!btn || btn.disabled) return;
  const html = btn.innerHTML;
  btn.disabled = true; btn.classList.add('busy'); btn.innerHTML = icon('loader') + ' Sila tunggu…';
  try { return await fn(); } finally { if (btn.isConnected) { btn.disabled = false; btn.classList.remove('busy'); btn.innerHTML = html; } }
}
const errBox = (id, msg) => { const el = $('#' + id); if (el) { el.className = msg ? 'note err' : 'hidden'; el.textContent = msg || ''; } };

/* --- Entry point: Admin Access --- */
/* OSC Admin remembers the admin password on this phone after the first login,
   so the admin is not asked again (until "Keluar" is pressed). */
const KEY_PW = 'osc.pv.pw';
async function showAdmin() {
  if (A.token) return openAdminPanel();
  await loadConfig();
  if (!S.config.vault) return showSetup();
  const saved = PREVIEW && localStorage.getItem(KEY_PW);
  if (saved) {
    const token = await openToken(S.config.vault, saved);
    if (token) {
      try { await startAdmin(token, saved, S.config.repo); return openAdminPanel(); }
      catch (err) { toast(err.message || String(err), 4000); }
    } else localStorage.removeItem(KEY_PW); // password was changed elsewhere
  }
  openSheet('login', 'Admin Access', `
    <div class="center" style="margin:8px 0 18px"><span class="item-ic c-blue" style="margin:0 auto;width:64px;height:64px">${icon('lock')}</span></div>
    <p class="center" style="color:var(--muted);margin:0 0 18px">Masukkan password admin untuk urus senarai pautan.</p>
    <form id="login-form"><label class="field"><span>Password</span>
      <input class="input" type="password" id="login-pw" autocomplete="current-password" required></label>
      <div id="login-err" class="hidden"></div>
      <button class="btn block" type="submit">${icon('key')} Log Masuk</button></form>
    <p class="center" style="margin-top:18px"><button class="lnk" style="color:var(--muted);font-size:13px;text-decoration:underline" data-act="setup-again">Lupa password? Setup semula dengan token baru</button></p>`);
  setTimeout(() => $('#login-pw')?.focus(), 50);
  $('#login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    busy(btn, async () => {
      errBox('login-err', '');
      const pw = $('#login-pw').value;
      const token = await openToken(S.config.vault, pw);
      if (!token) return errBox('login-err', 'Password salah. Cuba lagi.');
      try {
        await startAdmin(token, pw, S.config.repo);
        if (PREVIEW) localStorage.setItem(KEY_PW, pw);
        closeSheet('login');
        openAdminPanel();
      } catch (err) { errBox('login-err', err.message); }
    });
  });
}

async function startAdmin(token, password, repo) {
  const [editFile, cfgFile] = await Promise.all([ghGetFile(token, repo, EDIT_PATH), ghGetFile(token, repo, CONFIG_PATH)]);
  // No draft yet: start from the live data; the first save creates the draft file.
  const dataFile = editFile || (EDIT_PATH !== DATA_PATH ? await ghGetFile(token, repo, DATA_PATH) : null);
  A.token = token; A.password = password;
  A.draft = normalize(dataFile ? JSON.parse(dataFile.text) : clone(S.data));
  A.sha = editFile ? editFile.sha : null;
  A.cfgSha = cfgFile ? cfgFile.sha : null;
  if (cfgFile) S.config = JSON.parse(cfgFile.text);
  S.config.repo = repo;
  A.dirty = false;
}

/* --- First-time setup (and "forgot password") --- */
function showSetup(again = false) {
  const r = S.config.repo || guessRepo();
  const tokenUrl = 'https://github.com/settings/personal-access-tokens/new';
  openSheet('setup', 'Setup Admin (sekali sahaja)', `
    ${again ? '<div class="note warn">Ini akan menggantikan password admin lama. Anda perlukan token GitHub yang baru (token lama tidak boleh dibaca semula).</div>' : ''}
    <div class="note"><b>Langkah 1: Buat token GitHub (percuma)</b><ol>
      <li>Buka <a href="${tokenUrl}" target="_blank" rel="noopener">github.com → Fine-grained token</a> (log masuk GitHub dahulu).</li>
      <li><b>Token name:</b> <code>One Stop Center</code>. <b>Expiration:</b> pilih tempoh (cth. 1 tahun).</li>
      <li><b>Repository access:</b> pilih <i>Only select repositories</i> → <code>${esc(r.name || 'OneStopCenter')}</code>.</li>
      <li><b>Permissions → Repository permissions → Contents:</b> pilih <i>Read and write</i>.</li>
      <li>Tekan <b>Generate token</b>, kemudian salin token (bermula dengan <code>github_pat_</code>).</li></ol></div>
    <form id="setup-form">
      <div class="note" style="background:var(--surface)"><b>Langkah 2: Isi maklumat di bawah</b></div>
      <label class="field"><span>Token GitHub</span><input class="input" id="su-token" type="password" autocomplete="off" placeholder="github_pat_…" required></label>
      <label class="field"><span>Password admin baru</span><input class="input" id="su-pw" type="password" autocomplete="new-password" minlength="8" required>
        <small>Sekurang-kurangnya 8 aksara. Guna password yang kuat. Password inilah yang admin akan guna untuk log masuk.</small></label>
      <label class="field"><span>Ulang password</span><input class="input" id="su-pw2" type="password" autocomplete="new-password" required></label>
      <details class="faq"><summary>Tetapan repo (biasanya tak perlu ubah)</summary><div style="padding:0 16px 6px">
        <label class="field"><span>Owner (nama akaun GitHub)</span><input class="input" id="su-owner" value="${esc(r.owner)}" required></label>
        <label class="field"><span>Repo</span><input class="input" id="su-repo" value="${esc(r.name)}" required></label>
        <label class="field"><span>Branch</span><input class="input" id="su-branch" value="${esc(r.branch || 'main')}" required>
          <small>Mesti sama dengan branch yang dipilih untuk GitHub Pages.</small></label></div></details>
      <div id="su-err" class="hidden"></div>
      <button class="btn block" type="submit">${icon('check')} Simpan & Mula</button>
    </form>`, { full: true });
  $('#setup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    busy(e.target.querySelector('button[type=submit]'), async () => {
      errBox('su-err', '');
      const token = $('#su-token').value.trim(), pw = $('#su-pw').value;
      const repo = { owner: $('#su-owner').value.trim(), name: $('#su-repo').value.trim(), branch: $('#su-branch').value.trim() };
      if (pw.length < 8) return errBox('su-err', 'Password mesti sekurang-kurangnya 8 aksara.');
      if (pw !== $('#su-pw2').value) return errBox('su-err', 'Password tidak sama. Sila taip semula.');
      try {
        const info = await gh(token, repoPath(repo));
        if (info.permissions && !info.permissions.push) throw new GhError(403, ghMessage(403));
        await startAdmin(token, pw, repo);
        const cfg = { repo, vault: await sealToken(token, pw), updated: new Date().toISOString() };
        A.cfgSha = await ghPutFile(token, repo, CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n', A.cfgSha, 'Setup admin One Stop Center');
        S.config = cfg;
        if (!A.sha) { // links.json missing in repo: create it from what the app shows
          A.sha = await ghPutFile(token, repo, DATA_PATH, JSON.stringify(A.draft, null, 2) + '\n', null, 'Cipta senarai pautan');
        }
        closeSheet('setup');
        toast('Setup berjaya! Anda kini log masuk sebagai admin.', 3500);
        openAdminPanel();
      } catch (err) { errBox('su-err', err.message); }
    });
  });
}

/* --- Admin panel --- */
function openAdminPanel() {
  openSheet('admin', 'Panel Admin', '', {
    full: true,
    foot: `<button class="btn ghost" data-act="admin-close">${icon('x')} Tutup</button>
           <button class="btn green block" id="publish-btn" data-act="publish">${icon('upload')} Simpan Data</button>`
  });
  renderAdmin();
}
function markDirty() { A.dirty = true; const d = $('#dirty'); if (d) d.classList.remove('hidden'); }
function renderAdmin() {
  const body = sheetBody('admin');
  if (!body) return;
  const tabs = [['links', 'link', 'Pautan'], ['ann', 'megaphone', 'Pengumuman'], ['onb', 'users', 'Pengguna Baru'], ['school', 'home', 'Sekolah'], ['security', 'shield', 'Keselamatan']];
  if (PREVIEW) { tabs.unshift(['release', 'upload', 'Versi App']); tabs.push(['history', 'clock', 'Sejarah']); }
  const pane = { release: adminRelease, links: adminLinks, ann: adminAnn, onb: adminOnb, school: adminSchool, security: adminSecurity, history: adminHistory }[A.tab]();
  const cols = tabs.length > 4 ? Math.ceil(tabs.length / 2) : tabs.length;
  body.innerHTML = `<div class="seg tabs" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${tabs.map(([id, ic, label]) => `<button class="${A.tab === id ? 'on' : ''}" data-act="admin-tab" data-tab="${id}">${icon(ic)}${label}</button>`).join('')}</div>
    <div id="dirty" class="dirty-bar ${A.dirty ? '' : 'hidden'}">${icon('info')} Ada perubahan belum disimpan. Tekan <b>Simpan Data</b>.</div>${pane}`;
  if (A.tab === 'security') bindSecurityForms();
  if (A.tab === 'release') loadReleaseInfo();
  if (A.tab === 'history') loadHistory();
  if (A.tab === 'onb') $('#onb-enabled')?.addEventListener('change', (e) => { A.draft.onboarding.enabled = e.target.checked; markDirty(); });
  if (A.tab === 'school') {
    body.querySelectorAll('[data-school]').forEach((el) => el.addEventListener('input', () => { A.draft.school[el.dataset.school] = el.value; markDirty(); }));
  }
}
/* --- Publish the preview version to the official site (preview app only) ---
   preview/release.json lists which preview files become which official files.
   Everything is copied in ONE commit using the GitHub Git API, so the official
   site never ends up half updated. */
const RELEASE_TARGETS = ['app.js', 'styles.css', 'index.html', 'sw.js', 'manifest.webmanifest'];
const REL = { official: null, loading: false, done: false, dataPending: null };
async function loadReleaseInfo() {
  if (REL.official || REL.loading) return;
  REL.loading = true;
  try {
    const txt = await (await fetch('app.js', { cache: 'no-store' })).text(); // <base href="../"> = official app.js
    REL.official = (txt.match(/APP_VERSION = '([^']+)'/) || [])[1] || '?';
  } catch { REL.official = '?'; }
  try { // draft data differs from the live data?
    const r = S.config.repo;
    const list = await gh(A.token, `${repoPath(r)}/contents/data?ref=${encodeURIComponent(r.branch)}`);
    const sha = (n) => (list.find((f) => f.name === n) || {}).sha;
    REL.dataPending = !!sha('draft.json') && sha('draft.json') !== sha('links.json');
  } catch { REL.dataPending = null; }
  REL.loading = false;
  if (A.tab === 'release') renderAdmin();
}
function adminRelease() {
  const [v, d, items, adminNotes] = CHANGELOG[0];
  const appPending = !!REL.official && REL.official !== APP_VERSION;
  const dataTxt = REL.dataPending == null ? '…' : REL.dataPending ? 'Ada perubahan belum terbit' : 'Sama dengan umum';
  const nothing = REL.official && REL.dataPending === false && !appPending;
  return `<div class="card" style="padding:16px;margin-bottom:12px">
      <div class="rel-row"><span>Versi umum sekarang</span><b class="ver-tag">${REL.official ? 'v' + esc(REL.official) : '…'}</b></div>
      <div class="rel-row"><span>Versi dalam OSC Admin</span><b class="ver-tag new">v${esc(APP_VERSION)}</b></div>
      <div class="rel-row"><span>Pautan, logo & pengumuman</span><b class="ver-tag ${REL.dataPending ? 'new' : ''}">${dataTxt}</b></div></div>
    ${appPending ? `<div class="ann sys" style="margin-bottom:14px"><span class="ann-tag">${icon('bell')} Pengumuman kepada pengguna v${esc(v)}</span>
      <p style="margin:6px 0 0">${changeItems(items).length ? changeItems(items).map((x) => '• ' + esc(x)).join('<br>') : 'Tiada pengumuman: versi ini hanya ada perubahan admin.'}</p><small>${esc(fmtDate(d))}</small></div>
    ${adminNotes ? `<div class="ann" style="margin-bottom:14px"><span class="ann-tag">${icon('lock')} Khas untuk admin (tidak diumumkan)</span>
      <p style="margin:6px 0 0">${changeItems(adminNotes).map((x) => '• ' + esc(x)).join('<br>')}</p></div>` : ''}` : ''}
    ${nothing || REL.done
      ? `<div class="note">${icon('check')} Semua sudah diterbitkan. App rasmi sama dengan OSC Admin.</div>`
      : `<div class="note warn">Selepas diterbitkan, semua pengguna akan nampak ${appPending ? `versi ${esc(APP_VERSION)}${REL.dataPending ? ' serta pautan & pengumuman terkini' : ''}` : 'pautan & pengumuman terkini'} dalam ~1 minit.${appPending ? ' Pengumuman versi baru akan keluar di loceng 🔔.' : ''}</div>
         <div id="rel-err" class="hidden"></div>
         <button class="btn block" style="background:#f59e0b;color:#1f2937" data-act="release-publish" ${REL.official && REL.dataPending != null ? '' : 'disabled'}>${icon('upload')} Terbitkan ke umum</button>`}
    <p class="foot-note">Butang hijau "Simpan Data" hanya menyimpan dalam OSC Admin. Tiada apa yang keluar kepada umum sehingga anda tekan <b>Terbitkan ke umum</b>.</p>`;
}
async function publishRelease(btn) {
  if (A.dirty) return toast('Tekan Simpan Data dahulu, kemudian terbitkan.', 4000);
  const appPending = REL.official !== APP_VERSION, dataPending = !!REL.dataPending;
  if (!appPending && !dataPending) return toast('Tiada perubahan untuk diterbitkan.');
  if (!confirm('Terbitkan semua perubahan OSC Admin kepada semua pengguna sekarang?')) return;
  const r = S.config.repo, base = repoPath(r), tok = A.token;
  await busy(btn, async () => {
    errBox('rel-err', '');
    try {
      const ref = await gh(tok, `${base}/git/ref/heads/${encodeURIComponent(r.branch)}`);
      const head = await gh(tok, `${base}/git/commits/${ref.object.sha}`);
      const tree = await gh(tok, `${base}/git/trees/${head.tree.sha}?recursive=1`);
      const blob = (path) => (tree.tree.find((x) => x.path === path && x.type === 'blob') || {}).sha;
      const relSha = blob('preview/release.json');
      if (!relSha) throw new Error('preview/release.json tidak dijumpai di GitHub.');
      const rel = JSON.parse(b64ToText((await gh(tok, `${base}/git/blobs/${relSha}`)).content));
      if (rel.version !== APP_VERSION) throw new Error(`Versi di GitHub (${rel.version}) berbeza dengan app ini (${APP_VERSION}). Tutup dan buka semula OSC Admin.`);
      const entries = appPending ? rel.files.map(([src, dest]) => {
        if (!RELEASE_TARGETS.includes(dest)) throw new Error('Fail tidak dibenarkan: ' + dest);
        const sha = blob(src);
        if (!sha) throw new Error('Fail tidak dijumpai: ' + src);
        return { path: dest, mode: '100644', type: 'blob', sha };
      }) : [];
      const draftSha = blob(DRAFT_PATH);
      // what is new for teachers, for the ready-made WhatsApp message
      const readData = async (sha) => (sha ? JSON.parse(b64ToText((await gh(tok, `${base}/git/blobs/${sha}`)).content)) : {});
      const fresh = draftSha && draftSha !== blob(DATA_PATH) ? newThings(await readData(blob(DATA_PATH)), await readData(draftSha)) : [];
      if (draftSha && draftSha !== blob(DATA_PATH)) entries.push({ path: DATA_PATH, mode: '100644', type: 'blob', sha: draftSha });
      if (!entries.length) throw new Error('Tiada perubahan untuk diterbitkan.');
      const newTree = await gh(tok, `${base}/git/trees`, { method: 'POST', body: JSON.stringify({ base_tree: head.tree.sha, tree: entries }) });
      const commit = await gh(tok, `${base}/git/commits`, { method: 'POST', body: JSON.stringify({
        message: appPending ? `Terbit versi ${APP_VERSION} ke umum (dari OSC Admin)` : 'Terbit pautan & pengumuman ke umum (dari OSC Admin)',
        tree: newTree.sha, parents: [ref.object.sha] }) });
      await gh(tok, `${base}/git/refs/heads/${encodeURIComponent(r.branch)}`, { method: 'PATCH', body: JSON.stringify({ sha: commit.sha }) });
      REL.done = true; REL.official = APP_VERSION; REL.dataPending = false;
      renderAdmin();
      toast('✅ Diterbitkan! Pengguna akan nampak dalam ~1 minit.', 5000);
      save(KEY_WA, waMessage(fresh));
      showWa();
    } catch (err) {
      errBox('rel-err', err.message || String(err));
    }
  });
}

/* --- WhatsApp: a ready-made message about what is new, to send to the teachers' group --- */
const KEY_WA = 'osc.pv.wa';
const PUBLIC_URL = 'https://onestopcenter.sekolahtinta.my/';
function newThings(before, after) {
  const old = new Map((before.links || []).map((l) => [l.id, l]));
  const kind = (u) => (/\.pdf($|\?)/i.test(String(u || '')) ? '📄 Dokumen baharu' : '🔗 Pautan baharu');
  const out = [];
  (after.links || []).filter((l) => !l.hidden).forEach((l) => {
    const was = old.get(l.id);
    if (!was) return out.push(`${kind(l.url)}: *${l.title}*`);
    // something added inside an existing box (e.g. a new document in Sports 2027)
    const urls = new Set([was.url, ...linkItems(was).map((it) => it.url)]);
    linkItems(l).filter((it) => !urls.has(it.url)).forEach((it) => out.push(`${kind(it.url)} dalam ${l.title}: *${it.title || l.title}*`));
  });
  const seen = new Set((before.announcements || []).map((a) => a.id));
  (after.announcements || []).filter((a) => !seen.has(a.id)).forEach((a) => out.push(`📣 Pengumuman: *${a.title}*`));
  return out;
}
function waMessage(items) {
  return `📢 *One Stop Center – Sekolah Tinta*\n\nAssalamualaikum cikgu-cikgu, ${items.length ? 'ada yang baharu:\n\n' + items.map((x) => '• ' + x).join('\n') : 'One Stop Center sudah dikemas kini.'}\n\nSila buka:\n${PUBLIC_URL}\n\nTerima kasih. 🙏`;
}
function showWa() {
  const msg = load(KEY_WA, '') || waMessage([]);
  openSheet('wa', 'Mesej WhatsApp', `<label class="field"><span>Ayat (boleh diubah)</span><textarea class="input" id="wa-text" rows="11" style="min-height:240px">${esc(msg)}</textarea></label>
    <a class="btn block wa-btn" id="wa-send" target="_blank" rel="noopener">${icon('share')} Hantar ke WhatsApp</a>
    <p class="foot-note">WhatsApp akan terbuka: pilih group, kemudian tekan hantar. Kalau baru diterbitkan, tunggu ~1 minit sebelum cikgu membukanya.</p>`);
  const box = $('#wa-text'), send = $('#wa-send');
  const set = () => { send.href = 'https://wa.me/?text=' + encodeURIComponent(box.value); };
  set();
  box.addEventListener('input', () => { set(); save(KEY_WA, box.value); });
}

/* --- Sejarah: every change made to the site, from the GitHub commit list --- */
const HIST = { list: null, loading: false, err: '' };
function commitWho(msg) {
  if (/^Kemas kini One Stop Center \(/.test(msg)) return ['Admin', 'Simpan Data'];
  if (/^Terbit /.test(msg)) return ['Admin', 'Terbit'];
  if (/^Muat naik video/.test(msg)) return ['Admin', 'Video'];
  if (/^Muat naik dokumen/.test(msg)) return ['Admin', 'Dokumen'];
  if (/^(Sembunyi|Tunjuk) pautan/.test(msg)) return ['Admin', 'Sembunyi / Tunjuk'];
  if (/^(Setup admin|Tukar password|Tukar token)/i.test(msg)) return ['Admin', 'Keselamatan'];
  return ['AI', 'Claude'];
}
async function loadHistory(force) {
  if ((HIST.list && !force) || HIST.loading) return;
  HIST.loading = true; HIST.err = '';
  if (force) renderAdmin();
  try {
    const r = S.config.repo;
    HIST.list = await gh(A.token, `${repoPath(r)}/commits?sha=${encodeURIComponent(r.branch)}&per_page=30`);
  } catch (err) { HIST.err = err.message || String(err); }
  HIST.loading = false;
  if (A.tab === 'history') renderAdmin();
}
function adminHistory() {
  const head = `<div class="rel-row" style="margin-bottom:8px"><span>30 perubahan terkini</span>
    <button class="btn ghost sm" data-act="history-refresh">${icon('rotate')} Muat semula</button></div>`;
  if (HIST.err) return head + `<div class="note warn">${esc(HIST.err)}</div>`;
  if (!HIST.list || HIST.loading) return head + `<div class="note">${icon('clock')} Memuatkan sejarah…</div>`;
  const fmt = (iso) => new Date(iso).toLocaleString('ms-MY', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  return head + `<div class="list hist">${HIST.list.map((c) => {
    const msg = String(c.commit.message || '').split('\n')[0];
    const [who, what] = commitWho(msg);
    return `<a class="row hist-row" href="${esc(c.html_url)}" target="_blank" rel="noopener">
      <span class="hist-who ${who === 'AI' ? 'ai' : ''}">${who === 'AI' ? '✨ AI' : '👤 Admin'}</span>
      <span class="row-txt"><b>${esc(msg)}</b><span>${esc(fmt(c.commit.author.date))} • ${esc(what)}</span></span></a>`;
  }).join('')}</div>`;
}

function adminLinks() {
  const L = A.draft.links;
  const SH = { square: 'PETAK', wide: 'LEBAR', auto: 'AUTO' };
  return `<button class="btn block" data-act="link-edit" style="margin-bottom:14px">${icon('plus')} Tambah Pautan Baru</button>
    <button class="btn ghost block" data-act="wa-open" style="margin-bottom:14px">${icon('share')} Mesej WhatsApp untuk group cikgu</button>
    ${miniLayout(L)}
    ${L.length ? `<div class="list">${L.map((l, i) => `<div class="row c-${esc(l.color)} ${l.hidden ? 'off' : ''}">
      <button class="row-main" data-act="link-edit" data-id="${esc(l.id)}"><span class="qicon${iconCls(l)}">${linkIcon(l)}</span>
        <span class="row-txt"><b>${esc(l.title || '(tiada nama)')}</b><span>${isGroup(l) ? `${linkItems(l).length} pautan: ${esc(linkItems(l).map((it) => it.title).join(', '))}` : esc(l.url || '⚠ Tiada URL')}</span>
        <i>${[l.hidden && '🙈 DISEMBUNYIKAN', l.quickAccess ? `PAUTAN UTAMA (${SH[shapeOf(l)]})` : 'PAUTAN LAIN', l.featured && 'PILIHAN', l.main && 'MAIN'].filter(Boolean).join(' • ')}</i></span></button>
      <button class="icon-btn eye ${l.hidden ? 'on' : ''}" data-act="link-hide" data-i="${i}" aria-label="${l.hidden ? 'Tunjuk' : 'Sembunyi'}" title="${l.hidden ? 'Tunjuk semula' : 'Sembunyikan'}">${icon(l.hidden ? 'eyeoff' : 'eye')}</button>
      <button class="icon-btn" data-act="link-move" data-i="${i}" data-dir="-1" ${i === 0 ? 'disabled' : ''} aria-label="Naik">${icon('up')}</button>
      <button class="icon-btn" data-act="link-move" data-i="${i}" data-dir="1" ${i === L.length - 1 ? 'disabled' : ''} aria-label="Turun">${icon('down')}</button>
    </div>`).join('')}</div>` : emptyBox('link', 'Tiada pautan', 'Tekan "Tambah Pautan Baru".')}
    <p class="foot-note">Susunan di sini = susunan asal untuk semua pengguna. Tekan pautan untuk edit atau padam. Tekan 👁 untuk sembunyikan atau tunjuk semula pautan: ia berlaku <b>terus</b> kepada cikgu (dalam ~1 minit) tanpa perlu Terbitkan.</p>`;
}
function adminAnn() {
  const a = A.draft.announcements;
  return `<button class="btn block" data-act="ann-edit" style="margin-bottom:14px">${icon('plus')} Tambah Pengumuman</button>
    ${a.length ? a.map((x) => `<div class="ann"><span class="ann-tag">${safeVideo(x.video) ? `${icon('video')} VIDEO • POP-UP SAHAJA` : x.display === 'popup' ? `${icon('megaphone')} POP-UP + LOCENG` : `${icon('bell')} LOCENG SAHAJA`}</span>
      <b>${esc(x.title)}</b><p>${esc(x.body)}</p><small>${esc(fmtDate(x.date))}</small>
      <div style="display:flex;gap:8px;margin-top:10px"><button class="btn ghost" data-act="ann-edit" data-id="${esc(x.id)}">${icon('edit')} Edit</button>
      <button class="btn ghost" style="color:#e11d48" data-act="ann-del" data-id="${esc(x.id)}">${icon('trash')} Padam</button></div></div>`).join('')
      : emptyBox('megaphone', 'Tiada pengumuman', '')}
    <p class="foot-note">Pengumuman terbaru dipaparkan di atas. <b>Pop-up</b>: keluar sekali selepas skrin pembuka, pengguna tekan OK, kemudian kekal dalam loceng 🔔. <b>Loceng sahaja</b>: hanya titik pada loceng. Pengumuman <b>video</b> hanya keluar sebagai pop-up.</p>`;
}
function adminOnb() {
  const o = A.draft.onboarding, L = o.steps;
  const sub = (st) => st.type === 'language' ? 'English • Bahasa Melayu • العربية'
    : st.type === 'video' ? (safeVideo(st.video) ? (st.title || (isIntro(st.video) ? 'Video pengenalan One Stop Center' : 'Video')) : '⚠ Belum ada video') : (st.title || '⚠ Tiada tajuk');
  return `<label class="check"><input type="checkbox" id="onb-enabled" ${o.enabled !== false ? 'checked' : ''}><div><b>Paparan pengguna baru</b><span>Keluar sekali sahaja, kali pertama telefon itu membuka app, sebelum halaman Utama</span></div></label>
    ${L.length ? `<div class="list">${L.map((st, i) => `<div class="row c-blue">
      <button class="row-main" data-act="onb-edit" data-i="${i}"><span class="qicon">${icon(ONB_TYPES[st.type][0])}</span>
        <span class="row-txt"><b>Paparan ${i + 1}: ${ONB_TYPES[st.type][1]}</b><span>${esc(sub(st))}</span></span></button>
      <button class="icon-btn" data-act="onb-move" data-i="${i}" data-dir="-1" ${i === 0 ? 'disabled' : ''} aria-label="Naik">${icon('up')}</button>
      <button class="icon-btn" data-act="onb-move" data-i="${i}" data-dir="1" ${i === L.length - 1 ? 'disabled' : ''} aria-label="Turun">${icon('down')}</button>
    </div>`).join('')}</div>` : emptyBox('users', 'Tiada paparan', 'Tambah paparan di bawah.')}
    <div class="grp-label">Tambah paparan</div>
    <div class="shape-pick">${Object.entries(ONB_TYPES).map(([k, [ic, label]]) => `<button type="button" class="shape-box" data-act="onb-add" data-type="${k}"><span class="disp-ic">${icon(ic)}</span><b>${label}</b><small>${{ video: 'Muat naik video', language: '3 bahasa', message: 'Tajuk & teks' }[k]}</small></button>`).join('')}</div>
    <button class="btn ghost block" data-act="onb-try" style="margin-top:14px">${icon('smartphone')} Cuba paparan pengguna baru</button>
    <p class="foot-note">Susunan di sini = turutan paparan. Tekan paparan untuk edit atau padam. Tekan <b>Simpan Data</b>, kemudian <b>Terbitkan ke umum</b>. Untuk uji di telefon, buka app dengan <b>?mula</b> di hujung alamat.</p>`;
}
function showOnbEditor(i) {
  const L = A.draft.onboarding.steps, st = L[i];
  if (!st) return;
  const vid = safeVideo(st.video);
  const del = `<button type="button" class="btn danger" data-act="onb-del" data-i="${i}">${icon('trash')}</button>`;
  openSheet('onbed', `Paparan ${i + 1}: ${ONB_TYPES[st.type][1]}`, st.type === 'language'
    ? `<div class="note">Pengguna memilih bahasa app: English, Bahasa Melayu atau العربية. Bahasa yang dipilih terus digunakan di halaman Utama. Tiada tetapan lain untuk paparan ini.</div>
       <div style="display:flex;gap:10px;margin-top:14px">${del}<button type="button" class="btn block" data-act="close-sheet-onbed">${icon('check')} OK</button></div>`
    : `<form id="onb-form">
    <label class="field"><span>Tajuk${st.type === 'message' ? ' *' : ''}</span><input class="input" name="title" value="${esc(st.title || '')}" ${st.type === 'message' ? 'required' : ''} maxlength="80"></label>
    <label class="field"><span>Teks</span><textarea class="input" name="body" maxlength="600">${esc(st.body || '')}</textarea></label>
    ${st.type === 'video' ? `<div class="field"><span>Video *</span>
      <div class="vid-up">
        <video id="onbv-vprev" class="${vid ? '' : 'hidden'}" ${vid ? `src="${esc(vid)}"` : ''} controls playsinline preload="metadata"></video>
        <div class="logo-btns">
          <label class="btn ghost" id="onbv-vbtn">${icon('video')} ${vid ? 'Tukar video' : 'Muat naik video'}<input type="file" id="onbv-vfile" accept="video/mp4,video/webm,video/quicktime" class="sr"></label>
          <button type="button" class="btn ghost ${vid ? '' : 'hidden'}" id="onbv-vdel" style="color:#e11d48">${icon('trash')} Buang video</button>
        </div>
      </div>
      <input type="hidden" name="video" id="onbv-video" value="${esc(vid)}">
      <small id="onbv-vnote">MP4 disyorkan (potret sesuai untuk telefon), maksimum ${VIDEO_MAX_MB} MB.</small></div>` : ''}
    <div id="onbv-err" class="hidden"></div>
    <div style="display:flex;gap:10px;margin-top:8px">${del}<button class="btn block" type="submit">${icon('check')} Kemas kini</button></div></form>`, { full: true, back: true });
  if (st.type === 'language') return;
  if (st.type === 'video') bindVideoField('onbv');
  $('#onb-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (S.vidUploading) return errBox('onbv-err', 'Tunggu sehingga video selesai dimuat naik.');
    const f = new FormData(e.target);
    if (st.type === 'video' && !safeVideo(f.get('video'))) return errBox('onbv-err', 'Sila muat naik video dahulu.');
    Object.assign(st, { title: String(f.get('title') || '').trim(), body: String(f.get('body') || '').trim() });
    if (st.type === 'video') st.video = safeVideo(f.get('video'));
    markDirty(); closeSheet('onbed'); renderAdmin();
    toast('Paparan dikemas kini (belum diterbit)');
  });
}
function adminSchool() {
  const sc = A.draft.school;
  const f = (k, label, ph = '', type = 'text') => `<label class="field"><span>${label}</span><input class="input" type="${type}" data-school="${k}" value="${esc(sc[k] || '')}" placeholder="${esc(ph)}"></label>`;
  return `${f('appName', 'Nama app', 'One Stop Center')}${f('name', 'Nama sekolah', 'Sekolah Tinta')}${f('tagline', 'Tagline', 'Learn • Grow • Make a Difference')}
    ${f('motto', 'Moto (skrin pembuka)', 'Small Steps, Big Future')}${f('values', 'Nilai (skrin pembuka)', 'ILMU • ADAB • MASA DEPAN')}
    <div class="grp-label">Notifikasi telefon</div>
    ${f('notifUrl', 'URL notifikasi (Web app Apps Script, berakhir /exec)', 'https://script.google.com/macros/s/…/exec', 'url')}
    <div class="grp-label">Hubungi pejabat (Bantuan & Sokongan)</div>
    ${f('phone', 'No. telefon', '03-1234 5678', 'tel')}${f('email', 'Email', 'pejabat@sekolah.edu.my', 'email')}${f('address', 'Alamat')}${f('officeHours', 'Waktu pejabat')}`;
}
function adminSecurity() {
  const r = S.config.repo;
  const hist = `https://github.com/${encodeURIComponent(r.owner)}/${encodeURIComponent(r.name)}/commits/${encodeURIComponent(r.branch)}/${DATA_PATH}`;
  return `${PREVIEW ? `<div class="note">🔓 Telefon ini sudah diingati: Panel Admin terus dibuka tanpa password. Password hanya diminta sekali pada telefon baru.</div>` : ''}
    <div class="note">Disambung ke repo <code>${esc(r.owner)}/${esc(r.name)}</code> (branch <code>${esc(r.branch)}</code>).<br>
      <a href="${hist}" target="_blank" rel="noopener">Lihat sejarah perubahan</a>. Setiap simpanan direkod & boleh dikembalikan.</div>
    <form id="pw-form" class="card" style="padding:18px;margin-bottom:16px"><b style="display:block;margin-bottom:12px">Tukar password admin</b>
      <label class="field"><span>Password baru</span><input class="input" id="np1" type="password" minlength="8" autocomplete="new-password" required></label>
      <label class="field"><span>Ulang password baru</span><input class="input" id="np2" type="password" autocomplete="new-password" required></label>
      <div id="pw-err" class="hidden"></div><button class="btn block" type="submit">${icon('key')} Tukar Password</button></form>
    <form id="tk-form" class="card" style="padding:18px"><b style="display:block;margin-bottom:6px">Tukar token GitHub</b>
      <p style="margin:0 0 12px;color:var(--muted);font-size:14px">Guna ini bila token lama hampir luput. Password kekal sama.</p>
      <label class="field"><span>Token baru</span><input class="input" id="nt" type="password" placeholder="github_pat_…" autocomplete="off" required></label>
      <div id="tk-err" class="hidden"></div><button class="btn block" type="submit">${icon('rotate')} Tukar Token</button></form>
    <button class="btn ghost block" data-act="admin-logout" style="margin-top:16px;color:#e11d48">${icon('logout')} Log keluar dari telefon ini</button>
    <p class="foot-note">Log keluar hanya jika telefon ini bukan milik anda. Selepas itu password perlu dimasukkan semula.</p>`;
}
async function saveVault(token, password, msg) {
  const cfg = { repo: S.config.repo, vault: await sealToken(token, password), updated: new Date().toISOString() };
  A.cfgSha = await ghPutFile(token, S.config.repo, CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n', A.cfgSha, msg);
  S.config = cfg;
}
function bindSecurityForms() {
  $('#pw-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    busy(e.target.querySelector('button'), async () => {
      errBox('pw-err', '');
      const p1 = $('#np1').value;
      if (p1.length < 8) return errBox('pw-err', 'Password mesti sekurang-kurangnya 8 aksara.');
      if (p1 !== $('#np2').value) return errBox('pw-err', 'Password tidak sama.');
      try { await saveVault(A.token, p1, 'Tukar password admin'); A.password = p1; if (PREVIEW) localStorage.setItem(KEY_PW, p1); e.target.reset(); toast('Password berjaya ditukar.'); }
      catch (err) { errBox('pw-err', err.message); }
    });
  });
  $('#tk-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    busy(e.target.querySelector('button'), async () => {
      errBox('tk-err', '');
      const nt = $('#nt').value.trim();
      try {
        const info = await gh(nt, repoPath(S.config.repo));
        if (info.permissions && !info.permissions.push) throw new GhError(403, ghMessage(403));
        await saveVault(nt, A.password, 'Tukar token admin');
        A.token = nt; e.target.reset(); toast('Token berjaya ditukar.');
      } catch (err) { errBox('tk-err', err.message); }
    });
  });
}

/* --- Logo upload: shrink the picture in the browser and keep it inside links.json --- */
function shrinkImage(file, size = 160) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const g = c.getContext('2d');
      const k = Math.min(size / img.width, size / img.height);
      const w = img.width * k, h = img.height * k;
      g.imageSmoothingQuality = 'high';
      g.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
      let out = c.toDataURL('image/webp', 0.86);
      if (!out.startsWith('data:image/webp')) out = c.toDataURL('image/png');
      resolve(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')); };
    img.src = url;
  });
}
function bindLogoUpload(l) {
  const prev = $('#logo-prev'), data = $('#logo-data'), del = $('#logo-del');
  const show = () => {
    const tmp = { ...l, image: data.value, icon: (document.querySelector('#link-form [name=icon]:checked') || {}).value || l.icon };
    prev.className = `logo-prev qicon c-${(document.querySelector('#link-form [name=color]:checked') || {}).value || l.color}${iconCls(tmp)}`;
    prev.innerHTML = linkIcon(tmp);
    del.classList.toggle('hidden', !data.value);
  };
  $('#logo-file').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) return toast('Sila pilih fail gambar (PNG/JPG).');
    try { data.value = await shrinkImage(f); show(); toast('Logo dimuat naik (belum diterbit)'); }
    catch { toast('Gambar tidak dapat dibaca. Cuba fail lain.'); }
    e.target.value = '';
  });
  del.addEventListener('click', () => { data.value = ''; show(); });
  $('#link-form').addEventListener('change', (e) => { if (e.target.name === 'icon' || e.target.name === 'color') show(); });
}

/* --- Link editor --- */
function showLinkEditor(id) {
  const existing = id ? A.draft.links.find((l) => l.id === id) : null;
  const l = existing ? clone(existing) : { id: uid(), title: '', description: '', url: 'https://', category: 'SCHOOL', icon: 'globe', color: 'blue', quickAccess: false, featured: false, main: false };
  openSheet('linked', existing ? 'Edit Pautan' : 'Pautan Baru', `<form id="link-form">
    <label class="field"><span>Nama *</span><input class="input" name="title" value="${esc(l.title)}" required maxlength="60" placeholder="cth. Website Sekolah Tinta"></label>
    <label class="field"><span>Penerangan ringkas</span><textarea class="input" name="description" rows="2" style="min-height:0" maxlength="120" placeholder="cth. Tempahan bilik & makmal">${esc(l.description)}</textarea></label>
    <div class="field"><span>Pautan dalam kotak ini *</span>
      <div class="li-list" id="li-list">${(linkItems(l).length ? l.items : [{ title: '', url: l.url || 'https://' }]).map(liRow).join('')}</div>
      <button type="button" class="btn ghost block" id="li-add">${icon('plus')} Tambah pautan</button>
      <label class="btn ghost block" id="pdf-btn">${icon('upload')} Muat naik dokumen PDF<input type="file" id="pdf-file" accept="application/pdf,.pdf" class="sr"></label>
      <small id="pdf-note">PDF sahaja, maksimum ${PDF_MAX_MB} MB. <b>Sesiapa yang ada alamatnya boleh membuka fail ini</b>: jangan muat naik maklumat peribadi (cth. No. KP, telefon atau alamat murid).</small>
      <small>Satu pautan: kotak terus membuka pautan itu. Dua atau lebih: kotak memaparkan senarai tajuk (contoh Sport Day: Pendaftaran, Jadual acara…). URL mesti bermula dengan https://</small></div>
    <input type="hidden" name="category" value="${esc(l.category || 'SCHOOL')}"><!-- categories hidden: One Stop Center is for teachers only -->
    <div class="field"><span>Logo sendiri (pilihan)</span>
      <div class="logo-up">
        <span class="logo-prev qicon c-${esc(l.color)}${iconCls(l)}" id="logo-prev">${linkIcon(l)}</span>
        <div class="logo-btns">
          <label class="btn ghost">${icon('upload')} Muat naik logo<input type="file" id="logo-file" accept="image/*" class="sr"></label>
          <button type="button" class="btn ghost ${safeImg(l.image) ? '' : 'hidden'}" id="logo-del" style="color:#e11d48">${icon('trash')} Buang logo</button>
        </div>
      </div>
      <input type="hidden" name="image" id="logo-data" value="${esc(safeImg(l.image))}">
      <small>PNG/JPG. Logo akan dikecilkan secara automatik. Jika tiada logo, ikon di bawah digunakan.</small></div>
    <div class="field"><span>Ikon</span><div class="pick">${PICK_ICONS.map((ic) => `<label><input type="radio" name="icon" value="${ic}" ${l.icon === ic ? 'checked' : ''} aria-label="${ic}"><span class="sw">${icon(ic)}</span></label>`).join('')}</div></div>
    <div class="field"><span>Warna</span><div class="pick">${COLORS.map((c) => `<label class="c-${c}"><input type="radio" name="color" value="${c}" ${l.color === c ? 'checked' : ''} aria-label="${c}"><span class="sw"><span class="dotc"></span></span></label>`).join('')}</div></div>
    <label class="check"><input type="checkbox" name="quickAccess" ${l.quickAccess ? 'checked' : ''}><div><b>Pautan Utama</b><span>Papar di halaman Utama. Jika tidak ditanda, ia masuk Pautan Lain di tab Laman sahaja</span></div></label>
    <div class="field"><span>Bentuk kad di halaman Utama</span><div class="shape-pick">
      ${[['square', 'Petak', 'Kotak, 2 sebaris'], ['wide', 'Lebar', 'Satu baris penuh'], ['auto', 'Auto', 'Petak; jadi lebar jika tinggal seorang']].map(([v, b, sub]) => `<label><input type="radio" name="shape" value="${v}" ${shapeOf(l) === v ? 'checked' : ''}>
        <span class="shape-box"><span class="shape-ic ${v}"><i></i><i></i></span><b>${b}</b><small>${sub}</small></span></label>`).join('')}
    </div></div>
    <label class="check"><input type="checkbox" name="featured" ${l.featured ? 'checked' : ''}><div><b>Label "Pilihan"</b><span>Tambah tanda "Pilihan" (Featured) pada kad lebar</span></div></label>
    <label class="check"><input type="checkbox" name="main" ${l.main ? 'checked' : ''}><div><b>Label MAIN</b><span>Untuk laman utama sekolah</span></div></label>
    <div id="le-err" class="hidden"></div>
    <div style="display:flex;gap:10px;margin-top:8px">
      ${existing ? `<button type="button" class="btn danger" data-act="link-del" data-id="${esc(l.id)}">${icon('trash')}</button>` : ''}
      <button class="btn block" type="submit">${icon('check')} ${existing ? 'Kemas kini' : 'Tambah'}</button></div>
    <p class="foot-note">${PREVIEW ? 'Perubahan disimpan dalam OSC Admin dahulu (<b>Simpan Data</b>), dan hanya keluar kepada umum selepas <b>Terbitkan ke umum</b>.' : 'Perubahan hanya diterbitkan selepas anda tekan <b>Simpan Data</b>.'}</p></form>`, { full: true, back: true });
  bindLogoUpload(l);
  bindLinkRows();
  bindPdfUpload(!existing);
  $('#link-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    if (S.pdfUploading) return errBox('le-err', 'Tunggu sehingga dokumen selesai dimuat naik.');
    const rows = [...document.querySelectorAll('#li-list .li-row')].map((r) => ({ title: r.querySelector('.li-t').value.trim(), url: r.querySelector('.li-u').value.trim() }))
      .filter((r) => r.url && !/^https?:\/\/$/i.test(r.url));
    if (!rows.length) return errBox('le-err', 'Masukkan sekurang-kurangnya satu URL. Contoh: https://www.sekolahtinta.edu.my');
    const bad = rows.find((r) => !safeUrl(r.url));
    if (bad) return errBox('le-err', `URL tidak sah: ${bad.url}. URL mesti bermula dengan https://`);
    if (rows.length > 1 && rows.some((r) => !r.title)) return errBox('le-err', 'Setiap pautan perlu tajuk (contoh: Pendaftaran) bila ada lebih dari satu pautan.');
    const url = rows.length === 1 ? rows[0].url : '';
    if (rows.length > 1) l.items = rows.map((r) => ({ id: uid(), ...r })); else delete l.items;
    Object.assign(l, {
      title: String(f.get('title')).trim(), description: String(f.get('description')).trim(), url,
      category: String(f.get('category')).trim().toUpperCase() || 'SCHOOL', icon: f.get('icon') || 'globe', color: f.get('color') || 'blue',
      image: safeImg(f.get('image')),
      quickAccess: f.has('quickAccess'), featured: f.has('featured'), main: f.has('main'),
      shape: ['square', 'wide', 'auto'].includes(f.get('shape')) ? f.get('shape') : 'auto'
    });
    if (existing) { Object.assign(existing, l); if (!l.items) delete existing.items; } else A.draft.links.push(l);
    markDirty();
    closeSheet('linked');
    renderAdmin();
    toast(existing ? 'Pautan dikemas kini (belum diterbit)' : 'Pautan ditambah (belum diterbit)');
  });
}
/* Link editor: upload a PDF into the repo (media/) and put its address into the link rows. */
const PDF_MAX_MB = 20;
function bindPdfUpload(isNew) {
  const file = $('#pdf-file'), btn = $('#pdf-btn'), note = $('#pdf-note'), help = note.innerHTML;
  file.addEventListener('change', async () => {
    const f = file.files[0];
    file.value = '';
    if (!f || S.pdfUploading) return;
    if (f.type !== 'application/pdf' && !/\.pdf$/i.test(f.name)) return errBox('le-err', 'Fail ini bukan PDF. Pilih fail PDF.');
    if (f.size > PDF_MAX_MB * 1024 * 1024) return errBox('le-err', `Dokumen terlalu besar (${(f.size / 1048576).toFixed(1)} MB). Maksimum ${PDF_MAX_MB} MB.`);
    errBox('le-err', '');
    S.pdfUploading = true;
    btn.classList.add('busy');
    note.textContent = `Sedang muat naik dokumen (${(f.size / 1048576).toFixed(1)} MB)… Jangan tutup halaman ini.`;
    try {
      const name = f.name.replace(/\.pdf$/i, '').trim();
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'dokumen';
      const path = `media/${slug}-${Date.now().toString(36)}.pdf`;
      const b64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
      const repo = S.config.repo;
      await gh(A.token, `${repoPath(repo)}/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message: 'Muat naik dokumen PDF (dari OSC Admin)', content: b64, branch: repo.branch }) });
      const form = $('#link-form'), list = $('#li-list');
      if (!form || !list) return;
      let row = [...list.children].find((r) => /^(https?:\/\/)?$/i.test(r.querySelector('.li-u').value.trim()));
      if (!row) { $('#li-add').click(); row = list.lastElementChild; }
      row.querySelector('.li-u').value = new URL(path, document.baseURI).href;
      if (!row.querySelector('.li-t').value) row.querySelector('.li-t').value = name.slice(0, 60);
      if (!form.elements.title.value) form.elements.title.value = name.slice(0, 60);
      if (isNew && form.querySelector('[name="icon"][value="file"]')) form.querySelector('[name="icon"][value="file"]').checked = true;
      note.innerHTML = '✅ Dokumen dimuat naik. Tekan <b>Tambah / Kemas kini</b>, <b>Simpan Data</b>, kemudian <b>Terbitkan ke umum</b>.';
    } catch (err) {
      errBox('le-err', 'Dokumen gagal dimuat naik: ' + (err.message || err));
      note.innerHTML = help;
    } finally { S.pdfUploading = false; btn.classList.remove('busy'); }
  });
}
/* Link editor: the list of links inside one box. */
function liRow(it = { title: '', url: 'https://' }) {
  return `<div class="li-row"><span class="li-n"></span><div class="li-f">
      <input class="input li-t" value="${esc(it.title || '')}" maxlength="60" placeholder="Tajuk (cth. Pendaftaran)">
      <input class="input li-u" type="url" inputmode="url" value="${esc(it.url || '')}" placeholder="https://…"></div>
    <div class="li-b"><button type="button" class="icon-btn" data-li="up" aria-label="Naik">${icon('up')}</button>
      <button type="button" class="icon-btn" data-li="down" aria-label="Turun">${icon('down')}</button>
      <button type="button" class="icon-btn" data-li="del" aria-label="Buang" style="color:#e11d48">${icon('trash')}</button></div></div>`;
}
function bindLinkRows() {
  const list = $('#li-list');
  const refresh = () => {
    const rows = [...list.children];
    list.classList.toggle('single', rows.length === 1);
    rows.forEach((r, i) => { r.querySelector('.li-n').textContent = i + 1; });
  };
  refresh();
  $('#li-add').addEventListener('click', () => {
    list.insertAdjacentHTML('beforeend', liRow());
    refresh();
    list.lastElementChild.querySelector('.li-t').focus();
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('[data-li]');
    if (!b) return;
    const row = b.closest('.li-row');
    if (b.dataset.li === 'up' && row.previousElementSibling) list.insertBefore(row, row.previousElementSibling);
    if (b.dataset.li === 'down' && row.nextElementSibling) list.insertBefore(row.nextElementSibling, row);
    if (b.dataset.li === 'del') { if (list.children.length > 1) row.remove(); else { row.querySelector('.li-u').value = 'https://'; row.querySelector('.li-t').value = ''; } }
    refresh();
  });
}
function showAnnEditor(id) {
  const existing = id ? A.draft.announcements.find((a) => a.id === id) : null;
  const a = existing ? clone(existing) : { id: uid(), title: '', body: '', date: today(), display: 'popup' };
  const vid = safeVideo(a.video);
  const disp = vid || a.display === 'popup' ? 'popup' : 'bell';
  openSheet('anned', existing ? 'Edit Pengumuman' : 'Pengumuman Baru', `<form id="ann-form">
    <label class="field"><span>Tajuk *</span><input class="input" name="title" value="${esc(a.title)}" required maxlength="80"></label>
    <label class="field"><span>Isi</span><textarea class="input" name="body" maxlength="600">${esc(a.body)}</textarea></label>
    <div class="field"><span>Cara paparan</span><div class="shape-pick two" id="ann-disp">
      ${[['popup', 'megaphone', 'Pop-up', 'Keluar selepas skrin pembuka, pengguna tekan OK. Kemudian kekal dalam loceng'], ['bell', 'bell', 'Loceng sahaja', 'Tiada pop-up. Hanya masuk ke loceng 🔔']].map(([v, ic, b, sub]) => `<label><input type="radio" name="display" value="${v}" ${disp === v ? 'checked' : ''}>
        <span class="shape-box"><span class="disp-ic">${icon(ic)}</span><b>${b}</b><small>${sub}</small></span></label>`).join('')}
    </div></div>
    <div class="field"><span>Video (pilihan)</span>
      <div class="vid-up">
        <video id="ann-vprev" class="${vid ? '' : 'hidden'}" ${vid ? `src="${esc(vid)}"` : ''} controls playsinline preload="metadata"></video>
        <div class="logo-btns">
          <label class="btn ghost" id="ann-vbtn">${icon('video')} ${vid ? 'Tukar video' : 'Muat naik video'}<input type="file" id="ann-vfile" accept="video/mp4,video/webm,video/quicktime" class="sr"></label>
          <button type="button" class="btn ghost ${vid ? '' : 'hidden'}" id="ann-vdel" style="color:#e11d48">${icon('trash')} Buang video</button>
        </div>
      </div>
      <input type="hidden" name="video" id="ann-video" value="${esc(vid)}">
      <small id="ann-vnote">MP4 disyorkan, maksimum ${VIDEO_MAX_MB} MB. Pengumuman video hanya keluar sebagai pop-up (tidak masuk loceng).</small></div>
    <label class="field"><span>Tarikh</span><input class="input" type="date" name="date" value="${esc(a.date)}"></label>
    <div id="ann-err" class="hidden"></div>
    <button class="btn block" type="submit" id="ann-save">${icon('check')} ${existing ? 'Kemas kini' : 'Tambah'}</button></form>`, { full: true, back: true });
  bindAnnVideo();
  $('#ann-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (S.vidUploading) return errBox('ann-err', 'Tunggu sehingga video selesai dimuat naik.');
    const f = new FormData(e.target);
    const video = safeVideo(f.get('video'));
    Object.assign(a, { title: String(f.get('title')).trim(), body: String(f.get('body')).trim(), date: f.get('date') || today(),
      display: video || f.get('display') === 'popup' ? 'popup' : 'bell', video });
    if (!video) delete a.video;
    if (existing) Object.assign(existing, a);
    else { a.id = uid(); A.draft.announcements.unshift(a); } // new id so users see the bell dot
    markDirty();
    closeSheet('anned');
    renderAdmin();
  });
}

/* Announcement video: uploaded straight to the repo (media/), shown to users only after
   the announcement is saved and published. */
const VIDEO_MAX_MB = 25;
function bindAnnVideo() {
  const hidden = $('#ann-video');
  const lockDisp = () => {
    const has = !!hidden.value;
    document.querySelectorAll('#ann-disp input').forEach((r) => { r.disabled = has && r.value === 'bell'; if (has && r.value === 'popup') r.checked = true; });
  };
  lockDisp();
  bindVideoField('ann', lockDisp, ' Pengumuman video hanya keluar sebagai pop-up (tidak masuk loceng).');
}
/* A video field: <pfx>-vfile, -vprev, -video (hidden path), -vnote, -vdel, -vbtn, -err. */
function bindVideoField(pfx, onChange = () => {}, extra = '') {
  const g = (k) => $(`#${pfx}-${k}`);
  const file = g('vfile'), prev = g('vprev'), hidden = g('video'), note = g('vnote'), del = g('vdel');
  const errId = `${pfx}-err`;
  file.addEventListener('change', async () => {
    const f = file.files[0];
    file.value = '';
    if (!f) return;
    if (!/^video\//.test(f.type) && !/\.(mp4|webm|mov)$/i.test(f.name)) return errBox(errId, 'Fail ini bukan video. Pilih fail MP4.');
    if (f.size > VIDEO_MAX_MB * 1024 * 1024) return errBox(errId, `Video terlalu besar (${(f.size / 1048576).toFixed(1)} MB). Maksimum ${VIDEO_MAX_MB} MB: kecilkan atau pendekkan video dahulu.`);
    errBox(errId, '');
    S.vidUploading = true;
    const btn = g('vbtn'); btn.classList.add('busy');
    note.textContent = `Sedang muat naik video (${(f.size / 1048576).toFixed(1)} MB)… Jangan tutup halaman ini.`;
    try {
      const ext = (f.name.match(/\.(mp4|webm|mov)$/i) || [])[1] || (f.type.includes('webm') ? 'webm' : f.type.includes('quicktime') ? 'mov' : 'mp4');
      const path = `media/${pfx === 'ann' ? 'ann' : 'onb'}-${Date.now().toString(36)}.${ext.toLowerCase()}`;
      const b64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
      const repo = S.config.repo;
      await gh(A.token, `${repoPath(repo)}/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message: `Muat naik video ${pfx === 'ann' ? 'pengumuman' : 'pengguna baru'} (dari OSC Admin)`, content: b64, branch: repo.branch }) });
      hidden.value = path;
      prev.src = URL.createObjectURL(f);
      prev.classList.remove('hidden'); del.classList.remove('hidden');
      const txt = [...btn.childNodes].find((n) => n.nodeType === 3 && n.nodeValue.trim()); if (txt) txt.nodeValue = ' Tukar video';
      note.textContent = '✅ Video dimuat naik. Tekan Tambah / Kemas kini, kemudian Simpan Data.' + extra;
      onChange();
    } catch (err) {
      errBox(errId, 'Video gagal dimuat naik: ' + (err.message || err));
      note.textContent = `MP4 disyorkan, maksimum ${VIDEO_MAX_MB} MB.`;
    } finally { S.vidUploading = false; btn.classList.remove('busy'); }
  });
  del.addEventListener('click', () => {
    hidden.value = ''; prev.removeAttribute('src'); prev.load(); prev.classList.add('hidden'); del.classList.add('hidden');
    note.textContent = `MP4 disyorkan, maksimum ${VIDEO_MAX_MB} MB.` + extra;
    onChange();
  });
}
/* Hide / show a link: takes effect for teachers straight away (no "Terbitkan ke umum" needed).
   Only the hidden flag of that one link is changed, in the live data and in the draft. A link that
   was never published is only changed in the draft (it appears when it is published). */
async function setLinkHidden(btn, i) {
  const l = A.draft.links[i];
  if (!l || btn.disabled) return;
  const hide = !l.hidden;
  btn.disabled = true; btn.classList.add('spin');
  try {
    const repo = S.config.repo, msg = `${hide ? 'Sembunyi' : 'Tunjuk'} pautan "${l.title}" (terus, dari OSC Admin)`;
    let live = false;
    for (const path of [...new Set([DATA_PATH, EDIT_PATH])]) {
      const f = await ghGetFile(A.token, repo, path);
      if (!f) continue;
      const d = JSON.parse(f.text);
      const x = (d.links || []).find((y) => y.id === l.id);
      if (!x) continue;
      if (hide) x.hidden = true; else delete x.hidden;
      const sha = await ghPutFile(A.token, repo, path, JSON.stringify(d, null, 2) + '\n', f.sha, msg);
      if (path === EDIT_PATH) A.sha = sha;
      if (path === DATA_PATH) live = true;
    }
    if (hide) l.hidden = true; else delete l.hidden;
    const u = S.data.links.find((y) => y.id === l.id);
    if (u) { if (hide) u.hidden = true; else delete u.hidden; save('osc.cache', S.data); render(); }
    if (!live && EDIT_PATH !== DATA_PATH) markDirty(); // not published yet: kept in the draft
    renderAdmin();
    toast(live ? `${hide ? '🙈' : '👁'} "${l.title}" ${hide ? 'disembunyikan' : 'ditunjuk semula'}. Cikgu akan nampak perubahan dalam ~1 minit.`
      : `"${l.title}" belum diterbitkan: ${hide ? 'ia akan kekal tersembunyi' : 'ia akan dipaparkan'} bila anda Terbitkan ke umum.`, 4500);
  } catch (err) {
    toast(err.message || String(err), 5000);
  } finally { if (btn.isConnected) { btn.disabled = false; btn.classList.remove('spin'); } }
}
async function publish(btn) {
  if (!A.dirty) return toast('Tiada perubahan untuk disimpan.');
  await busy(btn, async () => {
    try {
      const text = JSON.stringify(A.draft, null, 2) + '\n';
      A.sha = await ghPutFile(A.token, S.config.repo, EDIT_PATH, text, A.sha, `Kemas kini One Stop Center (${PREVIEW ? 'draf, ' : ''}${new Date().toLocaleString('ms-MY')})`);
      S.data = normalize(clone(A.draft));
      save('osc.cache', S.data);
      A.dirty = false;
      if (PREVIEW) REL.dataPending = true;
      renderAdmin();
      render();
      toast(PREVIEW ? '✅ Disimpan dalam OSC Admin. Belum keluar kepada umum: tekan Terbitkan ke umum (tab Versi App).'
        : '✅ Disimpan! Semua pengguna akan nampak dalam ~1 minit.', 5000);
    } catch (err) {
      toast(err.message, 6000);
      if (err.status === 409 || err.status === 422) {
        if (confirm('Data di GitHub lebih baru. Muat semula data terkini? (Perubahan anda yang belum disimpan akan hilang)')) {
          await startAdmin(A.token, A.password, S.config.repo); renderAdmin();
        }
      }
    }
  });
}
function adminLogout() {
  if (A.dirty && !confirm('Ada perubahan belum disimpan. Keluar juga?')) return;
  if (PREVIEW && localStorage.getItem(KEY_PW) && !confirm('Log keluar dari telefon ini? Password perlu dimasukkan semula selepas ini.')) return;
  localStorage.removeItem(KEY_PW);
  Object.assign(A, { token: null, password: null, draft: null, sha: null, dirty: false, tab: PREVIEW ? 'release' : 'links' });
  closeSheet('admin');
  toast('Anda telah log keluar.');
}

/* ---------------- Actions (event delegation) ---------------- */
const ACTIONS = {
  tab: (el) => setTab(el.dataset.tab),
  'go-websites': () => { S.wQuery = S.query; setTab('websites'); },
  'main-folder': (el) => { // toggle without re-rendering so the open / close animation plays
    if (S.wQuery.trim()) return;
    S.mainOpen = !S.mainOpen;
    el.setAttribute('aria-expanded', S.mainOpen);
    el.parentElement.classList.toggle('open', S.mainOpen);
  },
  nolink: () => toast(t('noLink')),
  group: (el) => showGroup(el.dataset.id),
  fav: (el) => {
    const id = el.dataset.id, i = S.favs.indexOf(id);
    if (i >= 0) S.favs.splice(i, 1); else S.favs.push(id);
    save('osc.favs', S.favs);
    toast(i >= 0 ? t('favRemoved') : t('favAdded'), 1500);
    render();
    if (i < 0) $(`[data-act="fav"][data-id="${CSS.escape(id)}"]`)?.classList.add('pop');
  },
  cat: (el) => { S.cat = el.dataset.cat; render(); },
  arrange: () => { S.arranging = !S.arranging; $('#home-body').innerHTML = homeBody(); fitHome(); },
  qmove: (el) => {
    const ids = quickLinks().map((l) => l.id), i = ids.indexOf(el.dataset.id), j = i + Number(el.dataset.dir);
    if (i < 0 || j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    S.order = ids; save('osc.order', ids);
    $('#home-body').innerHTML = homeBody();
  },
  announcements: showAnnouncements,
  appearance: showAppearance,
  notif: showNotif,
  'wa-open': () => showWa(),
  'push-on': async () => { await pushEnable(); closeSheet('pushask'); },
  lang: showLang,
  'reset-order': () => { S.order = null; localStorage.removeItem('osc.order'); toast(t('resetDone')); },
  install: showInstall,
  'gate-install': gateInstall,
  'gate-later': () => closeGate(),
  'gate-next': gateNext,
  'gate-close': () => closeGate(false),
  intro: () => showInstallGate(undefined, true),
  'gate-sound': () => {
    const v = $('#g-video');
    if (!v) return;
    v.muted = false; v.currentTime = 0; v.play().catch(() => {});
    $('#g-snd').classList.add('hidden');
  },
  'gate-video': () => {
    const v = $('#g-video');
    if (!v) return;
    if (v.muted) return ACTIONS['gate-sound']();
    if (v.paused) v.play().catch(() => {}); else v.pause();
  },
  'gate-done': () => { save(KEY_INSTALLED, true); closeGate(false); },
  'gate-copy': async () => {
    try { await navigator.clipboard.writeText(location.href.split('#')[0]); toast(t('linkCopied')); }
    catch { prompt(t('copyLink'), location.href.split('#')[0]); }
  },
  help: showHelp,
  about: showAbout,
  admin: showAdmin,
  'setup-again': () => { if (confirm('Setup semula akan menggantikan password admin. Teruskan?')) { closeSheet('login'); showSetup(true); } },
  'close-sheet': (el) => closeSheet(el.dataset.id),
  'set-theme': (el) => { S.prefs.theme = el.dataset.v; applyPrefs(); showAppearance.refresh(); },
  'set-accent': (el) => { S.prefs.accent = el.value; applyPrefs(); render(); },
  'set-lang': (el) => { S.prefs.lang = el.dataset.v; applyPrefs(); closeSheet('lang'); render(); animateView(); },
  'admin-tab': (el) => { A.tab = el.dataset.tab; renderAdmin(); },
  'link-edit': (el) => showLinkEditor(el.dataset.id),
  'link-move': (el) => {
    const L = A.draft.links, i = Number(el.dataset.i), j = i + Number(el.dataset.dir);
    if (j < 0 || j >= L.length) return;
    [L[i], L[j]] = [L[j], L[i]];
    markDirty(); renderAdmin();
  },
  'link-hide': (el) => setLinkHidden(el, Number(el.dataset.i)),
  'link-del': (el) => {
    const L = A.draft.links, i = L.findIndex((l) => l.id === el.dataset.id);
    if (i < 0 || !confirm(`Padam "${L[i].title}"?`)) return;
    L.splice(i, 1); markDirty(); closeSheet('linked'); renderAdmin(); toast('Pautan dipadam (belum diterbit)');
  },
  'ann-edit': (el) => showAnnEditor(el.dataset.id),
  'pop-ok': (el) => popOk(el.dataset.id),
  'onb-next': () => $('#onb')?._next(),
  'onb-skip': () => $('#onb')?._skip(),
  'onb-lang': (el) => { S.prefs.lang = el.dataset.v; applyPrefs(); render(); $('#onb')?._show(); },
  'onb-sound': () => {
    const v = $('#onb-video');
    if (!v) return;
    v.muted = false; v.currentTime = 0; v.play().catch(() => {});
    $('#onb-snd').classList.add('hidden');
  },
  'onb-vtap': () => {
    const v = $('#onb-video');
    if (!v) return;
    if (v.muted) return ACTIONS['onb-sound']();
    if (v.paused) v.play().catch(() => {}); else v.pause();
  },
  'onb-edit': (el) => showOnbEditor(Number(el.dataset.i)),
  'onb-add': (el) => {
    const steps = A.draft.onboarding.steps, type = el.dataset.type;
    if (type === 'language' && steps.some((st) => st.type === 'language')) return toast('Paparan pilih bahasa sudah ada.');
    steps.push(type === 'language' ? { id: uid(), type } : { id: uid(), type, title: '', body: '', ...(type === 'video' ? { video: '' } : {}) });
    markDirty(); renderAdmin();
    if (type !== 'language') showOnbEditor(steps.length - 1);
  },
  'onb-move': (el) => {
    const L = A.draft.onboarding.steps, i = Number(el.dataset.i), j = i + Number(el.dataset.dir);
    if (j < 0 || j >= L.length) return;
    [L[i], L[j]] = [L[j], L[i]]; markDirty(); renderAdmin();
  },
  'onb-try': () => { if (!onbSteps(A.draft.onboarding).length) return toast('Tiada paparan untuk dicuba.'); runOnboarding(A.draft.onboarding); },
  'onb-del': (el) => {
    const L = A.draft.onboarding.steps, i = Number(el.dataset.i);
    if (!L[i] || !confirm(`Padam paparan ${i + 1} (${ONB_TYPES[L[i].type][1]})?`)) return;
    L.splice(i, 1); markDirty(); closeSheet('onbed'); renderAdmin();
  },
  'close-sheet-onbed': () => closeSheet('onbed'),
  'pop-sound': () => {
    const v = $('#pop-video');
    if (!v) return;
    v.muted = false; v.currentTime = 0; v.play().catch(() => {});
    $('#pop-snd').classList.add('hidden');
  },
  'ann-del': (el) => {
    const a = A.draft.announcements, i = a.findIndex((x) => x.id === el.dataset.id);
    if (i < 0 || !confirm(`Padam pengumuman "${a[i].title}"?`)) return;
    a.splice(i, 1); markDirty(); renderAdmin();
  },
  publish: (el) => publish(el),
  'release-publish': (el) => publishRelease(el),
  'open-release': () => { A.tab = 'release'; showAdmin(); },
  'history-refresh': () => loadHistory(true),
  'ask-ai': () => window.open(AI_URL, '_blank', 'noopener'),
  'admin-logout': adminLogout,
  'admin-close': () => {
    if (A.dirty && !confirm('Ada perubahan belum disimpan. Tutup juga? (Perubahan masih ada bila Panel Admin dibuka semula)')) return;
    closeSheet('admin');
  }
};
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = ACTIONS[el.dataset.act];
  if (!act) return;
  if (el.tagName === 'A' || el.tagName === 'BUTTON') e.preventDefault();
  act(el, e);
});
document.addEventListener('change', (e) => {
  if (e.target.matches('input[data-accent-pick]')) ACTIONS['set-accent'](e.target);
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'q-home') { S.query = e.target.value; $('#home-body').innerHTML = homeBody(); fitHome(); }
  if (e.target.id === 'q-web') { S.wQuery = e.target.value; $('#web-body').innerHTML = webBody(); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#sheets [data-sheet]')) {
    const top = [...document.querySelectorAll('#sheets [data-sheet]')].pop();
    if (top.dataset.sheet === 'admin' && !PREVIEW) adminLogout(); else closeSheet(top.dataset.sheet);
  }
});
window.addEventListener('beforeunload', (e) => { if (A.dirty) { e.preventDefault(); e.returnValue = ''; } });
let fitTimer;
window.addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitHome, 120); });
/* No zooming, like a normal app (iOS Safari ignores user-scalable=no, so block its pinch gesture too). */
['gesturestart', 'gesturechange'].forEach((ev) => document.addEventListener(ev, (e) => e.preventDefault()));
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
document.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
document.fonts?.ready.then(fitHome);
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); S.installEvt = e; gateReady(); });
window.addEventListener('appinstalled', () => { save(KEY_INSTALLED, true); S.installEvt = null; closeGate(false); });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (S.prefs.theme === 'system') applyPrefs(); });

/* ---------------- Splash & start ---------------- */
function runSplash(ready, onDone) {
  const sp = $('#splash');
  const sc = school();
  if (sessionStorage.getItem('osc.splash')) { sp.remove(); onDone(); return; }
  $('#sp-ver').textContent = `VER ${APP_VERSION} • SECURE`;
  $('#sp-title').textContent = sc.appName;
  $('#sp-school').textContent = sc.name.toUpperCase();
  if (sc.motto) $('#sp-motto').textContent = `"${sc.motto}"`;
  if (sc.values) $('#sp-values').textContent = sc.values;
  const msgs = ['INITIALIZING DIGITAL CAMPUS…', 'LOADING SCHOOL PORTALS…', 'SYNCING QUICK ACCESS…', 'PORTAL READY'];
  let p = 0, finished = false;
  const meta = $('meta[name="theme-color"]');
  meta.setAttribute('content', '#1b4ccc');
  const finish = () => {
    if (finished) return; finished = true;
    meta.setAttribute('content', ACCENTS[S.prefs.accent] || ACCENTS.blue);
    sessionStorage.setItem('osc.splash', '1');
    sp.classList.add('done');
    setTimeout(() => { sp.remove(); onDone(); }, 600);
  };
  sp.addEventListener('click', finish);
  const tick = setInterval(() => {
    p = Math.min(100, p + (ready() ? 1.7 : 0.8));
    $('#sp-bar').style.width = p + '%';
    $('#sp-pct').textContent = `[${String(Math.round(p)).padStart(3, '0')}%]`;
    $('#sp-msg').textContent = msgs[Math.min(msgs.length - 1, Math.floor(p / 26))];
    if (p >= 100) { clearInterval(tick); setTimeout(finish, 250); }
  }, 40);
}

/* ---------------- Preview (admin only) ----------------
   The OSC Admin page (onestopcenter.admin.sekolahtinta.my) sets window.OSC_PREVIEW = true and
   <base href="https://onestopcenter.sekolahtinta.my/">, loading preview/app.js from this repo,
   so the preview shares the real data (data/links.json) with the official site. */
function previewBanner() {
  const b = document.createElement('button');
  b.className = 'pv-banner';
  b.dataset.act = 'open-release';
  b.textContent = `PREVIEW v${APP_VERSION} • TEKAN UNTUK TERBIT`;
  document.body.appendChild(b);
  const ai = document.createElement('button');
  ai.className = 'ai-fab';
  ai.dataset.act = 'ask-ai';
  ai.setAttribute('aria-label', 'Tanya AI');
  ai.innerHTML = `${icon('sparkle')}<span>AI</span>`;
  document.body.appendChild(ai);
}
(async function start() {
  applyPrefs();
  if (PREVIEW) previewBanner();
  const hashTab = location.hash.slice(1);
  if (['websites', 'favorites', 'settings'].includes(hashTab)) S.tab = hashTab;
  const cached = load('osc.cache', null);
  if (cached) S.data = normalize(cached);
  S.installEvt = window.__bip || null; // captured early in index.html
  const lastVer = load('osc.ver', null);
  if (!PREVIEW) {
    if (lastVer && lastVer !== APP_VERSION) save('osc.verPending', true); // new version: pop up what's new
    save('osc.ver', APP_VERSION);
  }
  S.verChanged = !PREVIEW && load('osc.verPending', false);
  S.hadVersion = !!lastVer;
  let loaded = false, dataDone;
  const dataReady = new Promise((r) => { dataDone = r; });
  runSplash(() => loaded, () => {
    S.splashDone = true;
    animateView();
    (async () => {
      if (!load(KEY_ONB, false)) await Promise.race([dataReady, new Promise((r) => setTimeout(r, 6000))]); // new user: wait for the admin's screens
      if (needOnboarding()) await runOnboarding();
      await maybeShowInstall();
    })().catch(() => {}).finally(() => { S.installChecked = true; showPopups(); });
  });
  render();
  await loadData();
  loaded = true;
  dataDone();
  render();
  showPopups();
  loadConfig();
  // after the splash, any new-user screens and pop-ups are gone
  let quiet = 0; // wait until the screen stays clear (several pop-ups can follow each other)
  const askTimer = setInterval(() => {
    quiet = S.installChecked && !$('#splash') && !$('#pop') && !$('#onb') && !$('#gate') && !$('#sheets [data-sheet]') ? quiet + 1 : 0;
    if (quiet >= 2) { clearInterval(askTimer); askPush(); }
  }, 700);
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    // OSC Admin (served from the separate osc-admin repo) has its own small service worker,
    // which Chrome needs to offer "Install app". Its path is set in the admin index.html.
    if (PREVIEW) { if (window.OSC_SW) navigator.serviceWorker.register(window.OSC_SW).catch(() => {}); }
    else navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
