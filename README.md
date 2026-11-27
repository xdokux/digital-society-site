# A Digital Society — Draft Public Website

A static, dependency-free website for an early-stage, founder-led digital society project.

**Status:** Draft public presence. Not launched. No official project name has been chosen. The constitution is an unratified working draft. No membership body, institutions, services, or territory exist.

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

## Deploy with GitHub Pages — browser-only steps

These steps use GitHub's web interface. Menu labels can vary slightly as GitHub updates its interface.

### 1. Create the repository

1. Sign in to GitHub.
2. Select **New repository**.
3. Choose a neutral placeholder name such as `digital-society-site`. Do not use a society name, because none has been chosen.
4. Choose **Public** unless you have a paid GitHub plan that supports Pages from private repositories. Free GitHub Pages sites are normally published from public repositories.
5. Do not add a README, `.gitignore`, or license during creation; the files already exist.
6. Select **Create repository**.

### 2. Upload the site files

1. On the new repository page, select **Add file → Upload files**.
2. Drag the **contents** of this folder into the upload area — not the parent folder itself.
3. Confirm that `index.html` sits at the **repository root**, not inside a subfolder.
4. Do **not** upload `digital_society_agent_handoff_bundle.zip`; it is not part of the website.
5. Add a commit message such as `Add draft public website`.
6. Select **Commit changes**.

If `.nojekyll` does not appear after uploading, create it manually:

1. Select **Add file → Create new file**.
2. Name the file `.nojekyll`.
3. Leave it empty.
4. Commit the new file.

### 3. Enable GitHub Pages

1. Open the repository's **Settings**.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Set **Branch** to `main` and the folder to `/ (root)`.
5. Select **Save**.
6. Wait for GitHub to report a successful deployment. This can take a minute or two.

### 4. Verify the live site

The published URL will normally be:

```text
https://<your-github-username>.github.io/<repository-name>/
```

Check all of the following before calling the site live:

- The home page loads at the repository URL.
- All six navigation links work.
- Each of the three document pages opens and its Markdown download works.
- The 404 page appears for a deliberately wrong URL.
- The mobile menu opens and closes.
- The light/dark theme toggle works and remembers the choice.
- Keyboard focus is visible, and the skip link works.
- The layout is readable on a phone-sized screen.
- No browser console errors appear.

Do not claim the site is live until GitHub reports a successful build and the actual URL has been tested.

---

## Editing the site through the browser

For small text changes:

1. Open the relevant `.html` file in the repository.
2. Select the pencil icon.
3. Edit the text.
4. Commit the change.
5. GitHub Pages will rebuild automatically.

For changes to the three source documents:

- Edit the Markdown file in `documents/source/`, **and** either:
  - run `node tools/build-docs.mjs` locally and upload the regenerated HTML files, or
  - edit the corresponding HTML file directly in the browser.

Editing only the Markdown source will not update the readable HTML page automatically.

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

## Suggested first-release checklist

- [ ] Founder reviews the placeholder label and the three public documents.
- [ ] Founder confirms that no contact method should be published yet.
- [ ] Repository name and visibility approved.
- [ ] Files uploaded with `index.html` at the repository root.
- [ ] GitHub Pages build succeeds.
- [ ] Live URL tested on desktop and mobile.
- [ ] All internal links and document downloads tested.
- [ ] 404 page tested.
- [ ] Theme toggle and mobile menu tested.
- [ ] No secrets, personal data, or unapproved contact details in the repository.
