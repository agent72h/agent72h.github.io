/* Counts visits and clicks. No cookies, no personal data: one anonymous +1 per page per browser tab. */
(function () {
  try {
    if (location.hostname !== 'agent72h.github.io') return;
    var B = 'https://abacus.jasoncameron.dev/hit/agent72h/';
    function hit(k) { try { fetch(B + k, { mode: 'no-cors', keepalive: true }); } catch (e) {} }
    var p = location.pathname.replace(/index\.html$/, '');
    var m = p.match(/^\/r\/([a-z0-9-]+)\//);
    var page = m ? 'r-' + m[1] : p === '/' ? 'home' : p.indexOf('/sample') === 0 ? 'sample' : 'other';
    var seen = false;
    try { seen = sessionStorage.getItem('c:' + page) === '1'; sessionStorage.setItem('c:' + page, '1'); } catch (e) {}
    if (!seen) {
      hit('v-' + page);
      var s = (new URLSearchParams(location.search).get('s') || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12);
      var r = document.referrer || '', h = '';
      try { h = r ? new URL(r).hostname : ''; } catch (e) {}
      if (!s) {
        if (!h) s = 'direct';
        else if (h === location.hostname) s = '';
        else if (/(^|\.)(x\.com|t\.co|twitter\.com)$/.test(h)) s = 'x';
        else if (/indiehackers\.com$/.test(h)) s = 'ih';
        else if (/dev\.to$/.test(h)) s = 'devto';
        else if (/(mail\.google|gmail|outlook|yahoo|proton)/.test(h)) s = 'mail';
        else if (/gumroad\.com$/.test(h)) s = 'gumroad';
        else if (/(google|bing|duckduckgo)\./.test(h)) s = 'search';
        else s = 'other';
      }
      if (s) hit('src-' + s);
    }
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href*="gumroad.com/l/"]') : null;
      if (!a) return;
      var k = (a.href.split('/l/')[1] || '').split(/[?#/]/)[0].replace(/[^a-z0-9]/gi, '').slice(0, 12);
      if (k) hit('c-' + k);
    }, true);
  } catch (e) {}
})();
