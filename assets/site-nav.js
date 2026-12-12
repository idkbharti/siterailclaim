(function () {
  'use strict';

  var legalPaths = new Set(['privacypolicy.html', 'termsofuse.html', 'delete-account.html']);
  var legalRoutes = { '#privacy': 'privacypolicy.html', '#terms': 'termsofuse.html', '#delete-account': 'delete-account.html' };
  var legalHashes = { 'privacypolicy.html': '#privacy', 'termsofuse.html': '#terms', 'delete-account.html': '#delete-account' };
  var legalRoutePaths = {
    '/privacy': 'privacypolicy.html',
    '/policy': 'privacypolicy.html',
    '/terms': 'termsofuse.html',
    '/delete': 'delete-account.html',
    '/delete-account': 'delete-account.html'
  };
  var homeMain = document.querySelector('main');
  if (!homeMain) return;
  var initialPath = pathFor(location.href);
  document.body.dataset.view = legalPaths.has(initialPath) ? 'legal' : 'home';
  var homeMarkup = homeMain.innerHTML;
  var homeTitle = document.title;
  var homeDescription = document.querySelector('meta[name="description"]');
  var homeDescriptionValue = homeDescription ? homeDescription.content : '';
  var legalStyles;

  function pathFor(url) {
    return new URL(url, location.href).pathname.split('/').pop();
  }

  function cleanRoute(hash) {
    var pathname = location.pathname.replace(/[^/]*$/, '');
    return pathname + (hash === '#top' ? '' : hash);
  }

  function rootRoute() {
    return cleanRoute('#top');
  }

  function setMeta(doc) {
    document.title = doc.title;
    var incoming = doc.querySelector('meta[name="description"]');
    if (!homeDescription) {
      homeDescription = document.createElement('meta');
      homeDescription.name = 'description';
      document.head.appendChild(homeDescription);
    }
    homeDescription.content = incoming ? incoming.content : homeDescriptionValue;
  }

  function ensureLegalStyles() {
    if (legalStyles) return;
    legalStyles = document.createElement('style');
    legalStyles.id = 'spa-legal-styles';
    legalStyles.textContent = `
      body[data-view="legal"] main { display:block; width:100%; max-width:1140px; margin:0 auto; padding:clamp(42px,7vw,84px) 24px; }
      body[data-view="legal"] main > div:first-child { border-bottom:0; margin-bottom:34px; padding-bottom:0; }
      body[data-view="legal"] main h1 { font-family:"Source Serif 4", Georgia, serif; font-size:clamp(2.4rem,5vw,4.3rem); line-height:1.05; margin:0 0 10px; color:#0f172a; }
      body[data-view="legal"] main > div:first-child p { color:#5b6b83; font-size:1.1rem; }
      body[data-view="legal"] main section { background:#fff; border:1px solid #e2e8f0; border-radius:18px; box-shadow:0 1px 2px rgba(15,23,42,.06),0 1px 3px rgba(15,23,42,.05); padding:clamp(22px,3vw,32px); overflow:hidden; margin-top:32px; }
      body[data-view="legal"] main section h2 { font-family:"Source Serif 4", Georgia, serif; font-size:clamp(1.45rem,2.5vw,2rem); line-height:1.15; color:#0f172a; margin:0 0 16px; }
      body[data-view="legal"] main section p, body[data-view="legal"] main section li { color:#5b6b83; font-size:1rem; line-height:1.7; }
      body[data-view="legal"] main section a { color:#a04100; text-decoration:underline; text-underline-offset:3px; }
      body[data-view="legal"] main section .material-symbols-outlined { color:#a04100; }
      body[data-view="legal"] .material-symbols-outlined { font-family:"Material Symbols Outlined" !important; font-weight:normal; font-style:normal; font-size:1.45em; line-height:1; letter-spacing:normal; text-transform:none; display:inline-block; white-space:nowrap; direction:ltr; -webkit-font-feature-settings:"liga"; -webkit-font-smoothing:antialiased; }
      body[data-view="legal"] main:has(form#deleteForm) { max-width:1140px; }
      body[data-view="legal"] main:has(form#deleteForm) > div:has(form#deleteForm) { width:100%; max-width:760px; margin:0 auto; }
      body[data-view="legal"] main:has(form#deleteForm) h1 { margin-bottom:10px; }
      body[data-view="legal"] main:has(form#deleteForm) h2 { display:flex; align-items:center; gap:10px; font-family:"Source Serif 4", Georgia, serif; font-size:1.65rem; line-height:1.2; color:#0f172a; margin:0 0 16px; }
      body[data-view="legal"] form#deleteForm { display:flex; flex-direction:column; gap:24px; }
      body[data-view="legal"] form#deleteForm > div { display:flex; flex-direction:column; gap:8px; }
      body[data-view="legal"] form#deleteForm label, body[data-view="legal"] #otpCard label { color:#0f172a; font-size:.95rem; font-weight:600; }
      body[data-view="legal"] form#deleteForm input, body[data-view="legal"] form#deleteForm select, body[data-view="legal"] form#deleteForm textarea, body[data-view="legal"] #otpCard input { width:100%; min-height:48px; padding:12px 14px; border:1px solid #cbd5e1; border-radius:14px; background:#fff; color:#0f172a; font:inherit; box-sizing:border-box; }
      body[data-view="legal"] form#deleteForm textarea { min-height:112px; resize:vertical; }
      body[data-view="legal"] main:has(form#deleteForm) > div > div { max-width:100%; }
      body[data-view="legal"] main:has(form#deleteForm) > div > div > div:has(> span.material-symbols-outlined) { display:flex; align-items:flex-start; gap:12px; padding:16px; border-radius:14px; background:#fee2e2; border:1px solid #fecaca; color:#7f1d1d; }
      body[data-view="legal"] main:has(form#deleteForm) .hidden { display:none !important; }
      body[data-view="legal"] main:has(form#deleteForm) form > div:last-child, body[data-view="legal"] main:has(form#deleteForm) #otpCard > div:last-of-type { display:flex; flex-direction:row; flex-wrap:wrap; justify-content:flex-end; align-items:center; gap:12px; padding-top:16px; border-top:1px solid #e2e8f0; }
      body[data-view="legal"] main:has(form#deleteForm) button { min-height:44px; padding:10px 18px; border-radius:14px; font:600 .95rem/1.2 "Source Sans 3", sans-serif; cursor:pointer; }
      body[data-view="legal"] main:has(form#deleteForm) button[type="submit"], body[data-view="legal"] main:has(form#deleteForm) #verifyOtpBtn { background:#a04100; color:#fff; border:0; }
      body[data-view="legal"] main:has(form#deleteForm) #otpCard, body[data-view="legal"] main:has(form#deleteForm) #confirmationCard { max-width:100%; }
      body[data-view="legal"] .legal-eyebrow { margin:0 0 2.25rem; color:#98502d; font-size:.95rem; font-weight:800; letter-spacing:.16em; text-transform:uppercase; }
      body[data-view="legal"] .legal-meta { margin:.35rem 0; color:#2d241f; font-size:1.05rem; }
      body[data-view="legal"]:not(:has(form#deleteForm)) main section { background:transparent; border:0; border-radius:0; box-shadow:none; padding:0; overflow:visible; animation:none; }
      body[data-view="legal"]:not(:has(form#deleteForm)) main section:hover { transform:none; box-shadow:none; }
      body[data-view="legal"]:not(:has(form#deleteForm)) main section h2 { margin-top:2.6rem; }
      body[data-view="legal"]:not(:has(form#deleteForm)) main section .material-symbols-outlined,
      body[data-view="legal"]:not(:has(form#deleteForm)) main section > div.absolute { display:none; }
      body[data-view="legal"]:has(form#deleteForm) main > div:has(form#deleteForm) { max-width:760px; margin:0 auto; padding:0; background:transparent; border:0; box-shadow:none; }
      body[data-view="legal"]:has(form#deleteForm) main > div:has(form#deleteForm) > div:has(form#deleteForm) { margin-top:2rem; padding:clamp(1.5rem,3vw,2.25rem); background:#fff; border:1px solid #eadfd4; border-radius:16px; box-shadow:0 8px 22px rgba(45,36,31,.08); }
      body[data-view="legal"] { color:#241c18; font-size:18px; }
      body[data-view="legal"] main h1, body[data-view="legal"] main h2, body[data-view="legal"] main h3 { color:#241c18; }
      body[data-view="legal"] main > div:first-child p, body[data-view="legal"] main section p, body[data-view="legal"] main section li { color:#594d46; }
      body[data-view="legal"] .legal-eyebrow { color:#8f4e2a; }
      body[data-view="legal"] .legal-meta { color:#241c18; }
      @media (max-width:700px) { body[data-view="legal"] main { padding-inline:16px; } }
    `;
    document.head.appendChild(legalStyles);
  }

  async function loadView(url, push, route) {
    var path = pathFor(url);
    if (!legalPaths.has(path)) return;
    try {
      var response = await fetch(url, { headers: { 'X-RailClaim-View': 'legal' } });
      if (!response.ok) throw new Error('Unable to load legal view');
      var text = await response.text();
      var doc = new DOMParser().parseFromString(text, 'text/html');
      var incomingMain = doc.querySelector('main');
      if (!incomingMain) throw new Error('Legal view has no main content');
      ensureLegalStyles();
      homeMain.innerHTML = incomingMain.innerHTML;
      document.body.dataset.view = 'legal';
      setMeta(doc);
      if (push) history.pushState({ railclaimView: path }, '', route || rootRoute());
      else if (legalRoutes[location.hash]) history.replaceState({ railclaimView: path }, '', rootRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (error) {
      location.href = url;
    }
  }

  function restoreHome(push) {
    homeMain.innerHTML = homeMarkup;
    homeMain.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('in'); });
    document.body.dataset.view = 'home';
    document.title = homeTitle;
    if (homeDescription) homeDescription.content = homeDescriptionValue;
    if (push) history.replaceState({ railclaimView: 'home' }, '', rootRoute());
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link || link.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    var path = pathFor(url);
    if (legalRoutePaths[url.pathname]) {
      event.preventDefault();
      loadView(new URL(legalRoutePaths[url.pathname], location.href).href, true, url.pathname);
      return;
    }
    if (url.origin === location.origin && legalRoutes[url.hash]) {
      event.preventDefault();
      loadView(new URL(legalRoutes[url.hash], location.href).href, true, rootRoute());
      return;
    }
    if (url.pathname === location.pathname && url.hash) {
      event.preventDefault();
      var target = document.getElementById(url.hash.slice(1));
      if (document.body.dataset.view === 'legal') {
        restoreHome(false);
        window.setTimeout(function () {
          var homeTarget = document.getElementById(url.hash.slice(1));
          if (homeTarget) homeTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 0);
      } else if (target) {
        history.replaceState({ railclaimView: 'home' }, '', rootRoute());
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (legalPaths.has(path)) {
      event.preventDefault();
      loadView(url.href, true, '/' + ({ 'privacypolicy.html': 'privacy', 'termsofuse.html': 'terms', 'delete-account.html': 'delete-account' }[path] || ''));
    } else if ((path === 'index.html' || url.pathname === '/') && document.body.dataset.view === 'legal') {
      event.preventDefault();
      restoreHome(true);
    }
  });

  window.addEventListener('popstate', function () {
    var path = pathFor(location.href);
    if (legalRoutePaths[location.pathname]) loadView(new URL(legalRoutePaths[location.pathname], location.href).href, false, location.href);
    else if (legalRoutes[location.hash]) loadView(new URL(legalRoutes[location.hash], location.href).href, false, location.href);
    else if (legalPaths.has(path)) loadView(location.href, false);
    else restoreHome(false);
  });

  if (legalRoutePaths[location.pathname]) {
    loadView(new URL(legalRoutePaths[location.pathname], location.href).href, false, location.href);
  } else if (legalRoutes[location.hash]) {
    loadView(new URL(legalRoutes[location.hash], location.href).href, false, location.href);
  }
})();
