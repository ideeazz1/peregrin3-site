#!/usr/bin/env python3
"""Put one posted social video on every page that shows the carousel.

  python3 social/add.py <id> <instagram-video.mp4> <instagram-cover.png> \
      --title "Your OS just got a massive upgrade" --date 2026-12-28 [--note "AI voiceover."]

It makes social/<id>.mp4 (720x1280, opens on the cover for 1.6 s, then a 0.4 s fade into the hook)
and social/<id>.webp (the same cover), then lists the video in social/films.json, newest first.
--trim 2 replaces a cover that is already baked into the first 2 seconds of the video.
Needs ffmpeg.
"""
import argparse, json, subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
p = argparse.ArgumentParser()
p.add_argument("id"); p.add_argument("video"); p.add_argument("cover")
p.add_argument("--title", required=True); p.add_argument("--date", required=True)
p.add_argument("--note", default=""); p.add_argument("--trim", type=float, default=0)
a = p.parse_args()

fit = "scale=720:1280:flags=lanczos,setsar=1,fps=30,format=yuv420p,settb=AVTB"
if a.trim:  # sound already runs under the old cover: keep it in place, swap only the picture
    film = f"[1:v]{fit},trim=start={a.trim},setpts=PTS-STARTPTS,tpad=start_duration=0.4:start_mode=clone[v]"
    sound = "[1:a]anull[s]"
    hold = a.trim - 0.4
else:
    film, sound, hold = f"[1:v]{fit}[v]", "[1:a]adelay=1600:all=1[s]", 1.6
out = HERE / f"{a.id}.mp4"
run = lambda *c: subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, c)], check=True)
run("-loop", 1, "-framerate", 30, "-t", hold + 0.4, "-i", a.cover, "-i", a.video, "-filter_complex",
    f"[0:v]{fit}[c];{film};[c][v]xfade=transition=fade:duration=0.4:offset={hold}[o];{sound}",
    "-map", "[o]", "-map", "[s]", "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", 25,
    "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", out)
run("-i", a.cover, "-vf", "scale=720:1280:flags=lanczos", "-frames:v", 1, "-c:v", "libwebp", "-quality", 86, HERE / f"{a.id}.webp")
length = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)],
                        check=True, capture_output=True, text=True).stdout
listing = HERE / "films.json"
films = [f for f in (json.loads(listing.read_text("utf-8")) if listing.exists() else []) if f["id"] != a.id]
films.append({"id": a.id, "date": a.date, "title": a.title, "seconds": round(float(length)), **({"note": a.note} if a.note else {})})
films.sort(key=lambda f: f["date"], reverse=True)
listing.write_text("[\n" + ",\n".join("  " + json.dumps(f, ensure_ascii=False) for f in films) + "\n]\n", "utf-8")
print(f"{a.id}: {out.stat().st_size / 1e6:.1f} MB, {round(float(length))} s")
