// All five sites serve a local copy. Only the light/dark preference crosses subdomains.
(() => {
  const button = document.getElementById('theme-toggle');
  const scheme = window.matchMedia('(prefers-color-scheme: dark)');
  const key = 'alephbetical-theme';
  const suiteHost = /(^|\.)alephbetical\.com$/.test(location.hostname);

  function readPreference() {
    try {
      const cookie = suiteHost && document.cookie.match(/(?:^|;\s*)alephbetical-theme=(dark|light)(?:;|$)/);
      if (cookie) return cookie[1];
      return localStorage.getItem(key) || localStorage.getItem('verb-atlas-theme');
    } catch { return null; }
  }

  let preference = readPreference();
  function render() {
    const dark = preference === 'dark' || (preference !== 'light' && scheme.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.body.classList.toggle('dark', dark);
    button.setAttribute('aria-pressed', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#10151d' : '#f5f8fc';
  }
  button.addEventListener('click', () => {
    preference = button.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
    render();
    try {
      if (suiteHost) document.cookie = key + '=' + preference + '; Domain=alephbetical.com; Path=/; Max-Age=31536000; SameSite=Lax; Secure';
      localStorage.setItem(key, preference);
    } catch { /* The selected theme still applies to this page. */ }
  });
  scheme.addEventListener('change', render);
  window.addEventListener('pageshow', event => {
    if (event.persisted) { preference = readPreference() || preference; render(); }
  });
  render();
})();
