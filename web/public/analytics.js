// Production Google Analytics tag. History-based page views use GA4 Enhanced Measurement.
(() => {
  const nav = typeof navigator === 'object' ? navigator : (window.navigator || {});
  if (nav.globalPrivacyControl === true || window['ga-disable-G-R9X4RKWE12'] === true ||
      [nav.doNotTrack, nav.msDoNotTrack, window.doNotTrack].some(value => ['1', 'yes'].includes(String(value || '').toLowerCase()))) return;
  if (location.pathname === '/digest/unsubscribe') return;
  if (!['aisuperpower.cc', 'www.aisuperpower.cc'].includes(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  const searchPaths = new Set(['/search', '/directory']);
  const allowedTerms = new Set([
    'windsor', 'windsor ai', 'windsor connector', 'windsor.ai alternatives', 'marketing data connector',
    'shopify', 'shopify mcp', 'shopify mcp server', 'shopify storefront catalog', 'upwork mcp',
    'research', 'exa', 'tinyfish', 'research synthesis', 'invoice extraction', 'video', 'image',
    'automation', 'marketing', 'lovable', 'supermetrics', 'chatgpt', 'claude', 'ai jobs'
  ]);
  const searchTerm = value => {
    const normalized = String(value || '').trim().toLowerCase().replace(/\s+/g, ' ');
    return normalized ? (allowedTerms.has(normalized) ? normalized : 'other') : '';
  };
  function safePage() {
    return {page_location: location.origin + location.pathname, page_title:'AI tool search', page_referrer:''};
  }
  window.gtag('config', 'G-R9X4RKWE12', {
    ...(searchPaths.has(location.pathname) ? safePage() : {}),
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  document.addEventListener('submit', event => {
    const form = event.target;
    if (!['search-form','task-search','directory-search'].includes(form.id)) return;
    const term = searchTerm(form.querySelector('[name="q"],[name="query"]')?.value);
    if (term) window.gtag('event','search',{search_term:term,...safePage()});
  }, true);
  // Capture before the client router replaces the result list.
  document.addEventListener('click', event => {
    if (!searchPaths.has(location.pathname)) return;
    const term = searchTerm(new URLSearchParams(location.search).get('query'));
    const result = event.target.closest?.('main a[href]');
    if (!term || !result) return;
    const url = new URL(result.href, location.origin);
    const match = url.pathname.match(/^\/(tools|guides|ai-tasks|tool-tests)\/([a-z0-9-]{1,100})\/?$/);
    if (url.origin !== location.origin || !match) return;
    window.gtag('event','select_content',{content_type:match[1],content_id:match[2],search_term:term,...safePage()});
  }, true);
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[data-job-apply]');
    if (link) window.gtag('event', 'job_employer_click', {job_id: link.dataset.jobApply, page_path: location.pathname});
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-R9X4RKWE12';
  document.head.appendChild(script);
})();
