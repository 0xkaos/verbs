"""Distribute the shared header styles, theme switch, icon and UI font for independent builds."""
from pathlib import Path
from shutil import copyfile

source = Path(__file__).resolve().parents[1]
for site, folder in [("Flashcards", "."), ("Phrases", "src/brand"), ("Stories", "assets"), ("Launcher", "assets")]:
    checkout = source.parent / site
    if not (checkout / "index.html").is_file():
        raise SystemExit(f"Missing checkout at {checkout}")
    dest = checkout / folder
    (dest / "fonts").mkdir(parents=True, exist_ok=True)
    for asset in ["site.css", "theme.js", "favicon.svg", "fonts/dm-sans.woff2", "fonts/dm-sans-OFL.txt"]:
        copyfile(source / asset, dest / asset)
