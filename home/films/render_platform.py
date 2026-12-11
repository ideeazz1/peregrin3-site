"""Render the platform and residential-construction studies using the existing film tooling."""
import subprocess
import imageio_ffmpeg
from PIL import Image, ImageDraw
from render_ana import ASSETS, PAPER, INK, COPPER, TITLE, TAG, FINAL, ease, shot, shadow, render

KITCHEN = Image.open(ASSETS / "builder-kitchen.webp").convert("RGB")


def builder(t, lines):
    if t < 1.65:
        image = shot(1.04 + .04 * ease(t / 1.65), .55, .46, KITCHEN)
        shadow(image)
        ImageDraw.Draw(image).text((42, 580), lines[0], font=TITLE, fill=PAPER)
    elif t < 3.2:
        image = shot(1.65, .48, .68, KITCHEN)
        shadow(image)
        pen = ImageDraw.Draw(image)
        pen.text((43, 525), lines[1], font=TAG, fill=COPPER)
        pen.text((42, 580), lines[2], font=TITLE, fill=PAPER)
    else:
        image = shot(1.06, .5, .46, KITCHEN)
        pen = ImageDraw.Draw(image)
        pen.rounded_rectangle((36, 495, 925, 678), radius=16, fill=PAPER)
        pen.text((67, 518), lines[3], font=TAG, fill="#754e34")
        pen.text((66, 578), lines[4], font=FINAL, fill=INK)
    return image


def platform():
    # Three editorial cuts: team, paper order, shared review. Captions are live
    # HTML so the same asset is legible in both languages and on small screens.
    src = Image.open(ASSETS / "platform-studio.webp").convert("RGB")
    w, h, fps = 1280, 532, 24
    args = [imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-y", "-f", "rawvideo",
            "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-", "-an",
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "23", "-preset", "slow",
            "-movflags", "+faststart", str(ASSETS / "platform-handoff.mp4")]
    with subprocess.Popen(args, stdin=subprocess.PIPE) as proc:
        for n in range(5 * fps):
            t = n / fps
            if t < 1.6:
                zoom, cx, cy = 1.01 + .035 * ease(t / 1.6), .50, .50
            elif t < 3.2:
                zoom, cx, cy = 1.9 + .10 * ease((t-1.6)/1.6), .68, .73
            else:
                zoom, cx, cy = 1.08 + .025 * ease((t-3.2)/1.8), .62, .49
            cw = src.width / zoom
            ch = cw * h / w
            x = max(0, min(src.width-cw, cx*src.width-cw/2))
            y = max(0, min(src.height-ch, cy*src.height-ch/2))
            frame = src.resize((w,h), Image.Resampling.BICUBIC, box=(x,y,x+cw,y+ch))
            proc.stdin.write(frame.tobytes())
        proc.stdin.close()
        if proc.wait():
            raise RuntimeError("Could not encode handoff")


if __name__ == "__main__":
    platform()
    render("builder-en", ("Extra tile for the kitchen.", "Change order", "Owner approves.", "Approved change · Office review", "Add it to the invoice."), builder)
    render("builder-es", ("Más azulejo en la cocina.", "Cambio de alcance", "El cliente lo aprueba.", "Cambio aprobado · Revisión de oficina", "Incluirlo en la factura."), builder)
