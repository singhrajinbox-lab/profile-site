// Builds index.html from content.json. Run: node build.mjs
// Edit content.json for any text change; never edit index.html by hand (it is overwritten).
import { readFileSync, writeFileSync } from 'node:fs';

const c = JSON.parse(readFileSync(new URL('./content.json', import.meta.url), 'utf8'));
const e = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ext = 'target="_blank" rel="noopener noreferrer"';
const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const p = c.person, s = c.site;
// Icons: LinkedIn, GitHub, YouTube are the official marks (Simple Icons, CC0); the rest are Lucide outlines (ISC).
const ICONS = {"linkedin": "<path fill=\"currentColor\" d=\"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065m1.782 13.019H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z\"/>", "github": "<path fill=\"currentColor\" d=\"M12 .297c-6.63 0-12 5.373-12 12c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577c0-.285-.01-1.04-.015-2.04c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729c1.205.084 1.838 1.236 1.838 1.236c1.07 1.835 2.809 1.305 3.495.998c.108-.776.417-1.305.76-1.605c-2.665-.3-5.466-1.332-5.466-5.93c0-1.31.465-2.38 1.235-3.22c-.135-.303-.54-1.523.105-3.176c0 0 1.005-.322 3.3 1.23c.96-.267 1.98-.399 3-.405c1.02.006 2.04.138 3 .405c2.28-1.552 3.285-1.23 3.285-1.23c.645 1.653.24 2.873.12 3.176c.765.84 1.23 1.91 1.23 3.22c0 4.61-2.805 5.625-5.475 5.92c.42.36.81 1.096.81 2.22c0 1.606-.015 2.896-.015 3.286c0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12\"/>", "youtube": "<path fill=\"currentColor\" d=\"M23.498 6.186a3.02 3.02 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.02 3.02 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.02 3.02 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.02 3.02 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814M9.545 15.568V8.432L15.818 12z\"/>", "mail": "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/></g>", "phone": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384\"/>", "download": "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10l5 5l5-5\"/></g>", "map-pin": "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></g>"};
const ic = (name) => `<svg class="ic ic--${name}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
const iconFor = (url = '') => /github\.com/.test(url) ? 'github' : /youtube\.com/.test(url) ? 'youtube' : /linkedin\.com/.test(url) ? 'linkedin' : '';
const withIcon = (url, label) => { const n = iconFor(url); return (n ? ic(n) : '') + e(label); };
const download = (cls, label = 'Download resume') =>
  `<a class="${cls}" href="${e(s.resumeFile)}" download="${e(s.resumeDownloadName)}">${ic('download')}${label}</a>`;
const head = (id, h, muted, extra = '') =>
  `<div class="section-head"><h2 id="${id}-h">${e(h)} <span class="muted">${e(muted)}</span></h2>${extra}</div>`;
const og = s.url ? `${s.url.replace(/\/$/, '')}/share.jpg` : 'share.jpg';


const html = `<!doctype html>
<html lang="en" data-type="service" data-radius="soft" data-buttons="tonal" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(s.title)}</title>
<meta name="description" content="${e(s.description)}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${e(s.title)}">
<meta property="og:description" content="${e(s.description)}">
<meta property="og:image" content="${e(og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#f8fafc">
${s.url ? `<link rel="canonical" href="${e(s.url)}">` : '<!-- canonical: set "url" in content.json once the site is live -->'}
<meta name="site-kind" content="other">
<meta name="page-type" content="service">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wdth,wght@85..100,400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/system.css">
<link rel="stylesheet" href="assets/ui/cards.css">
<link rel="stylesheet" href="assets/motion/motion.css">
<link rel="stylesheet" href="assets/layout/layout.css">
<style>
:root {
  --p-bg: #f8fafc; --p-surface: #eef2f7; --p-ink: #0f172a; --p-muted: #475569;
  --p-accent: #a16207; --p-accent-ink: #f8fafc; --p-action: #a16207; --p-action-ink: #f8fafc;
  --p-inv-bg: #0f172a; --p-inv-surface: #1c2437; --p-inv-ink: #f8fafc; --p-inv-muted: #969ba6;
  --p-inv-accent: #a16207; --p-inv-accent-ink: #f8fafc; --p-inv-action: #a16207; --p-inv-action-ink: #f8fafc;
  --font-display: "IBM Plex Sans", system-ui, sans-serif;
  --font-text: "IBM Plex Sans", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.025em;
  --display-tracking-xl: -0.035em;
  --ly-scale: 0.98;
}
</style>
<style>
  /* page CSS: lists in columns, the training note, the reveal (transform only: text is never hidden) */
  .cols-2 { columns: 2; column-gap: var(--s-6); padding: 0; margin: 0; list-style: none; }
  .cols-2 li { break-inside: avoid; padding: var(--s-3) 0; border-top: 1px solid var(--line); font-size: var(--t-body); }
  .plain-list { list-style: none; padding: 0; margin: 0; display: grid; gap: var(--s-3); }
  .plain-list li { font-size: var(--t-body); line-height: 1.6; }
  .points { margin: 0; padding-left: 1.1em; display: grid; gap: var(--s-2); }
  .points li { font-size: var(--t-body); line-height: 1.6; }
  .tag { font-size: var(--t-label); font-weight: 600; color: var(--muted); }
  .card__cover { display: block; width: calc(100% + 2 * var(--c-pad, 24px)); max-width: none; height: auto; aspect-ratio: 16 / 9; object-fit: cover; margin: calc(-1 * var(--c-pad, 24px)) calc(-1 * var(--c-pad, 24px)) var(--s-4, 16px); border-radius: var(--c-r, 20px) var(--c-r, 20px) 0 0; border-bottom: 1px solid var(--line); }
  @media (max-width: 359px) { header.nav .nav__bar > .nav__actions { display: none; } header.nav .nav__bar > .nav__toggle { margin-left: auto !important; } }
  .points { list-style: disc; }
  .intro-video { margin: var(--s-6, 32px) 0 0; }
  .intro-video video { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; background: #0f172a; border-radius: var(--c-r, 20px); border: 1px solid var(--line); box-shadow: 0 18px 48px -24px rgba(15, 23, 42, .45); }
  .intro-video__lead { margin-top: var(--s-3, 12px); color: var(--muted); }
  @media (max-width: 639px) {
    .hero .ly-float { display: none; }
    .hero__media img { object-position: 50% 22%; }
    #about .rows li { display: grid; gap: 2px; }
    #about .rows__value { text-align: left; }
  }
  .rows__name small, .rows__value small { display: block; margin-top: 2px; color: var(--muted); font-weight: 400; font-size: var(--t-small); }
  /* trade lifecycle (CIBOP learning): finished picture by default; plays once when scripts and motion allow */
  .lc-wrap { margin-top: var(--s-7); }
  .lc-wrap .t-label { margin: 0 0 var(--s-5); font-family: var(--font-text); }
  .lc { --lc-n: 6; --lc-step: 560ms; position: relative; }
  .lc__list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: var(--s-4); }
  .lc li { position: relative; padding-top: 56px; display: grid; gap: var(--s-2); }
  .lc__label { font-size: var(--t-body); line-height: 1.4; color: var(--ink); }
  .lc__dot { position: absolute; top: 0; left: 0; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
             font-size: var(--t-small); font-weight: 600; color: var(--p-accent-ink); background: var(--accent); z-index: 1; }
  .lc__track { position: absolute; top: 17px; left: 18px; right: calc((100% - 5 * var(--s-4)) / 6 - 18px); height: 2px; background: color-mix(in oklab, var(--ink) 22%, transparent); }
  .lc__bar { position: absolute; inset: 0; background: var(--accent); transform-origin: 0 50%; }
  @media (max-width: 1023px) {
    .lc__list { grid-template-columns: 1fr; gap: var(--s-5); }
    .lc li { padding: 6px 0 0 56px; min-height: 36px; }
    .lc__track { top: 18px; bottom: 18px; left: 17px; right: auto; width: 2px; height: auto; }
    .lc__bar { transform-origin: 50% 0; }
  }
  @media screen and (prefers-reduced-motion: no-preference) {
    html.lc-js .lc:not(.is-play) .lc__bar { transform: scaleX(0); }
    html.lc-js .lc:not(.is-play) .lc__dot { opacity: .35; transform: scale(.9); }
    @media (max-width: 1023px) { html.lc-js .lc:not(.is-play) .lc__bar { transform: scaleY(0); } }
    .lc.is-play .lc__bar { animation: lc-fill calc(var(--lc-step) * (var(--lc-n) - 1)) cubic-bezier(.45, 0, .25, 1) both; }
    .lc.is-play .lc__dot { animation: lc-lit 360ms cubic-bezier(.22, 1, .36, 1) both; animation-delay: calc(var(--i) * var(--lc-step)); }
    @keyframes lc-fill { from { transform: var(--lc-from, scaleX(0)); } to { transform: none; } }
    @keyframes lc-lit { from { opacity: .35; transform: scale(.9); } to { opacity: 1; transform: none; } }
    @media (max-width: 1023px) { .lc { --lc-from: scaleY(0); } }
  }
  /* sections are as tall as their content (owner's choice): no screen-height gaps under short sections */
  main > section:not(.hero), footer.closing { height: auto !important; min-height: 0 !important; display: block; padding: clamp(64px, 8vw, 112px) 0; }
  main > section:not(.hero) > .wrap, footer.closing > .wrap { height: auto !important; }
  /* icons: brand marks in their own colours, outlines in the text colour */
  .ic { width: 1.15em; height: 1.15em; flex: none; }
  .ic--linkedin { color: #0A66C2; } .ic--github { color: #181717; } .ic--youtube { color: #FF0000; }
  .ic--mail, .ic--phone, .ic--map-pin { color: var(--accent); }
  .btn--primary .ic--download { color: currentColor; }
  .contact-rows .rows__name, .footer__address { display: inline-flex; align-items: center; gap: var(--s-2); }
  .footer__address { font-style: normal; }
  .footer__address .ic { width: .8em; height: .8em; }
  @media (max-width: 639px) {
    footer .rows.contact-rows > li { grid-template-columns: minmax(0, 1fr); gap: 2px; }
    footer .rows.contact-rows .rows__value { grid-column: 1; grid-row: 2; justify-self: start; text-align: left; max-width: none; white-space: normal; padding-left: calc(1.15em + var(--s-2)); }
  }
  .footer__legal { display: flex; align-items: center; justify-content: space-between; gap: var(--s-4); flex-wrap: wrap; }
  .footer ul.social-icons { display: flex; gap: var(--s-2); list-style: none; margin: 0; padding: 0; }
  .footer .social-icons a { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--line);
                    transition: transform 160ms cubic-bezier(.22,1,.36,1), border-color 160ms ease; }
  .social-icons .ic { width: 20px; height: 20px; }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) { .social-icons a:hover { transform: translateY(-2px); border-color: var(--line-strong); } }
  .social-icons a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .contact-rows a { color: inherit; overflow-wrap: anywhere; text-align: right; }
  @media (max-width: 639px) { .cols-2 { columns: 1; } }
  @media screen and (prefers-reduced-motion: no-preference) {
    html.rv-js .rv { transition: transform 600ms var(--m-ease-enter, cubic-bezier(.22,1,.36,1)); }
    html.rv-js .rv:not(.is-in) { transform: translateY(16px); }
  }
