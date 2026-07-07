/* =========================================================
   Transportes Refrigerados AP — Interacciones
   ========================================================= */
(function () {
  'use strict';

  /* ---- CONFIGURA AQUÍ TUS DATOS ---- */
  // Número de WhatsApp en formato internacional, solo dígitos (país + número).
  // Ejemplo México: 52 + 10 dígitos  ->  '52XXXXXXXXXX'
  var WHATSAPP_NUMBER = '523411508127'; // México: 52 + 10 dígitos (341 150 8127)

  var header      = document.getElementById('site-header');
  var navToggle   = document.getElementById('nav-toggle');
  var nav         = document.getElementById('nav');
  var yearEl      = document.getElementById('year');
  var waFloat     = document.getElementById('whatsapp-float');
  var form        = document.getElementById('quote-form');

  /* ---- Helper de traducción (lee el idioma activo de i18n.js) ---- */
  function t(key, fallback) {
    var dict = (window.APP_I18N && window.APP_I18N[window.APP_LANG]) || null;
    return (dict && dict[key] != null) ? dict[key] : fallback;
  }

  /* ---- Año dinámico en el footer ---- */
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Enlace del botón flotante de WhatsApp ---- */
  function updateWaFloat() {
    if (!waFloat) return;
    waFloat.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' +
      encodeURIComponent(t('wa_greeting', 'Hola Transportes Refrigerados AP, me gustaría cotizar un envío.'));
  }
  updateWaFloat();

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
      navToggle.setAttribute('aria-label', open ? t('nav_close', 'Cerrar menú') : t('nav_open', 'Abrir menú'));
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
    '.card, .step, .value, .coverage__item, .security__card, .fleet-item, .contact__form, .about__content, .coverage__content'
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
      var tipoSel = form.querySelector('#tipo');
      var tipo = tipoSel ? tipoSel.options[tipoSel.selectedIndex].textContent.trim() : val('tipo');
      var lines = [
        t('wa_title', '*Nueva solicitud de cotización — aprefrigerados.com*'),
        '',
        t('wa_name', 'Nombre') + ': ' + val('nombre'),
        t('wa_phone', 'Teléfono') + ': ' + val('telefono'),
        val('email') ? t('wa_email', 'Correo') + ': ' + val('email') : '',
        t('wa_type', 'Tipo de carga') + ': ' + tipo,
        val('ruta') ? t('wa_route', 'Ruta/Destino') + ': ' + val('ruta') : '',
        val('mensaje') ? t('wa_details', 'Detalles') + ': ' + val('mensaje') : ''
      ].filter(Boolean);

      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });

    // Quitar el estado inválido al escribir
    form.querySelectorAll('[required]').forEach(function (field) {
      field.addEventListener('input', function () { field.classList.remove('invalid'); });
    });
  }

  /* ---- Reaccionar al cambio de idioma ---- */
  document.addEventListener('langchange', function () {
    updateWaFloat();
    if (navToggle && nav) {
      var open = nav.classList.contains('is-open');
      navToggle.setAttribute('aria-label', open ? t('nav_close', 'Cerrar menú') : t('nav_open', 'Abrir menú'));
    }
  });
})();
