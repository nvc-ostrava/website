Tréninková skupina NVC Ostrava
------------------------------

Static one-page site. Text lives in `content/*.md`, layout in `src/`.

## Editing text

 - Each section of the page is one file in `content/`. Edit it in Markdown and
   push to `main`; the site updates in about a minute.
 - Anything inside `<!-- … -->` is a draft note: it stays in the file but never
   appears on the site.
 - To add a new section: create `content/<name>.md`, then in `src/index.html`
   add an empty `<section id="<name>" …><div data-md="content/<name>.md"></div></section>`
   (copy an existing one) and, if it should be in the menu, a `<li>` nav link.

## Requirements
 - Docker (Node runs only inside a container)
 - [Task](https://taskfile.dev) (`task` lists all commands)

## Build & preview

```
task build    # renders content/*.md + src/ into dist/
task serve    # build and preview at http://localhost:8000
```

## Deploy

Push to `main` — GitHub Actions (`.github/workflows/deploy.yml`) builds the
site and commits `dist/` to the `gh-pages` branch, which GitHub Pages serves.

`task deploy` does the same commit locally (without pushing). Don't push
`gh-pages` by hand: the next CI deploy would conflict with it. Let CI do it.

The workflow also runs on 1 January to refresh the footer year. GitHub pauses
scheduled workflows after 60 days without commits; re-enable it under
Actions → Deploy if that happens (or just push any change).

## Domain & SEO

 - `src/CNAME` keeps the custom domain (nenasilnaostrava.cz). The deploy wipes
   `gh-pages`, so the file must live in `src/`, not only on that branch.
 - SEO and social-preview tags are in the `<head>` of `src/index.html`.
   The share image is `src/img/og-image.png` (1200×630), rendered from
   `design/og-image.html` with `task og-image`.
 - `robots.txt` is in `src/`; `build.mjs` writes `sitemap.xml` with the build date.
 - After each deploy that changes the site, CI pings IndexNow (Seznam, Bing,
   Yandex, …). The key file is `src/ae6f7cd730e7f0fd18754463cda5dc0f.txt`.

## Notes

 - Bootstrap 5.3.3 is served from `src/vendor/` (no CDN). Only its CSS and the
   JS for the mobile menu are used.
 - Every `data-md` element in `src/index.html` must stay empty. The build fails
   if it isn't, and warns about `content/*.md` files that no section uses.
