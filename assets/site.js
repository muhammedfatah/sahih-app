/* Sahih public site: language switch (ar base / fr / en), version.json
   rendering and small UI helpers. Shared by index.html and download.html.
   Arabic text lives in the HTML; French and English come from COMMON (header,
   footer, shared labels) merged with window.SAHIH_PAGE_T (page copy). */
(function () {
  'use strict';

  var COMMON = {
    fr: {
      'nav-features': 'Fonctionnalités', 'nav-how': 'Comment ça marche', 'nav-pricing': 'Abonnement', 'nav-faq': 'Questions', 'nav-download': 'Téléchargement',
      'cta-short': 'Télécharger', 'cta-long': 'Télécharger l’app',
      version: 'Version', size: 'Taille', req: 'Requiert', date: 'Date',
      'foot-tag': 'Vérification des reçus de virement pour les commerces en Mauritanie.',
      'foot-site': 'Site', 'foot-app': 'Application', 'foot-home': 'Accueil', 'foot-dl': 'Télécharger l’APK',
      'foot-install': 'Installation', 'foot-perm': 'Autorisations', 'foot-updates': 'Mises à jour', 'foot-faq': 'Questions fréquentes',
      'foot-android': 'Android uniquement · distribué en APK direct, pas sur Google Play', 'foot-dev': 'Développé par', 'foot-rights': 'Tous droits réservés',
      copy: 'Copier', copied: 'Copié',
      upToDate: 'Vous voyez la dernière version publiée.', checkFail: 'Impossible de vérifier les mises à jour pour le moment.',
      latestTag: 'Dernière'
    },
    en: {
      'nav-features': 'Features', 'nav-how': 'How it works', 'nav-pricing': 'Subscription', 'nav-faq': 'FAQ', 'nav-download': 'Download',
      'cta-short': 'Download', 'cta-long': 'Download the app',
      version: 'Version', size: 'Size', req: 'Requires', date: 'Date',
      'foot-tag': 'Transfer receipt verification for shops in Mauritania.',
      'foot-site': 'Site', 'foot-app': 'App', 'foot-home': 'Home', 'foot-dl': 'Download the APK',
      'foot-install': 'Installation', 'foot-perm': 'Permissions', 'foot-updates': 'Updates', 'foot-faq': 'FAQ',
      'foot-android': 'Android only · distributed as a direct APK, not on Google Play', 'foot-dev': 'Developed by', 'foot-rights': 'All rights reserved',
      copy: 'Copy', copied: 'Copied',
      upToDate: 'You are seeing the latest published version.', checkFail: 'Couldn’t check for updates right now.',
      latestTag: 'Latest'
    },
    ar: {
      copy: 'نسخ', copied: 'تم النسخ',
      upToDate: 'هذا هو آخر إصدار منشور.', checkFail: 'تعذّر التحقق من التحديثات حاليًا.',
      latestTag: 'الأحدث'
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
    "latest": "1.1.5",
    "date": "2026-12-15",
    "sizeBytes": 93856354,
    "minAndroid": "7.0",
    "sha256": "0ee4cc1411af3a7ce0340788fdd6457fb337dc804055b418ac66c62d5092aaca",
    "apk": "https://github.com/muhammedfatah/sahih-app/releases/latest/download/Sahih.apk",
    "notes": {
      "ar": [
        "باقة الفريق: عدة مشاريع، إحصائيات الفريق وقائمة الوصولات غير المفحوصة",
        "باقة الفريق: يمكن للمدير إرسال إشعارات «استلام المال» لتُطابق بها وصولات موظفيه",
        "رسالة «تحديث متوفر» داخل التطبيق عند نشر نسخة جديدة",
        "قراءة أدق لإشعارات البنوك والوصولات"
      ],
      "fr": [
        "Formule Équipe : plusieurs projets, statistiques de l’équipe et liste des reçus non vérifiés",
        "Formule Équipe : le gérant peut envoyer ses notifications « argent reçu » pour vérifier les reçus de ses employés",
        "Message « Mise à jour disponible » dans l’app dès qu’une nouvelle version est publiée",
        "Lecture plus précise des notifications bancaires et des reçus"
      ],
      "en": [
        "Team plan: several projects, team statistics and the list of unchecked receipts",
        "Team plan: the manager can send “money received” notifications to check employees’ receipts",
        "“Update available” message in the app when a new version is published",
        "More accurate reading of bank notifications and receipts"
      ]
    },
    "history": [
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
      (v.history || []).forEach(function (h, i) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="ichip"><svg class="i" aria-hidden="true"><use href="#i-tag"/></svg></span><span class="v"></span>' +
          (i === 0 ? '<span class="tag latest"></span>' : '') + '<span class="d"></span>';
        li.querySelector('.v').textContent = 'v' + h.version;
        li.querySelector('.d').textContent = h.date;
        if (i === 0) li.querySelector('.tag').textContent = t('latestTag');
        hist.appendChild(li);
      });
    }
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
    document.querySelectorAll('.copy-btn [data-copy-label]').forEach(function (s) { s.textContent = t('copy'); });
    renderVersion();
    renderStatus();
    try { localStorage.setItem('sahih-lang', lang); } catch (e) {}
  }

  if (!PAGE.arTitle) PAGE.arTitle = document.title;

  var saved = null;
  try { saved = localStorage.getItem('sahih-lang'); } catch (e) {}
  apply(saved || 'ar');

  document.querySelectorAll('.langs button').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
  });

  // Header border once the page scrolls.
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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

  // Latest version, published with each release (no cache).
  fetch('version.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (v) { info = v; statusKey = 'upToDate'; renderVersion(); renderStatus(); })
    .catch(function () { statusKey = 'checkFail'; renderStatus(); });
})();
