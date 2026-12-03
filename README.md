# yannickmul.nl

Portfolio site, built with [Eleventy](https://www.11ty.dev/) and published to GitHub Pages by GitHub Actions on every push to `main`.

## Working on the site

```
npm install      # once, after cloning
npm start        # live preview at http://localhost:8080 (reloads when you save)
```

## Add a new project

1. Put the pictures in `Assets/<project>/` (PNG/JPG/GIF straight from your export is fine).
2. Run `npm run images`. This creates a small `.webp` next to every picture.
3. Copy any file in `src/projects/` (for example `hybridheist.md`), rename it, and change the front matter:

```yaml
---
title: My New Project
description: One sentence. Used by Google and for link previews on LinkedIn.
order: 2                # position on the home page (lower = higher up)
featured: false         # true = shown on its own row at the top
hidden: false           # true = not published yet (no page, not on the home page)
thumbnail: /Assets/webp/mynewproject.webp
links:                  # optional buttons
  - label: Play on itch.io
    url: https://...
embeds:                 # optional YouTube / Drive / Figma / Miro embeds
  - src: https://www.youtube.com/embed/VIDEO_ID
    title: Gameplay video
galleryCols: 4          # 3, 4, 6 or 7 (Bootstrap columns per picture on desktop)
gallery:
  - /Assets/mynewproject/shot1.webp
  - src: /Assets/mynewproject/shot2.webp
    alt: Player climbing the wall    # describe what is in the picture
---
**Bold lead-in** Normal text in Markdown. An empty line starts a new paragraph.
```

The page is served at `/<file name>`, for example `src/projects/mynewproject.md` becomes `/mynewproject`. It appears on the home page automatically.

## Where things live

| What | File |
| --- | --- |
| Navbar, footer, `<head>`, social links | `src/_includes/base.njk`, `src/_data/site.json` |
| Project page layout | `src/_includes/project.njk` |
| Home page grid | `src/index.njk` |
| Other pages | `src/aboutme.njk`, `src/contact.njk`, `src/showreel.njk` |
| Styles | `sass/main.scss`, then run `npm run css` |
