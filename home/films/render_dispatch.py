"""Build the five-second Texas dispatch film. All fleet positions are fictional."""
from random import Random
from PIL import Image, ImageDraw
from render_ana import ASSETS, COPPER, FINAL, H, INK, PAPER, TAG, TITLE, W, ease, render, shadow, shot

PHOTO = Image.open(ASSETS / "dispatch-yard.webp").convert("RGB")
WORDS = {
    "en": ("Empty in Waco.", "200 trucks in Texas", "Dallas-bound", "Pickup · 3 PM", "Waco to Dallas",
           "Waco pickup · Dallas delivery", "Call the shipper."),
    "es": ("Caja vacía en Waco.", "200 camiones en Texas", "Rumbo a Dallas", "Recogida · 3 p. m.", "De Waco a Dallas",
           "Recogida en Waco · Entrega en Dallas", "Llama al cliente."),
}
# Simplified state outline in screen coordinates. City markers are schematic.
OUTLINE = [(172,120),(296,120),(296,183),(344,198),(392,207),(432,214),
           (481,204),(527,225),(532,272),(551,318),(541,350),(501,365),
           (458,394),(422,426),(397,455),(401,500),(371,490),(337,468),
           (315,423),(288,391),(260,361),(228,358),(202,390),(171,371),
           (146,335),(105,305),(71,258),(165,258)]
MASK = Image.new("1", (W,H))
ImageDraw.Draw(MASK).polygon(OUTLINE,fill=1)
rng = Random(200)
dots = []
while len(dots) < 199:
    xy = (rng.randrange(70,550),rng.randrange(120,500))
    if MASK.getpixel(xy):
        dots.append(xy)
WACO, DALLAS = (391,305), (403,266)


def frame(t, words):
    opening, fleet, direction, pickup, cities, route, decision = words
    if t < 1.5:
        im = shot(1.04 + .1 * ease(t / 1.5), .72, .5, PHOTO)
        shadow(im)
        ImageDraw.Draw(im).text((46,586), opening, font=TITLE, fill=PAPER)
        return im
    if t < 3.25:
        im = Image.new("RGB",(W,H),INK)
        d = ImageDraw.Draw(im)
        d.text((46,34),fleet,font=TITLE,fill=PAPER)
        d.polygon(OUTLINE,fill="#373c3f",outline="#98948b",width=3)
        progress = ease((t - 1.5) / .8)
        shade = int(172 - 66 * progress)
        for x,y in dots:
            d.ellipse((x-2,y-2,x+2,y+2),fill=(shade,shade,shade))
        x,y=WACO
        dx,dy=DALLAS
        d.line((x,y,x+(dx-x)*progress,y+(dy-y)*progress),fill=COPPER,width=6)
        d.ellipse((x-8,y-8,x+8,y+8),fill=COPPER)
        d.ellipse((dx-5,dy-5,dx+5,dy+5),fill=PAPER)
        d.text((x+15,y-4),"Waco",font=TAG,fill=PAPER)
        d.text((dx+13,dy-36),"Dallas",font=TAG,fill=PAPER)
        d.line((590,202,590,331),fill=COPPER,width=4)
        d.text((610,212),direction,font=TAG,fill=PAPER)
        d.text((610,270),pickup,font=TAG,fill="#edb393")
        d.text((46,565),cities,font=TITLE,fill=PAPER)
        return im
    im = shot(1.04 + .03 * ease((t-3.25)/1.75),.50,.48,PHOTO)
    d = ImageDraw.Draw(im)
    y = 500 + round(20*(1-ease((t-3.25)/.25)))
    d.rounded_rectangle((38,y,922,y+170),radius=17,fill=PAPER)
    d.text((70,y+20),route,font=TAG,fill="#754e34")
    d.text((69,y+70),decision,font=FINAL,fill=INK)
    return im


if __name__ == "__main__":
    for lang, words in WORDS.items():
        render(f"dispatch-{lang}", words, frame)
