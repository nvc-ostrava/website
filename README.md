Tréninková skupina NVC Ostrava
------------------------------

Static one-page site. Text lives in `content/*.md`, layout in `src/`.

## Requirements
 - Docker (Node runs only inside a container)

## Build & preview

```
make build    # renders content/*.md + src/ into dist/
make serve    # build and preview at http://localhost:8000
```

## Deploy

Push to `main` — GitHub Actions (`.github/workflows/deploy.yml`) builds the
site and commits `dist/` to the `gh-pages` branch, which GitHub Pages serves.

`make deploy` does the same commit locally (without pushing).

## Domain & SEO

 - `src/CNAME` keeps the custom domain (nenasilnaostrava.cz). The deploy wipes
   `gh-pages`, so the file must live in `src/`, not only on that branch.
 - SEO and social-preview tags are in the `<head>` of `src/index.html`.
   The share image is `src/img/og-image.png` (1200×630).
 - `robots.txt` is in `src/`; `build.mjs` writes `sitemap.xml` with the build date.
