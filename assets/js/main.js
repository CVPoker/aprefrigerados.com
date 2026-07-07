/* =========================================================
   AP Transportes Refrigerados — Interacciones
   ========================================================= */
(function () {
  'use strict';

  /* ---- CONFIGURA AQUÍ TUS DATOS ---- */
  // Número de WhatsApp en formato internacional, solo dígitos (país + número).
  // Ejemplo México: 52 + 10 dígitos  ->  '52XXXXXXXXXX'
  var WHATSAPP_NUMBER = '520000000000'; // TODO: reemplazar por el número real

  var header      = document.getElementById('site-header');
  var navToggle   = document.getElementById('nav-toggle');
  var nav         = document.getElementById('nav');
  var yearEl      = document.getElementById('year');
  var waFloat     = document.getElementById('whatsapp-float');
  var form        = document.getElementById('quote-form');

  /* ---- Año dinámico en el footer ---- */
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Enlace del botón flotante de WhatsApp ---- */
  if (waFloat) {
    waFloat.href = 'https://wa.me/' + WHATSAPP_NUMBER +
      '?text=' + encodeURIComponent('Hola AP Transportes Refrigerados, me gustaría cotizar un envío.');
  }

  /* ---- Sombra del header al hacer scroll ---- */
  var onScroll = function () {
    if (window.scrollY > 8) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Menú móvil ---- */
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    // Cerrar al hacer clic en un enlace
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Resaltar sección activa en el nav ---- */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav__link');
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (l) {
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- Animación de entrada (reveal) ---- */
  var revealEls = document.querySelectorAll(
    '.card, .stat, .step, .value, .coverage__item, .security__list li, .contact__form, .about__content, .coverage__content, .security__content'
  );
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (Math.min(entry.target.dataset.i || 0, 4) * 60) + 'ms';
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el, i) { el.dataset.i = i % 4; io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---- Contador animado de estadísticas ---- */
  var counters = document.querySelectorAll('.stat__num[data-count]');
  var animateCount = function (el) {
    var target = parseInt(el.dataset.count, 10);
    var dur = 1400, start = null;
    var tick = function (t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCount(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---- Formulario -> WhatsApp ---- */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var required = form.querySelectorAll('[required]');
      var ok = true;
      required.forEach(function (field) {
        if (!field.value.trim()) { field.classList.add('invalid'); ok = false; }
        else field.classList.remove('invalid');
      });
      if (!ok) {
        var first = form.querySelector('.invalid');
        if (first) first.focus();
        return;
      }

      var val = function (id) { var f = form.querySelector('#' + id); return f ? f.value.trim() : ''; };
      var lines = [
        '*Nueva solicitud de cotización — aprefrigerados.com*',
        '',
        'Nombre: ' + val('nombre'),
        'Teléfono: ' + val('telefono'),
        val('email') ? 'Correo: ' + val('email') : '',
        'Tipo de carga: ' + val('tipo'),
        val('ruta') ? 'Ruta/Destino: ' + val('ruta') : '',
        val('mensaje') ? 'Detalles: ' + val('mensaje') : ''
      ].filter(Boolean);

      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });

    // Quitar el estado inválido al escribir
    form.querySelectorAll('[required]').forEach(function (field) {
      field.addEventListener('input', function () { field.classList.remove('invalid'); });
    });
  }
})();
