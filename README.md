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

## Notes

 - Bootstrap 5.3.3 is served from `src/vendor/` (no CDN). Only its CSS and the
   JS for the mobile menu are used.
 - Every `data-md` element in `src/index.html` must stay empty. The build fails
   if it isn't, and warns about `content/*.md` files that no section uses.
