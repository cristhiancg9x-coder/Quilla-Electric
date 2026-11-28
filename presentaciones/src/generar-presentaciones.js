// Genera las presentaciones HTML (A4 horizontal) de Quilla Electric para imprimir a PDF con Edge.
const fs = require('fs'), path = require('path'), QR = require('qrcode');
const ROOT = 'C:/PROYECTOS/QUILLA-ELECTRIC-WEB';
const OUT = path.join(ROOT, 'presentaciones', 'src');
fs.mkdirSync(OUT, { recursive: true });
const IMG = f => 'file:///' + ROOT + '/img/' + f;

const WA_SERV = 'https://wa.me/51902330555?text=' + encodeURIComponent('Hola Quilla Electric, vi su presentación y quiero una cotización.');
const WA_OBRA = 'https://wa.me/51902330555?text=' + encodeURIComponent('Hola Quilla Electric, vi su presentación para constructoras y quiero cotizar una obra.');

const css = `
@page { size: A4 landscape; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { font-family: "Segoe UI", system-ui, Arial, sans-serif; color: #0f172a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.slide { width: 297mm; height: 210mm; position: relative; overflow: hidden; page-break-after: always; break-after: page; padding: 16mm 18mm 14mm; background: #fff; }
.slide:last-child { page-break-after: auto; break-after: auto; }
.navy { background: #0f172a; color: #fff; }
.band { position: absolute; left: 0; right: 0; bottom: 0; height: 9mm; background: #0f172a; color: #cbd5e1; font-size: 9.5pt; display: flex; align-items: center; justify-content: space-between; padding: 0 18mm; }
.band b { color: #f59e0b; }
.navy .band { background: #f59e0b; color: #0f172a; } .navy .band b { color: #0f172a; }
.logo { display: flex; align-items: center; gap: 4mm; }
.logo img { width: 15mm; height: 15mm; }
.logo .n { font-size: 17pt; font-weight: 800; line-height: 1; } .logo .s { font-size: 9pt; color: #b45309; font-weight: 700; letter-spacing: .5pt; text-transform: uppercase; }
.navy .logo .s { color: #f59e0b; }
.logo .mark { flex: 0 0 auto; }
.logo.big { gap: 5mm; } .logo.big .n { font-size: 28pt; } .logo.big .s { font-size: 11pt; }
.kicker { display: inline-block; background: #fef08a; color: #713f12; font-weight: 700; font-size: 10.5pt; padding: 1.6mm 4mm; border-radius: 20mm; }
.navy .kicker { background: #f59e0b; color: #0f172a; }
h1 { font-size: 32pt; line-height: 1.12; font-weight: 800; letter-spacing: -.3pt; }
h2 { font-size: 23pt; line-height: 1.15; font-weight: 800; margin-bottom: 3mm; }
h2 .y { color: #b45309; }
.lead { font-size: 12.5pt; line-height: 1.5; color: #334155; max-width: 230mm; }
.navy .lead { color: #cbd5e1; }
.grid { display: grid; gap: 5mm; }
.g2 { grid-template-columns: 1fr 1fr; } .g3 { grid-template-columns: 1fr 1fr 1fr; } .g4 { grid-template-columns: repeat(4, 1fr); }
.card { border: 0.4mm solid #cbd5e1; border-radius: 4mm; padding: 5mm; background: #f8fafc; }
.card h3 { font-size: 13pt; margin-bottom: 1.5mm; } .card p { font-size: 10.5pt; line-height: 1.45; color: #334155; }
.card .ic { font-size: 18pt; margin-bottom: 1.5mm; }
.card.hl { background: #0f172a; border-color: #0f172a; } .card.hl h3 { color: #f59e0b; } .card.hl p { color: #e2e8f0; }
.step { display: flex; gap: 4mm; align-items: flex-start; }
.num { flex: 0 0 11mm; height: 11mm; border-radius: 50%; background: #f59e0b; color: #0f172a; font-weight: 800; font-size: 14pt; display: flex; align-items: center; justify-content: center; }
.check { list-style: none; } .check li { font-size: 11.5pt; line-height: 1.45; padding-left: 7mm; position: relative; margin-bottom: 2.4mm; color: #1e293b; }
.check li::before { content: "✓"; position: absolute; left: 0; color: #15803d; font-weight: 800; }
.navy .check li { color: #e2e8f0; } .navy .check li::before { color: #f59e0b; }
.photo { border-radius: 4mm; object-fit: cover; width: 100%; height: 100%; min-height: 0; min-width: 0; display: block; }
div[style*="display:grid"][style*="height:"] { grid-template-rows: 100%; }
div[style*="height:"] > .photo { height: 100%; }
.pill { display: inline-block; border: 0.4mm solid #cbd5e1; border-radius: 20mm; padding: 1.6mm 4mm; font-size: 10.5pt; margin: 0 2mm 2.5mm 0; background: #fff; }
.contact { font-size: 14pt; line-height: 1.9; } .contact b { color: #f59e0b; }
.qr { background: #fff; border-radius: 3mm; padding: 2.5mm; width: 44mm; text-align: center; color: #0f172a; font-size: 9pt; font-weight: 700; }
.qr img { width: 39mm; height: 39mm; display: block; margin: 0 auto 1mm; }
.note { font-size: 9pt; color: #64748b; }
.panel { border-radius: 5mm; padding: 9mm; height: 100%; display: flex; flex-direction: column; justify-content: center; gap: 5mm; }
.panel.amber { background: linear-gradient(145deg, #f59e0b, #fbbf24); color: #0f172a; }
.panel.light { background: #f8fafc; border: 0.4mm solid #cbd5e1; }
.panel.dark { background: #1e293b; color: #fff; }
.panel h3 { font-size: 16pt; line-height: 1.2; }
.panel .big { font-size: 24pt; font-weight: 800; letter-spacing: .3pt; white-space: nowrap; }
.panel .row { display: flex; align-items: center; gap: 5mm; }
.panel .qrbox { background: #fff; border-radius: 3mm; padding: 2mm; width: 34mm; height: 34mm; flex: 0 0 auto; }
.panel .qrbox img { width: 100%; height: 100%; display: block; }
.badges { display: flex; flex-wrap: wrap; gap: 2.5mm; }
.badge { background: #0f172a; color: #fff; border-radius: 20mm; padding: 1.6mm 4mm; font-size: 10pt; font-weight: 700; }
.facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; }
.fact { background: #0f172a; color: #fff; border-radius: 4mm; padding: 5mm 6mm; display: flex; align-items: center; gap: 4mm; }
.fact .n { font-size: 26pt; font-weight: 800; color: #f59e0b; line-height: 1; white-space: nowrap; }
.fact .t { font-size: 11pt; line-height: 1.3; color: #e2e8f0; }
.nolist { list-style: none; } .nolist li { font-size: 12pt; line-height: 1.45; padding-left: 8mm; position: relative; margin-bottom: 3.2mm; }
.nolist li::before { content: "✕"; position: absolute; left: 0; color: #f87171; font-weight: 800; }
.datos { width: 100%; border-collapse: collapse; font-size: 11.5pt; }
.datos td { padding: 2.6mm 0; border-bottom: 0.3mm solid #334155; vertical-align: top; }
.datos td:first-child { color: #f59e0b; font-weight: 700; width: 38%; padding-right: 4mm; }
`;

