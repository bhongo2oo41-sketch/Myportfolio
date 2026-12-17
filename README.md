# Portfolio

A minimal, studio-style developer portfolio:
- a short intro with coloured highlight words
- a two-column grid of projects, each shown as a device on a 3D plinth (drawn entirely in CSS)
- hover captions and a page for each project
- a dot-style dark-mode toggle
- a floating link bar at the bottom of the page

Plain HTML/CSS/JS with no build step.

## Edit your content
Everything lives in **`data.js`**:

- `name`, `firstName`, `role`, `email`, `socials`
- `bio`: paragraphs; `{{key}}` inserts a coloured word from `highlights` (`{{socials}}` inserts your social icons)
- `projects`: one entry per tile. Pick a `device` (laptop, monitor, phone, tv, kiosk), a `screen` (terminal, sky, chart, shop, app, shader, nodes, poster, eye), an `accent` colour and a `ratio` for the tile shape. Write the project page in `body`.
- To use your own render or screenshot instead of the CSS scene, add `image: "images/my-project.png"` to a project.

## Run locally
```bash
python3 -m http.server 8000
```

## Deploy (GitHub Pages)
Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root.
