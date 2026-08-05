# Codelot — Retro DOS Setup

Live at **[codelot.uk](https://codelot.uk)**.

A single-page site for [Codelot](https://codelot.uk) styled as an MS-DOS setup
utility (VGA text mode, blue screen, keyboard-driven menu). Client-rendered,
no build step — `index.html` loads React/Babel from a CDN at runtime and
renders the UI from an embedded component script.

## Structure

- `index.html` — page shell, SEO/Open Graph/Twitter meta, favicons, and the
  Design Component template + logic (minified).
- `support.js` — the Design Component runtime (parses the template, compiles
  the component, loads React/ReactDOM/Babel from CDN). Generated; don't hand-edit.
- `i18n/*.js` — per-language copy (en, ru, de, fr, es, it, pt). The contact
  email is stored as a char-code array rather than a literal string so static
  scrapers of these files don't pick it up; it's reassembled at runtime.
- `assets/` — logo, favicons (all standard sizes + `site.webmanifest`), and
  the Open Graph/Twitter card image (`assets/favicons/og-image.png`).

Google Analytics (gtag.js) is wired up in `<head>`. `hello@codelot.uk` is not
a real mailbox — DNS-level forwarding to a personal inbox is configured via
[ForwardEmail.net](https://forwardemail.net) (MX + TXT records only, no
account/mailbox on this domain).

## Running locally

Static file, no dependencies:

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
