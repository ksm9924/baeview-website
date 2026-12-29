(() => {
  'use strict';
  const loc = new URL(location.href);
  if (loc.hash.startsWith('#setup=')) return;
  const role = loc.searchParams.get('role');
  let rememberedRider = false;
  if (!loc.search && !loc.hash) {
    try { rememberedRider = localStorage.getItem('baeview.partner.web.role.v1') === 'rider'; } catch {}
  }
  if (role === 'rider' || rememberedRider) location.replace('/bp/rider/');
  if (role === 'administrator') {
    try { localStorage.setItem('baeview.partner.web.role.v1', 'administrator'); } catch {}
  }
})();
