"""Renders scripts/resume/resume.html to public/Anurag_Singh_Resume.pdf.

The public resume is derived from the owner's original (kept outside the repo)
with three approved edits: headline, no phone number, relocation line.
Usage: python3 scripts/resume/build.py
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
OUT = HERE.parent.parent / "public" / "Anurag_Singh_Resume.pdf"

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    pg.goto((HERE / "resume.html").as_uri())
    pg.pdf(path=str(OUT), format="Letter", print_background=True, prefer_css_page_size=True)
    b.close()
print("wrote", OUT)
