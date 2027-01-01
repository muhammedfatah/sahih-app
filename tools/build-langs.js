#!/usr/bin/env node
/* Sahih site: writes the French and English pages (fr/, en/) from the three
   Arabic pages at the root, so that each language has its own address that
   Google can index.

     node tools/build-langs.js          writes fr/*.html and en/*.html
     node tools/build-langs.js --check  writes nothing; fails if they are out of date

   Run it after ANY change to index.html, download.html, privacy.html (their
   text, their FR/EN dictionary, a ?v= number) or to the COMMON block of
   assets/site.js. Never edit fr/ or en/ by hand: the next run overwrites them.

   Where the text comes from:
   - Arabic: the HTML of the root page (elements marked data-i / data-i-html).
   - French, English: window.SAHIH_PAGE_T at the bottom of the same page, plus
     COMMON in assets/site.js (header, footer, shared labels).
   No dependency: Node only. */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://sahih.digital/';
const PAGES = ['index.html', 'download.html', 'privacy.html'];
const LANGS = ['fr', 'en'];
const OG_LOCALE = { fr: 'fr_FR', en: 'en_US' };
// Arabic that stays on a French or English page on purpose.
const ARABIC_ALLOWED = ['صحيح', 'العربية'];
const CHECK = process.argv.includes('--check');

const problems = [];
function fail(msg) { throw new Error(msg); }

