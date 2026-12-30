/**
 * One Stop Center – notifikasi telefon (Web Push), tanpa perkhidmatan luar.
 * Kaedah penghantaran sama seperti app Hari Sukan 2027.
 *
 * Cara pasang: lihat apps-script/README.md. Jalankan pasang() sekali.
 * Setiap 1 minit, semak() membaca data awam app. Jika ada pautan atau pengumuman BAHARU yang
 * sudah diterbitkan, semua telefon yang melanggan menerima notifikasi.
 * Tiada password atau token dalam fail ini. Kunci VAPID dijana dan disimpan dalam Script Properties.
 */
const APP_URL = 'https://onestopcenter.sekolahtinta.my/';
const HAD_LANGGANAN = 1000;

const B0_ = BigInt(0), B1_ = BigInt(1), B2_ = BigInt(2), B3_ = BigInt(3), B8_ = BigInt(8), B255_ = BigInt(255);
const EC = {
  p: BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'),
  n: BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551'),
  G: [BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'),
      BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')]
};

// ---------- bait & pengekodan ----------
function u8_(b) { return Array.prototype.map.call(b, x => x & 255); }
function s8_(b) { return b.map(x => (x & 255) > 127 ? (x & 255) - 256 : (x & 255)); }
function baitTeks_(s) { return u8_(Utilities.newBlob(String(s)).getBytes()); }
function b64u_(b) { return Utilities.base64EncodeWebSafe(s8_(b)).replace(/=+$/, ''); }
function b64uDec_(s) { s = String(s); while (s.length % 4) s += '='; return u8_(Utilities.base64DecodeWebSafe(s)); }
function sha256_(b) { return u8_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s8_(b))); }
function hmac_(kunci, mesej) { return u8_(Utilities.computeHmacSha256Signature(s8_(mesej), s8_(kunci))); }
function bigDari_(b) { let x = B0_; b.forEach(v => { x = (x << B8_) + BigInt(v); }); return x; }
function baitDari_(x, n) { const o = []; for (let i = 0; i < n; i++) { o.unshift(Number(x & B255_)); x >>= B8_; } return o; }

// ---------- lengkung P-256 (ECDSA ES256) ----------
function modp_(a, m) { const r = a % m; return r < B0_ ? r + m : r; }
function songsang_(a, m) {
  let [r0, r1] = [modp_(a, m), m], [s0, s1] = [B1_, B0_];
  while (r1) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; }
  return modp_(s0, m);
}
function tambahTitik_(P, Q) {
  if (!P) return Q; if (!Q) return P;
  const p = EC.p;
  let l;
  if (P[0] === Q[0]) {
    if (modp_(P[1] + Q[1], p) === B0_) return null;
    l = modp_(B3_ * P[0] * P[0] - B3_, p) * songsang_(B2_ * P[1], p) % p;
  } else {
    l = modp_(Q[1] - P[1], p) * songsang_(Q[0] - P[0], p) % p;
  }
  const x = modp_(l * l - P[0] - Q[0], p);
  return [x, modp_(l * (P[0] - x) - P[1], p)];
}
function darabTitik_(k, P) {
  let R = null, A = P;
  while (k > B0_) { if (k & B1_) R = tambahTitik_(R, A); A = tambahTitik_(A, A); k >>= B1_; }
  return R;
}
/** k berketentuan (RFC 6979, HMAC-SHA256): tiada pergantungan pada nombor rawak. */
function kRfc6979_(d, h) {
  const n = EC.n, x = baitDari_(d, 32), hb = baitDari_(bigDari_(h) % n, 32);
  let V = new Array(32).fill(1), K = new Array(32).fill(0);
  K = hmac_(K, V.concat([0], x, hb)); V = hmac_(K, V);
  K = hmac_(K, V.concat([1], x, hb)); V = hmac_(K, V);
  for (;;) {
    V = hmac_(K, V);
    const k = bigDari_(V);
    if (k > B0_ && k < n) return k;
    K = hmac_(K, V.concat([0])); V = hmac_(K, V);
  }
}
function es256_(mesej, d) {
  const n = EC.n, h = sha256_(mesej), z = bigDari_(h) % n;
  for (;;) {
    const k = kRfc6979_(d, h);
    const r = darabTitik_(k, EC.G)[0] % n;
    const s = songsang_(k, n) * (z + r * d) % n;
    if (r && s) return baitDari_(r, 32).concat(baitDari_(s, 32));
  }
}

// ---------- kunci & JWT VAPID ----------
function prop_(k) { return String(PropertiesService.getScriptProperties().getProperty(k) || ''); }
function setProp_(k, v) { PropertiesService.getScriptProperties().setProperty(k, String(v)); }

