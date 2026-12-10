"""Render the two silent five-second Ana films and their static equivalents.
Optional authoring tools: Pillow, fonttools, brotli, imageio-ffmpeg.
"""
from io import BytesIO
from pathlib import Path
import subprocess

import imageio_ffmpeg
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ASSETS = HERE.parent / "assets"
W, H, FPS = 960, 720, 24
COPPER = "#D99065"
PAPER = "#F3F0EB"
INK = "#23272B"
SOURCE = Image.open(ASSETS / "ana-office.webp").convert("RGB")

COPY = {
    "en": ("Ana came in for taxes.", "Her delivery truck", "Registration due in June.",
           "Tax visit", "Truck renewal", "Ask Ana about renewing."),
    "es": ("Ana vino por sus impuestos.", "Su camión de reparto", "El registro vence en junio.",
           "Cita fiscal", "Renovación", "Pregúntale si quiere renovar."),
}


def font(size, weight):
    with TTFont(ASSETS / "fonts/outfit.woff2") as face:
        face.flavor = None
        data = BytesIO()
        face.save(data)
    data.seek(0)
    result = ImageFont.truetype(data, size)
    result.set_variation_by_axes([weight])
    return result


TITLE = font(58, 650)
FINAL = font(53, 650)
TAG = font(31, 550)


def ease(value):
    value = max(0, min(1, value))
    return value * value * (3 - 2 * value)


def shot(zoom, center_x, center_y, source=SOURCE):
    """Reframe the same scene around Ana, her truck or the desk."""
    width = source.width / zoom
    height = width * H / W
    x = max(0, min(source.width - width, source.width * center_x - width / 2))
    y = max(0, min(source.height - height, source.height * center_y - height / 2))
    return source.resize((W, H), Image.Resampling.BICUBIC, box=(x, y, x + width, y + height))


def shadow(image):
    ramp = Image.new("L", (1, H))
    ramp.putdata([round(238 * ease((y - H * .48) / (H * .46))) for y in range(H)])
    image.paste(Image.new("RGB", (W, H), "#1a1c1c"), mask=ramp.resize((W, H)))


def draw_frame(time, words):
    opening, truck, due, tax_visit, renewal, follow_up = words
    if time < 1.45:
        image = shot(1.03 + .07 * ease(time / 1.45), .42, .46)
        shadow(image)
        pen = ImageDraw.Draw(image)
        pen.line((46, 557, 46 + int(90 * ease((time + .12) / .48)), 557), fill=COPPER, width=5)
        pen.text((44, 579), opening, font=TITLE, fill=PAPER)
        return image

    if time < 2.95:
        image = shot(1.84 + .10 * ease((time - 1.45) / 1.5), .70, .34)
        shadow(image)
        pen = ImageDraw.Draw(image)
        pen.text((46, 540), truck, font=TAG, fill="#F1BA99")
        pen.text((44, 588), due, font=TITLE, fill=PAPER)
        return image

    image = shot(1.05 + .035 * ease((time - 2.95) / 2), .48, .46)
    pen = ImageDraw.Draw(image)
    # A paper task slip connects the two records and stays legible on the last frame.
    y = 493 + round(24 * (1 - ease((time - 2.95) / .28)))
    pen.rounded_rectangle((39, y + 5, 922, y + 182), radius=17, fill="#544a40")
    pen.rounded_rectangle((37, y, 920, y + 176), radius=17, fill=PAPER)
    pen.text((73, y + 23), tax_visit, font=TAG, fill="#6F4932")
    line_start = 92 + int(pen.textlength(tax_visit, font=TAG))
    line_end = line_start + 83
    line_pos = line_start + int(83 * ease((time - 2.95) / .47))
    pen.line((line_start, y + 48, line_pos, y + 48), width=4, fill="#AA693F")
    pen.ellipse((line_pos - 4, y + 44, line_pos + 4, y + 52), fill="#AA693F")
    pen.text((line_end + 18, y + 23), renewal, font=TAG, fill="#6F4932")
    pen.text((71, y + 80), follow_up, font=FINAL, fill=INK)
    return image


def render(name, words, painter=draw_frame):
    frame = painter(4.9, words)
    frame.save(ASSETS / f"{name}.webp", quality=90, method=6)
    target = ASSETS / f"{name}.mp4"
    args = [imageio_ffmpeg.get_ffmpeg_exe(), "-hide_banner", "-loglevel", "error",
            "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
            "-i", "-", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "23",
            "-preset", "slow", "-movflags", "+faststart", str(target)]
    with subprocess.Popen(args, stdin=subprocess.PIPE) as process:
        for number in range(FPS * 5):
            process.stdin.write(painter(number / FPS, words).tobytes())
        process.stdin.close()
        if process.wait():
            raise RuntimeError(f"Could not encode {target}")
    print(f"{target.name}: {target.stat().st_size // 1024} KiB")


if __name__ == "__main__":
    for language, words in COPY.items():
        render(f"ana-{language}", words)