function escText(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function escAttr(s) { return escText(s).replace(/"/g, '&quot;'); }

// Exactly one match, or stop: a page that changed shape must not be half built.
function once(html, re, rep, what) {
  const flags = re.flags.includes('g') ? re.flags : re.flags + 'g';
  const n = (html.match(new RegExp(re.source, flags)) || []).length;
  if (n !== 1) fail(what + ': expected 1 match, found ' + n);
  return html.replace(re, typeof rep === 'function' ? rep : () => rep);
}

function readCommon() {
  const js = fs.readFileSync(path.join(ROOT, 'assets', 'site.js'), 'utf8');
  const m = js.match(/var COMMON = (\{[\s\S]*?\n  \});/);
  if (!m) fail('assets/site.js: COMMON block not found');
  return vm.runInNewContext('(' + m[1] + ')');
}

const DICT_RE = /(?:<!--[^>]*-->\n)?<script>\s*window\.SAHIH_PAGE_T = (\{[\s\S]*?\});\s*<\/script>\n?/;

function readPageDict(html, file) {
  const m = html.match(DICT_RE);
  if (!m) fail(file + ': window.SAHIH_PAGE_T not found');
  return vm.runInNewContext('(' + m[1] + ')');
}

// Replaces the content of every element marked data-i (text) or data-i-html
// (HTML) with its translation. The closing tag is found by depth, because a
// translation target can hold a tag of its own kind (a span in a span).
function translateBody(html, t, file, lang) {
  const open = /<([a-zA-Z][a-zA-Z0-9]*)\b[^<>]*?\sdata-i(-html)?="([^"]+)"[^<>]*>/g;
  let out = '', last = 0, done = 0, m;
  while ((m = open.exec(html))) {
    const tag = m[1], isHtml = !!m[2], key = m[3];
    const innerStart = m.index + m[0].length;
    const walker = new RegExp('<(/?)' + tag + '\\b[^<>]*>', 'gi');
    walker.lastIndex = innerStart;
    let depth = 1, w, innerEnd = -1;
    while ((w = walker.exec(html))) {
      depth += w[1] ? -1 : 1;
      if (depth === 0) { innerEnd = w.index; break; }
    }
    if (innerEnd < 0) fail(file + ': no closing tag for data-i "' + key + '"');
    const inner = html.slice(innerStart, innerEnd);
    if (/\sdata-i(-html)?="/.test(inner)) fail(file + ': "' + key + '" holds another translated element');
    let value = t[key];
    if (value == null) {
      problems.push(file + ' [' + lang + ']: no translation for "' + key + '" (Arabic kept)');
      value = null;
    }
    out += html.slice(last, innerStart) + (value == null ? inner : (isHtml ? value : escText(value)));
    last = innerEnd;
    open.lastIndex = innerEnd;
    done++;
  }
  out += html.slice(last);
  const marked = (html.match(/\sdata-i(-html)?="/g) || []).length;
  if (done !== marked) fail(file + ': ' + marked + ' translated elements in the page, ' + done + ' handled');
  return out;
}

function langUrl(lang, file) { return SITE + (lang === 'ar' ? '' : lang + '/') + (file === 'index.html' ? '' : file); }

function build(file, lang, common) {
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
  const dict = readPageDict(src, file);
  if (!dict[lang]) fail(file + ': no "' + lang + '" dictionary');
  const t = Object.assign({}, common[lang], dict[lang]);
  const page = file === 'index.html' ? '' : file;
  const need = k => (t[k] != null ? t[k] : fail(file + ' [' + lang + ']: "' + k + '" is missing from the dictionary'));

  let h = src;

  // The dictionary is only the source of this build: the built page has its text in the HTML.
  h = once(h, DICT_RE, '', file + ' dictionary');

  // Head.
  h = once(h, /<!doctype html>\n<html lang="ar" dir="rtl">/,
    '<!doctype html>\n<!-- Built from ../' + file + ' by tools/build-langs.js. Do not edit: change the root page, then run the script. -->\n<html lang="' + lang + '" dir="ltr">', file + ' <html>');
  h = once(h, /<title>[^<]*<\/title>/, '<title>' + escText(need('doc-title')) + '</title>', file + ' title');
  h = once(h, /<meta name="description" content="[^"]*">/, '<meta name="description" content="' + escAttr(need('meta-desc')) + '">', file + ' description');
  h = once(h, /<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + escAttr(need('og-title')) + '">', file + ' og:title');
  h = once(h, /<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + escAttr(need('og-desc')) + '">', file + ' og:description');
  h = once(h, /<meta property="og:locale" content="[^"]*">/, '<meta property="og:locale" content="' + OG_LOCALE[lang] + '">', file + ' og:locale');
  h = once(h, /<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + langUrl(lang, file) + '">', file + ' og:url');
  h = once(h, /<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + langUrl(lang, file) + '">', file + ' canonical');
  for (const l of ['ar', 'fr', 'en']) {
    if (!h.includes('<link rel="alternate" hreflang="' + l + '" href="' + langUrl(l, file) + '">')) fail(file + ': hreflang "' + l + '" line missing or wrong');
  }
  if (!h.includes('<link rel="alternate" hreflang="x-default" href="' + langUrl('ar', file) + '">')) fail(file + ': hreflang x-default line missing or wrong');
  // The Search Console proof belongs to the root page only.
  h = h.replace(/<!-- Google Search Console:[^>]*-->\n<meta name="google-site-verification"[^>]*>\n/, '');

  // Structured data (home page): same graph, description and links in this language.
  if (/<script type="application\/ld\+json">/.test(h)) {
    h = once(h, /(<script type="application\/ld\+json">\n)([\s\S]*?)(\n<\/script>)/, (all, a, json, z) => {
      const data = JSON.parse(json);
      for (const node of data['@graph']) {
        if (node['@type'] !== 'SoftwareApplication') continue;
        node.description = need('ld-desc');
        node.url = langUrl(lang, 'index.html');
        node.downloadUrl = langUrl(lang, 'download.html');
      }
      return a + JSON.stringify(data, null, 2) + z;
    }, file + ' JSON-LD');
  }

  // Body text.
  h = translateBody(h, t, file, lang);
  // Labels the old script used to set in the browser.
  h = h.replace(/(<span data-copy-label>)[^<]*(<\/span>)/g, '$1' + escText(need('copy')) + '$2');
  h = h.replace(/aria-label="صحيح Sahih"/g, 'aria-label="Sahih"');
  // Wordmark: "Sahih" in Latin letters, same height (656 x 285 against 786 x 285).
  h = h.replace(/<img\b[^>]*\bsrc="assets\/brand\/sahih_wordmark_(dark|white)\.png"[^>]*>/g, img => {
    const height = parseInt((img.match(/\bheight="(\d+)"/) || [])[1], 10);
    if (!height) fail(file + ': wordmark without height');
    return img
      .replace(/sahih_wordmark_(dark|white)\.png/, 'sahih_wordmark_latin_$1.png')
      .replace(/\balt="[^"]*"/, 'alt="Sahih"')
      .replace(/\bwidth="\d+"/, 'width="' + Math.round(height * 656 / 285) + '"');
  });

  // Language flags: this language is the current one, the others are one folder away.
  let flags = 0;
  h = h.replace(/<a data-lang="(ar|fr|en)" lang="\1" hreflang="\1" href="[^"]*"( aria-current="true")?/g, (all, l) => {
    flags++;
    const href = l === lang ? (page || './') : (l === 'ar' ? '../' + page : '../' + l + '/' + page);
    return '<a data-lang="' + l + '" lang="' + l + '" hreflang="' + l + '" href="' + href + '"' + (l === lang ? ' aria-current="true"' : '');
  });
  if (flags !== 3) fail(file + ': expected 3 language flags, found ' + flags);

  // One folder down: shared files are in ../assets. Page links (download.html, ./#faq) stay inside the language folder.
  h = h.replace(/\b(href|src)="assets\//g, '$1="../assets/');
  if (/["'(]assets\//.test(h)) fail(file + ': a path to assets/ was not rewritten');

  // What is still Arabic in the built page?
  const body = h.slice(h.indexOf('<body'));
  let rest = body;
  for (const word of ARABIC_ALLOWED) rest = rest.split(word).join('');
  const left = rest.match(/[\u0600-\u06FF][\u0600-\u06FF\s\u060C.،:]*[\u0600-\u06FF]|[\u0600-\u06FF]/g);
  if (left) problems.push(file + ' [' + lang + ']: Arabic left in the page: ' + Array.from(new Set(left)).slice(0, 8).join(' / '));

  return h;
}

function main() {
  const common = readCommon();
  let stale = 0, written = 0;
  for (const lang of LANGS) {
    for (const file of PAGES) {
      const html = build(file, lang, common);
      const target = path.join(ROOT, lang, file);
      const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') : null;
      if (current === html) continue;
      if (CHECK) { stale++; console.log('out of date: ' + lang + '/' + file); continue; }
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, html);
      written++;
      console.log('written: ' + lang + '/' + file);
    }
  }
  for (const p of problems) console.log('WARNING ' + p);
  if (CHECK) {
    if (stale) { console.log('Run: node tools/build-langs.js'); process.exit(1); }
    console.log('fr/ and en/ are up to date.');
  } else {
    console.log(written ? 'Done.' : 'Nothing to write: fr/ and en/ are up to date.');
  }
  if (problems.length) process.exit(2);
}

main();
