/* Sahih public site: version.json rendering, language flags and small UI
   helpers. Shared by every page, in the three languages.
   The language of a page is its address: Arabic at the root, French in fr/,
   English in en/. The fr/ and en/ pages are written by tools/build-langs.js
   from the Arabic pages, with the text of COMMON below (header, footer,
   shared labels) and of window.SAHIH_PAGE_T in each page. So after a change
   to COMMON, run: node tools/build-langs.js
   In the browser this script only needs the few COMMON strings it writes
   itself (copy, WhatsApp greeting, version status and history). */
(function () {
  'use strict';

  // The script in the page's <head> is sending this visitor to the same page
  // in another language: do nothing here, so that a link from the app's update
  // banner starts its download once, on the page of the right language.
  if (window.SAHIH_LEAVING) return;

  var COMMON = {
    fr: {
      'nav-features': 'Fonctionnalités', 'nav-how': 'Comment ça marche', 'nav-pricing': 'Abonnement', 'nav-faq': 'Questions', 'nav-download': 'Téléchargement',
      'cta-short': 'Télécharger', 'cta-long': 'Télécharger l’app', login: 'Connexion',
      'dlbar-t': 'Télécharger l’application',
      'wa-label': 'Discuter sur WhatsApp', 'wa-msg': 'Bonjour, j’ai une question sur Sahih.',
      version: 'Version', size: 'Taille', req: 'Requiert', date: 'Date',
      'foot-tag': 'Vérification des reçus de virement pour les commerces en Mauritanie.',
      'foot-site': 'Site', 'foot-app': 'Application', 'foot-contact': 'Contact', 'foot-wa': 'WhatsApp', 'foot-call': 'Appeler', 'foot-home': 'Accueil', 'foot-dl': 'Télécharger l’APK',
      'foot-install': 'Installation', 'foot-perm': 'Autorisations', 'foot-updates': 'Mises à jour', 'foot-faq': 'Questions fréquentes', 'foot-privacy': 'Confidentialité',
      'foot-android': 'Android uniquement · distribué en APK direct, pas sur Google Play', 'foot-dev': 'Développé par', 'foot-rights': 'Tous droits réservés',
      copy: 'Copier', copied: 'Copié',
      upToDate: 'Vous voyez la dernière version publiée.', checkFail: 'Impossible de vérifier les mises à jour pour le moment.',
      latestTag: 'Dernière', histMore: 'Voir toutes les versions ({n})', histLess: 'Voir moins'
    },
    en: {
      'nav-features': 'Features', 'nav-how': 'How it works', 'nav-pricing': 'Subscription', 'nav-faq': 'FAQ', 'nav-download': 'Download',
      'cta-short': 'Download', 'cta-long': 'Download the app', login: 'Log in',
      'dlbar-t': 'Download the app',
      'wa-label': 'Chat on WhatsApp', 'wa-msg': 'Hello, I have a question about Sahih.',
      version: 'Version', size: 'Size', req: 'Requires', date: 'Date',
      'foot-tag': 'Transfer receipt verification for shops in Mauritania.',
      'foot-site': 'Site', 'foot-app': 'App', 'foot-contact': 'Contact', 'foot-wa': 'WhatsApp', 'foot-call': 'Call', 'foot-home': 'Home', 'foot-dl': 'Download the APK',
      'foot-install': 'Installation', 'foot-perm': 'Permissions', 'foot-updates': 'Updates', 'foot-faq': 'FAQ', 'foot-privacy': 'Privacy',
      'foot-android': 'Android only · distributed as a direct APK, not on Google Play', 'foot-dev': 'Developed by', 'foot-rights': 'All rights reserved',
      copy: 'Copy', copied: 'Copied',
      upToDate: 'You are seeing the latest published version.', checkFail: 'Couldn’t check for updates right now.',
      latestTag: 'Latest', histMore: 'Show all versions ({n})', histLess: 'Show less'
    },
    ar: {
      copy: 'نسخ', copied: 'تم النسخ',
      'wa-msg': 'السلام عليكم، لدي سؤال عن تطبيق صحيح.',
      upToDate: 'هذا هو آخر إصدار منشور.', checkFail: 'تعذّر التحقق من التحديثات حاليًا.',
      latestTag: 'الأحدث', histMore: 'عرض كل الإصدارات ({n})', histLess: 'عرض أقل'
    }
  };

  // This file's own address: version.json sits one folder above it, whatever
  // the page's folder (root, fr/ or en/).
  var SCRIPT_SRC = document.currentScript && document.currentScript.src;

  // Copyright year, always the current one.
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) { el.textContent = String(new Date().getFullYear()); });
  // The page's language, as written in its <html lang> (see the header note).
  var lang = /^(fr|en)$/.test(document.documentElement.lang) ? document.documentElement.lang : 'ar';
  function t(k) {
    if (COMMON[lang][k] != null) return COMMON[lang][k];
    return COMMON.ar[k] != null ? COMMON.ar[k] : '';
  }

  // Same data as version.json, so the page is complete before (or without) the fetch.
  var info = {
    "app": "Sahih",
    "latest": "1.2.12",
    "versionCode": 26,
    "date": "2026-12-30",
    "sizeBytes": 96805684,
    "minAndroid": "7.0",
    "sha256": "29f693dfce3e94c5d2b81e6dcd042d9221d8a12de7fb879bf2e3e795505b3758",
    "apk": "https://github.com/muhammedfatah/sahih-app/releases/latest/download/Sahih.apk",
    "notes": {
      "ar": [
        "بنكا BCIpay و BFI Cash أصبحا ضمن البنوك التي يتحقق منها صحيح: الوصل صحيح إذا كان من نفس البنك وبنفس المبلغ وفي وقت قريب من الإشعار",
        "قراءة أفضل لوصولات BFI Cash و BCIpay على أندرويد"
      ],
      "fr": [
        "BCIpay et BFI Cash rejoignent les banques vérifiées : un reçu est correct quand il vient de la même banque, pour le même montant, à une heure proche de la notification",
        "Les reçus BFI Cash et BCIpay sont mieux lus sur Android"
      ],
      "en": [
        "BCIpay and BFI Cash join the checked banks: a receipt is correct when it comes from the same bank, for the same amount, at a time close to the notification",
        "BFI Cash and BCIpay receipts are read better on Android"
      ]
    },
    "history": [
      {
        "version": "1.2.12",
        "date": "2026-12-30"
      },
      {
        "version": "1.2.11",
        "date": "2026-12-30"
      },
      {
        "version": "1.2.10",
        "date": "2026-12-30"
      },
      {
        "version": "1.2.9",
        "date": "2026-12-30"
      },
      {
        "version": "1.2.8",
        "date": "2026-12-19"
      },
      {
        "version": "1.2.7",
        "date": "2026-12-18"
      },
      {
        "version": "1.2.6",
        "date": "2026-12-18"
      },
      {
        "version": "1.2.5",
        "date": "2026-12-18"
      },
      {
        "version": "1.2.4",
        "date": "2026-12-17"
      },
      {
        "version": "1.2.3",
        "date": "2026-12-17"
      },
      {
        "version": "1.2.2",
        "date": "2026-12-17"
      },
      {
        "version": "1.2.1",
        "date": "2026-12-17"
      },
      {
        "version": "1.2.0",
        "date": "2026-12-17"
      },
      {
        "version": "1.1.8",
        "date": "2026-12-16"
      },
      {
        "version": "1.1.7",
        "date": "2026-12-15"
      },
      {
        "version": "1.1.6",
        "date": "2026-12-15"
      },
      {
        "version": "1.1.5",
        "date": "2026-12-15"
      },
      {
        "version": "1.1.4",
        "date": "2026-12-15"
      },
      {
        "version": "1.1.3",
        "date": "2026-12-13"
      },
      {
        "version": "1.1.2",
        "date": "2026-12-12"
      },
      {
        "version": "1.1.1",
        "date": "2026-12-12"
      },
      {
        "version": "1.1.0",
        "date": "2026-12-11"
      },
      {
        "version": "1.0.2",
        "date": "2026-10-01"
      },
      {
        "version": "1.0.1",
        "date": "2026-10-01"
      },
      {
        "version": "1.0.0",
        "date": "2026-09-30"
      }
    ]
  };
  var statusKey = null;

  var CHECK = '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>';

  function mb(bytes) { return Math.round(bytes / 1048576) + ' MB'; }
  function setAll(sel, val) { document.querySelectorAll(sel).forEach(function (el) { el.textContent = val; }); }

  function renderVersion() {
    var v = info;
    setAll('[data-v="latest"]', v.latest);
    setAll('[data-v="date"]', v.date);
    setAll('[data-v="size"]', mb(v.sizeBytes));
    setAll('[data-v="min"]', v.minAndroid);
    setAll('[data-v="sha"]', v.sha256);
    if (v.apk) document.querySelectorAll('a[data-apk]').forEach(function (a) { a.href = v.apk; });

    var notes = document.getElementById('v-notes');
    if (notes) {
      notes.textContent = '';
      var list = (v.notes && (v.notes[lang] || v.notes.ar)) || [];
      list.forEach(function (n) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="ichip">' + CHECK + '</span><span></span>';
        li.lastChild.textContent = n;
        notes.appendChild(li);
      });
    }
    var hist = document.getElementById('v-history');
    if (hist) {
      hist.textContent = '';
      var all = v.history || [];
      all.forEach(function (h, i) {
        var li = document.createElement('li');
        if (i >= HIST_SHOWN) li.className = 'old';
        li.innerHTML = '<span class="ichip"><svg class="i" aria-hidden="true"><use href="#i-tag"/></svg></span><span class="v"></span>' +
          (i === 0 ? '<span class="tag latest"></span>' : '') + '<span class="d"></span>';
        li.querySelector('.v').textContent = 'v' + h.version;
        li.querySelector('.d').textContent = h.date;
        if (i === 0) li.querySelector('.tag').textContent = t('latestTag');
        hist.appendChild(li);
      });
      renderHistMore(hist, all.length);
    }
  }

  // Version history: the newest HIST_SHOWN versions, then a button that shows
  // (or hides again) the older ones. The choice stays when the language changes.
  var HIST_SHOWN = 3;
  var histOpen = false;
  function renderHistMore(hist, count) {
    var btn = document.getElementById('v-history-more');
    if (count <= HIST_SHOWN) { if (btn) btn.remove(); hist.classList.remove('open'); return; }
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'v-history-more';
      btn.className = 'hist-more';
      btn.setAttribute('aria-controls', 'v-history');
      btn.addEventListener('click', function () {
        histOpen = !histOpen;
        renderHistMore(hist, hist.children.length);
      });
      hist.insertAdjacentElement('afterend', btn);
    }
    hist.classList.toggle('open', histOpen);
    btn.setAttribute('aria-expanded', histOpen ? 'true' : 'false');
    btn.innerHTML = '<span></span><svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
    btn.firstChild.textContent = histOpen ? t('histLess') : t('histMore').replace('{n}', String(count));
  }

  function renderStatus() {
    var el = document.getElementById('v-status');
    if (!el) return;
    if (!statusKey) { el.textContent = ''; el.className = 'status-line'; return; }
    el.className = 'status-line' + (statusKey === 'upToDate' ? ' ok' : '');
    el.innerHTML = (statusKey === 'upToDate' ? '<svg class="i" aria-hidden="true"><use href="#i-shield"/></svg>' : '') + '<span></span>';
    el.lastChild.textContent = t(statusKey);
  }

  // WhatsApp: the chat opens with a greeting in the page language.
  document.querySelectorAll('a[data-wa]').forEach(function (a) {
    a.href = 'https://wa.me/' + a.getAttribute('data-wa') + '?text=' + encodeURIComponent(t('wa-msg'));
  });
  renderVersion();
  renderStatus();

  // Links from the app: ?lang=ar|fr|en (the app's language: the small script
  // in each page's <head> has already sent the visitor to that language's
  // page) and ?update=1 (its "update available" banner). Both leave the
  // address at once, so a refresh or a shared link never starts the download
  // again.
  var params = null;
  try { params = new URLSearchParams(location.search); } catch (e) {}
  var wantUpdate = !!params && params.get('update') === '1';
  if (params && (params.has('lang') || params.has('update'))) {
    params.delete('lang');
    params.delete('update');
    var rest = params.toString();
    try { history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash); } catch (e) {}
  }

  // Language flags: links to the same page in the other languages. Only the
  // current flag shows (site.css, every width): a click on it opens or closes
  // the other two; a click on one of them goes to that page and remembers the
  // choice (the root pages send a returning visitor to it); a click elsewhere
  // or Escape closes.
  function closeLangs() { document.querySelectorAll('.langs.open').forEach(function (g) { g.classList.remove('open'); }); }
  document.querySelectorAll('.langs').forEach(function (g) {
    g.querySelectorAll('a[data-lang]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (a.getAttribute('aria-current') === 'true') {
          e.preventDefault();
          g.classList.toggle('open');
          return;
        }
        try { localStorage.setItem('sahih-lang', a.getAttribute('data-lang')); } catch (err) {}
      });
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.langs.open').forEach(function (g) { if (!g.contains(e.target)) g.classList.remove('open'); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLangs(); });

  // Header border once the page scrolls.
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Floating download bar: shows once the page's own first download button
  // (the hero's, or the big one on the download page) is above the screen, or
  // past 360px on pages without one; hides while the final CTA or the footer
  // is on screen. Hidden = invisible, unclickable and out of the tab order.
  var bar = document.querySelector('.dl-bar');
  if (bar) {
    var startBtn = document.querySelector('main a[data-apk]');
    var barEnds = document.querySelectorAll('.cta-band, .site-footer');
    var updateBar = function () {
      var vh = window.innerHeight;
      var past = startBtn ? startBtn.getBoundingClientRect().bottom < 0 : window.scrollY > 360;
      var atEnd = false;
      barEnds.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) atEnd = true; });
      var on = past && !atEnd;
      if (on === bar.classList.contains('show')) return;
      bar.classList.toggle('show', on);
      document.documentElement.classList.toggle('dlbar-on', on);
      if (on) bar.removeAttribute('inert'); else bar.setAttribute('inert', '');
    };
    window.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar);
    updateBar();
  }

  // Copy buttons: data-copy="#selector"
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = document.querySelector(btn.getAttribute('data-copy'));
      if (!src) return;
      var text = src.textContent.trim();
      var label = btn.querySelector('[data-copy-label]');
      function done() {
        btn.classList.add('done');
        if (label) label.textContent = t('copied');
        setTimeout(function () { btn.classList.remove('done'); if (label) label.textContent = t('copy'); }, 1800);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });

  // Opened from the app's update banner on an Android phone (download page
  // only): show the note and start the download once, with the file named by
  // version.json, or by the copy above if that answer is slow. Other visitors
  // and iPhones never get an automatic download.
  var updNote = document.getElementById('upd-note');
  var autoDl = wantUpdate && !!updNote && /Android/i.test(navigator.userAgent || '');
  var started = false;
  function startDownload() {
    if (!autoDl || started) return;
    started = true;
    var url = null;
    try { url = new URL(info.apk, location.href); } catch (e) {}
    // The official file only: https, or this site itself.
    if (url && (url.protocol === 'https:' || url.origin === location.origin)) location.href = url.href;
  }
  if (autoDl) {
    updNote.hidden = false;
    try { updNote.scrollIntoView({ block: 'center' }); } catch (e) {}
    setTimeout(startDownload, 4000);
  }

  // Latest version, published with each release (no cache).
  var versionUrl = 'version.json';
  try { if (SCRIPT_SRC) versionUrl = new URL('../version.json', SCRIPT_SRC).href; } catch (e) {}
  fetch(versionUrl + '?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (v) { info = v; statusKey = 'upToDate'; renderVersion(); renderStatus(); startDownload(); })
    .catch(function () { statusKey = 'checkFail'; renderStatus(); startDownload(); });
})();
