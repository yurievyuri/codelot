# Codelot — Retro DOS Setup

Live at **[codelot.uk](https://codelot.uk)**.

A single-page site for [Codelot](https://codelot.uk) styled as an MS-DOS setup
utility (VGA text mode, blue screen, keyboard-driven menu). `index.html` loads
React from a CDN at runtime and renders the DOS screen from an embedded
component script. Under the screen there is a readable HTML version of the same
texts, which works without JavaScript: for people, search engines and AI
assistants. Each of the seven languages has its own address: `/` (English),
`/ru/`, `/de/`, `/fr/`, `/es/`, `/it/`, `/pt/`.

## Structure

- `index.html` — page shell, favicons, and the Design Component template +
  logic (minified). It is also the template for the other languages. The text
  between the `gen:` markers is generated: don't edit it by hand.
- `support.js` — the Design Component runtime (parses the template, compiles
  the component, loads React/ReactDOM/Babel from CDN). Generated; don't hand-edit.
- `i18n/*.js` — per-language copy (en, ru, de, fr, es, it, pt). The `page` block
  holds the few strings only the readable version needs, FAQ questions included. The contact
  email is stored as a char-code array rather than a literal string so static
  scrapers of these files don't pick it up; it's reassembled at runtime.
- `doc.css` — styles of the readable version.
- `scripts/build-pages.mjs` — generates the `gen:` blocks (meta, hreflang,
  schema.org, readable text), the language pages, `sitemap.xml`, `llms.txt` and
  `llms-full.txt`. It stops if the e-mail address would appear in plain text.
- `scripts/indexnow.mjs` — tells Bing, Yandex and others about changed pages.
- `ru/`, `de/`, `fr/`, `es/`, `it/`, `pt/` — generated, don't edit by hand.
- `assets/` — logo, favicons (all standard sizes + `site.webmanifest`), and
  the Open Graph/Twitter card image (`assets/favicons/og-image.png`).

Google Analytics (gtag.js) is wired up in `<head>`. `hello@codelot.uk` is not
a real mailbox — DNS-level forwarding to a personal inbox is configured via
[ForwardEmail.net](https://forwardemail.net) (MX + TXT records only, no
account/mailbox on this domain).

## Editing

After changing `index.html` or `i18n/*.js`, rebuild and commit the result
(needs Node.js, no packages to install; GitHub does not run a build):

```sh
npm run pages
```

When texts change, first bump `UPDATED` in `scripts/build-pages.mjs`: it is the
date in the sitemap, the structured data and the footer.

## Running locally

Static files, no dependencies:

```sh
python3 -m http.server 8080
# open http://localhost:8080/
```

## Deployment

Served via GitHub Pages with a custom domain (see `CNAME`). Favicon/OG paths
in `index.html` are root-absolute (`/assets/...`), which assumes the site is
served from the domain root — if you fork this to a plain
`username.github.io/repo` project page instead, change those to relative
paths first.

For DNS records, mail forwarding, analytics ID, and other infrastructure
details, see [`OPERATIONS.md`](./OPERATIONS.md).

## License

MIT, see `LICENSE`.
