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
  window.gtag('config', 'G-R9X4RKWE12', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[data-job-apply]');
    if (link) window.gtag('event', 'job_employer_click', {job_id: link.dataset.jobApply, page_path: location.pathname});
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-R9X4RKWE12';
  document.head.appendChild(script);
})();