function jwtVapid_(aud) {
  const cache = CacheService.getScriptCache(), kunci = 'vapid_' + b64u_(sha256_(baitTeks_(aud))).slice(0, 16);
  const c = cache.get(kunci);
  if (c) return c;
  const kepala = b64u_(baitTeks_(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const isi = b64u_(baitTeks_(JSON.stringify({ aud: aud, exp: Math.floor(Date.now() / 1000) + 4 * 3600, sub: 'https://onestopcenter.sekolahtinta.my' })));
  const tanda = es256_(baitTeks_(kepala + '.' + isi), bigDari_(b64uDec_(prop_('VAPID_PRIVATE'))));
  const jwt = kepala + '.' + isi + '.' + b64u_(tanda);
  try { cache.put(kunci, jwt, 2 * 3600); } catch (e) { /* abaikan */ }
  return jwt;
}

/** Jalankan SEKALI dari editor: jana kunci, rekod keadaan semasa dan pasang pemasa. */
function pasang() {
  if (!prop_('VAPID_PRIVATE')) {
    const benih = sha256_(baitTeks_([Utilities.getUuid(), Utilities.getUuid(), Utilities.getUuid(), Date.now(), Math.random()].join('|')));
    const d = bigDari_(benih) % (EC.n - B1_) + B1_;
    const Q = darabTitik_(d, EC.G);
    setProp_('VAPID_PRIVATE', b64u_(baitDari_(d, 32)));
    setProp_('VAPID_PUBLIC', b64u_([4].concat(baitDari_(Q[0], 32), baitDari_(Q[1], 32))));
  }
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('semak').timeBased().everyMinutes(1).create();
  semak();
  console.log('Siap. Sekarang Deploy > New deployment > Web app.');
}

// ---------- semak kemas kini ----------
function semak() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const r = UrlFetchApp.fetch(APP_URL + 'data/links.json?t=' + Date.now(), { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return;
    const d = JSON.parse(r.getContentText());
    const pautan = (d.links || []).filter(l => !l.hidden);
    const umum = (d.announcements || []);
    const lama = prop_('DILIHAT') ? JSON.parse(prop_('DILIHAT')) : null;
    const kini = { p: pautan.map(l => String(l.id)), u: umum.map(a => String(a.id)) };
    if (lama) {
      const pBaharu = pautan.filter(l => lama.p.indexOf(String(l.id)) < 0);
      const uBaharu = umum.filter(a => lama.u.indexOf(String(a.id)) < 0);
      // simpan semua yang pernah dilihat: sembunyi kemudian tunjuk semula tidak menghantar notifikasi lagi
      kini.p = lama.p.concat(pBaharu.map(l => String(l.id))).slice(-300);
      kini.u = lama.u.concat(uBaharu.map(a => String(a.id))).slice(-100);
      setProp_('DILIHAT', JSON.stringify(kini));
      const isi = uBaharu.map(a => 'Pengumuman: ' + a.title).concat(pBaharu.map(l => 'Pautan baharu: ' + l.title));
      if (isi.length) hantar_('One Stop Center', isi.join(' • ').slice(0, 300));
    } else {
      setProp_('DILIHAT', JSON.stringify(kini)); // kali pertama: tiada notifikasi untuk yang sedia ada
    }
  } finally { lock.releaseLock(); }
}

// ---------- hantar ----------
/** Boleh dijalankan dari editor untuk uji: semua telefon yang melanggan akan berbunyi. */
function uji() { hantar_('One Stop Center', 'Ujian notifikasi. Jika nampak ini, semuanya berfungsi.'); }

function hantar_(tajuk, isi) {
  setProp_('MESEJ', JSON.stringify({ tajuk: tajuk, isi: isi, t: Date.now() }));
  const semua = PropertiesService.getScriptProperties().getProperties();
  const kunci = Object.keys(semua).filter(k => k.indexOf('S_') === 0);
  const minta = kunci.map(k => {
    const ep = semua[k];
    return { url: ep, method: 'post', payload: '', muteHttpExceptions: true,
      headers: { TTL: '86400', Urgency: 'high',
        Authorization: 'vapid t=' + jwtVapid_(ep.match(/^https:\/\/[^/]+/)[0]) + ', k=' + prop_('VAPID_PUBLIC') } };
  });
  for (let i = 0; i < minta.length; i += 50) {
    UrlFetchApp.fetchAll(minta.slice(i, i + 50)).forEach((r, j) => {
      const c = r.getResponseCode();
      if (c === 404 || c === 410) PropertiesService.getScriptProperties().deleteProperty(kunci[i + j]);
      else if (c >= 300) console.warn('Push ' + c + ': ' + r.getContentText().slice(0, 200));
    });
  }
  console.log('Dihantar kepada ' + minta.length + ' telefon');
}

// ---------- web app ----------
// Hanya pelayan push pelayar yang dikenali (Chrome/Android, Safari/iPhone, Firefox, Edge).
const HOS_PUSH = /^https:\/\/(fcm\.googleapis\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9.-]*push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com)\//;
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet(e) {
  if ((e.parameter || {}).action === 'notis') return json_(prop_('MESEJ') ? JSON.parse(prop_('MESEJ')) : {});
  return json_({ kunci: prop_('VAPID_PUBLIC') });
}

function doPost(e) {
  let b = {};
  try { b = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok: false }); }
  const ep = String(b.endpoint || '');
  if (!/^https:\/\/[^\s"<>]{10,900}$/.test(ep) || !HOS_PUSH.test(ep)) return json_({ ok: false });
  const id = 'S_' + b64u_(sha256_(baitTeks_(ep))).slice(0, 22);
  const P = PropertiesService.getScriptProperties();
  if (b.action === 'henti') P.deleteProperty(id);
  else if (b.action === 'langgan') {
    if (!P.getProperty(id) && P.getKeys().length > HAD_LANGGANAN) return json_({ ok: false });
    P.setProperty(id, ep);
  }
  return json_({ ok: true });
}
