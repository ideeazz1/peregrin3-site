#!/usr/bin/env python3
"""Put one posted social video on every page that shows the carousel.

  python3 social/add.py <id> <instagram-video.mp4> <instagram-cover.png> \
      --title "Your OS just got a massive upgrade" --date 2026-12-28 [--note "AI voiceover."]

Use the Instagram cut that starts on the action. The site gets the same picture
and audio from frame zero. Its Instagram cover is a separate WebP poster.
Needs ffmpeg.
"""
import argparse, json, subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
p = argparse.ArgumentParser()
p.add_argument("id"); p.add_argument("video"); p.add_argument("cover")
p.add_argument("--title", required=True); p.add_argument("--date", required=True)
p.add_argument("--note", default="")
a = p.parse_args()

out = HERE / f"{a.id}.mp4"
run = lambda *c: subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, c)], check=True)
# Remux H.264/AAC without re-encoding, padding or shifting either track.
# The optional audio mapping also supports intentionally silent videos.
run("-i", a.video, "-map", "0:v:0", "-map", "0:a:0?", "-c", "copy", "-movflags", "+faststart", out)
run("-i", a.cover, "-vf", "scale=720:1280:flags=lanczos", "-frames:v", 1, "-c:v", "libwebp", "-quality", 86, HERE / f"{a.id}.webp")
length = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)],
                        check=True, capture_output=True, text=True).stdout
listing = HERE / "films.json"
films = [f for f in (json.loads(listing.read_text("utf-8")) if listing.exists() else []) if f["id"] != a.id]
films.append({"id": a.id, "date": a.date, "title": a.title, "seconds": round(float(length)), **({"note": a.note} if a.note else {})})
films.sort(key=lambda f: f["date"], reverse=True)
listing.write_text("[\n" + ",\n".join("  " + json.dumps(f, ensure_ascii=False) for f in films) + "\n]\n", "utf-8")
print(f"{a.id}: {out.stat().st_size / 1e6:.1f} MB, {round(float(length))} s")
