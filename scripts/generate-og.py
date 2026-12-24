"""Render a 1200x630 preview image for every hire, expertise and case page.

Reads titles from the built HTML in out/, renders an HTML template with the
site's fonts and colours in headless Chromium, and writes public/og/<name>.jpg.
Run after `npm run build`, then rebuild so the images ship. Re-run when titles change.
"""
import base64, glob, html, pathlib, re, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT, DEST = ROOT / "out", ROOT / "public" / "og"
FONTS = ROOT / "node_modules" / "@fontsource"

def b64(p): return base64.b64encode(pathlib.Path(p).read_bytes()).decode()

photo = b64(ROOT / "public" / "anurag-singh-480.webp")
outfit = b64(FONTS / "outfit/files/outfit-latin-600-normal.woff2")
figtree = b64(FONTS / "figtree/files/figtree-latin-400-normal.woff2")

HOME = ("Mobile and web products, built and led from first sprint to store release.", "Senior Software Engineer (Module Lead)")

def pages():
    for f in sorted(glob.glob(str(OUT / "**/index.html"), recursive=True)):
        route = pathlib.Path(f).parent.relative_to(OUT).as_posix()
        if route in (".", "_not-found", "404"):
            continue
        t = open(f).read()
        if 'http-equiv="refresh"' in t or "<h1" not in t:
            continue
        h1 = html.unescape(re.sub(r"<[^>]+>", "", re.search(r"<h1[^>]*>(.*?)</h1>", t, re.S).group(1))).strip()
        eyebrow = (
            "Case study" if route.startswith("work/")
            else "All work" if route == "work"
            else "Blog" if route.startswith("blog/")
            else "Blog" if route == "blog"
            else "Experience" if route == "experience"
            else "Available for new projects"
        )
        name = route.replace("work/", "work-").replace("blog/", "blog-").replace("/", "-")
        yield name, h1, eyebrow

TEMPLATE = """<html><head><style>
@font-face{font-family:O;src:url(data:font/woff2;base64,%(outfit)s)}
@font-face{font-family:F;src:url(data:font/woff2;base64,%(figtree)s)}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#FAF8F4;color:#17181D;font-family:F;position:relative;overflow:hidden}
.glow{position:absolute;right:-180px;bottom:-300px;width:760px;height:760px;border-radius:50%%;background:radial-gradient(circle,rgba(194,56,26,.16),rgba(194,56,26,.04) 45%%,transparent 70%%)}
.wrap{position:absolute;inset:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.eyebrow{display:inline-flex;align-items:center;gap:12px;font-size:26px;color:#5A5852}
.eyebrow i{width:12px;height:12px;border-radius:50%%;background:#C2381A}
h1{font-family:O;font-weight:600;font-size:%(size)spx;line-height:1.04;letter-spacing:-.03em;max-width:860px}
.foot{display:flex;align-items:center;gap:22px}
.foot img{width:92px;height:92px;border-radius:24px;object-fit:cover;border:2px solid rgba(23,24,29,.12)}
.foot b{font-family:O;font-weight:600;font-size:32px;display:block}
.foot span{font-size:24px;color:#5A5852}
</style></head><body><div class="glow"></div><div class="wrap">
<div class="eyebrow"><i></i>%(eyebrow)s</div><h1>%(title)s</h1>
<div class="foot"><img src="data:image/webp;base64,%(photo)s"><div><b>Anurag Singh</b><span>Senior Software Engineer (Module Lead) · Mumbai</span></div></div>
</div></body></html>"""

DEST.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    n = 0
    only = set(sys.argv[1:])
    for name, title, eyebrow in [("home", *HOME), *pages()]:
        if only and name not in only:
            continue
        size = 84 if len(title) < 32 else 72 if len(title) < 46 else 62
        pg.set_content(TEMPLATE % dict(outfit=outfit, figtree=figtree, photo=photo, title=html.escape(title), eyebrow=eyebrow, size=size))
        pg.evaluate("document.fonts.ready")
        if name == "home":
            pg.screenshot(path=str(ROOT / "app" / "opengraph-image.png"), type="png")
        else:
            pg.screenshot(path=str(DEST / f"{name}.jpg"), type="jpeg", quality=84)
        n += 1
    b.close()
print(f"wrote {n} images to {DEST}", file=sys.stderr)
