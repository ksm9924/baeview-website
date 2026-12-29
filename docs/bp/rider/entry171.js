(() => {
  'use strict';
  const loc = new URL(location.href);
  if (loc.hash.startsWith('#setup=')) return;
  const role = loc.searchParams.get('role');
  if (role === 'rider') location.replace('/bp/rider/');
  if (role === 'administrator') {
    try { localStorage.setItem('baeview.partner.web.role.v1', 'administrator'); } catch {}
  }
})();