// Logo de la web (casita + rayo) como SVG en línea: casita azul marino en fondo claro y blanca en fondo oscuro.
const mark = (house, size) => `<svg class="mark" viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><path d="M10 50 L50 10 L90 50 M25 35 V85 H75 V35" fill="none" stroke="${house}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 35 L38 65 H55 L45 92 L72 55 H55 Z" fill="#FFD700"/></svg>`;
const logo = (sub, dark = false) => `<div class="logo">${mark(dark ? '#FFFFFF' : '#0F172A', '15mm')}<div><div class="n">Quilla Electric</div><div class="s">${sub}</div></div></div>`;
const bigLogo = (sub) => `<div class="logo big">${mark('#FFFFFF', '30mm')}<div><div class="n">Quilla Electric</div><div class="s">${sub}</div></div></div>`;
const band = (n, t, dark = false) => `<div class="band"><span style="display:flex;align-items:center;gap:2mm">${mark(dark ? '#0F172A' : '#FFFFFF', '5.5mm')}<span><b>Quilla Electric</b> · Equipo Quilla · RUC 10775739245</span></span><span>WhatsApp 902 330 555 · quillaelectric.com · ${n}/${t}</span></div>`;
const page = (title, slides) => `<!DOCTYPE html><html lang="es-PE"><head><meta charset="UTF-8"><title>${title}</title><style>${css}</style></head><body>${slides.join('\n')}</body></html>`;

