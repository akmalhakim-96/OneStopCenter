#!/usr/bin/env python3
"""Build the admin-only preview site in preview/ from the app files in the repo root.

The preview is served at  https://<owner>.github.io/<repo>/preview/
It uses <base href="../"> so it reads the same data (data/links.json) and
assets as the official site, but runs its own copy of app.js and styles.css.

Usage:  python3 scripts/make-preview.py
"""
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "preview"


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
    # Preview must not be installable as a separate app
    html = re.sub(r'\s*<link rel="manifest"[^>]*>', "", html, count=1)
    html, a = re.subn(r'href="styles\.css', 'href="preview/styles.css', html, count=1)
    html, b = re.subn(r'src="app\.js', 'src="preview/app.js', html, count=1)
    assert a == 1 and b == 1, "styles.css / app.js reference not found"
    (OUT / "index.html").write_text(html, encoding="utf-8")
    print("preview/ built from", ROOT)


if __name__ == "__main__":
    main()
