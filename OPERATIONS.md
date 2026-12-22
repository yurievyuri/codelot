# Operations

Infrastructure reference for `codelot.uk`. `README.md` covers the code;
this covers everything around it — hosting, DNS, mail, analytics.

## Hosting

- **Repo:** [github.com/yurievyuri/codelot](https://github.com/yurievyuri/codelot) (public)
- **Pages:** deployed from the `main` branch, root path, legacy (branch-based)
  build — no GitHub Actions workflow. Every push to `main` redeploys
  automatically, usually live within ~30-60s.
- **Custom domain:** `codelot.uk`, set via the `CNAME` file in the repo root
  *and* the GitHub Pages settings (both must agree — GitHub reads `CNAME`
  from the branch on each deploy and will overwrite a mismatched setting).
- **HTTPS:** enforced. Certificate is Let's Encrypt via GitHub, auto-renews,
  covers `codelot.uk` and `www.codelot.uk`. Check status:
  ```sh
  gh api repos/yurievyuri/codelot/pages
  ```

## DNS (Hetzner)

Zone `codelot.uk` predates this project and hosts other live services —
**only the records below were added/changed for this site.** Everything
else (`stage.codelot.uk`, `vpn.codelot.uk`, NS, SOA) is unrelated
infrastructure and must not be touched by anything in this repo's context.

| Type | Name | Value | Purpose |
|---|---|---|---|
| A | `@` | `185.199.108.153`, `.109.153`, `.110.153`, `.111.153` | GitHub Pages (apex) |
| A | `*` | same 4 IPs | wildcard fallback → also GitHub Pages |
| MX | `@` | `0 mx1.forwardemail.net.`, `0 mx2.forwardemail.net.` | mail routing |
| TXT | `@` | `forward-email=hello:yurievyuri@live.com` | ForwardEmail alias config |
| TXT | `@` | `v=spf1 a include:spf.forwardemail.net ~all` | SPF |
| TXT | `_dmarc` | `v=DMARC1; p=none;` | DMARC, monitor-only |

Untouched, pre-existing, and load-bearing for other things:

| Type | Name | Value |
|---|---|---|
| A | `stage` | `159.194.207.167` |
| A | `vpn` | `86.12.55.122` |

The apex (`@`) previously pointed at `40.172.204.203`, which did not
respond on any port (80/443/25/587/993/465) when checked — treated as dead
and repointed to GitHub Pages. The old `MX @ → mail.codelot.uk` record was
removed for the same reason before switching to ForwardEmail.

## Email

`hello@codelot.uk` is **not a mailbox** — there is no mail server for this
domain. [ForwardEmail.net](https://forwardemail.net) forwards it to
`yurievyuri@live.com` at the DNS level (MX + TXT above), no account or
mailbox created on their platform. To add/change a forwarded alias, edit
the `forward-email=` TXT record — format is `alias:destination`, comma-
separated for multiple aliases (e.g.
`forward-email=hello:yurievyuri@live.com,info:yurievyuri@live.com`).

## Analytics

Google Analytics 4, measurement ID `G-T4W4QC1N2X`, gtag.js loaded inline
near the top of `<head>` in `index.html`. No cookie-consent gate — if this
needs GDPR consent handling later, that's not implemented.

## Search engines and AI assistants

- `robots.txt` allows every crawler and points to `sitemap.xml` (seven language
  addresses with hreflang).
- **IndexNow:** the key is public by design and served at `/0dc938f1b99c18aa636a76fdc1bf3886.txt`.
  Once a deploy is live, run `npm run indexnow` to notify Bing, Yandex and others.
  Google does not support IndexNow; submit the sitemap in Search Console.
- **Language:** the address decides it. A choice made on the site is saved in the
  `codelot.lang` cookie, and `/` sends returning visitors to that language.

## Known caveats

- No `Strict-Transport-Security` header — GitHub Pages doesn't set one and
  it isn't configurable without a proxy (e.g. Cloudflare) in front.
- GA's `/g/collect` beacons returned `503` when checked from an automated
  browser session — looked like tracker interception in that specific
  environment, not a site defect (the tag itself fires correctly: `gtag`
  defined, `dataLayer` populated, `gtag/js` loads with `200`). Verify
  actual event delivery from a normal browser via GA's Realtime report if
  in doubt.
