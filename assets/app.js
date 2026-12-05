/* coreia achados — tema, filtros, calculadora de importação e links de afiliado */

(function () {
  'use strict';

  /* ---------- tema ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');

  function setTheme(mode) {
    root.dataset.theme = mode;
    try { localStorage.setItem('coreia-theme', mode); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#12120f' : '#f7f3ec');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- filtros de categoria ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#product-grid .card'));

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var filtro = chip.dataset.filter;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      cards.forEach(function (card) {
        var mostra = filtro === 'all' || card.dataset.cat === filtro;
        card.hidden = !mostra;
      });
    });
  });

  /* ---------- calculadora de importação ---------- */
  var usdEl = document.getElementById('calc-usd');
  var rateEl = document.getElementById('calc-rate');
  var icmsEl = document.getElementById('calc-icms');
  var progEl = document.getElementById('calc-program');
  var totalEl = document.getElementById('calc-total');
  var bdBase = document.getElementById('bd-base');
  var bdII = document.getElementById('bd-ii');
  var bdIcms = document.getElementById('bd-icms');
  var bdIof = document.getElementById('bd-iof');

  var brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  function num(el, fallback) {
    var v = parseFloat(String(el.value).replace(',', '.'));
    return isFinite(v) && v >= 0 ? v : fallback;
  }

  function recalcular() {
    var usd = num(usdEl, 0);
    var rate = num(rateEl, 0);
    var icmsRate = parseFloat(icmsEl.value);
    var noPrograma = progEl.value === '1';

    var baseBrl = usd * rate;
    var iiUsd = noPrograma ? (usd <= 50 ? 0 : usd * 0.6 - 30) : usd * 0.6;
    if (iiUsd < 0) iiUsd = 0;
    var iiBrl = iiUsd * rate;

    var baseIcms = (baseBrl + iiBrl) / (1 - icmsRate);
    var icmsBrl = baseIcms * icmsRate;
    var iofBrl = baseBrl * 0.035;
    var total = baseBrl + iiBrl + icmsBrl + iofBrl;

    totalEl.textContent = brl.format(total);
    bdBase.textContent = brl.format(baseBrl);
    bdII.textContent = brl.format(iiBrl);
    bdIcms.textContent = brl.format(icmsBrl);
    bdIof.textContent = brl.format(iofBrl);
  }

  if (usdEl && rateEl && icmsEl && progEl) {
    [usdEl, rateEl, icmsEl, progEl].forEach(function (el) {
      el.addEventListener('input', recalcular);
      el.addEventListener('change', recalcular);
    });
    recalcular();
  }

  /* ---------- reveal suave ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- links de afiliado (links.json) ---------- */
  function marcarPendente(cta) {
    cta.classList.add('is-pending');
    cta.removeAttribute('href');
    cta.removeAttribute('target');
    cta.textContent = 'Link em breve';
  }

  function aplicarLinks(data) {
    var mapa = {};
    (data.products || []).forEach(function (p) {
      if (p && p.id) mapa[p.id] = p;
    });

    document.querySelectorAll('a.cta[data-product]').forEach(function (cta) {
      var item = mapa[cta.dataset.product];
      var url = item && typeof item.affiliate_url === 'string' ? item.affiliate_url.trim() : '';
      if (/^https?:\/\//i.test(url)) {
        cta.href = url;
        cta.target = '_blank';
        cta.rel = 'sponsored nofollow noopener';
        cta.classList.remove('is-pending');
        cta.textContent = 'Ver oferta';
      } else {
        marcarPendente(cta);
      }
    });
  }

  document.querySelectorAll('a.cta[data-product]').forEach(marcarPendente);

  fetch(document.body.dataset.links || 'links.json', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('links.json ' + r.status); return r.json(); })
    .then(aplicarLinks)
    .catch(function () { /* mantém "Link em breve" se o arquivo não carregar */ });
})();