</style>
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
</head>
<body>
<!-- type: service (a personal profile: recruiters hire the owner)
     deal: hero split (film dealt first, no film), nav nav-mega, close close-type, footer footer-visit (adapted: city and contacts),
     rhythm dark-band (the CIBOP section), buttons tonal, mark dots, grounds none (kind other)
     palette: the owner's direction A via start.mjs brand (navy #0F172A, gold #A16207); type plex
     moments: pinned-chapters dealt, left out (holds the screen; recruiters skim); the one animated piece is the
     trade-lifecycle diagram the owner asked for. GENERATED by build.mjs from content.json: do not edit by hand. -->
<header class="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    <a class="nav__logo" href="#top"><span class="mark" data-mark="dots" aria-hidden="true"></span>${e(p.name)}</a>
    <nav class="nav__links" aria-label="Main">
      <div class="nav__item"><a class="nav__link" href="#intro-video">Video</a></div>
      <div class="nav__item"><a class="nav__link" href="#about">About</a></div>
      <div class="nav__item">
        <a class="nav__link" href="#skills">Skills ${chev}</a>
        <div class="nav__menu">
          <div class="wrap grid">
            <div class="menu-col span-3"><p class="t-label">Skills</p><a href="#skills">Investment banking<span>From CIBOP training</span></a><a href="#competencies">Core competencies<span>From accounting work</span></a><a href="#tools">Tools and languages<span>Tally, Excel and AI tools</span></a></div>
            <div class="menu-col span-3"><p class="t-label">Background</p><a href="#education">Education<span>MBA in Finance, BCom</span></a><a href="#awards">Awards and speaking<span>Guest lectures on AI</span></a><a href="#teaching">Teaching and content<span>Tutoring and YouTube</span></a></div>
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="#experience">Experience</a></div>
      <div class="nav__item"><a class="nav__link" href="#projects">Projects</a></div>
      <div class="nav__item"><a class="nav__link" href="#contact">Contact</a></div>
    </nav>
    <div class="nav__actions">
      ${download('btn btn--primary')}
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </div>
</header>

