// Builds the static site into dist/.
// Copies src/ and fills every empty <tag data-md="file.md"></tag>
// in src/index.html with that Markdown file rendered to HTML.
import { readFile, writeFile, readdir, cp, rm } from 'node:fs/promises';
import { marked } from 'marked';

const SRC = 'src';
const OUT = 'dist';
const SITE_URL = 'https://nenasilnaostrava.cz/';
const FIRST_YEAR = 2026; // footer shows e.g. "2026–2027"

function render(md) {
  const withoutComments = md.replace(/<!--[\s\S]*?-->/g, ''); // drafts stay out of the output
  return marked
    .parse(withoutComments)
    .replace(/<a ((?:(?!target=)[^>])*?)href="(https?:)/g, '<a $1target="_blank" rel="noopener" href="$2')
    // Czech typography: keep "13. ledna", "1. patro" on one line (text only, not inside tags).
    .replace(/>[^<]+</g, (text) => text.replace(/(\d\.) (?=\p{L})/gu, '$1&nbsp;'))
    .trim();
}

await rm(OUT, { recursive: true, force: true });
await cp(SRC, OUT, { recursive: true });

const template = await readFile(`${SRC}/index.html`, 'utf8');
const slot = /(<(\w+)\b[^>]*\bdata-md="([^"]+)"[^>]*>)\s*(<\/\2>)/g;

const files = [...template.matchAll(slot)].map((m) => m[3]);

// Every data-md element must be empty, otherwise the regex above skips it
// and the section would silently ship without its Markdown.
const allSlots = [...template.matchAll(/\bdata-md="([^"]+)"/g)].map((m) => m[1]);
const notEmpty = allSlots.filter((f) => !files.includes(f));
if (notEmpty.length) {
  throw new Error(`src/index.html: these data-md elements must be empty: ${notEmpty.join(', ')}`);
}

const unused = (await readdir('content'))
  .filter((f) => f.endsWith('.md'))
  .map((f) => `content/${f}`)
  .filter((f) => !files.includes(f));
for (const f of unused) {
  console.warn(`Warning: ${f} is not used anywhere in src/index.html, so it won't appear on the site.`);
}
const rendered = Object.fromEntries(
  await Promise.all(files.map(async (f) => [f, render(await readFile(f, 'utf8'))]))
);

const year = new Date().getFullYear();
const years = year > FIRST_YEAR ? `${FIRST_YEAR}–${year}` : `${FIRST_YEAR}`;

const html = template
  .replace(slot, (_, open, _tag, file, close) => `${open}\n${rendered[file]}\n${close}`)
  .replaceAll('{{YEARS}}', years);

await writeFile(`${OUT}/index.html`, html);

const today = new Date().toISOString().slice(0, 10);
await writeFile(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>
</urlset>
`);
console.log(`Built ${OUT}/index.html from ${files.length} Markdown files.`);
