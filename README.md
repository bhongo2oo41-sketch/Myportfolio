# Portfolio

A developer portfolio styled like a professional-network profile: profile card with cover banner, an "open to work" badge, analytics, a featured carousel, projects shown as feed posts, experience timeline, skills with endorsements, recommendations, a messaging drawer and a ⌘K command palette. Includes light/dark themes and a mobile bottom nav.

Plain HTML/CSS/JS with no build step and no dependencies.

## Edit your content
All content lives in **`data.js`**: name, headline, links, projects, experience, skills and so on. Change it and refresh.

- Photo: set `avatar: "me.jpg"` and add the image to the repo.
- Banner: set `cover: "banner.jpg"`.
- Project screenshots: add `image: "shots/pulse.png"` to a post (otherwise a generated mock-up is shown).
- Résumé: add `resume.pdf` to the repo root.
- Favicon initials: edit the `<link rel="icon">` line in `index.html`.

## Run locally
Open `index.html` in a browser, or:
```bash
python3 -m http.server 8000
```

## Deploy (GitHub Pages)
Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root. The site will be at `https://<user>.github.io/Myportfolio/`.
