# Social videos

One folder feeds the video carousel on three pages: `peregrin3.com`, `ivanadiaz.com/about/` and `ivanadiaz.com/experience/`.
Add a posted video here once and it shows on all of them, newest first, with the same cover as Instagram.

```
python3 social/add.py <id> <instagram-video.mp4> <instagram-cover.png> --title "<hook>" --date <YYYY-MM-DD posted>
```

Commit the new `.mp4`, the new `.webp` and `films.json`. Cover standard and maker: `skills/peregrin3-social-creative/assets/instagram-cover/` in `ideeazz1/ivan-cos`.
Use `--note "AI voiceover."` when the voice is AI. Only add videos Ivan has posted publicly.

A page shows the carousel with `<div data-social-films hidden><h2>Latest videos</h2></div>` and `<script defer src="https://peregrin3.com/social/social-films.js"></script>`.
