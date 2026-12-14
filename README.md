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
