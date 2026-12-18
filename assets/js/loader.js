(function () {
  'use strict';

  function showErr(msg) {
    try {
      var d = document.createElement('div');
      d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fff8ec;color:#7a1a00;font:16px/1.7 Tahoma,Arial;padding:24px;direction:rtl;overflow:auto';
      d.innerHTML = '<b>خطا در بارگذاری اسکریپت‌ها</b><p style="margin:10px 0">' + msg + '</p>' +
        '<p style="margin:10px 0">اگر فایل را مستقیم باز کرده‌اید (file://)، باید با یک سرور محلی اجرا کنید.</p>' +
        '<pre style="background:#fff;border:1px solid #e6d6b8;padding:12px;border-radius:8px;direction:ltr;white-space:pre-wrap">cd /d F:\english\npython -m http.server 8090 --bind 127.0.0.1</pre>' +
        '<p>سپس این آدرس را باز کنید: <code dir="ltr">http://127.0.0.1:8090/index.html</code></p>';
      (document.body || document.documentElement).appendChild(d);
    } catch (_) {}
  }

  async function fetchText(url) {
    var r = await fetch(url, { cache: 'no-store' });
    if (!r.ok) throw new Error('fetch ' + url + ' status ' + r.status);
    return r.text();
  }

  function injectScript(code) {
    var s = document.createElement('script');
    s.textContent = code;
    document.head.appendChild(s);
  }

  // items: url string, or array of url strings (parts to concat into one script)
  window.loadChunkedScripts = async function (items, done) {
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      try {
        if (Array.isArray(it)) {
          var parts = [];
          for (var j = 0; j < it.length; j++) parts.push(await fetchText(it[j]));
          injectScript(parts.join(''));
        } else {
          injectScript(await fetchText(it));
        }
      } catch (e) {
        console.error('loadChunkedScripts failed', it, e);
        var name = Array.isArray(it) ? it[0] : it;
        var msg = String(e && e.message ? e.message : e);
        if (location.protocol === 'file:') {
          msg += ' (اجرای مستقیم فایل باعث این خطا می‌شود)';
        }
        showErr('فایل لود نشد: ' + name + '<br><small dir="ltr">' + msg + '</small>');
        return;
      }
    }
    if (typeof done === 'function') done();
  };

  window.loadChunked = window.loadChunkedScripts;
})();
