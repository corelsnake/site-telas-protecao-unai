(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Abrindo o arquivo direto no computador (sem servidor), links de pasta precisam de index.html */
  if (location.protocol === 'file:') {
    $$('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (/^(https?:|mailto:|tel:|#|\/\/)/.test(h)) return;
      var p = h.split('#');
      if (p[0] === '' || p[0].slice(-1) === '/') a.setAttribute('href', p[0] + 'index.html' + (p[1] ? '#' + p[1] : ''));
    });
  }

  /* Topo: linha e sombra ao rolar */
  var topo = $('.topo');
  if (topo) {
    var marcar = function () { topo.classList.toggle('rolou', window.scrollY > 8); };
    window.addEventListener('scroll', marcar, { passive: true });
    marcar();
  }

  /* Menu no celular */
  var btn = $('.menu-btn');
  if (topo && btn) {
    btn.addEventListener('click', function () {
      var aberto = topo.classList.toggle('menu-aberto');
      document.body.classList.toggle('menu-on', aberto);
      btn.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    $$('.nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        topo.classList.remove('menu-aberto');
        document.body.classList.remove('menu-on');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && topo.classList.contains('menu-aberto')) {
        topo.classList.remove('menu-aberto'); document.body.classList.remove('menu-on'); btn.setAttribute('aria-expanded', 'false'); btn.focus();
      }
    });
  }

  /* Montador da mensagem de WhatsApp */
  $$('.msg').forEach(function (f) {
    var num = f.getAttribute('data-wa'), cidade = f.getAttribute('data-cidade');
    var prev = $('[data-prev]', f), link = $('[data-wa-link]', f);
    function um(nome) { var e = f.querySelector('input[name="' + nome + '"]:checked'); return e ? e.value : ''; }
    function lista(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1]; }
    function montar() {
      var quem = $$('input[name="quem"]:checked', f).map(function (i) { return i.value; });
      var bairro = f.elements.bairro ? f.elements.bairro.value.trim() : '';
      var l = ['Olá! Quero um orçamento de rede de proteção em ' + cidade + '.'];
      if (um('local')) l.push('O que proteger: ' + um('local'));
      if (quem.length) l.push('Quem vai usar: ' + lista(quem));
      if (um('imovel')) l.push('Imóvel: ' + um('imovel'));
      if (bairro) l.push('Bairro: ' + bairro);
      l.push('Posso enviar uma foto do local?');
      return l.join('\n');
    }
    function atualizar() {
      var m = montar();
      prev.textContent = m;
      link.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(m);
    }
    f.addEventListener('input', atualizar);
    f.addEventListener('change', atualizar);
    atualizar();
  });

  /* Comparador de malhas e cores */
  $$('.malhas').forEach(function (sec) {
    var demo = $('[data-malha-demo]', sec), txt = $('[data-malha-txt]', sec), leg = $('[data-malha-leg]', sec);
    if (!demo) return;
    function legenda() {
      var m = $('input[name="malha"]:checked', sec), c = $('input[name="cor"]:checked', sec);
      if (leg && m && c) leg.textContent = m.getAttribute('data-nome') + ', ' + c.getAttribute('data-nome').toLowerCase();
    }
    $$('input[name="malha"]', sec).forEach(function (i) {
      i.addEventListener('change', function () {
        demo.style.setProperty('--s', i.getAttribute('data-s') + 'px');
        if (txt) txt.textContent = i.getAttribute('data-txt');
        legenda();
      });
    });
    $$('input[name="cor"]', sec).forEach(function (i) {
      i.addEventListener('change', function () { demo.style.setProperty('--fio', i.getAttribute('data-hex')); legenda(); });
    });
  });

  /* Cliques no WhatsApp (se houver Google Analytics ou Plausible instalado) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-evento]'); if (!a) return;
    var ev = a.getAttribute('data-evento');
    try {
      if (window.gtag) window.gtag('event', 'whatsapp_click', { local: ev });
      if (window.plausible) window.plausible('WhatsApp', { props: { local: ev } });
    } catch (x) { /* ignora */ }
  });
})();
