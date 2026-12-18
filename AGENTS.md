# AGENTS.md

Czech one-page site for a volunteer NVC (nenásilná komunikace) practice group,
live at https://nenasilnaostrava.cz/ via GitHub Pages. The owners are not
developers. Read `README.md` for layout, editing model and deploy; run `task`
for commands.

## Delivering a change

1. Branch off an up-to-date `main`. Pushing to `main` deploys the live site, so
   every change, including a one-word text fix, goes through a PR that the
   owner reviews and merges.
2. Run `task build`. It must pass, and any warning about an unused
   `content/*.md` file must be intended.
3. For visual changes, screenshot the build and look at it at desktop and
   phone width:
   `chromium --headless --no-sandbox --hide-scrollbars --window-size=390,844 --screenshot=out.png file://$PWD/dist/index.html`
   Use `file://`. Headless chromium hangs against `task serve`.
4. Open the PR with a body that shows before/after evidence.
5. Before adding commits to an existing PR, check it is still open
   (`gh pr view N --json state`). Commits pushed after a merge never reach
   `main`, so they need a new PR.
6. After a merge, confirm the Deploy run in Actions passed.

## Text

- Use text the owner supplies verbatim, including word order and number
  formatting. When part of it looks broken (a cut-off date, a stray
  fragment), ask instead of guessing or restoring older wording.
- Keep `content/*.md` readable plain text for the owners, with no `&nbsp;`,
  backslash escapes or HTML for typography. `build.mjs` already joins "13. ledna"
  with a non-breaking space. A list item that starts with a number ("- 8. září")
  becomes a numbered list, so start such items with a word.
- Some facts appear in more than one place. When one changes, update every
  place in the same PR:

  | Fact | Where it appears besides `content/*.md` |
  | --- | --- |
  | venue, contact email, lecturer | JSON-LD in `src/index.html` `<head>` |
  | season, dates, deadlines, prices | meta `description`, `og:description` |
  | "Přijímáme nové členy pro sezónu 2027" | `design/og-image.html`; re-render it with `task og-image` |
  | Google Form URL | only `content/uvod.md` and `content/prihlaska.md` |

## Constraints

- Node runs only in Docker through `task`. Leave the host without npm installs.
- `src/CNAME` must stay. The deploy replaces the whole `gh-pages` branch, and
  without it the custom domain drops.
- `src/ae6f7cd730e7f0fd18754463cda5dc0f.txt` is the IndexNow key. Its name must
  match `INDEXNOW_KEY` in `.github/workflows/deploy.yml`, which notifies
  Seznam, Bing and others after each deploy that changes the site.
- Keep the stack plain: static HTML, Bootstrap from `src/vendor/`, and
  Markdown rendered by `build.mjs`. Propose a framework or a CDN only with a
  strong reason.

## Checking the live site

The domain uses DNSSEC at Forpsi, and the local resolver can fail on it. If it
does, pin the GitHub Pages IP:
`curl --resolve nenasilnaostrava.cz:443:185.199.108.153 https://nenasilnaostrava.cz/`
(in zsh, quote the option or put it in an array).
