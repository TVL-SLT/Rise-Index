#!/usr/bin/env python3
"""Build the standalone single-file index.html from src/ + data/.

Run:  python3 build.py
Output: index.html  (CSS, JS, curated catalogue and 3 public-domain
offline texts inlined — works from file:// with no server and no network
for search; downloads that need the internet still open their source.)

The committed index.html is what GitHub Pages / Vercel serve. The api/
folder (optional Vercel functions) unlocks Live Discovery on top of it.
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent


def js_json(obj) -> str:
    """JSON safe to embed inside a <script> tag."""
    text = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    return text.replace("</script>", "<\\/script>").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")


def main() -> int:
    template = (ROOT / "src" / "template.html").read_text(encoding="utf-8")
    css = (ROOT / "src" / "styles.css").read_text(encoding="utf-8")
    js = (ROOT / "src" / "app.js").read_text(encoding="utf-8")
    seed = json.loads((ROOT / "data" / "resources.json").read_text(encoding="utf-8"))
    offline_path = ROOT / "data" / "offline-texts.json"
    offline = json.loads(offline_path.read_text(encoding="utf-8")) if offline_path.exists() else {}

    if "/* __SEED_DATA__ */" not in js or "/* __OFFLINE_TEXTS__ */" not in js:
        print("ERROR: src/app.js is missing the __SEED_DATA__ / __OFFLINE_TEXTS__ placeholders", file=sys.stderr)
        return 1
    js = js.replace("/* __SEED_DATA__ */", "const SEED = " + js_json(seed) + ";")
    js = js.replace("/* __OFFLINE_TEXTS__ */", "const OFFLINE_TEXTS = " + js_json(offline) + ";")
    if "</script>" in js.replace("<\\/script>", ""):
        print("ERROR: unescaped </script> in JS", file=sys.stderr)
        return 1

    html = template.replace("/*__RISE_CSS__*/", css).replace("/*__RISE_JS__*/", js)
    out = ROOT / "index.html"
    out.write_text(html, encoding="utf-8")
    print(f"Built {out}  ({out.stat().st_size/1024:.0f} KB, {len(seed)} curated resources, {len(offline)} offline texts)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
