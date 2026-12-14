"""Copy the Verbs font catalog into the neighboring, independently deployed apps."""
from pathlib import Path
from shutil import copyfile
from re import findall

source = Path(__file__).resolve().parents[1] / "fonts"
sites = source.parent.parent
css = source / "study-fonts.css"
files = [
    css.name, "study-fonts.mjs", "noto-serif-hebrew-OFL.txt", "noto-sans-hebrew-OFL.txt",
    *findall(r'url\("\./([^"]+)"\)', css.read_text()),
]
for site, directory in [("Stories", "assets/fonts"), ("Phrases", "src/fonts")]:
    checkout = sites / site
    if not (checkout / "index.html").is_file():
        raise SystemExit(f"Missing {site} checkout at {checkout}")
    destination = checkout / directory
    destination.mkdir(parents=True, exist_ok=True)
    for name in files:
        copyfile(source / name, destination / name)
