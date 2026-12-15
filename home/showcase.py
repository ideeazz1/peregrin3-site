"""Generate localized players and transcripts from the same data used by the film renderer."""
import json
from pathlib import Path
from html import escape

SERIES = json.loads(Path(__file__).with_name("films").joinpath("series.json").read_text(encoding="utf-8"))


def showcase(t, lang, prefix):
    copy = SERIES[lang]
    assets = prefix + "home/assets/"
    tabs = "".join(
        f'<button data-story="{i}" aria-pressed="{str(i == 0).lower()}">'
        f'<img src="{assets}{item["image"]}.webp" alt=""><span>{escape(item["name"])}'
        f'<small>{escape(item["title"])}</small></span></button>'
        for i, item in enumerate(copy["items"])
    )
    labels = t(("Workflow", "Dashboard", "Messages", "Free offer"),
               ("En acción", "Panel", "Mensajes", "Gratis"))
    chapters = "".join(f'<button data-time="{SERIES["starts"][i]}">{text}</button>'
                       for i, text in zip((0, 1, 2, 6), labels))
    payload = json.dumps(copy, ensure_ascii=False).replace("</", "<\\/")
    return f'''<div class="showcase" data-assets="{assets}" data-duration="{SERIES['starts'][-1]}" hidden>
<script type="application/json" id="story-data">{payload}</script>
<section id="stories" class="story-wrap" aria-label="{t('Business examples','Ejemplos de negocios')}" aria-roledescription="{t('carousel','carrusel')}">
<div class="selector">
<div class="choose" role="group" aria-label="{t('Choose a story','Elige una historia')}">
{tabs}
</div>
<a class="try" href="#how">{t('Try this example','Prueba el ejemplo')}</a>
</div>
<div class="player">
<div class="picture">
<video id="reel" playsinline muted preload="metadata" aria-label="{t('Fictional example','Ejemplo ficticio')}" aria-describedby="transcript"></video>
<a class="filmCTA" id="endLink" href="#architect" hidden aria-label="{t('Request the free offer','Solicitar la oferta gratuita')}"></a>
</div>
<div class="playbar">
<button id="play" aria-label="{t('Play','Reproducir')}" title="{t('Play','Reproducir')}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg></button>
<div class="chapters" role="group" aria-label="{t('Jump to a scene','Ir a una escena')}">
{chapters}
</div>
<button id="again" aria-label="{t('Replay this story','Repetir esta historia')}" title="{t('Replay this story','Repetir esta historia')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.8-6.5L3 8M3 3v5h5"/></svg></button>
</div>
</div>
<div class="meta"><details id="textStory"><summary>{t('Read the story','Leer la historia')}</summary><div id="transcript"></div></details><a id="download" download>{t('Download video','Descargar video')}</a></div>
<p id="notice" hidden>{t('Press play to watch this story, or open the transcript below.','Pulsa reproducir para ver la historia o lee la transcripción.')}</p>
</section>
<section class="story-wrap walkthrough" id="how">
<div class="intro">
<div class="eyebrow"><i></i>{t('Try it yourself','Pruébalo')}</div>
<h2 id="question"></h2><p id="setup"></p>
</div>
<div class="work">
<div class="steps"><div id="choices" role="group" aria-label="{t('Explore a step','Elige un paso')}"></div><button id="reset">{t('Restart example','Reiniciar ejemplo')}</button></div>
<div class="example"><div class="appbar"><strong id="shop"></strong><span>{t('Fictional demo','Ejemplo ficticio')}</span></div>
<div id="screen" aria-live="polite"></div></div>
</div>
</section>
</div>'''
