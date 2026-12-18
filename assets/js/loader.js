(function () {
  'use strict';
  var CHUNK = 48000;

  async function fetchText(url) {
    var r0 = await fetch(url, { method: 'HEAD' });
    var len = parseInt(r0.headers.get('content-length') || '0', 10);
    if (!len || len <= CHUNK) {
      var r = await fetch(url);
      if (!r.ok) throw new Error('fetch ' + url + ' ' + r.status);
      return r.text();
    }
    var out = '';
    var start = 0;
    while (start < len) {
      var end = Math.min(start + CHUNK - 1, len - 1);
      var r = await fetch(url, { headers: { 'Range': 'bytes=' + start + '-' + end } });
      if (!r.ok && r.status !== 206) throw new Error('range ' + url + ' ' + r.status);
      out += await r.text();
      start = end + 1;
    }
    return out;
  }

  function injectScript(code) {
    var s = document.createElement('script');
    s.textContent = code;
    document.head.appendChild(s);
  }
  function injectStyle(code) {
    var s = document.createElement('style');
    s.textContent = code;
    document.head.appendChild(s);
  }

  // items: array of {url, type:'js'|'css'}
  window.loadChunked = async function (items) {
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      try {
        var code = await fetchText(it.url);
        if (it.type === 'css') injectStyle(code); else injectScript(code);
      } catch (e) {
        console.error('loadChunked failed', it.url, e);
      }
    }
  };

  // convenience: load js urls in order
  window.loadChunkedScripts = async function (urls, done) {
    for (var i = 0; i < urls.length; i++) {
      try {
        var code = await fetchText(urls[i]);
        injectScript(code);
      } catch (e) { console.error('loadChunkedScripts failed', urls[i], e); }
    }
    if (typeof done === 'function') done();
  };
})();
SCRIPT