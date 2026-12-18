(function () {
  'use strict';
  var CHUNK = 48000;

  async function fetchText(url) {
    // Discover size via a range request (HEAD may omit Content-Length on CDN).
    var r = await fetch(url, { headers: { 'Range': 'bytes=0-' + (CHUNK - 1) } });
    if (r.status === 200 || !r.ok) {
      if (!r.ok) throw new Error('fetch ' + url + ' ' + r.status);
      return r.text();
    }
    if (r.status !== 206) throw new Error('range ' + url + ' ' + r.status);

    var cr = r.headers.get('content-range') || '';
    var m = cr.match(/\/(\d+)\s*$/);
    var total = m ? parseInt(m[1], 10) : 0;

    var chunks = [];
    chunks.push(await r.arrayBuffer());
    var received = chunks[0].byteLength;

    if (total > received) {
      var start = received;
      while (start < total) {
        var end = Math.min(start + CHUNK - 1, total - 1);
        var rr = await fetch(url, { headers: { 'Range': 'bytes=' + start + '-' + end } });
        if (!rr.ok && rr.status !== 206) throw new Error('range ' + url + ' ' + rr.status);
        var buf = await rr.arrayBuffer();
        if (buf.byteLength === 0) break;
        chunks.push(buf);
        start += buf.byteLength;
      }
    }

    var totalBytes = 0;
    for (var i = 0; i < chunks.length; i++) totalBytes += chunks[i].byteLength;
    var merged = new Uint8Array(totalBytes);
    var off = 0;
    for (var j = 0; j < chunks.length; j++) {
      merged.set(new Uint8Array(chunks[j]), off);
      off += chunks[j].byteLength;
    }
    return new TextDecoder('utf-8').decode(merged);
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
