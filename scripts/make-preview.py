#!/usr/bin/env python3
"""Build the admin-only preview site in preview/ from the app files in the repo root.

The preview is served at  https://<owner>.github.io/<repo>/preview/
It uses <base href="../"> so it reads the same data (data/links.json) and
assets as the official site, but runs its own copy of app.js and styles.css.

Usage:  python3 scripts/make-preview.py
"""
import hashlib
import json
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "preview"
SITE = "https://akmalhakim-96.github.io/OneStopCenter/preview/"
# Paths in a manifest are relative to the manifest file (preview/).
MANIFEST = {
    "name": "OSC Admin (Preview)",
    "short_name": "OSC Admin",
    "description": "Preview admin One Stop Center: versi terbaru sebelum diterbitkan kepada umum.",
    "id": "/OneStopCenter/preview/",
    "start_url": "./",
    "scope": "./",
    "display": "standalone",
    "orientation": "portrait",
    "background_color": "#111827",
    "theme_color": "#f59e0b",
    "icons": [
        {"src": "../assets/icon-admin-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
        {"src": "../assets/icon-admin-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
        {"src": "../assets/icon-admin-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
    ],
    "related_applications": [{"platform": "webapp", "url": SITE + "manifest.webmanifest"}],
    "prefer_related_applications": False,
}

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

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    head_extra = (
        '<meta charset="utf-8">\n'
        '  <base href="../">\n'
        '  <meta name="robots" content="noindex, nofollow">\n'
        "  <script>window.OSC_PREVIEW = true;</script>"
    )
    html, n = re.subn(r'<meta charset="utf-8">', head_extra, html, count=1)
    assert n == 1, "charset meta not found"
    html = re.sub(r"<title>(.*?)</title>", r"<title>[PREVIEW] \1</title>", html, count=1)
    # The preview is its own installable app: "OSC Admin", with an ADMIN icon
    html, m = re.subn(r'<link rel="manifest" href="[^"]*">', '<link rel="manifest" href="preview/manifest.webmanifest">', html, count=1)
    assert m == 1, "manifest link not found"
    html = html.replace('href="assets/apple-touch-icon.png"', 'href="assets/icon-admin-180.png"')
    html = html.replace('content="One Stop Center">', 'content="OSC Admin">')  # iOS home-screen name
    (OUT / "manifest.webmanifest").write_text(json.dumps(MANIFEST, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    html, a = re.subn(r'href="styles\.css', 'href="preview/styles.css', html, count=1)
    html, b = re.subn(r'src="app\.js', 'src="preview/app.js', html, count=1)
    assert a == 1 and b == 1, "styles.css / app.js reference not found"
    # The version only goes up after a release, so OSC Admin can change many times
    # within one version: add a content hash so phones always load the newest files.
    stamp = hashlib.sha1((ROOT / "app.js").read_bytes() + (ROOT / "styles.css").read_bytes()).hexdigest()[:8]
    html = re.sub(r'(preview/(?:styles\.css|app\.js)\?v=[^"]*)', r"\1-" + stamp, html)
    (OUT / "index.html").write_text(html, encoding="utf-8")

    # OSC Admin's own service worker (scope /preview/). It only passes requests to the
    # network (no cache, so admin always sees the newest version), but Chrome needs a
    # service worker with a fetch handler before it offers "Install app".
    (OUT / "sw.js").write_text(PREVIEW_SW, encoding="utf-8")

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