(async () => {
  const qr = async (url) => QR.toDataURL(url, { margin: 1, width: 400, color: { dark: '#0f172a', light: '#ffffff' } });
  const qWaServ = await qr(WA_SERV), qWaObra = await qr(WA_OBRA), qWeb = await qr('https://www.quillaelectric.com/'), qWebObra = await qr('https://www.quillaelectric.com/electricista-obras-civiles-arequipa');

  // ============ PRESENTACIÓN DE SERVICIOS ============
  const S = [];
  const T1 = 7;
  S.push(`<section class="slide navy">
    ${bigLogo('Electricistas en Arequipa')}
    <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:12mm;margin-top:8mm;height:124mm">
      <div style="display:flex;flex-direction:column;justify-content:center;gap:6mm">
        <span class="kicker">⚡ Casas · Departamentos · Negocios · Edificios</span>
        <h1>Instalaciones eléctricas seguras, con trato directo y precio claro</h1>
        <p class="lead">Somos el <b style="color:#fff">Equipo Quilla</b>, técnicos electricistas especializados en Arequipa. Te explicamos el trabajo y conversamos el precio <b style="color:#fff">antes de empezar</b>.</p>
        <ul class="check"><li>Garantía en cada trabajo</li><li>Boleta y factura · RUC 10775739245</li><li>Lunes a sábado, atención 24 horas</li></ul>
      </div>
      <div class="panel amber">
        <h3 style="font-size:20pt">Cuéntanos qué necesitas y te cotizamos gratis</h3>
        <div class="row"><div class="qrbox"><img src="${qWaServ}" alt=""></div><div><div style="font-size:10.5pt;font-weight:700">Escanea y escríbenos</div><div class="big">902 330 555</div><div style="font-size:10.5pt">WhatsApp y llamadas</div></div></div>
        <div class="badges"><span class="badge">🛡️ Garantía</span><span class="badge">🧾 Boleta y factura</span><span class="badge">🕐 Lun–Sáb 24 h</span></div>
      </div>
    </div>
    ${band(1, T1, true)}</section>`);

  S.push(`<section class="slide">
    ${logo('Quiénes somos')}
    <div style="display:grid;grid-template-columns:1fr 1.1fr;gap:12mm;margin-top:10mm">
      <div>
        <h2>Quién te <span class="y">atiende</span></h2>
        <p class="lead" style="margin-bottom:5mm">Somos el <b>Equipo Quilla</b>: técnicos electricistas especializados que trabajan en casas, departamentos, comercios, industrias y obras en construcción de Arequipa.</p>
        <p class="lead" style="margin-bottom:5mm">No hay intermediarios: <b>quien te cotiza es quien hace el trabajo</b>. Trabajamos con orden, cuidamos tu casa o tu negocio y dejamos el área limpia.</p>
        <p class="lead">Ya trabajamos en la etapa de acabados de un edificio de departamentos en Arequipa, dejando cada departamento probado y listo para entregar.</p>
      </div>
      <div class="grid g2" style="align-content:start">
        <div class="card hl"><div class="ic">🛡️</div><h3>Garantía</h3><p>Todo trabajo lo realizamos con garantía, porque somos técnicos especializados.</p></div>
        <div class="card"><div class="ic">🧾</div><h3>Formales</h3><p>RUC 10775739245. Emitimos boleta o factura para familias y empresas.</p></div>
        <div class="card"><div class="ic">📐</div><h3>Bajo norma</h3><p>Trabajamos conforme al Código Nacional de Electricidad del Perú.</p></div>
        <div class="card"><div class="ic">🔌</div><h3>Buenos materiales</h3><p>Marcas reconocidas como Indeco, Schneider y Bticino.</p></div>
      </div>
    </div>
    <div class="facts" style="margin-top:9mm">
      <div class="fact"><div class="n">6</div><div class="t">servicios eléctricos especializados</div></div>
      <div class="fact"><div class="n">11</div><div class="t">distritos de Arequipa con atención a domicilio</div></div>
      <div class="fact"><div class="n">24 h</div><div class="t">de lunes a sábado para emergencias</div></div>
    </div>
    ${band(2, T1)}</section>`);

  const serv = [
    ['🚨', 'Luces de emergencia', 'Instalación, mantenimiento y prueba de baterías. Dejamos el sistema funcionando para la inspección ITSE de tu negocio o edificio.'],
    ['🔌', 'Cableado eléctrico', 'Instalación nueva y cambio de cableado en casas, departamentos y locales. Circuitos independientes para cocina, terma y ducha.'],
    ['🗄️', 'Tableros eléctricos', 'Tableros con llaves termomagnéticas e interruptor diferencial. Cambio de llaves de cuchilla y circuitos rotulados.'],
    ['⚡', 'Fugas de corriente', '¿Recibo de luz alto o salta el diferencial? Ubicamos la fuga circuito por circuito y la reparamos.'],
    ['🌀', 'Extractores', 'Extractores de aire para baños y cocinas sin ventana, con salida al exterior, interruptor o temporizador.'],
    ['🏗️', 'Acabados para constructoras', 'Parte eléctrica final de edificios: tomacorrientes, luminarias, luces de emergencia, extractores y tableros.'],
  ];
  S.push(`<section class="slide">
    ${logo('Servicios')}
    <h2 style="margin-top:7mm">Nuestros <span class="y">servicios</span></h2>
    <div class="grid g3" style="margin-top:4mm">${serv.map(([i, t, p], k) => `<div class="card${k === 0 ? ' hl' : ''}"><div class="ic">${i}</div><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
    <p class="note" style="margin-top:4mm">También atendemos trabajos pequeños: cambio de un tomacorriente, un interruptor o un punto de luz.</p>
    ${band(3, T1)}</section>`);

  const steps = [
    ['Nos escribes', 'Por WhatsApp, llamada o correo. Mándanos fotos del lugar y tu distrito.'],
    ['Cotización gratis', 'Te decimos qué hace falta y conversamos el precio antes de empezar. Si es necesario, visitamos el lugar.'],
    ['Trabajo ordenado', 'Llegamos puntuales, protegemos tu espacio y te explicamos lo que hacemos.'],
    ['Prueba y garantía', 'Probamos todo antes de irnos, te entregamos boleta o factura y el trabajo queda con garantía.'],
  ];
  S.push(`<section class="slide">
    ${logo('Cómo trabajamos')}
    <h2 style="margin-top:7mm">Así trabajamos, <span class="y">paso a paso</span></h2>
    <div class="grid g4" style="margin-top:8mm">${steps.map(([t, p], i) => `<div class="card"><div class="step"><div class="num">${i + 1}</div><div><h3>${t}</h3><p>${p}</p></div></div></div>`).join('')}</div>
    <div class="panel light" style="margin-top:8mm;height:auto;padding:7mm 9mm">
      <h3>📲 Para cotizarte rápido, envíanos por WhatsApp:</h3>
      <div class="grid g3" style="gap:5mm">
        <div><b>1. Fotos del lugar</b><p class="note" style="font-size:10.5pt;color:#334155">Del tablero, el tomacorriente o la zona donde está el problema o el trabajo.</p></div>
        <div><b>2. Tu distrito</b><p class="note" style="font-size:10.5pt;color:#334155">Para coordinar la visita y el horario de llegada.</p></div>
        <div><b>3. Qué pasa o qué necesitas</b><p class="note" style="font-size:10.5pt;color:#334155">Por ejemplo: «salta la llave», «quiero 3 tomacorrientes» o «necesito luces de emergencia».</p></div>
      </div>
    </div>
    ${band(4, T1)}</section>`);

  S.push(`<section class="slide navy">
    ${logo('Nuestro compromiso', true)}
    <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:14mm;margin-top:12mm">
      <div>
        <h2 style="color:#fff">Transparencia en <span style="color:#f59e0b">cada trabajo</span></h2>
        <p class="lead" style="margin-bottom:6mm">Queremos que sepas exactamente qué pagas y por qué.</p>
        <ul class="check">
          <li><b style="color:#fff">Precio conversado antes de empezar.</b> Sin cobros sorpresa al final.</li>
          <li><b style="color:#fff">Cotización gratis</b> por WhatsApp. Si hay que ir a tu domicilio, acordamos antes un costo de visita mínimo.</li>
          <li><b style="color:#fff">Te explicamos la falla</b> con palabras sencillas y te mostramos lo que cambiamos.</li>
          <li><b style="color:#fff">Precios accesibles</b> y separados entre mano de obra y materiales cuando lo necesites.</li>
          <li><b style="color:#fff">Garantía</b> en todo trabajo y comprobante de pago.</li>
        </ul>
      </div>
      <div class="panel dark" style="height:118mm">
        <h3 style="color:#f59e0b">Lo que nunca vas a encontrar con nosotros</h3>
        <ul class="nolist">
          <li>Materiales de mala calidad o sin marca.</li>
          <li>Intermediarios que encarecen el servicio.</li>
          <li>Trabajos sin explicar o «arreglos» que no resuelven la causa.</li>
          <li>Cables sueltos o empalmes ocultos sin canalizar.</li>
          <li>Trabajos sin comprobante de pago.</li>
        </ul>
      </div>
    </div>
    ${band(5, T1, true)}</section>`);

  const dist = ['Cerro Colorado', 'Cayma', 'Yanahuara', 'Cercado', 'Paucarpata', 'J.L. Bustamante y Rivero', 'Miraflores', 'Mariano Melgar', 'Alto Selva Alegre', 'Sachaca', 'Jacobo Hunter'];
  S.push(`<section class="slide">
    ${logo('Zonas de atención')}
    <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:12mm;margin-top:10mm">
      <div>
        <h2>Atendemos en <span class="y">toda Arequipa</span></h2>
        <p class="lead" style="margin-bottom:6mm">Vamos a tu domicilio, negocio u obra en estos distritos:</p>
        <div>${dist.map(d => `<span class="pill">📍 ${d}</span>`).join('')}</div>
        <p class="lead" style="margin-top:4mm">¿Estás en otro distrito? Escríbenos y coordinamos.</p>
      </div>
      <div class="grid" style="gap:5mm;align-content:start">
        <div class="card hl"><div class="ic">🕐</div><h3>Horario</h3><p>Lunes a sábado, atención las 24 horas para emergencias y trabajos programados.</p></div>
        <div class="card"><div class="ic">👥</div><h3>Para quién trabajamos</h3><p>Familias, tiendas, restaurantes, oficinas, consultorios, condominios, administradores de edificios y constructoras.</p></div>
      </div>
    </div>
    ${band(6, T1)}</section>`);

  S.push(`<section class="slide navy">
    ${bigLogo('Contacto')}
    <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:12mm;margin-top:10mm;align-items:center">
      <div>
        <h1 style="margin-bottom:6mm">¿Tienes una consulta o una emergencia eléctrica?</h1>
        <p class="lead" style="margin-bottom:7mm">Escríbenos con fotos del lugar y te respondemos con una cotización clara.</p>
        <div class="contact">
          <div><b>WhatsApp / llamadas:</b> 902 330 555</div>
          <div><b>Correo:</b> quillaelectric525@gmail.com</div>
          <div><b>Web:</b> www.quillaelectric.com</div>
          <div><b>Facebook:</b> QuillaElectricArequipa</div>
          <div><b>Instagram:</b> @quilla_electric</div>
        </div>
      </div>
      <div style="display:flex;gap:6mm;justify-content:center">
        <div class="qr"><img src="${qWaServ}" alt="">Escanea y escríbenos por WhatsApp</div>
        <div class="qr"><img src="${qWeb}" alt="">Visita nuestra web</div>
      </div>
    </div>
    ${band(7, T1, true)}</section>`);

  fs.writeFileSync(path.join(OUT, 'presentacion-servicios.html'), page('Quilla Electric — Presentación de servicios', S));

  // ============ PRESENTACIÓN PARA CONSTRUCTORAS ============
  const C = [];
  const T2 = 6;
  C.push(`<section class="slide navy">
    ${bigLogo('Para constructoras e inmobiliarias')}
    <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:12mm;margin-top:8mm;height:124mm">
      <div style="display:flex;flex-direction:column;justify-content:center;gap:6mm">
        <span class="kicker">🏗️ Etapa de acabados</span>
        <h1>Acabados eléctricos para tu obra en Arequipa</h1>
        <p class="lead">Nos encargamos de la <b style="color:#fff">parte eléctrica final</b> de edificios y departamentos, y entregamos cada unidad <b style="color:#fff">probada y funcionando</b>.</p>
        <ul class="check"><li>Cotización a partir de tus planos</li><li>Boleta y factura · RUC 10775739245</li><li>Garantía en cada trabajo</li></ul>
      </div>
      <div class="panel amber">
        <h3 style="font-size:20pt">Envíanos tus planos y te preparamos una cotización clara</h3>
        <div class="row"><div class="qrbox"><img src="${qWaObra}" alt=""></div><div><div style="font-size:10.5pt;font-weight:700">Escanea y escríbenos</div><div class="big">902 330 555</div><div style="font-size:10.5pt">WhatsApp y llamadas</div></div></div>
        <div class="badges"><span class="badge">🛡️ Garantía</span><span class="badge">🧾 Boleta y factura</span><span class="badge">🕐 Lun–Sáb 24 h</span></div>
      </div>
    </div>
    ${band(1, T2, true)}</section>`);

  const scope = [
    ['🏠', 'Acabados por departamento', 'Colocación y conexión de tomacorrientes, interruptores, puntos de luz, luminarias, timbre e intercomunicador.'],
    ['🚨', 'Luces de emergencia', 'En escaleras, pasadizos, halls y estacionamientos, con su circuito y prueba de encendido.'],
    ['🌀', 'Extractores', 'En baños y cocinas sin ventana, con su punto eléctrico y encendido.'],
    ['🗄️', 'Tableros', 'Armado y conexión de tableros de cada departamento y de áreas comunes, con circuitos rotulados.'],
    ['🔌', 'Cableado', 'Cableado de departamentos, locales y áreas comunes según planos.'],
    ['🧰', 'Instalación provisional', 'Tablero provisional con protección diferencial y tomas seguras para la etapa de construcción.'],
  ];
  C.push(`<section class="slide">
    ${logo('Alcance del servicio')}
    <h2 style="margin-top:7mm">Qué hacemos en la <span class="y">etapa de acabados</span></h2>
    <p class="lead">Cuando la obra ya tiene tarrajeo y pintura, entramos a dejar toda la instalación eléctrica terminada.</p>
    <div class="grid g3" style="margin-top:6mm">${scope.map(([i, t, p], k) => `<div class="card${k === 0 ? ' hl' : ''}"><div class="ic">${i}</div><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
    ${band(2, T2)}</section>`);

  const proc = [
    ['Revisamos tus planos', 'Nos envías los planos eléctricos y visitamos la obra para ver el avance real.'],
    ['Cotización clara', 'Por departamento, por piso o por partida, según cómo manejes tu obra. Separamos mano de obra y materiales si lo necesitas.'],
    ['Ejecución según cronograma', 'Avanzamos por pisos o frentes de trabajo, coordinando con el residente y las otras especialidades.'],
    ['Pruebas y entrega', 'Probamos cada punto antes de entregar cada departamento y emitimos factura.'],
  ];
  C.push(`<section class="slide">
    ${logo('Proceso de trabajo')}
    <h2 style="margin-top:7mm">Cómo trabajamos <span class="y">con tu obra</span></h2>
    <p class="lead">Un proceso simple para que el residente sepa siempre qué se hizo y qué falta.</p>
    <div class="grid g2" style="margin-top:7mm;gap:6mm">${proc.map(([t, p], i) => `<div class="card"><div class="step"><div class="num">${i + 1}</div><div><h3>${t}</h3><p>${p}</p></div></div></div>`).join('')}</div>
    ${band(3, T2)}</section>`);

  C.push(`<section class="slide">
    ${logo('Experiencia y respaldo')}
    <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:12mm;margin-top:10mm">
      <div>
        <h2>Experiencia en <span class="y">edificios de departamentos</span></h2>
        <p class="lead" style="margin-bottom:5mm">Ya trabajamos en la etapa de acabados de un edificio de departamentos en Arequipa: instalamos el cableado de los departamentos, sus tomacorrientes, interruptores y luces, y conectamos los tableros generales y de áreas comunes.</p>
        <p class="lead">Por eso conocemos el ritmo de una obra: coordinación con el residente, trabajo ordenado junto a otras especialidades y entrega a tiempo.</p>
      </div>
      <div class="grid" style="gap:5mm;align-content:start">
        <div class="card hl"><h3>Datos formales</h3><p>Equipo Quilla · RUC 10775739245 · Emitimos boleta y factura.</p></div>
        <div class="card"><h3>Garantía</h3><p>Todo trabajo lo realizamos con garantía, porque somos técnicos especializados.</p></div>
        <div class="card"><h3>Norma y materiales</h3><p>Trabajo conforme al Código Nacional de Electricidad, con materiales de marcas reconocidas.</p></div>
        <div class="card"><h3>Trato directo</h3><p>Coordinas directamente con los técnicos que ejecutan la obra, sin intermediarios.</p></div>
      </div>
    </div>
    ${band(4, T2)}</section>`);

  C.push(`<section class="slide navy">
    ${logo('Por qué elegirnos', true)}
    <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:14mm;margin-top:12mm">
      <div>
        <h2 style="color:#fff">Un subcontratista <span style="color:#f59e0b">claro y confiable</span></h2>
        <ul class="check" style="margin-top:6mm">
          <li><b style="color:#fff">Cotización detallada</b> antes de empezar, sin adicionales sorpresa.</li>
          <li><b style="color:#fff">Avance visible:</b> te informamos qué departamentos quedan terminados y probados.</li>
          <li><b style="color:#fff">Cada punto probado</b> antes de la entrega al cliente final.</li>
          <li><b style="color:#fff">Comprobante formal</b> para tu contabilidad: boleta o factura.</li>
          <li><b style="color:#fff">Disponibilidad</b> de lunes a sábado.</li>
        </ul>
      </div>
      <div class="panel dark" style="height:130mm;justify-content:flex-start">
        <h3 style="color:#f59e0b">Datos para tu registro de proveedores</h3>
        <table class="datos">
          <tr><td>Nombre comercial</td><td>Quilla Electric · Equipo Quilla</td></tr>
          <tr><td>RUC</td><td>10775739245</td></tr>
          <tr><td>Comprobantes</td><td>Boleta y factura</td></tr>
          <tr><td>Especialidad</td><td>Instalaciones eléctricas y acabados eléctricos</td></tr>
          <tr><td>Zona</td><td>Arequipa metropolitana</td></tr>
          <tr><td>Contacto</td><td>902 330 555 (WhatsApp)<br>quillaelectric525@gmail.com</td></tr>
        </table>
      </div>
    </div>
    ${band(5, T2, true)}</section>`);

  C.push(`<section class="slide navy">
    ${bigLogo('Contacto')}
    <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:12mm;margin-top:10mm;align-items:center">
      <div>
        <h1 style="margin-bottom:6mm">¿Tu obra está entrando a acabados?</h1>
        <p class="lead" style="margin-bottom:7mm">Envíanos tus planos o cuéntanos el avance y te preparamos una cotización clara.</p>
        <div class="contact">
          <div><b>WhatsApp / llamadas:</b> 902 330 555</div>
          <div><b>Correo (planos y metrados):</b> quillaelectric525@gmail.com</div>
          <div><b>Web:</b> quillaelectric.com/electricista-obras-civiles-arequipa</div>
        </div>
      </div>
      <div style="display:flex;gap:6mm;justify-content:center">
        <div class="qr"><img src="${qWaObra}" alt="">Cotiza tu obra por WhatsApp</div>
        <div class="qr"><img src="${qWebObra}" alt="">Ver el servicio en la web</div>
      </div>
    </div>
    ${band(6, T2, true)}</section>`);

  fs.writeFileSync(path.join(OUT, 'presentacion-constructoras.html'), page('Quilla Electric — Acabados eléctricos para constructoras', C));
  console.log('HTML generados en', OUT);
})();
