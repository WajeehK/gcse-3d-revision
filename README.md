# Folio · interactive 3D GCSE & IGCSE revision

A static site with four flagship topics, each with notes on the left and a live Three.js model on the right:

| Subject | Topic | Model |
| --- | --- | --- |
| Maths | Circle theorems | Draggable points, live angles, three theorems on the timeline |
| Physics | Energy transfers | Ball on a track, live GPE/KE/thermal stores, friction toggle |
| Chemistry | Atomic structure & ionic bonding | Bohr models of Na (2,8,1) and Cl (2,8,7) forming Na⁺ and Cl⁻ |
| Biology | The animal cell | Cutaway and exploded 3D cell with five labelled parts |

Hover a bold term in the notes to highlight that part of the model, or hover the model to highlight the term. Every model has a scrubbable timeline.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # static build in dist/
./gen-pages.sh   # regenerate the topic HTML pages from partials/
```

Built with Vite, three.js and KaTeX. Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
