/* =========================================================
   Tu Negocio Digital Bolivia – Lógica del sitio y cotizador
   ---------------------------------------------------------
   ► EDITA AQUÍ tus precios: cada función tiene min y max (en Bs).
   ► El total que ve el cliente es siempre un RANGO referencial,
     para que puedas negociar libremente por WhatsApp.
   ========================================================= */
   (function () {
    'use strict';
  
    /* ---------- CONFIGURACIÓN ---------- */
    var CONFIG = {
      phone: '59162786728',                // WhatsApp (código de país + número, sin + ni espacios)
      brand: 'Tu Negocio Digital Bolivia',
      currency: 'Bs',
      round: 50                            // redondeo del rango (Bs)
    };
  
    /* ---------- CATÁLOGO DE SISTEMAS Y PRECIOS (valores de ejemplo, ajústalos) ---------- */
    var COMMON_USERS = { id: 'roles', label: 'Usuarios y permisos por rol', desc: 'Cada persona ve y hace solo lo que le corresponde.', min: 250, max: 500 };
  
    var CATALOG = {
      inventario: {
        name: 'Control de Inventarios', icon: '📦',
        base: { min: 1200, max: 2000, includes: [
          'Registro de productos con categorías y precios',
          'Entradas y salidas de mercadería',
          'Consulta de existencias en tiempo real',
          'Panel de inicio con resumen'
        ] },
        features: [
          { id: 'stockmin', label: 'Alertas de stock mínimo', desc: 'Te avisa cuándo reponer antes de quedarte sin producto.', min: 150, max: 300 },
          { id: 'barras', label: 'Códigos de barras y etiquetas', desc: 'Lectura con escáner e impresión de etiquetas.', min: 200, max: 400 },
          { id: 'kardex', label: 'Kardex y movimientos detallados', desc: 'Historial completo de cada producto.', min: 200, max: 400 },
          { id: 'almacenes', label: 'Varios almacenes o sucursales', desc: 'Controla el stock de cada lugar y transfiere entre ellos.', min: 400, max: 800 },
          { id: 'lotes', label: 'Lotes y fechas de vencimiento', desc: 'Ideal para productos perecederos.', min: 250, max: 500 },
          { id: 'import', label: 'Importación desde Excel', desc: 'Carga tus productos actuales de una sola vez.', min: 150, max: 300 },
          { id: 'reportes', label: 'Reportes con exportación a Excel/PDF', desc: 'Valorización, rotación, productos más vendidos.', min: 200, max: 400 },
          COMMON_USERS
        ]
      },
      ventas: {
        name: 'Sistema de Ventas', icon: '💰',
        base: { min: 1500, max: 2500, includes: [
          'Registro rápido de ventas con búsqueda de productos',
          'Catálogo de productos y precios',
          'Historial de ventas',
          'Panel de inicio con resumen del día'
        ] },
        features: [
          { id: 'factura', label: 'Facturación electrónica (SIN)', desc: 'Emisión de facturas según la normativa vigente.', min: 600, max: 1200 },
          { id: 'tickets', label: 'Impresión de tickets y comprobantes', desc: 'Compatible con impresoras térmicas comunes.', min: 150, max: 300 },
          { id: 'clientes', label: 'Clientes y cuentas por cobrar', desc: 'Ventas a crédito, deudas y pagos parciales.', min: 300, max: 600 },
          { id: 'proformas', label: 'Proformas y cotizaciones', desc: 'Genera presupuestos y conviértelos en venta.', min: 200, max: 400 },
          { id: 'caja', label: 'Apertura y cierre de caja', desc: 'Arqueo diario por turno o por usuario.', min: 200, max: 400 },
          { id: 'descuentos', label: 'Descuentos y promociones', desc: 'Por producto, por monto o por cliente.', min: 150, max: 300 },
          { id: 'inventario', label: 'Control de inventario integrado', desc: 'Cada venta descuenta el stock automáticamente.', min: 400, max: 800 },
          { id: 'reportes', label: 'Reportes de ventas y utilidades', desc: 'Cuánto vendes y cuánto ganas, por día, mes o producto.', min: 250, max: 500 },
          { id: 'sucursales', label: 'Varias sucursales', desc: 'Consolida las ventas de todos tus locales.', min: 500, max: 1000 },
          COMMON_USERS
        ]
      },
      compras: {
        name: 'Gestión de Compras', icon: '📋',
        base: { min: 1200, max: 2000, includes: [
          'Registro de proveedores',
          'Órdenes de compra',
          'Historial de compras',
          'Panel de inicio con resumen'
        ] },
        features: [
          { id: 'porpagar', label: 'Cuentas por pagar', desc: 'Control de deudas con proveedores y fechas de pago.', min: 300, max: 600 },
          { id: 'recepcion', label: 'Recepción de mercadería con inventario', desc: 'Lo que compras entra al stock automáticamente.', min: 400, max: 800 },
          { id: 'comparador', label: 'Comparador de precios por proveedor', desc: 'Compara y elige la mejor opción.', min: 200, max: 400 },
          { id: 'reposicion', label: 'Sugerencias de reposición', desc: 'Te propone qué comprar según tu stock.', min: 250, max: 500 },
          { id: 'aprobacion', label: 'Aprobación de órdenes', desc: 'Un responsable autoriza antes de comprar.', min: 200, max: 400 },
          { id: 'adjuntos', label: 'Adjuntar facturas y documentos', desc: 'Respaldo digital de cada compra.', min: 150, max: 300 },
          { id: 'reportes', label: 'Reportes de compras', desc: 'Gastos por proveedor, período y categoría.', min: 200, max: 400 },
          COMMON_USERS
        ]
      },
      farmacia: {
        name: 'Sistema para Farmacias', icon: '💊',
        base: { min: 2000, max: 3500, includes: [
          'Catálogo de medicamentos y productos',
          'Ventas rápidas en mostrador',
          'Control de existencias',
          'Panel de inicio con resumen'
        ] },
        features: [
          { id: 'lotes', label: 'Control de lotes y vencimientos', desc: 'Sabe qué lote vendes y cuándo vence.', min: 400, max: 800 },
          { id: 'alertavenc', label: 'Alertas de productos por vencer', desc: 'Avisos anticipados para rotar o devolver.', min: 200, max: 400 },
          { id: 'principio', label: 'Búsqueda por principio activo y laboratorio', desc: 'Encuentra alternativas y genéricos al instante.', min: 200, max: 400 },
          { id: 'recetas', label: 'Control de recetas y medicamentos controlados', desc: 'Registro ordenado de dispensación.', min: 300, max: 600 },
          { id: 'factura', label: 'Facturación electrónica (SIN)', desc: 'Emisión de facturas según la normativa vigente.', min: 600, max: 1200 },
          { id: 'proveedores', label: 'Proveedores y compras', desc: 'Pedidos y cuentas por pagar a laboratorios y distribuidoras.', min: 400, max: 800 },
          { id: 'clientes', label: 'Clientes frecuentes y fidelización', desc: 'Historial y beneficios para quienes más compran.', min: 250, max: 500 },
          { id: 'sucursales', label: 'Varias sucursales', desc: 'Consolida inventario y ventas de todas tus farmacias.', min: 500, max: 1000 },
          { id: 'reportes', label: 'Reportes de ventas y utilidades', desc: 'Lo más vendido, márgenes y rotación.', min: 250, max: 500 },
          COMMON_USERS
        ]
      },
      gimnasio: {
        name: 'Sistema para Gimnasios', icon: '🏋️',
        base: { min: 1500, max: 2500, includes: [
          'Registro de socios con ficha personal',
          'Planes y membresías',
          'Control de pagos y vencimientos',
          'Panel de inicio con resumen'
        ] },
        features: [
          { id: 'qr', label: 'Control de asistencia con código QR', desc: 'Tus socios registran su ingreso en segundos.', min: 300, max: 600 },
          { id: 'recordatorios', label: 'Recordatorios de renovación', desc: 'Mensajes listos para avisar a quien está por vencer.', min: 250, max: 500 },
          { id: 'deudas', label: 'Pagos parciales y deudas', desc: 'Control de saldos pendientes por socio.', min: 250, max: 500 },
          { id: 'rutinas', label: 'Rutinas y seguimiento de medidas', desc: 'Progreso físico de cada socio.', min: 300, max: 600 },
          { id: 'clases', label: 'Clases, horarios y cupos', desc: 'Organiza clases grupales y reservas.', min: 300, max: 600 },
          { id: 'tienda', label: 'Venta de productos y suplementos', desc: 'Caja e inventario de tu tienda interna.', min: 300, max: 600 },
          { id: 'entrenadores', label: 'Entrenadores y comisiones', desc: 'Asignación de socios y cálculo de pagos.', min: 300, max: 600 },
          { id: 'reportes', label: 'Reportes de ingresos y retención', desc: 'Altas, bajas y cuánto facturas.', min: 250, max: 500 },
          COMMON_USERS
        ]
      },
      peluqueria: {
        name: 'Sistema para Peluquerías', icon: '✂️',
        base: { min: 1500, max: 2500, includes: [
          'Registro de clientes con historial',
          'Catálogo de servicios y precios',
          'Registro de atenciones y pagos',
          'Panel de inicio con resumen'
        ] },
        features: [
          { id: 'agenda', label: 'Agenda de citas', desc: 'Calendario por estilista, sin cruces de horario.', min: 350, max: 700 },
          { id: 'recordatorios', label: 'Recordatorios de citas', desc: 'Mensajes listos para confirmar con tus clientes.', min: 250, max: 500 },
          { id: 'comisiones', label: 'Comisiones por estilista', desc: 'Cálculo automático de lo que gana cada uno.', min: 300, max: 600 },
          { id: 'combos', label: 'Paquetes, combos y promociones', desc: 'Armas ofertas y las aplicas fácil.', min: 150, max: 300 },
          { id: 'fichas', label: 'Fichas técnicas del cliente', desc: 'Fórmulas de color, preferencias y fotos.', min: 200, max: 400 },
          { id: 'productos', label: 'Venta de productos con inventario', desc: 'Control de shampoo, tintes y más.', min: 300, max: 600 },
          { id: 'caja', label: 'Caja y cierre diario', desc: 'Ingresos del día por forma de pago.', min: 200, max: 400 },
          { id: 'sucursales', label: 'Varias sucursales', desc: 'Todos tus locales en un solo sistema.', min: 500, max: 1000 },
          { id: 'reportes', label: 'Reportes de ingresos y servicios', desc: 'Qué servicios rinden más.', min: 250, max: 500 },
          COMMON_USERS
        ]
      },
      medida: {
        name: 'Sistema 100% a medida', icon: '🧩',
        custom: true,
        base: { min: 2500, max: 5000, includes: [
          'Reunión de análisis de tu negocio',
          'Diseño del sistema según tus procesos',
          'Panel de inicio y usuarios básicos'
        ] },
        features: [
          { id: 'clientes', label: 'Gestión de clientes', desc: 'Fichas, historial y seguimiento.', min: 250, max: 500 },
          { id: 'inventario', label: 'Control de inventario', desc: 'Existencias, entradas y salidas.', min: 400, max: 800 },
          { id: 'ventas', label: 'Ventas y cobros', desc: 'Registro de ventas, pagos y caja.', min: 500, max: 1000 },
          { id: 'compras', label: 'Compras y proveedores', desc: 'Órdenes de compra y cuentas por pagar.', min: 400, max: 800 },
          { id: 'factura', label: 'Facturación electrónica (SIN)', desc: 'Emisión de facturas según la normativa vigente.', min: 600, max: 1200 },
          { id: 'reportes', label: 'Reportes personalizados', desc: 'Los informes que tú necesitas ver.', min: 300, max: 700 },
          { id: 'integra', label: 'Integración con Excel u otros sistemas', desc: 'Importar o conectar información existente.', min: 300, max: 800 },
          { id: 'tienda', label: 'Catálogo o tienda en línea', desc: 'Tus productos visibles en internet.', min: 800, max: 2000 },
          { id: 'app', label: 'Aplicación móvil', desc: 'Tu sistema en el celular de tu equipo.', min: 1500, max: 3500 },
          COMMON_USERS
        ]
      }
    };
  
    var EXTRAS = [
      { id: 'x_web', label: 'Acceso desde celular, tablet y PC', desc: 'Entra a tu sistema desde cualquier lugar con internet.', min: 200, max: 400 },
      { id: 'x_backup', label: 'Respaldo automático de tu información', desc: 'Copias de seguridad para que nunca pierdas tus datos.', min: 150, max: 300 },
      { id: 'x_migra', label: 'Migración de tus datos actuales', desc: 'Pasamos tu información de Excel u otro sistema.', min: 200, max: 600 },
      { id: 'x_marca', label: 'Personalización con tu logo y colores', desc: 'El sistema se ve como tu marca.', min: 100, max: 250 }
    ];
  
    /* ---------- UTILIDADES ---------- */
    function $(sel, ctx) { return (ctx || document).querySelector(sel); }
    function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  
    function el(tag, props, children) {
      var node = document.createElement(tag);
      var k;
      props = props || {};
      for (k in props) {
        if (!Object.prototype.hasOwnProperty.call(props, k)) continue;
        if (k === 'class') node.className = props[k];
        else if (k === 'text') node.textContent = props[k];
        else node.setAttribute(k, props[k]);
      }
      (children || []).forEach(function (c) { if (c) node.appendChild(c); });
      return node;
    }
  
    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function money(n) { return CONFIG.currency + ' ' + fmt(n); }
    function waLink(text) { return 'https://wa.me/' + CONFIG.phone + '?text=' + encodeURIComponent(text); }
  
    /* ---------- ESTADO ---------- */
    var state = { system: null, selected: {} };
  
    /* ---------- ELEMENTOS ---------- */
    var form = $('#quoteForm');
    var systemOptions = $('#systemOptions');
    var featuresWrap = $('#featuresWrap');
    var featuresEmpty = $('#featuresEmpty');
    var baseList = $('#baseList');
    var featureList = $('#featureList');
    var extraList = $('#extraList');
    var sumSystem = $('#sumSystem');
    var sumRange = $('#sumRange');
    var sumList = $('#sumList');
    var sqRange = $('#sqRange');
    var waSend = $('#waSend');
    var waSendBar = $('#waSendBar');
    var formError = $('#formError');
    var fName = $('#fName');
    var fBusiness = $('#fBusiness');
    var fCity = $('#fCity');
    var fTime = $('#fTime');
    var fDetails = $('#fDetails');
    var detailsLabel = $('#detailsLabel');
    var detailsHint = $('#detailsHint');
  
    /* ---------- RENDER DEL PASO 1 ---------- */
    function renderSystems() {
      Object.keys(CATALOG).forEach(function (key) {
        var s = CATALOG[key];
        var input = el('input', { type: 'radio', name: 'sistema', value: key, id: 'sys_' + key });
        var body = el('span', { class: 'system-body' }, [
          el('span', { class: 'system-ico', 'aria-hidden': 'true', text: s.icon }),
          el('span', { class: 'system-name', text: s.name })
        ]);
        var label = el('label', { class: 'system-card', for: 'sys_' + key }, [input, body]);
        systemOptions.appendChild(label);
        input.addEventListener('change', function () { selectSystem(key, true); });
      });
    }
  
    /* ---------- RENDER DE FUNCIONES (PASO 2) ---------- */
    function featureNode(f) {
      var input = el('input', { type: 'checkbox', value: f.id, id: 'f_' + f.id });
      if (state.selected[f.id]) input.checked = true;
      var body = el('span', { class: 'feature-body' }, [
        el('span', { class: 'box', 'aria-hidden': 'true' }),
        el('span', { class: 'feature-text' }, [
          el('strong', { text: f.label }),
          el('span', { text: f.desc })
        ])
      ]);
      input.addEventListener('change', function () {
        if (input.checked) state.selected[f.id] = true; else delete state.selected[f.id];
        update();
      });
      return el('label', { class: 'feature', for: 'f_' + f.id }, [input, body]);
    }
  
    function renderFeatures() {
      var sys = state.system ? CATALOG[state.system] : null;
      baseList.innerHTML = '';
      featureList.innerHTML = '';
      extraList.innerHTML = '';
  
      if (!sys) {
        featuresWrap.hidden = true;
        featuresEmpty.hidden = false;
        return;
      }
      featuresEmpty.hidden = true;
      featuresWrap.hidden = false;
  
      sys.base.includes.forEach(function (t) { baseList.appendChild(el('li', { text: t })); });
      sys.features.forEach(function (f) { featureList.appendChild(featureNode(f)); });
      EXTRAS.forEach(function (f) { extraList.appendChild(featureNode(f)); });
    }
  
    /* ---------- SELECCIÓN DE SISTEMA ---------- */
    function selectSystem(key, scrollOnMobile) {
      if (!CATALOG[key]) return;
      var changed = state.system !== key;
      state.system = key;
  
      if (changed) {
        // conserva solo los extras comunes al cambiar de sistema
        Object.keys(state.selected).forEach(function (id) { if (id.indexOf('x_') !== 0) delete state.selected[id]; });
      }
  
      var radio = $('#sys_' + key);
      if (radio) radio.checked = true;
  
      // Texto del campo de detalles según el tipo
      if (CATALOG[key].custom) {
        detailsLabel.innerHTML = 'Cuéntanos qué quieres manejar en tu negocio <span class="opt" style="color:#C62828">(obligatorio)</span>';
        fDetails.placeholder = 'Ej: Tengo un taller mecánico. Quiero registrar vehículos, órdenes de trabajo, repuestos y avisar a los clientes cuando su auto esté listo.';
        detailsHint.textContent = 'Explícalo con tus palabras. Mientras más nos cuentes, mejor podremos orientarte. No importa si tu rubro no es común.';
        detailsHint.className = 'hint required';
      } else {
        detailsLabel.innerHTML = '¿Algo más que quieras contarnos? <span class="opt">(opcional)</span>';
        fDetails.placeholder = 'Ej: Tengo 2 sucursales y hoy llevo todo en cuadernos y Excel. Me gustaría ver mis ganancias por día.';
        detailsHint.textContent = 'Puedes escribir libremente, aunque algo que necesites no esté en la lista.';
        detailsHint.className = 'hint';
      }
  
      renderFeatures();
      clearError();
      update();
  
      if (scrollOnMobile && changed && window.innerWidth < 960) {
        var step2 = $('#step2');
        if (step2 && step2.scrollIntoView) {
          setTimeout(function () { step2.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
        }
      }
    }
  
    /* ---------- CÁLCULO ---------- */
    function selectedFeatures() {
      var list = [];
      var sys = state.system ? CATALOG[state.system] : null;
      if (!sys) return list;
      sys.features.concat(EXTRAS).forEach(function (f) { if (state.selected[f.id]) list.push(f); });
      return list;
    }
  
    function computeRange() {
      var sys = state.system ? CATALOG[state.system] : null;
      if (!sys) return null;
      var min = sys.base.min, max = sys.base.max;
      selectedFeatures().forEach(function (f) { min += f.min; max += f.max; });
      var r = CONFIG.round;
      return { min: Math.floor(min / r) * r, max: Math.ceil(max / r) * r };
    }
  
    /* ---------- MENSAJE DE WHATSAPP ---------- */
    function buildMessage() {
      var sys = CATALOG[state.system];
      var range = computeRange();
      var feats = selectedFeatures();
      var name = fName.value.trim();
      var business = fBusiness.value.trim();
      var details = fDetails.value.trim();
      var lines = [];
  
      lines.push('Hola, ' + CONFIG.brand + '! 👋');
      lines.push('Vi su sitio web y quisiera cotizar un sistema para mi negocio.');
      lines.push('');
      if (name) lines.push('*Nombre:* ' + name);
      if (business) lines.push('*Negocio:* ' + business);
      lines.push('*Ubicación:* ' + fCity.value);
      lines.push('*Sistema que necesito:* ' + sys.name);
      lines.push('*Plazo:* ' + fTime.value);
      lines.push('');
      lines.push('*Funciones que me interesan:*');
      if (feats.length) {
        feats.forEach(function (f) { lines.push('• ' + f.label); });
      } else {
        lines.push('• Solo la versión base (incluye: ' + sys.base.includes.slice(0, 3).join(', ').toLowerCase() + ')');
      }
      if (details) {
        lines.push('');
        lines.push('*Sobre mi negocio:*');
        lines.push(details);
      }
      lines.push('');
      lines.push('*Rango referencial del cotizador:* ' + money(range.min) + ' – ' + money(range.max));
      lines.push('Entiendo que es un monto aproximado y que el precio final lo podemos conversar según mis necesidades.');
      lines.push('');
      lines.push('Quedo atento a su respuesta. ¡Gracias!');
      return lines.join('\n');
    }
  
    /* ---------- ACTUALIZAR INTERFAZ ---------- */
    function update() {
      var sys = state.system ? CATALOG[state.system] : null;
      var range = computeRange();
      var feats = selectedFeatures();
  
      sumList.innerHTML = '';
  
      if (!sys) {
        sumSystem.textContent = 'Aún no eliges un sistema';
        sumRange.textContent = '—';
        sqRange.textContent = '—';
        sumList.appendChild(el('li', { class: 'muted', text: 'Elige un sistema y marca las funciones que te interesan para ver tu rango.' }));
        var generic = waLink('Hola, ' + CONFIG.brand + '! Vi su sitio web y quisiera más información sobre sus sistemas.');
        waSend.href = generic;
        waSendBar.href = generic;
        return;
      }
  
      sumSystem.textContent = sys.name;
      var txt = money(range.min) + ' – ' + money(range.max);
      sumRange.textContent = txt;
      sqRange.textContent = txt;
  
      sumList.appendChild(el('li', { text: 'Versión base del sistema' }));
      if (feats.length === 0) {
        sumList.appendChild(el('li', { class: 'muted', text: 'Aún no marcas funciones opcionales.' }));
      } else {
        feats.forEach(function (f) { sumList.appendChild(el('li', { text: f.label })); });
      }
  
      var link = waLink(buildMessage());
      waSend.href = link;
      waSendBar.href = link;
    }
  
    /* ---------- VALIDACIÓN ---------- */
    function showError(msg, focusEl) {
      formError.textContent = msg;
      formError.hidden = false;
      if (focusEl) {
        var target = $('#step1');
        if (focusEl.scrollIntoView) focusEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (focusEl.focus && focusEl !== target) { try { focusEl.focus({ preventScroll: true }); } catch (e) { focusEl.focus(); } }
      }
    }
    function clearError() {
      formError.hidden = true;
      formError.textContent = '';
      var f = fDetails.parentNode;
      if (f) f.classList.remove('invalid');
    }
  
    function guardClick(e) {
      if (!state.system) {
        e.preventDefault();
        showError('Primero elige el tipo de sistema que necesitas (paso 1).', $('#step1'));
        return;
      }
      if (CATALOG[state.system].custom && fDetails.value.trim().length < 10) {
        e.preventDefault();
        fDetails.parentNode.classList.add('invalid');
        showError('Cuéntanos brevemente qué quieres manejar en tu negocio (paso 3).', fDetails);
        return;
      }
      // Refresca el enlace con los últimos datos antes de abrir WhatsApp
      update();
      clearError();
    }
  
    /* ---------- EVENTOS DEL FORMULARIO ---------- */
    [fName, fBusiness, fCity, fTime, fDetails].forEach(function (input) {
      input.addEventListener('input', function () {
        if (input === fDetails) fDetails.parentNode.classList.remove('invalid');
        if (state.system) update();
      });
      input.addEventListener('change', function () { if (state.system) update(); });
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    waSend.addEventListener('click', guardClick);
    waSendBar.addEventListener('click', guardClick);
  
    /* Enlaces "Cotizar este sistema" de las tarjetas */
    $all('[data-system]').forEach(function (a) {
      a.addEventListener('click', function () { selectSystem(a.getAttribute('data-system'), false); });
    });
  
    /* Enlaces generales de WhatsApp */
    var generalMsg = 'Hola, ' + CONFIG.brand + '! Vi su sitio web y quisiera más información sobre sus sistemas a la medida.';
    var waContact = $('#waContact');
    var waFloat = $('#waFloat');
    if (waContact) waContact.href = waLink(generalMsg);
    if (waFloat) waFloat.href = waLink(generalMsg);
  
    /* ---------- MENÚ MÓVIL ---------- */
    var nav = $('#nav');
    var toggle = $('.nav-toggle');
    function closeNav() {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
    }
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    $all('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.keyCode === 27) closeNav(); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 960) closeNav(); });
  
    /* ---------- ENCABEZADO CON SOMBRA AL DESPLAZAR ---------- */
    var header = $('.site-header');
    function onScroll() { header.classList.toggle('scrolled', window.pageYOffset > 8); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  
    /* ---------- OBSERVADORES (animaciones, menú activo, barra del cotizador) ---------- */
    var reveals = $all('.reveal');
    var sticky = $('#stickyQuote');
  
    if ('IntersectionObserver' in window) {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (r) { revealObs.observe(r); });
  
      // Enlace de menú activo
      var links = {};
      $all('.nav a[href^="#"]:not(.nav-cta)').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
      var navObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var a = links[en.target.id];
          if (!a) return;
          if (en.isIntersecting) {
            Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
            a.classList.add('active');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) navObs.observe(s); });
  
      // Barra inferior visible solo mientras se usa el cotizador
      var quoteSection = $('#cotizador');
      var quoteObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          document.body.classList.toggle('quote-in-view', en.isIntersecting);
          if (sticky) sticky.setAttribute('aria-hidden', en.isIntersecting ? 'false' : 'true');
          if (waSendBar) waSendBar.tabIndex = en.isIntersecting ? 0 : -1;
        });
      }, { threshold: 0.08 });
      if (quoteSection) quoteObs.observe(quoteSection);
    } else {
      reveals.forEach(function (r) { r.classList.add('in'); });
    }
  
    /* ---------- INICIO ---------- */
    var yearEl = $('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  
    renderSystems();
    renderFeatures();
    update();
  })();