#!/usr/bin/env node
/* ==========================================================================
   Build the readable HTML versions of the three public working drafts.

   Usage: node tools/build-docs.mjs

   The generated HTML is committed and deployable as-is. This script exists
   only to keep the rendered pages consistent with the Markdown sources.
   It uses no third-party packages.
   ========================================================================== */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = join(root, "documents", "source");
const outputDir = join(root, "documents");

const documents = [
  {
    source: "founders-declaration.md",
    output: "founders-declaration.html",
    shortTitle: "Founder’s Declaration",
    pageTitle: "Project Overview and Founder’s Declaration",
    description:
      "The founding statement and project overview: why the project exists, what it hopes to build, and what it does not promise.",
    noticeTitle: "Working draft",
    noticeText:
      "This founding statement is subject to founder review. It is not a final declaration or a claim that the society already exists.",
    chips: ["Working draft", "Founder review", "25 November 2026"],
    previous: { href: "../documents.html", label: "← All documents" },
    next: {
      href: "foundational-principles.html",
      label: "Next: Foundational Principles →",
    },
  },
  {
    source: "foundational-principles.md",
    output: "foundational-principles.html",
    shortTitle: "Foundational Principles",
    pageTitle: "Foundational Principles",
    description:
      "Nine proposed principles covering human dignity, liberty, community, secular governance, and technological progress.",
    noticeTitle: "Working draft",
    noticeText:
      "These principles are a proposed public-facing statement. They are not ratified law and do not describe services that currently exist.",
    chips: ["Working draft", "Proposed statement", "25 November 2026"],
    previous: {
      href: "founders-declaration.html",
      label: "← Previous: Founder’s Declaration",
    },
    next: {
      href: "constitution-working-draft.html",
      label: "Next: Constitution Working Draft →",
    },
  },
  {
    source: "constitution-working-draft.md",
    output: "constitution-working-draft.html",
    shortTitle: "Constitution Working Draft",
    pageTitle: "Constitution — Working Draft",
    description:
      "The consolidated 16-article working draft, including the Patriarch, Central Council, referendums, judiciary, emergency powers, and ratification.",
    noticeTitle: "Working draft — not ratified",
    noticeText:
      "This text consolidates founder-selected preferences. No citizen body currently exists to ratify it. Open provisions and internal tensions remain.",
    chips: ["Working draft", "Not ratified", "25 November 2026"],
    previous: {
      href: "foundational-principles.html",
      label: "← Previous: Foundational Principles",
    },
    next: { href: "../documents.html", label: "All documents →" },
  },
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(value) {
  let html = escapeHtml(value);

  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2">$1</a>'
  );
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

  return html;
}

function plainText(value) {
  return value
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

function slugify(value) {
  return plainText(value)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function convertMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const body = [];
  const toc = [];
  const usedIds = new Set();
  let title = null;
  let i = 0;

  function headingId(text) {
    const base = slugify(text) || "section";
    let id = base;
    let suffix = 2;

    while (usedIds.has(id)) {
      id = `${base}-${suffix}`;
      suffix += 1;
    }

    usedIds.add(id);
    return id;
  }

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();

      if (level === 1 && title === null) {
        title = text;
        i += 1;
        continue;
      }

      const id = headingId(text);
      if (level === 2) toc.push({ id, text });

      body.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      i += 1;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      body.push("<hr>");
      i += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i += 1;
      }
      body.push(`<blockquote><p>${inline(quote.join(" ").trim())}</p></blockquote>`);
      continue;
    }

    if (/^\s*-\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*-\s+/, "").trim());
        i += 1;
      }
      body.push(
        `<ul>${items.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`
      );
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, "").trim());
        i += 1;
      }
      body.push(
        `<ol>${items.map((item) => `<li>${inline(item)}</li>`).join("")}</ol>`
      );
      continue;
    }

    const paragraph = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6})\s+/.test(lines[i]) &&
      !/^>\s?/.test(lines[i]) &&
      !/^\s*-\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^---+$/.test(lines[i].trim())
    ) {
      paragraph.push(lines[i].trim());
      i += 1;
    }

    body.push(`<p>${inline(paragraph.join(" "))}</p>`);
  }

  if (!title) {
    throw new Error("Markdown source is missing a level-one heading.");
  }

  return { title, body: body.join("\n"), toc };
}

function renderToc(items) {
  if (items.length < 2) return "";

  return `<details class="toc" open>
          <summary>Contents</summary>
          <ol>
            ${items
              .map(
                (item) =>
                  `<li><a href="#${item.id}">${inline(item.text)}</a></li>`
              )
              .join("\n            ")}
          </ol>
        </details>`;
}