<main id="top">
  <section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${e(c.hero.kicker)}</p>
        <h1 id="hero-h">${e(c.hero.headline)}</h1>
        <p class="hero__lead">${e(c.hero.lead)}</p>
        <div class="btn-row">${download('btn btn--primary')}<a class="btn btn--secondary" href="${e(p.linkedin)}" ${ext}>${ic('linkedin')}See LinkedIn profile</a></div>
      </div>
      <div class="hero__media span-6 start-7">
        <img src="${e(s.photo)}-1024.webp" srcset="${e(s.photo)}-480.webp 480w, ${e(s.photo)}-800.webp 800w, ${e(s.photo)}-1024.webp 1024w" sizes="(max-width: 639px) 100vw, 720px" width="1024" height="1024" alt="${e(s.photoAlt)}" style="--ly-pos: 50% 30%" fetchpriority="high" decoding="async" data-source="client" data-subject="portrait">
        <div class="ly-float">
          <div class="ly-float__row"><span class="ly-live">${e(c.hero.floatLabel)}</span><span>${e(c.hero.floatValue)}</span></div>
          <div class="ly-float__title">${e(c.hero.floatTitle)}</div>
        </div>
      </div>
    </div></div>
  </section>

  <section class="section" id="intro-video" aria-labelledby="intro-video-h">
    <div class="wrap">
      ${head('intro-video', c.video.heading, c.video.headingMuted, `<p class="tag">Video · ${e(c.video.duration)}</p>`)}
      <p class="measure intro-video__lead">${e(c.video.lead)}</p>
      <figure class="intro-video">
        <video controls playsinline preload="none" poster="${e(c.video.poster)}" width="1600" height="900" aria-label="${e(c.video.alt)}">
          <source src="${e(c.video.file)}" type="video/mp4">
          <a href="${e(c.video.file)}">Watch the video introduction</a>
        </video>
      </figure>
    </div>
  </section>

  <section class="section" id="about" aria-labelledby="about-h">
    <div class="wrap grid">
      <div class="span-6">
        ${head('about', c.about.heading, c.about.headingMuted)}
        <div class="stack-4">${c.about.paragraphs.map(t => `<p class="measure">${e(t)}</p>`).join('')}</div>
      </div>
      <div class="span-6 start-7">
        <ul class="rows">${c.about.facts.map(f => `<li><span class="rows__name">${e(f.label)}</span><span class="rows__value">${e(f.value)}</span></li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <section class="section ground-inverse" id="skills" aria-labelledby="skills-h">
    <div class="wrap">
      ${head('skills', c.ibSkills.heading, c.ibSkills.headingMuted, `<p>${e(c.ibSkills.note)}</p>`)}
      <ul class="cols-2">${c.ibSkills.skills.map(k => `<li>${e(k)}</li>`).join('')}</ul>
      <div class="lc-wrap">
        <h3 class="t-label">${e(c.ibSkills.diagramTitle)}</h3>
        <div class="lc">
          <span class="lc__track" aria-hidden="true"><span class="lc__bar"></span></span>
          <ol class="lc__list" aria-label="${e(c.ibSkills.diagramAlt)}">
          ${c.ibSkills.lifecycle.map((x, i) => `<li style="--i:${i}"><span class="lc__dot" aria-hidden="true">${i + 1}</span><span class="lc__label">${e(x.label)}</span></li>`).join('')}
          </ol>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="competencies" aria-labelledby="competencies-h">
    <div class="wrap grid">
      <div class="span-5">${head('competencies', c.competencies.heading, c.competencies.headingMuted, `<p>Soft skills: ${e(c.competencies.soft)}.</p>`)}</div>
      <div class="span-6 start-7"><ul class="rows">${c.competencies.items.map(k => `<li><span class="rows__name">${e(k)}</span></li>`).join('')}</ul></div>
    </div>
  </section>

  <section class="section" id="education" aria-labelledby="education-h">
    <div class="wrap">
      ${head('education', c.education.heading, c.education.headingMuted)}
      <ul class="rows">${c.education.items.map(x => `<li><span class="rows__name">${e(x.school)}<small>${e(x.degree)}</small></span><span class="rows__value">${e(x.dates)}${x.status ? `<small>${e(x.status)}</small>` : ''}</span></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section" id="experience" aria-labelledby="experience-h">
    <div class="wrap">
      ${head('experience', c.work.heading, c.work.headingMuted)}
      <div class="grid">${c.work.items.map(w => `
        <article class="card span-4 rv">
          <p class="t-label muted">${e(w.dates)}</p>
          <h3>${e(w.role)}</h3>
          <p class="muted">${e(w.org)}</p>
          <ul class="points">${w.points.map(t => `<li>${e(t)}</li>`).join('')}</ul>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" id="projects" aria-labelledby="projects-h">
    <div class="wrap">
      ${head('projects', c.projects.heading, c.projects.headingMuted)}
      <div class="grid">${c.projects.items.map(x => `
        <article class="card span-4 rv">
          ${x.image ? `<img class="card__cover" src="${e(x.image)}" alt="${e(x.imageAlt || '')}" width="960" height="540" loading="lazy" decoding="async">` : ''}
          <p><span class="tag">${e(x.tag)}</span></p>
          <h3>${e(x.title)}</h3>
          ${x.points ? `<ul class="points">${x.points.map(t => `<li>${e(t)}</li>`).join('')}</ul>` : `<p>${e(x.text)}</p>`}
          ${x.link ? `<p><a class="link" href="${e(x.link)}" ${ext}>${withIcon(x.link, x.linkLabel)}</a></p>` : ''}
        </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" id="teaching" aria-labelledby="teaching-h">
    <div class="wrap">
      ${head('teaching', c.teaching.heading, c.teaching.headingMuted)}
      <div class="grid">${c.teaching.items.map(x => `
        <article class="card span-6 rv">
          <h3>${e(x.title)}</h3>
          <p>${e(x.text)}</p>
          ${x.link ? `<div class="btn-row"><a class="btn btn--secondary" href="${e(x.link)}" ${ext}>${withIcon(x.link, x.linkLabel)}</a></div>` : ''}
        </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" id="tools" aria-labelledby="tools-h">
    <div class="wrap">
      ${head('tools', c.tools.heading, c.tools.headingMuted)}
      <div class="grid">
        <article class="card span-4"><h3>Accounting and AI tools</h3><ul class="plain-list">${c.tools.tools.map(t => `<li>${e(t)}</li>`).join('')}</ul></article>
        <article class="card span-4"><h3>${c.tools.certifications.length} certifications</h3><ul class="plain-list">${c.tools.certifications.map(t => `<li>${e(t)}</li>`).join('')}</ul></article>
        <article class="card span-4"><h3>${c.tools.languages.length} languages</h3><ul class="plain-list">${c.tools.languages.map(t => `<li>${e(t)}</li>`).join('')}</ul></article>
      </div>
    </div>
  </section>

  <section class="section" id="awards" aria-labelledby="awards-h">
    <div class="wrap">
      ${head('awards', c.awards.heading, c.awards.headingMuted)}
      <ul class="rows">${c.awards.items.map(x => `<li><span class="rows__name">${e(x.title)}<small>${e(x.text)}</small></span></li>`).join('')}</ul>
    </div>
  </section>
</main>

<footer class="footer closing footer--visit" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">${e(c.contact.heading)}</h2>
        <p>${e(c.contact.line)}</p>
      </div>
      <div class="btn-row">${download('btn btn--primary')}<a class="btn btn--secondary" href="${e(s.resumeDesignedFile)}" download="${e(s.resumeDesignedDownloadName)}">${ic('download')}Download resume with photo</a></div>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-6 stack-4">
          <address class="footer__address">${ic('map-pin')}${e(p.location)}</address>
          <p>${e(c.contact.footerLine)}</p>
        </div>
        <div class="span-6 start-7 stack-4">
          <h3>Contact details</h3>
          <ul class="rows contact-rows">
            <li><span class="rows__name">${ic('mail')}Email</span><a class="rows__value link" href="mailto:${e(p.email)}">${e(p.email)}</a></li>
            <li><span class="rows__name">${ic('phone')}Phone</span><a class="rows__value link" href="tel:${e(p.phoneLink)}">${e(p.phone)}</a></li>
            <li><span class="rows__name">${ic('linkedin')}LinkedIn</span><a class="rows__value link" href="${e(p.linkedin)}" ${ext}>LinkedIn profile</a></li>
            <li><span class="rows__name">${ic('github')}GitHub</span><a class="rows__value link" href="${e(p.github)}" ${ext}>GitHub profile</a></li>
            <li><span class="rows__name">${ic('youtube')}YouTube</span><a class="rows__value link" href="${e(p.youtube)}" ${ext}>${e(p.youtubeName)}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__legal">
        <span>&copy; ${new Date().getFullYear()} ${e(p.name)}</span>
        <ul class="social-icons">
          <li><a href="${e(p.linkedin)}" ${ext} aria-label="LinkedIn profile">${ic('linkedin')}</a></li>
          <li><a href="${e(p.github)}" ${ext} aria-label="GitHub profile">${ic('github')}</a></li>
          <li><a href="${e(p.youtube)}" ${ext} aria-label="YouTube channel: ${e(p.youtubeName)}">${ic('youtube')}</a></li>
        </ul>
      </div>
    </div>
  </div>
</footer>

<script>
  // gentle reveal: cards slide 16px into place when they reach the screen; text is visible the whole time
  (() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('rv-js');
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.documentElement.classList.add('lc-js');
    const lc = document.querySelector('.lc');
    if (lc) { const io2 = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { lc.classList.add('is-play'); io2.disconnect(); } }), { threshold: 0.5 }); io2.observe(lc); }
    document.querySelectorAll('.rv').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('is-in'); else io.observe(el); });
  })();
</script>
<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
<script type="module" src="assets/layout/layout.js"></script>
</body>
</html>
`;

writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('built index.html from content.json');
