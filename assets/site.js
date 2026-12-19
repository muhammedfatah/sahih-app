/* Sahih public site: language switch (ar base / fr / en), version.json
   rendering and small UI helpers. Shared by index.html and download.html.
   Arabic text lives in the HTML; French and English come from COMMON (header,
   footer, shared labels) merged with window.SAHIH_PAGE_T (page copy). */
(function () {
  'use strict';

  var COMMON = {
    fr: {
      'nav-features': 'Fonctionnalités', 'nav-how': 'Comment ça marche', 'nav-pricing': 'Abonnement', 'nav-faq': 'Questions', 'nav-download': 'Téléchargement',
      'cta-short': 'Télécharger', 'cta-long': 'Télécharger l’app', login: 'Connexion',
      'dlbar-t': 'Télécharger l’application',
      'wa-label': 'Discuter sur WhatsApp', 'wa-msg': 'Bonjour, j’ai une question sur Sahih.',
      version: 'Version', size: 'Taille', req: 'Requiert', date: 'Date',
      'foot-tag': 'Vérification des reçus de virement pour les commerces en Mauritanie.',
      'foot-site': 'Site', 'foot-app': 'Application', 'foot-contact': 'Contact', 'foot-wa': 'WhatsApp', 'foot-call': 'Appeler', 'foot-home': 'Accueil', 'foot-dl': 'Télécharger l’APK',
      'foot-install': 'Installation', 'foot-perm': 'Autorisations', 'foot-updates': 'Mises à jour', 'foot-faq': 'Questions fréquentes',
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
      'foot-install': 'Installation', 'foot-perm': 'Permissions', 'foot-updates': 'Updates', 'foot-faq': 'FAQ',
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

  var PAGE = window.SAHIH_PAGE_T || {};

  // Copyright year, always the current one.
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) { el.textContent = String(new Date().getFullYear()); });
  var T = { ar: {}, fr: {}, en: {} };
  ['ar', 'fr', 'en'].forEach(function (l) {
    var k;
    for (k in COMMON[l]) T[l][k] = COMMON[l][k];
    if (PAGE[l]) for (k in PAGE[l]) T[l][k] = PAGE[l][k];
  });

  // Arabic source text from the DOM (base language and fallback).
  var base = {};
  document.querySelectorAll('[data-i]').forEach(function (el) { base[el.getAttribute('data-i')] = el.textContent; });
  document.querySelectorAll('[data-i-html]').forEach(function (el) { base[el.getAttribute('data-i-html')] = el.innerHTML; });

  var lang = 'ar';
  function t(k) {
    if (lang !== 'ar' && T[lang][k] != null) return T[lang][k];
    if (T.ar[k] != null) return T.ar[k];
    return base[k] != null ? base[k] : '';
  }

  // Same data as version.json, so the page is complete before (or without) the fetch.
  var info = {
    "app": "Sahih",
    "latest": "1.2.8",
    "versionCode": 22,
    "date": "2026-12-19",
    "sizeBytes": 96789296,
    "minAndroid": "7.0",
    "sha256": "8344fb60beece457dcd6be9068a064ca734056e3938f892f5c2f504150ecc430",
    "apk": "https://github.com/muhammedfatah/sahih-app/releases/latest/download/Sahih.apk",
    "notes": {
      "ar": [
        "الوصل صحيح عندما يحمل الوصل والإشعار نفس المبلغ ونفس رقم العملية، لكل البنوك ومهما كانت الساعة",
        "الإشعارات الملتقطة مرتّبة حسب البنك: لكل بنك المبالغ الواردة (العدد والمجموع)، وما أكّده وصل ممسوح، وما لم يُمسح بعد، والوصولات الممسوحة المرفوضة في سطر مستقل",
        "أسماء البنوك وشعاراتها تتبع ما يحدّده فريق صحيح، وتتحدّث فوراً"
      ],
      "fr": [
        "Un reçu est correct quand le reçu et la notification ont le même montant et le même ID de transaction, pour toutes les banques et quelle que soit l’heure",
        "Les notifications captées sont classées par banque : pour chaque banque, l’argent reçu (nombre et total), les paiements confirmés par un reçu scanné, ceux pas encore scannés, et les reçus scannés refusés sur une ligne à part",
        "Les noms et logos des banques suivent ceux choisis par l’équipe Sahih, mis à jour aussitôt"
      ],
      "en": [
        "A receipt is correct when the receipt and the notification show the same amount and the same transaction ID, for every bank and whatever the time",
        "Captured notifications sorted by bank: for each bank the money received (count and total), the payments a scanned receipt confirmed, those not scanned yet, and the refused scanned receipts on their own line",
        "Bank names and logos follow the ones the Sahih team sets, updated at once"
      ]
    },
    "history": [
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

  function apply(l) {
    lang = (l === 'fr' || l === 'en') ? l : 'ar';
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i')); });
    document.querySelectorAll('[data-i-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i-html')); });
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    document.title = lang === 'ar' ? PAGE.arTitle : (T[lang]['doc-title'] || PAGE.arTitle);
    // Wordmark: صحيح in Arabic, "Sahih" in French and English (same height,
    // the Latin one is narrower: 656 x 285 against 786 x 285).
    document.querySelectorAll('img[src*="sahih_wordmark_"]').forEach(function (img) {
      var h = parseInt(img.getAttribute('height'), 10);
      img.src = img.getAttribute('src').replace(/sahih_wordmark_(latin_)?/, lang === 'ar' ? 'sahih_wordmark_' : 'sahih_wordmark_latin_');
      img.alt = lang === 'ar' ? 'صحيح' : 'Sahih';
      if (h) img.setAttribute('width', String(Math.round(h * (lang === 'ar' ? 786 : 656) / 285)));
    });
    document.querySelectorAll('.copy-btn [data-copy-label]').forEach(function (s) { s.textContent = t('copy'); });
    // WhatsApp (floating button): the chat opens with a greeting in the page language.
    document.querySelectorAll('a[data-wa]').forEach(function (a) {
      a.href = 'https://wa.me/' + a.getAttribute('data-wa') + '?text=' + encodeURIComponent(t('wa-msg'));
    });
    renderVersion();
    renderStatus();
    try { localStorage.setItem('sahih-lang', lang); } catch (e) {}
  }

  if (!PAGE.arTitle) PAGE.arTitle = document.title;

  // Links from the app: ?lang=ar|fr|en (the app's language) and ?update=1
  // (its "update available" banner). Both leave the address at once, so a
  // refresh or a shared link never starts the download again.
  var params = null;
  try { params = new URLSearchParams(location.search); } catch (e) {}
  var askedLang = params ? params.get('lang') : null;
  var wantUpdate = !!params && params.get('update') === '1';
  if (params && (params.has('lang') || params.has('update'))) {
    params.delete('lang');
    params.delete('update');
    var rest = params.toString();
    try { history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('sahih-lang'); } catch (e) {}
  apply(/^(ar|fr|en)$/.test(askedLang || '') ? askedLang : (saved || 'ar'));

  // Only the chosen flag shows (site.css, every width): a click on it opens
  // the other two, a click on one of them switches; a click elsewhere or
  // Escape closes.
  function closeLangs() { document.querySelectorAll('.langs.open').forEach(function (g) { g.classList.remove('open'); }); }
  document.querySelectorAll('.langs').forEach(function (g) {
    g.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!g.classList.contains('open') && b.getAttribute('aria-pressed') === 'true') {
          g.classList.add('open');
          return;
        }
        g.classList.remove('open');
        apply(b.getAttribute('data-lang'));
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
  fetch('version.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (v) { info = v; statusKey = 'upToDate'; renderVersion(); renderStatus(); startDownload(); })
    .catch(function () { statusKey = 'checkFail'; renderStatus(); startDownload(); });
})();
