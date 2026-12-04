"""Requires Pillow and ffmpeg. Derive optimized WebP versions from the supplied originals (originals are untouched)."""
import subprocess, os
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "assets", "portfolio-v2")

def out(project, name):
    d = f"{R}/{project}/web"; os.makedirs(d, exist_ok=True); return f"{d}/{name}.webp"

def save(im, path, width=None, q=86):
    im = im.convert("RGB")
    if width and im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(path, "WEBP", quality=q, method=6)
    print(f"{im.width}x{im.height} {os.path.getsize(path)//1024}K {path.split('portfolio-v2/')[1]}")

def src(project, f): return Image.open(f"{R}/{project}/{f}")

def poster(project, video, t, name, width=1600):
    tmp = f"/tmp/{name}.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", f"{R}/{project}/{video}", "-frames:v", "1", tmp], check=True)
    save(Image.open(tmp), out(project, name), width, 82)

# Financial Intelligence (2880 px wide captures of a 1440 px layout)
P = "financial-intelligence"
for f, n in [("01-overview-light.png", "overview-light"), ("02-transactions-light.png", "transactions-light"),
             ("03-income-expenses-light.png", "income-expenses-light"), ("04-cash-flow-light.png", "cash-flow-light"),
             ("05-insights-detail-light.png", "insights-detail-light"), ("06-overview-dark.png", "overview-dark"),
             ("07-cash-flow-dark.png", "cash-flow-dark"), ("08-insights-light.png", "insights-light")]:
    save(src(P, f), out(P, n), 2200)
# First screen of Overview (KPIs + Financial evolution), same crop in both themes.
save(src(P, "01-overview-light.png").crop((0, 0, 2880, 1620)), out(P, "overview-light-top"), 2200)
save(src(P, "06-overview-dark.png").crop((0, 0, 2880, 1620)), out(P, "overview-dark-top"), 2200)
# Close-up: the Projection assumptions card of Cash Flow, at native resolution.
save(src(P, "04-cash-flow-light.png").crop((560, 1710, 1700, 2370)), out(P, "cash-flow-assumptions"))
# Works card inset: top of Cash Flow in the dark theme.
save(src(P, "07-cash-flow-dark.png").crop((0, 0, 2880, 1620)), out(P, "cash-flow-dark-top"), 1200)
poster(P, "financial-intelligence-walkthrough.mp4", 0.5, "walkthrough-poster")

# Kokoro (1170 x 2532 mobile captures)
P = "kokoro"
for f in sorted(os.listdir(f"{R}/{P}")):
    if f.endswith(".png"):
        save(src(P, f), out(P, f[3:-4]), 720)
poster(P, "kokoro-walkthrough.mp4", 1.0, "walkthrough-poster")

# Shine Cleaning
P = "shine-cleaning"
for f, n in [("01-homepage-hero.png", "homepage-hero"), ("02-services.png", "services"), ("03-estimate-experience.png", "estimate-experience"),
             ("04-before-after.png", "before-after"), ("05-public-reviews.png", "public-reviews")]:
    save(src(P, f), out(P, n), 1920)
save(src(P, "06-mobile-experience.png"), out(P, "mobile-experience"), 720)
save(Image.open(f"{R}/{P}/brand/shine-cleaning-brand-sheet.png"), out(P, "brand-sheet"))
poster(P, "shine-cleaning-walkthrough.mp4", 0.4, "walkthrough-poster")

# AURA Drive
P = "aura-drive"
for f, n in [("01-vehicle-exterior.png", "vehicle-exterior"), ("02-vehicle-entry.png", "vehicle-entry"), ("03-hmi-cockpit.png", "hmi-cockpit"),
             ("04-digital-cluster.png", "digital-cluster"), ("05-center-display.png", "center-display"), ("06-drive-modes.png", "drive-modes")]:
    save(src(P, f), out(P, n), 1920)
# Closer framing of the exterior (removes empty floor around the car; keeps the Open Door hotspot).
save(src(P, "01-vehicle-exterior.png").crop((180, 160, 1620, 970)), out(P, "vehicle-exterior-close"))
poster(P, "aura-drive-walkthrough.mp4", 12.0, "walkthrough-poster")