function insertToc(body, toc) {
  if (!toc) return body;

  const firstBlock = body.match(/^(<(p|blockquote)>[\s\S]*?<\/\2>)\n?/);
  if (!firstBlock) return `${toc}\n${body}`;

  return `${firstBlock[1]}\n${toc}\n${body.slice(firstBlock[0].length)}`;
}

function renderDocument(document) {
  const markdown = readFileSync(join(sourceDir, document.source), "utf8");
  const converted = convertMarkdown(markdown);
  const title = document.pageTitle || converted.title;
  const chips = document.chips
    .map(
      (chip, index) =>
        `<span class="chip${index === 0 ? " chip--warm" : ""}">${escapeHtml(
          chip
        )}</span>`
    )
    .join("\n        ");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} — A Digital Society</title>
  <meta name="description" content="${escapeHtml(document.description)}">
  <meta name="color-scheme" content="dark light">
  <meta name="theme-color" content="#080b10" media="(prefers-color-scheme: dark)">
  <meta name="theme-color" content="#f6f3ec" media="(prefers-color-scheme: light)">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="../assets/css/style.css">
  <script>
    (function () {
      document.documentElement.classList.add("js");
      try {
        var stored = localStorage.getItem("theme");
        if (stored === "light" || stored === "dark") {
          document.documentElement.setAttribute("data-theme", stored);
        } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
          document.documentElement.setAttribute("data-theme", "light");
        }
      } catch (error) {}
    })();
  </script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="../index.html" aria-label="A Digital Society — home">
        <span class="brand-name">A Digital Society</span>
        <span class="brand-sub">Project in development</span>
      </a>
      <div class="header-actions">
        <button class="theme-toggle" type="button" aria-label="Switch to light theme">
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"></path></svg>
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"></path></svg>
        </button>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      </div>
      <nav class="site-nav" id="site-nav" aria-label="Primary">
        <a href="../index.html">Home</a>
        <a href="../about.html">About</a>
        <a href="../principles.html">Principles</a>
        <a href="../governance.html">Governance</a>
        <a href="../documents.html" aria-current="page">Documents</a>
        <a href="../participation.html">Follow</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <div class="container">
      <div class="doc-header">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html">Home</a>
          <span aria-hidden="true">/</span>
          <a href="../documents.html">Documents</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${escapeHtml(document.shortTitle)}</span>
        </nav>

        <div class="notice notice--draft">
          <span class="notice-icon" aria-hidden="true">!</span>
          <p><strong>${escapeHtml(document.noticeTitle)}.</strong> ${escapeHtml(
    document.noticeText
  )}</p>
        </div>

        <div class="status-row" aria-label="Document status">
        ${chips}
        </div>

        <div class="doc-actions">
          <a class="button button--ghost" href="source/${encodeURIComponent(
            document.source
          )}" download>Download Markdown</a>
          <button class="button button--ghost" type="button" data-print>Print this page</button>
        </div>
      </div>

      <div class="doc-body">
        <article class="prose">
          <h1>${inline(converted.title)}</h1>
          ${insertToc(converted.body, renderToc(converted.toc))}
        </article>

        <nav class="doc-footer-nav" aria-label="Document navigation">
          <a href="${document.previous.href}">${escapeHtml(
    document.previous.label
  )}</a>
          <a href="${document.next.href}">${escapeHtml(document.next.label)}</a>
        </nav>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <p class="footer-brand">A Digital Society</p>
        <p>A voluntary, strictly online community project. No official name has been chosen. “A Digital Society” is a descriptive placeholder.</p>
      </div>
      <div>
        <p class="footer-heading">Explore</p>
        <ul>
          <li><a href="../about.html">About</a></li>
          <li><a href="../principles.html">Principles</a></li>
          <li><a href="../governance.html">Governance</a></li>
          <li><a href="../documents.html">Documents</a></li>
          <li><a href="../participation.html">Follow</a></li>
        </ul>
      </div>
      <div>
        <p class="footer-heading">Status</p>
        <p>Founder-led concept. Not launched. Constitution unratified. No membership body, services, or territory.</p>
        <p>No tracking. No accounts. No payments.</p>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>2026 · Draft public presence</p>
      <p>Documents are working drafts, not ratified law.</p>
    </div>
  </footer>

  <script src="../assets/js/main.js" defer></script>
</body>
</html>
`;
}

for (const document of documents) {
  const html = renderDocument(document);
  writeFileSync(join(outputDir, document.output), html, "utf8");
  console.log(`Built documents/${document.output}`);
}
