/* =========================================================
   AP Transportes Refrigerados — Bilingüe (ES / EN)
   Cambia el contenido con atributos data-i18n y recuerda
   la preferencia. Para editar textos, modifica el objeto T.
   ========================================================= */
(function () {
  'use strict';

  var T = {
    es: {
      meta_title: 'AP Transportes Refrigerados | Cadena de frío nacional y a EE.UU.',
      meta_desc: 'Transporte refrigerado con cadena de frío garantizada. Cobertura nacional y transfer a Estados Unidos, monitoreo GPS y de temperatura en tiempo real, botón de pánico y paro de emergencia. Cotiza tu carga hoy.',
      skip: 'Saltar al contenido',
      lang_aria: 'Cambiar idioma',

      nav_serv: 'Servicios', nav_seg: 'Seguridad', nav_cob: 'Cobertura',
      nav_nos: 'Nosotros', nav_flota: 'Flota', nav_con: 'Contacto', nav_cta: 'Cotizar carga',

      hero_eyebrow: 'Cadena de frío garantizada · Nacional y EE.UU.',
      hero_title: 'Transporte <span class="text-gradient">refrigerado</span> confiable, seguro y monitoreado',
      hero_subtitle: 'Movemos tu carga a temperatura controlada con monitoreo GPS y de temperatura en tiempo real. Cobertura en todo el país y transfer a Estados Unidos, con botón de pánico y paro de emergencia en cada unidad.',
      hero_cta1: 'Solicitar cotización', hero_cta2: 'Ver servicios',
      hero_badge1: 'Temperatura -20°C a +8°C', hero_badge2: 'Rastreo 24/7', hero_badge3: 'Unidades certificadas',

      serv_eyebrow: 'Lo que hacemos',
      serv_title: 'Soluciones logísticas en frío, de punta a punta',
      serv_lead: 'Cubrimos toda la cadena de frío con unidades modernas, personal capacitado y tecnología de monitoreo para que tu producto llegue en óptimas condiciones.',
      serv1_t: 'Transporte refrigerado',
      serv1_d: 'Carga a temperatura controlada para congelados y refrigerados. Mantenemos la cadena de frío desde el origen hasta la entrega, con registro de temperatura.',
      serv2_t: 'Cobertura nacional',
      serv2_d: 'Rutas a todo el país con programación flexible. Consolidado o carga completa, entregas locales y de larga distancia con seguimiento constante.',
      serv3_t: 'Monitoreo GPS y de temperatura',
      serv3_d: 'Rastreo en tiempo real de ubicación y temperatura las 24 horas. Alertas automáticas y reportes para que tengas visibilidad total de tu carga.',
      serv4_t: 'Logística para alimentos y farma',
      serv4_d: 'Especialistas en perecederos: lácteos, cárnicos, mariscos, frutas, verduras y productos farmacéuticos con requisitos estrictos de temperatura.',
      serv5_t: 'Transfer a Estados Unidos',
      serv5_d: 'Servicio de transfer transfronterizo hacia EE.UU. con manejo en la frontera, cuidando la cadena de frío y los tiempos de cruce de tu mercancía.',
      serv6_t: 'Botón de pánico y paro de emergencia',
      serv6_d: 'Seguridad para tu carga y operadores: botón de pánico y paro de motor a distancia ante cualquier emergencia o intento de robo, con respuesta inmediata.',

      seg_eyebrow: 'Tu carga protegida',
      seg_title: 'Seguridad activa en cada viaje',
      seg_lead: 'Combinamos tecnología y protocolos para reducir riesgos y proteger tanto tu carga como a nuestros operadores durante todo el trayecto.',
      seg1_t: 'Botón de pánico',
      seg1_d: 'El operador activa una alerta que notifica de inmediato ante cualquier situación de riesgo.',
      seg2_t: 'Paro de emergencia a distancia',
      seg2_d: 'Posibilidad de detener el motor de forma remota ante un intento de robo o desvío de ruta.',
      seg3_t: 'Rastreo GPS 24/7',
      seg3_d: 'Ubicación y temperatura en tiempo real durante todo el trayecto de tu mercancía.',

      cob_eyebrow: 'Dónde operamos',
      cob_title: 'De cualquier punto del país a EE.UU.',
      cob_lead: 'Diseñamos la ruta más eficiente para tu carga refrigerada, con cobertura nacional y servicio de transfer transfronterizo hacia Estados Unidos.',
      cob1_t: 'Nacional', cob1_d: 'Entregas locales, foráneas y de larga distancia en todo el territorio.',
      cob2_t: 'Frontera', cob2_d: 'Transfer y coordinación en cruces fronterizos cuidando la cadena de frío.',
      cob3_t: 'Estados Unidos', cob3_d: 'Enlace con operadores para entregas del otro lado de la frontera.',
      cob4_t: 'Rutas dedicadas', cob4_d: 'Programación fija o bajo demanda según tus necesidades logísticas.',
      map_us: 'EE.UU.', map_origin: 'Origen',

      proc_eyebrow: 'Cómo trabajamos',
      proc_title: 'Un proceso simple y transparente',
      proc1_t: 'Cotización', proc1_d: 'Cuéntanos qué, cuánto y a dónde. Te damos una propuesta clara en poco tiempo.',
      proc2_t: 'Programación', proc2_d: 'Asignamos la unidad adecuada, temperatura y ruta óptima para tu carga.',
      proc3_t: 'Monitoreo', proc3_d: 'Seguimiento GPS y de temperatura en tiempo real durante todo el trayecto.',
      proc4_t: 'Entrega', proc4_d: 'Tu producto llega en condiciones óptimas, con evidencia y confirmación.',

      nos_eyebrow: 'Quiénes somos',
      nos_title: 'Especialistas en cadena de frío',
      nos_lead: 'En AP Transportes Refrigerados llevamos años moviendo productos que no admiten errores. Combinamos unidades bien mantenidas, operadores capacitados y tecnología de monitoreo para entregar con la temperatura, seguridad y puntualidad que tu negocio necesita.',
      nos_li1: 'Unidades con termógrafo y control de temperatura',
      nos_li2: 'Operadores capacitados en manejo de cadena de frío',
      nos_li3: 'Centro de monitoreo y respuesta ante emergencias',
      nos_li4: 'Atención personalizada para cada cliente',
      val1_t: 'Confiabilidad', val1_d: 'Cumplimos lo que prometemos, cada entrega.',
      val2_t: 'Puntualidad', val2_d: 'Tiempos de entrega que puedes planear.',
      val3_t: 'Calidad', val3_d: 'Cuidamos tu producto como si fuera nuestro.',

      fleet_eyebrow: 'Nuestra flota',
      fleet_title: 'Unidades modernas y bien equipadas',
      fleet_lead: 'Tractocamiones y cajas refrigeradas de 53 pies con equipo de frío, listas para carga nacional y cruce a Estados Unidos.',

      con_eyebrow: 'Hablemos',
      con_title: 'Cotiza tu carga refrigerada',
      con_lead: 'Déjanos los datos de tu envío y un asesor te contactará. También puedes escribirnos directo por WhatsApp o llamarnos.',
      con_phone_l: 'Teléfono', con_email_l: 'Correo', con_loc_l: 'Ubicación',
      con_loc_v: 'México · Cobertura nacional',
      form_nombre: 'Nombre', ph_nombre: 'Tu nombre',
      form_tel: 'Teléfono', ph_tel: '10 dígitos',
      form_email: 'Correo', ph_email: 'tu@correo.com',
      form_tipo: 'Tipo de carga',
      opt_cong: 'Congelados', opt_ref: 'Refrigerados', opt_ali: 'Alimentos perecederos', opt_far: 'Farmacéutico', opt_otro: 'Otro',
      form_ruta: 'Ruta / Destino', ph_ruta: 'Origen → Destino',
      form_msg: 'Detalles del envío', ph_msg: 'Peso aproximado, temperatura requerida, fechas...',
      form_submit: 'Enviar por WhatsApp',
      form_note: 'Al enviar se abrirá WhatsApp con tu solicitud lista para mandar.',

      foot_brand: 'Transporte refrigerado con cadena de frío garantizada. Cobertura nacional y transfer a Estados Unidos.',
      foot_serv_h: 'Servicios', foot_serv1: 'Transporte refrigerado', foot_serv2: 'Monitoreo GPS', foot_serv3: 'Transfer a EE.UU.', foot_serv4: 'Seguridad',
      foot_emp_h: 'Empresa', foot_emp1: 'Nosotros', foot_emp2: 'Cobertura', foot_emp3: 'Contacto',
      foot_con_h: 'Contacto',
      foot_rights: 'Todos los derechos reservados.',

      wa_aria: 'Escríbenos por WhatsApp',
      wa_greeting: 'Hola AP Transportes Refrigerados, me gustaría cotizar un envío.',
      wa_title: '*Nueva solicitud de cotización — aprefrigerados.com*',
      wa_name: 'Nombre', wa_phone: 'Teléfono', wa_email: 'Correo',
      wa_type: 'Tipo de carga', wa_route: 'Ruta/Destino', wa_details: 'Detalles',
      nav_open: 'Abrir menú', nav_close: 'Cerrar menú'
    },

    en: {
      meta_title: 'AP Transportes Refrigerados | Nationwide & USA cold-chain transport',
      meta_desc: 'Refrigerated transport with a guaranteed cold chain. Nationwide coverage and transfer to the United States, real-time GPS and temperature monitoring, panic button and emergency engine stop. Get a quote today.',
      skip: 'Skip to content',
      lang_aria: 'Change language',

      nav_serv: 'Services', nav_seg: 'Security', nav_cob: 'Coverage',
      nav_nos: 'About us', nav_flota: 'Fleet', nav_con: 'Contact', nav_cta: 'Get a quote',

      hero_eyebrow: 'Guaranteed cold chain · Nationwide & USA',
      hero_title: 'Reliable, secure and monitored <span class="text-gradient">refrigerated</span> transport',
      hero_subtitle: 'We move your cargo at controlled temperature with real-time GPS and temperature monitoring. Nationwide coverage and transfer to the United States, with a panic button and emergency engine stop in every unit.',
      hero_cta1: 'Request a quote', hero_cta2: 'View services',
      hero_badge1: 'Temperature -20°C to +8°C', hero_badge2: '24/7 tracking', hero_badge3: 'Certified units',

      serv_eyebrow: 'What we do',
      serv_title: 'End-to-end cold logistics solutions',
      serv_lead: 'We cover the entire cold chain with modern units, trained staff and monitoring technology so your product arrives in optimal condition.',
      serv1_t: 'Refrigerated transport',
      serv1_d: 'Temperature-controlled cargo for frozen and chilled goods. We keep the cold chain from origin to delivery, with temperature logging.',
      serv2_t: 'Nationwide coverage',
      serv2_d: 'Routes across the country with flexible scheduling. LTL or full truckload, local and long-distance deliveries with constant tracking.',
      serv3_t: 'GPS & temperature monitoring',
      serv3_d: 'Real-time location and temperature tracking, 24 hours a day. Automatic alerts and reports so you have full visibility of your cargo.',
      serv4_t: 'Food & pharma logistics',
      serv4_d: 'Specialists in perishables: dairy, meat, seafood, fruits, vegetables and pharmaceutical products with strict temperature requirements.',
      serv5_t: 'Transfer to the United States',
      serv5_d: 'Cross-border transfer service to the U.S. with handling at the border, protecting the cold chain and your cargo’s crossing times.',
      serv6_t: 'Panic button & emergency stop',
      serv6_d: 'Security for your cargo and drivers: panic button and remote engine stop for any emergency or theft attempt, with immediate response.',

      seg_eyebrow: 'Your cargo protected',
      seg_title: 'Active security on every trip',
      seg_lead: 'We combine technology and protocols to reduce risks and protect both your cargo and our drivers throughout the journey.',
      seg1_t: 'Panic button',
      seg1_d: 'The driver triggers an alert that notifies us immediately in any risky situation.',
      seg2_t: 'Remote emergency stop',
      seg2_d: 'Ability to stop the engine remotely in case of a theft attempt or route deviation.',
      seg3_t: '24/7 GPS tracking',
      seg3_d: 'Real-time location and temperature throughout your cargo’s journey.',

      cob_eyebrow: 'Where we operate',
      cob_title: 'From anywhere in the country to the USA',
      cob_lead: 'We design the most efficient route for your refrigerated cargo, with nationwide coverage and cross-border transfer service to the United States.',
      cob1_t: 'Nationwide', cob1_d: 'Local, out-of-town and long-distance deliveries across the territory.',
      cob2_t: 'Border', cob2_d: 'Transfer and coordination at border crossings while protecting the cold chain.',
      cob3_t: 'United States', cob3_d: 'Connection with carriers for deliveries on the other side of the border.',
      cob4_t: 'Dedicated routes', cob4_d: 'Fixed or on-demand scheduling according to your logistics needs.',
      map_us: 'USA', map_origin: 'Origin',

      proc_eyebrow: 'How we work',
      proc_title: 'A simple, transparent process',
      proc1_t: 'Quote', proc1_d: 'Tell us what, how much and where. We give you a clear proposal quickly.',
      proc2_t: 'Scheduling', proc2_d: 'We assign the right unit, temperature and optimal route for your cargo.',
      proc3_t: 'Monitoring', proc3_d: 'Real-time GPS and temperature tracking throughout the trip.',
      proc4_t: 'Delivery', proc4_d: 'Your product arrives in optimal condition, with proof and confirmation.',

      nos_eyebrow: 'Who we are',
      nos_title: 'Cold chain specialists',
      nos_lead: 'At AP Transportes Refrigerados we have spent years moving products that leave no room for error. We combine well-maintained units, trained drivers and monitoring technology to deliver with the temperature, safety and punctuality your business needs.',
      nos_li1: 'Units with thermograph and temperature control',
      nos_li2: 'Drivers trained in cold-chain handling',
      nos_li3: 'Monitoring center and emergency response',
      nos_li4: 'Personalized attention for every client',
      val1_t: 'Reliability', val1_d: 'We deliver on our promises, every time.',
      val2_t: 'Punctuality', val2_d: 'Delivery times you can plan around.',
      val3_t: 'Quality', val3_d: 'We treat your product as if it were our own.',

      fleet_eyebrow: 'Our fleet',
      fleet_title: 'Modern, well-equipped units',
      fleet_lead: 'Tractor units and 53-foot refrigerated trailers with cooling equipment, ready for domestic freight and crossing into the United States.',

      con_eyebrow: 'Let’s talk',
      con_title: 'Get a quote for your refrigerated cargo',
      con_lead: 'Send us your shipment details and an advisor will contact you. You can also message us directly on WhatsApp or call us.',
      con_phone_l: 'Phone', con_email_l: 'Email', con_loc_l: 'Location',
      con_loc_v: 'Mexico · Nationwide coverage',
      form_nombre: 'Name', ph_nombre: 'Your name',
      form_tel: 'Phone', ph_tel: '10 digits',
      form_email: 'Email', ph_email: 'you@email.com',
      form_tipo: 'Cargo type',
      opt_cong: 'Frozen', opt_ref: 'Chilled', opt_ali: 'Perishable foods', opt_far: 'Pharmaceutical', opt_otro: 'Other',
      form_ruta: 'Route / Destination', ph_ruta: 'Origin → Destination',
      form_msg: 'Shipment details', ph_msg: 'Approx. weight, required temperature, dates...',
      form_submit: 'Send via WhatsApp',
      form_note: 'On submit, WhatsApp will open with your request ready to send.',

      foot_brand: 'Refrigerated transport with a guaranteed cold chain. Nationwide coverage and transfer to the United States.',
      foot_serv_h: 'Services', foot_serv1: 'Refrigerated transport', foot_serv2: 'GPS monitoring', foot_serv3: 'Transfer to USA', foot_serv4: 'Security',
      foot_emp_h: 'Company', foot_emp1: 'About us', foot_emp2: 'Coverage', foot_emp3: 'Contact',
      foot_con_h: 'Contact',
      foot_rights: 'All rights reserved.',

      wa_aria: 'Message us on WhatsApp',
      wa_greeting: 'Hello AP Transportes Refrigerados, I’d like to get a quote for a shipment.',
      wa_title: '*New quote request — aprefrigerados.com*',
      wa_name: 'Name', wa_phone: 'Phone', wa_email: 'Email',
      wa_type: 'Cargo type', wa_route: 'Route/Destination', wa_details: 'Details',
      nav_open: 'Open menu', nav_close: 'Close menu'
    }
  };

  window.APP_I18N = T;
  window.APP_LANG = 'es';

  var switchBtn = document.getElementById('lang-switch');

  function detectLang() {
    try {
      var stored = localStorage.getItem('ap_lang');
      if (stored === 'es' || stored === 'en') return stored;
    } catch (e) {}
    var nav = (navigator.language || navigator.userLanguage || 'es').toLowerCase();
    return nav.indexOf('en') === 0 ? 'en' : 'es';
  }

  function apply(lang) {
    var dict = T[lang];
    if (!dict) return;
    window.APP_LANG = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-html')];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-ph')];
      if (v != null) el.setAttribute('placeholder', v);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });

    if (dict.meta_title) document.title = dict.meta_title;
    var md = document.querySelector('meta[name="description"]');
    if (md && dict.meta_desc) md.setAttribute('content', dict.meta_desc);

    if (switchBtn) {
      switchBtn.querySelectorAll('[data-lang]').forEach(function (s) {
        s.classList.toggle('is-active', s.getAttribute('data-lang') === lang);
      });
    }

    try { localStorage.setItem('ap_lang', lang); } catch (e) {}

    // Avisa a otros scripts (p. ej. main.js actualiza el aria del menú)
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  window.APP_SET_LANG = apply;

  apply(detectLang());

  if (switchBtn) {
    switchBtn.addEventListener('click', function () {
      apply(window.APP_LANG === 'es' ? 'en' : 'es');
    });
  }
})();
