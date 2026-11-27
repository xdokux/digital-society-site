# A Digital Society — Draft Public Website

A static, dependency-free website for an early-stage, founder-led digital society project.

**Status:** Draft public presence. Not launched. No official project name has been chosen. The constitution is an unratified working draft. No membership body, institutions, services, or territory exist.

**Live site:** https://xdokux.github.io/digital-society-site/
**Repository:** https://github.com/xdokux/digital-society-site

This site is an informational presence, not a membership platform. It contains no accounts, forms, payments, analytics, or tracking.

---

## What is in this repository

```text
.
├── index.html                         Home
├── about.html                         Project overview and founder's role
├── principles.html                    Nine proposed principles
├── governance.html                    Plain-language governance summary
├── documents.html                     Document hub
├── participation.html                 What exists now and what does not
├── 404.html                           Not-found page
├── documents/
│   ├── founders-declaration.html      Rendered working draft
│   ├── foundational-principles.html   Rendered working draft
│   ├── constitution-working-draft.html
│   └── source/
│       ├── founders-declaration.md
│       ├── foundational-principles.md
│       └── constitution-working-draft.md
├── assets/
│   ├── css/style.css
│   └── js/main.js
├── tools/
│   └── build-docs.mjs                 Optional Markdown-to-HTML build script
├── .nojekyll                          Tells GitHub Pages to serve files as-is
├── .gitignore                         Keeps the local handoff zip out of git
└── README.md
```

The three document pages are pre-rendered HTML. The original Markdown files are kept in `documents/source/` and are available as downloads from the site.

---

## Local preview

The simplest option is to open `index.html` in a browser.

For a local web server (useful for testing paths and the 404 page):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

To regenerate the three HTML document pages after editing the Markdown sources:

```bash
node tools/build-docs.mjs
```

The build script uses only Node's standard library. It is optional; the generated HTML is committed and deployable without it.

---

## Updating the live site

The site is published from the `main` branch, repository root. No custom domain is configured.

Small text changes can be made entirely in the browser:

1. Open the relevant file in the GitHub repository.
2. Select the pencil icon.
3. Edit the text.
4. Commit the change to `main`.
5. Wait for the Pages build to finish (usually under a minute).
6. Refresh the live URL to confirm the change.

For the three source documents, edit the Markdown in `documents/source/` **and** either run `node tools/build-docs.mjs` and upload the regenerated HTML, or edit the corresponding HTML file directly. Editing only the Markdown will not update the readable page.

### If the repository ever needs to be recreated

1. Create a public repository named `digital-society-site`; do not add a README.
2. Upload the contents of this folder so `index.html` is at the repository root. Do not upload `digital_society_agent_handoff_bundle.zip`.
3. Settings → Pages → Source: **Deploy from a branch** → `main` → `/ (root)` → Save.
4. Run the checks below.

### Checks after a change

- Home page and all six navigation links load.
- The three document pages open and their Markdown downloads work.
- A deliberately wrong URL shows the 404 page.
- The mobile menu opens and closes.
- The theme toggle works and remembers the choice.
- Keyboard focus is visible and the skip link works.
- The layout is readable on a phone-sized screen.
- No browser console errors appear.

---

## Content rules

This site follows the handoff bundle's content rules. Keep them in place unless the founder explicitly changes them.

**Do not:**

- invent a project name, acronym, flag, logo, motto, domain, or official branding;
- represent the project as a country, sovereign state, government with legal jurisdiction, or territorial entity;
- claim that citizens, members, a council, a judiciary, departments, services, funding, or an operational constitution already exist;
- describe proposals or open questions as approved policy;
- promise housing, healthcare, food, income, employment, or other material benefits;
- add donation buttons, payment links, cryptocurrency, or investment language;
- add login, accounts, membership applications, or data-collection forms without explicit founder approval and a privacy review;
- publish a contact address or social account that the founder has not supplied;
- silently weaken founder-selected constitutional choices. Flag conflicts instead.

**Keep:**

- the constitution and governance material clearly labelled as a working draft and not ratified;
- the distinction between founder-selected positions, proposals, and open questions;
- the statement that the project is strictly online and claims no territory or sovereignty;
- the statement that no material benefits or services are currently promised.

---

## Design notes

- **Direction:** futuristic-humanist, restrained rather than militaristic, nationalist, or crypto-speculative.
- **Typography:** a serif display face paired with a system sans-serif body. No external font requests.
- **Theme:** dark is the default proposal, with a light theme available through the header toggle. The choice is stored locally in the browser.
- **Imagery:** no photographs, flags, maps, seals, or generated artwork. The home-page orbital motif is decorative CSS, not a logo or official symbol.
- **Dependencies:** no frameworks, build step, analytics, or third-party scripts are required to serve the site.
- **Accessibility:** semantic landmarks, a skip link, visible focus states, keyboard-operable navigation, reduced-motion support, and responsive layouts.

---

## Privacy

This is a static site. It has:

- no backend or database;
- no user accounts, comments, or forms;
- no analytics, advertising trackers, or third-party scripts;
- no cookies.

The only browser storage is a `localStorage` entry for the light/dark theme preference. It is not sent to the project.

As with any website, the hosting provider may process standard technical request data to serve pages. The project does not add tracking or use visitor data for advertising or profiling.

---

## Assumptions and open items

These choices were made to produce a deployable first release. They remain subject to founder approval.

1. **Placeholder label.** “A Digital Society” is a descriptive placeholder, not a chosen name. Replace it only after the founder chooses a name.
2. **No contact method.** No contact page or address is published because none has been approved. `participation.html` explains this.
3. **Public document set.** The first release publishes the Founder's Declaration/project overview, the Foundational Principles, and the Constitution Working Draft. The internal decisions register and other working notes are not published.
4. **Theme.** The dark theme is a proposal, not a fixed brand identity. A light theme is included through the toggle so the founder can compare directions.
5. **Repository visibility.** A public repository is recommended because free GitHub Pages normally requires it. Private-repository Pages may require a paid GitHub plan.
6. **No custom domain.** The site uses the default `github.io` URL. No domain has been invented or purchased.
7. **No favicon or logo.** The site uses a neutral empty favicon and a typographic wordmark. No official visual identity has been created.
8. **Search indexing.** The site does not include a `noindex` directive or `robots.txt`. If the founder wants the draft site excluded from search engines while it is reviewed, add a `robots.txt` with `Disallow: /` or a `noindex` meta tag before publishing.
9. **No license.** A copyright or content license has not been chosen. Decide before encouraging reuse or redistribution.

---

## First-release checklist

Deployment items are complete. Founder decisions remain open.

- [ ] Founder reviews the placeholder label and the three public documents.
- [ ] Founder confirms that no contact method should be published yet.
- [ ] Search indexing decision (currently not blocked).
- [ ] License decision.
- [x] Repository name and visibility chosen (`digital-society-site`, public).
- [x] Files pushed with `index.html` at the repository root.
- [x] GitHub Pages build succeeds.
- [x] Live URL tested on desktop and mobile.
- [x] All internal links and document downloads tested.
- [x] 404 page tested.
- [x] Theme toggle and mobile menu tested.
- [x] No secrets, personal data, or unapproved contact details in the repository.
