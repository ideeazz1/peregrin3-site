# Social videos

One folder feeds the video carousel on three pages: `peregrin3.com`, `ivanadiaz.com/about/` and `ivanadiaz.com/experience/`.
Add a posted video once for all three pages. Use the H.264 MP4 that starts on the action with its original AAC audio and supply the Instagram cover separately. The importer copies the media tracks. If the only source has an embedded title card, check for sound beneath it and restore the opening picture before importing. The website shows the cover before play and after completion.

```
python3 social/add.py <id> <instagram-video.mp4> <instagram-cover.png> --title "<hook>" --date <YYYY-MM-DD posted>
```

Commit the new `.mp4`, the new `.webp` and `films.json`. Cover standard and maker: `skills/peregrin3-social-creative/assets/instagram-cover/` in `ideeazz1/ivan-cos`.
Use `--note "AI voiceover."` when the voice is AI. Only add videos Ivan has posted publicly.

A page shows the carousel with `<div data-social-films hidden><h2>Latest videos</h2></div>` and `<script defer src="https://peregrin3.com/social/social-films.js?v=covers1"></script>`.

For a featured film use a positioned wrapper and the same player, e.g. `<div class="phone"><video data-cover-film controls playsinline preload="none" poster="film.webp" src="film.mp4" aria-label="Film title"></video></div>`.
