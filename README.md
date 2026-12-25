# Personal website (GitHub Pages)

A bilingual (Japanese / English) academic homepage in plain HTML + CSS. No build step.

## Files
- `index.html`: the whole English site on one page (About, Publications, CV, Contact)
- `ja/index.html`: the same page in Japanese
- `cv.html`, `publications.html` (and the same in `ja/`): small pages that forward old links to the matching section
- `assets/style.css`: all styling (light and dark colours are at the top)
- `assets/theme.js`: the light/dark mode button (follows the system setting until the visitor picks one)
- `assets/portrait.svg`: placeholder photo. Add your own (e.g. `assets/portrait.jpg`) and change the `src` in both `index.html` and `ja/index.html`
- `files/`: put `cv.pdf` and any other downloads here
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Publish
1. Create a public repository named `yourusername.github.io`.
2. Upload everything in this folder (Add file → Upload files), keeping the folder structure.
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Open https://yourusername.github.io after a minute or two.

## Editing
Edit the text directly in each HTML file.
When you add an update or paper, add it to both the Japanese and the English page.
