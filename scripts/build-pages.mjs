// Generates everything crawlable from i18n/*.js: the parts of index.html between the gen
// markers, the same page in the other languages (/ru/, /de/, ...), sitemap.xml, llms.txt
// and llms-full.txt. Run after editing index.html or i18n: npm run pages
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const U = 'https://codelot.uk';
const UPDATED = '2026-12-29'; // bump when the texts change
const GITLAB = 'https://gitlab.com/codelot';
const LOCALES = { en: 'en_GB', ru: 'ru_RU', de: 'de_DE', fr: 'fr_FR', es: 'es_ES', it: 'it_IT', pt: 'pt_PT' };
const LANGS = Object.keys(LOCALES);
const T = Object.fromEntries(await Promise.all(LANGS.map(async (l) => [l, (await import(`../i18n/${l}.js`)).default])));

const path = (l) => (l === 'en' ? '/' : `/${l}/`);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const dot = (s) => (/[.!?]$/.test(s) ? s : `${s}.`);
// List items joined into a sentence: "Cost optimisation" -> "cost optimisation"; names, acronyms and German nouns stay.
const inline = (l, items) => dot(items.map((s, i) => (!i || l === 'de' || /^(Amazon|Google|Kubernetes|Bitrix24)/.test(s) || !/^\p{Lu}\p{Ll}/u.test(s) ? s : s[0].toLowerCase() + s.slice(1))).join(l === 'fr' ? ' ; ' : '; '));
const clean = (s) => s.replace(/^\[.\] /, '').replace(/─/g, '').trim(); // "[X] item", "─ TITLE ──"

/* ---------- one view of the texts for HTML, JSON-LD and llms files ---------- */
const view = (l) => {
  const t = T[l];
  const steps = t.start.steps.map((s) => s.v);
  const groups = t.tech.groups.map((g, i) => ({ title: i ? clean(g.title) : t.page.ai.toUpperCase(), lines: g.lines.map(clean) }));
  const services = t.projects.rows;
  const live = t.projects.live.rows;
  const [address, hours] = t.contacts.rows;
  const answers = [
    t.about.intro,
    inline(l, services.map((r) => r.what)),
    dot(live.map((p) => `${p.name}${l === 'fr' ? ' ' : ''}: ${p.what}`).join(l === 'fr' ? ' ; ' : '; ')),
    inline(l, [...groups[2].lines, ...groups[3].lines]),
    dot(cap(t.about.rows[3].v.replaceAll(' · ', ', '))),
    steps.slice(0, 4).join(' '),
    steps[2],
    steps[4],
    `${address.v}. ${dot(hours.v)}`,
  ];
  if (answers.length !== t.page.questions.length) throw new Error(`i18n/${l}.js: ${answers.length} questions expected`);
  const what = t.items.find((i) => i.id === 'projects').hint;
  const title = Object.fromEntries(Object.entries(t.titles).map(([k, v]) => [k, v.trim()]));
  return {
    t, steps, groups, services, live, title,
    name: `Codelot: ${what.replace(/\.$/, '')}`,
    desc: `${what} ${cap(t.about.note)}`,
    include: t.start.include.map(clean),
    faq: t.page.questions.map((q, i) => [q, answers[i]]),
  };
};

