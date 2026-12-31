#!/usr/bin/env python3
"""Build OSC Admin (the admin-only preview app) from the app files in the repo root.

Two outputs:
  preview/          in THIS repo: preview/app.js + styles.css (the new version), release.json and
                    _release/ (what the "Terbitkan ke umum" button copies to the official site).
                    preview/index.html only redirects to the OSC Admin site.
  preview/_admin/   the OSC Admin site itself. Copy its contents to the akmalhakim-96/osc-admin repo
                    (served at https://onestopcenter.admin.sekolahtinta.my/). It is a separate path so
                    Android lets the official app and OSC Admin be installed side by side.
                    It uses <base href="https://onestopcenter.sekolahtinta.my/"> (absolute URLs, because
                    <base> also applies to them, so the manifest and service worker use ADMIN_SITE) so it reads the same data and runs
                    preview/app.js from this repo.

Usage:  python3 scripts/make-preview.py
"""
import hashlib
import json
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "preview"
ADMIN = OUT / "_admin"
# Custom domains (set in each repo: Settings -> Pages -> Custom domain, saved as the CNAME file)
OFFICIAL_SITE = "https://onestopcenter.sekolahtinta.my/"        # repo OneStopCenter
ADMIN_SITE = "https://onestopcenter.admin.sekolahtinta.my/"     # repo OSC-ADMIN
ICONS = ["icon-admin-180-w.png", "icon-admin-192-t.png", "icon-admin-512-t.png", "icon-admin-maskable-512-w.png"]
# Paths in a manifest are relative to the manifest file.
MANIFEST = {
    "name": "OSC Admin (Preview)",
    "short_name": "OSC Admin",
    "description": "Preview admin One Stop Center: versi terbaru sebelum diterbitkan kepada umum.",
    "id": "/",
    "start_url": "./",
    "scope": "./",
    "display": "standalone",
    "orientation": "portrait",
    "background_color": "#111827",
    "theme_color": "#f59e0b",
    "icons": [
        {"src": "icons/icon-admin-192-t.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
        {"src": "icons/icon-admin-512-t.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
        {"src": "icons/icon-admin-maskable-512-w.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
    ],
    "related_applications": [{"platform": "webapp", "url": ADMIN_SITE + "manifest.webmanifest"}],
    "prefer_related_applications": False,
}
REDIRECT = """<!DOCTYPE html>
<html lang="ms"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>OSC Admin telah berpindah</title>
<script>location.replace('%s' + location.search + location.hash);</script></head>
<body style="font-family:sans-serif;padding:24px">OSC Admin telah berpindah ke
<a href="%s">%s</a></body></html>
""" % (ADMIN_SITE, ADMIN_SITE, ADMIN_SITE)
README = """# OSC Admin

App admin (preview) untuk One Stop Center Sekolah Tinta: %s

Fail di sini dijana automatik oleh `scripts/make-preview.py` dalam repo
[OneStopCenter](https://github.com/akmalhakim-96/OneStopCenter). Jangan ubah di sini.
App sebenar (`preview/app.js`) dan data dimuatkan dari repo OneStopCenter.
""" % ADMIN_SITE


PREVIEW_SW = """// OSC Admin (preview) service worker: network only, nothing is cached.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return; // data, API calls etc. go straight to the network
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta name="viewport" content="width=device-width"><p style="font-family:sans-serif;padding:24px">Tiada internet. Cuba lagi.</p>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
"""


def main():
    OUT.mkdir(exist_ok=True)
    for name in ("app.js", "styles.css"):
        shutil.copyfile(ROOT / name, OUT / name)
    for old in ("manifest.webmanifest", "sw.js"):  # these now live on the OSC Admin site
        (OUT / old).unlink(missing_ok=True)
    (OUT / "index.html").write_text(REDIRECT, encoding="utf-8")

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    head_extra = (
        '<meta charset="utf-8">\n'
        f'  <base href="{OFFICIAL_SITE}">\n'
        '  <meta name="robots" content="noindex, nofollow">\n'
        f"  <script>window.OSC_PREVIEW = true; window.OSC_SW = '{ADMIN_SITE}sw.js';</script>"
    )
    html, n = re.subn(r'<meta charset="utf-8">', head_extra, html, count=1)
    assert n == 1, "charset meta not found"
    html = re.sub(r"<title>(.*?)</title>", r"<title>OSC Admin – \1</title>", html, count=1)
    # OSC Admin is its own installable app, with an ADMIN icon
    html, m = re.subn(r'<link rel="manifest" href="[^"]*">', f'<link rel="manifest" href="{ADMIN_SITE}manifest.webmanifest">', html, count=1)
    assert m == 1, "manifest link not found"
    html = html.replace('href="assets/apple-touch-icon-w.png"', f'href="{ADMIN_SITE}icons/icon-admin-180-w.png"')
    for old, new in (("assets/logo.png", "assets/icon-admin-512-t.png"), ("assets/favicon.png", "assets/icon-admin-192-t.png")):
        assert old in html, "logo not found: " + old
        html = html.replace(old, new)
    html = html.replace('content="One Stop Center">', 'content="OSC Admin">')  # iOS home-screen name
    html, a = re.subn(r'href="styles\.css', 'href="preview/styles.css', html, count=1)
    html, b = re.subn(r'src="app\.js', 'src="preview/app.js', html, count=1)
    assert a == 1 and b == 1, "styles.css / app.js reference not found"
    # The version only goes up after a release, so OSC Admin can change many times
    # within one version: add a content hash so phones always load the newest files.
    stamp = hashlib.sha1((ROOT / "app.js").read_bytes() + (ROOT / "styles.css").read_bytes()).hexdigest()[:8]
    html = re.sub(r'(preview/(?:styles\.css|app\.js)\?v=[^"]*)', r"\1-" + stamp, html)

    # The OSC Admin site (copied to the osc-admin repo)
    (ADMIN / "icons").mkdir(parents=True, exist_ok=True)
    (ADMIN / "index.html").write_text(html, encoding="utf-8")
    (ADMIN / "manifest.webmanifest").write_text(json.dumps(MANIFEST, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (ADMIN / "sw.js").write_text(PREVIEW_SW, encoding="utf-8")
    (ADMIN / "README.md").write_text(README, encoding="utf-8")
    (ADMIN / ".nojekyll").write_text("", encoding="utf-8")
    for icon in ICONS:
        shutil.copyfile(ROOT / "assets" / icon, ADMIN / "icons" / icon)

    # Release bundle: what the "Terbitkan ke umum" button in OSC Admin copies to the official site
    rel_dir = OUT / "_release"
    rel_dir.mkdir(exist_ok=True)
    for name in ("index.html", "sw.js", "manifest.webmanifest"):
        shutil.copyfile(ROOT / name, rel_dir / name)
    version = re.search(r"APP_VERSION = '([^']+)'", (ROOT / "app.js").read_text(encoding="utf-8")).group(1)
    release = {
        "version": version,
        "files": [
            ["preview/app.js", "app.js"],
            ["preview/styles.css", "styles.css"],
            ["preview/_release/index.html", "index.html"],
            ["preview/_release/sw.js", "sw.js"],
            ["preview/_release/manifest.webmanifest", "manifest.webmanifest"],
        ],
    }
    (OUT / "release.json").write_text(json.dumps(release, indent=2) + "\n", encoding="utf-8")
    print("preview/ built from", ROOT, "version", version)


if __name__ == "__main__":
    main()
