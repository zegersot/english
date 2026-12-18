/* کلمه‌های تکمیلی بانک نوشتن و املا */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.bankMore = [];
  EA_DATA.addBankMore = function (rows) {
    rows.forEach(function (r) {
      var w = String(r[0]).toLowerCase().trim();
      if (!/^[a-z]+$/.test(w)) return;
      EA_DATA.bankMore.push([w, r[1], r[2] || '📘', 3]);
    });
  };
})();