/* ---------- head ---------- */
const alternates = [...LANGS.map((l) => [l, U + path(l)]), ['x-default', `${U}/`]];
const headHtml = (l, v) => `<title>${esc(v.name)}</title>
<meta name="description" content="${esc(v.desc)}" />
<meta name="author" content="Codelot" />
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
<link rel="canonical" href="${U}${path(l)}" />
${alternates.map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}" />`).join('\n')}
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Codelot" />
<meta property="og:title" content="${esc(v.name)}" />
<meta property="og:description" content="${esc(v.desc)}" />
<meta property="og:url" content="${U}${path(l)}" />
<meta property="og:image" content="${U}/assets/favicons/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(v.name)}" />
<meta property="og:locale" content="${LOCALES[l]}" />
${LANGS.filter((x) => x !== l).map((x) => `<meta property="og:locale:alternate" content="${LOCALES[x]}" />`).join('\n')}
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(v.name)}" />
<meta name="twitter:description" content="${esc(v.desc)}" />
<meta name="twitter:image" content="${U}/assets/favicons/og-image.png" />
<meta name="twitter:image:alt" content="${esc(v.name)}" />`;

/* ---------- structured data ---------- */
const ORG = { '@id': `${U}/#org` };
const SITE = { '@id': `${U}/#website` };
const ldHtml = (l, v) => {
  const url = U + path(l);
  const graph = [
    {
      '@type': 'Organization', ...ORG, name: 'Codelot', url: `${U}/`, logo: `${U}/assets/codelot-logo.png`, description: v.t.about.intro,
      address: { '@type': 'PostalAddress', streetAddress: 'Unit 4, Old Street Yard', addressLocality: 'London', postalCode: 'EC1V', addressCountry: 'GB' },
      sameAs: [GITLAB],
    },
    { '@type': 'WebSite', ...SITE, url: `${U}/`, name: 'Codelot', inLanguage: LANGS, publisher: ORG },
    { '@type': 'WebPage', '@id': `${url}#page`, url, name: v.name, description: v.desc, inLanguage: l, dateModified: UPDATED, isPartOf: SITE, about: ORG },
    ...v.services.map((r) => ({ '@type': 'Service', '@id': `${url}#service-${r.n}`, name: r.what, category: r.p, provider: ORG })),
    ...v.live.map((p) => ({ '@type': 'WebSite', '@id': `${url}#${p.id}`, name: p.name, url: p.url, description: p.intro, creator: ORG, keywords: p.p.replaceAll(' · ', ', ') })),
    {
      '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: l, isPartOf: { '@id': `${url}#page` },
      mainEntity: v.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
  return `<script type="application/ld+json" id="org-jsonld">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c')}\n</script>`;
};

/* ---------- readable page ---------- */
const ul = (items) => `<ul>\n${items.map((i) => `  <li>${esc(i)}</li>`).join('\n')}\n</ul>`;
const row = (k, val, attrs = '') => `  <tr${attrs}><th scope="row">${esc(k)}</th><td>${val}</td></tr>`;
const note = (t, s) => `<p>${esc(t.noteLabel)} ${esc(s)}</p>`;
// The address is never in the file: the script at the end of index.html fills and shows these.
const MAIL = '<a></a>';
const mainHtml = (l, v) => {
  const { t, title } = v;
  const date = new Date(UPDATED).toLocaleDateString(LOCALES[l].replace('_', '-'), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return `<main class="doc" id="doc">
<nav class="doc-nav" aria-label="${esc(t.page.langs)}">${LANGS.map((x) => (x === l ? `<span aria-current="page">${T[x].name}</span>` : `<a href="${path(x)}" hreflang="${x}" lang="${x}">${T[x].name}</a>`)).join(' ')}</nav>
<h1>${esc(v.name)}</h1>
<h2 id="about">${esc(title.about)}</h2>
<p class="lead">${esc(t.about.intro)}</p>
<table>
${t.about.rows.map((r) => row(r.k, esc(r.v))).join('\n')}
</table>
${note(t, t.about.note)}
<h2 id="live">${esc(t.projects.live.title)}</h2>
${v.live.map((p) => `<section id="${p.id}">
<h3><a href="${p.url}">${esc(p.name)}</a>: ${esc(p.what)}</h3>
<p>${esc(p.intro)}</p>
${ul(p.points)}
<p class="meta">${esc(p.kind)} · ${esc(p.p)} · <a href="${p.url}">${p.web}</a></p>
</section>`).join('\n')}
<h2 id="projects">${esc(title.projects)}</h2>
<ol>
${v.services.map((r) => `  <li id="service-${r.n}">${esc(r.what)} (${esc(r.p)})</li>`).join('\n')}
</ol>
${note(t, t.projects.note)}
<h2 id="tech">${esc(title.tech)}</h2>
<div class="doc-tech">
${v.groups.map((g) => `<section>\n<h3>${esc(g.title)}</h3>\n${ul(g.lines)}\n</section>`).join('\n')}
</div>
<h2 id="repo">${esc(title.repo)}</h2>
<p>${esc(t.repo.intro)} <a href="${GITLAB}">${esc(t.repo.link)}</a></p>
<ul>
${t.repo.rows.map((r) => `  <li>${r.url ? `<a href="${r.url}">${esc(r.name)}</a>` : esc(r.name)} (${esc(r.state)})</li>`).join('\n')}
</ul>
${note(t, t.repo.note)}
<h2 id="start">${esc(title.start)}</h2>
<ol>
${v.steps.map((s) => `  <li>${esc(s)}</li>`).join('\n')}
</ol>
<h3>${esc(clean(t.start.includeTitle))}</h3>
${ul(v.include)}
<p data-mail hidden>${esc(t.start.ctaBefore)} ${MAIL} ${esc(t.start.ctaAfter)}</p>
<h2 id="faq">${esc(t.page.faq.toUpperCase())}</h2>
${v.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join('\n')}
<h2 id="contacts">${esc(title.contacts)}</h2>
<table>
${row(t.contacts.mailLabel, MAIL, ' data-mail hidden')}
${t.contacts.rows.map((r) => row(r.k, esc(r.v))).join('\n')}
</table>
<p>${esc(t.contacts.note)}</p>
<footer class="doc-foot">Codelot · ${esc(t.page.updated)}: <time datetime="${UPDATED}">${date}</time></footer>
</main>`;
};

/* ---------- output ---------- */
const email = String.fromCharCode(...T.en.contacts.mail);
const out = (file, text) => {
  if (text.includes(email)) throw new Error(`${file}: the e-mail address must not appear in plain text`);
  writeFileSync(file, text);
};
const template = readFileSync('index.html', 'utf8');
for (const l of LANGS) {
  const v = view(l);
  let html = template.replace(/<html lang="\w+">/, `<html lang="${l}">`);
  for (const [name, body] of [['head', headHtml(l, v)], ['ld', ldHtml(l, v)], ['main', mainHtml(l, v)]]) {
    const re = new RegExp(`<!-- gen:${name} -->[\\s\\S]*?<!-- /gen:${name} -->`);
    if (!re.test(html)) throw new Error(`index.html: marker gen:${name} is missing`);
    html = html.replace(re, () => `<!-- gen:${name} -->\n${body}\n<!-- /gen:${name} -->`);
  }
  if (l === 'en') { out('index.html', html); continue; }
  mkdirSync(l, { recursive: true });
  out(`${l}/index.html`, html.replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n<!-- Generated by scripts/build-pages.mjs from index.html and i18n. Do not edit by hand. -->\n'));
}

out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map((l) => `  <url>
    <loc>${U}${path(l)}</loc>
    <lastmod>${UPDATED}</lastmod>
${alternates.map(([h, u]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${u}"/>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`);

const { t, ...en } = view('en');
const list = (items) => items.map((i) => `- ${i}`).join('\n');
const intro = `# Codelot\n\n> ${en.desc}\n\n${t.about.intro}\n`;
const facts = list([...t.about.rows, ...t.contacts.rows].map((r) => `${cap(r.k.toLowerCase())}: ${r.v}`));
const services = list(en.services.map((r) => `${r.what} (${r.p})`));
const pages = list(LANGS.map((l) => `[${T[l].name}](${U}${path(l)}): ${T[l].items.find((i) => i.id === 'projects').hint}`));
const contact = `${t.contacts.note} The e-mail address is shown in the Contacts section of ${U}/ (it needs JavaScript).`;
out('llms.txt', `${intro}
## Key facts

${facts}

## Live projects

${list(en.live.map((p) => `[${p.name}](${p.url}): ${dot(p.what)} ${p.intro}`))}

## Services

${services}

## Contact

${contact}

## Pages

${pages}
- [Full text](${U}/llms-full.txt): everything on the site in one plain-text file, in English

## Optional

${list(t.repo.rows.filter((r) => r.url).map((r) => `[${r.name.split(' — ')[0]}](${r.url}): ${r.name.split(' — ')[1]}`))}
- [GitLab](${GITLAB}): more open-source repositories, not published yet
`);
out('llms-full.txt', `${intro}
Source: ${U}/ · Updated: ${UPDATED}

## Key facts

${facts}

## Live projects

${en.live.map((p) => `### ${p.name}: ${p.what}\n\n${p.url}\n${p.kind}. Stack: ${p.p}.\n\n${p.intro}\n\n${list(p.points)}`).join('\n\n')}

## Services

${services}

${cap(t.projects.note)}

## Technology

${en.groups.map((g) => `### ${g.title}\n\n${list(g.lines)}`).join('\n\n')}

## Open source

${t.repo.intro} ${GITLAB}

${list(t.repo.rows.map((r) => `${r.name} (${r.state.toLowerCase()})${r.url ? `: ${r.url}` : ''}`))}

${cap(t.repo.note)}

## How a project starts

${en.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

Useful to include:

${list(en.include)}

## Questions and answers

${en.faq.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}

## Contact

${contact}

## Other languages

${pages}
`);
console.log(`${LANGS.length} language pages, sitemap and llms files generated`);
