// Header border on scroll, and Microsoft Store campaign IDs for ad traffic.
// No cookies or storage: the campaign is read from this page's URL only.
(function () {
  var head = document.querySelector('.site-head');
  if (head) {
    var on = function () { head.classList.toggle('scrolled', window.scrollY > 8); };
    on(); window.addEventListener('scroll', on, { passive: true });
  }
  var q = new URLSearchParams(location.search);
  var src = q.get('utm_source') || (q.get('msclkid') ? 'bing' : q.get('gclid') ? 'google' : '');
  if (!src) return;
  var camp = q.get('utm_campaign') || 'ads';
  var cid = (src + '-' + camp).toLowerCase().replace(/[^a-z0-9-]+/g, '-').slice(0, 60);
  [].forEach.call(document.querySelectorAll('a[data-store]'), function (a) {
    try { var u = new URL(a.href); u.searchParams.set('cid', cid); a.href = u.toString(); } catch (e) {}
  });
})();
