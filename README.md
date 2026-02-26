# Sajan Baisil — Portfolio

A premium dark + gold static portfolio built with pure HTML, CSS & JavaScript.

## Local Preview

Open `index.html` directly in your browser, **or** spin up a quick local server:

```bash
cd /Users/sajanbaisil/Documents/personal/sajan_baisil_portfolio
python3 -m http.server 8000
# then open http://localhost:8000
```

## Profile Photo

Save the attached photo as `assets/profile.jpg` in this folder. The HTML already points to it.

## Publish to GitHub Pages

```bash
cd /Users/sajanbaisil/Documents/personal/sajan_baisil_portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/SajanBaisil/<repo-name>.git
git push -u origin main
```

Then in **GitHub → Settings → Pages** choose `main` branch, root folder, and save. Your site will be live at `https://sajanbaisil.github.io/<repo-name>/` within a minute.

### Alternative: username site

If the repo is named `SajanBaisil.github.io`, your site goes live at `https://sajanbaisil.github.io/`.

## Tech

- Pure HTML / CSS / JS — no frameworks, no build step
- Google Fonts (Inter + Space Grotesk)
- Font Awesome 6 icons (CDN)
- Glassmorphism, scroll-reveal animations, responsive layout
