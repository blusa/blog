(() => {
  'use strict';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const number = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });
  const hoursNumber = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 1 });

  // Sample the same crop as the photograph, then draw rows of coloured
  // points. The density follows the rock texture. No camera data is used.
  const mine = $('.mine');
  const photo = $('.mine img');
  const canvas = $('.survey canvas');
  const view = $('#view');
  const mode = $('.view-mode');
  const portrait = matchMedia('(max-aspect-ratio: 1/1)');
  let sweep;
  let lastCrop = '';
  function survey() {
    if (!photo.complete || !photo.naturalWidth) return;
    const {clientWidth: w, clientHeight: h} = mine;
    const crop = [photo.currentSrc, w, h].join(':');
    if (!w || !h || crop === lastCrop) return;
    lastCrop = crop;
    const scale = Math.max(w / photo.naturalWidth, h / photo.naturalHeight);
    const spacing = Math.max(2.3, Math.sqrt(w*h/210000));
    const cols = Math.ceil(w/spacing);
    const rows = Math.ceil(h/spacing);
    const sampler = document.createElement('canvas');
    sampler.width = cols;
    sampler.height = rows;
    const source = sampler.getContext('2d');
    const x0 = (photo.naturalWidth - w / scale) * (portrait.matches ? .5 : .58);
    const y0 = (photo.naturalHeight - h / scale) * (portrait.matches ? .3 : .55);
    source.drawImage(photo, x0, y0, w/scale, h/scale, 0, 0, cols, rows);
    let px;
    try {
      px = source.getImageData(0, 0, cols, rows).data;
    } catch {
      // Some browsers restrict access to pixels when opening a local file.
      for (const node of [view, mode, $('.survey'), $('.divider')]) node.hidden = true;
      return;
    }
    const ratio = Math.min(2, devicePixelRatio);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    const ctx = canvas.getContext('2d');
    ctx.scale(ratio,ratio);
    const palette = Array.from({length:256}, (_,i) => {
      const level = (i/255)**.71;
      return 'rgb(' + [13+level*219,23+level*232,17+level*92].join(',') + ')';
    });
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const k = 4 * (row*cols + col);
        const value = px[k]*.42 + px[k+1]*.48 + px[k+2]*.1;
        const edge = Math.abs(px[k] - px[Math.max(0,k-4)]);
        const level = Math.min(255, Math.floor(value*1.45 + edge*3));
        const size = spacing*(.39+.42*level/255);
        ctx.fillStyle = palette[level];
        ctx.fillRect((col + .35*(row%2))*spacing, row*spacing - value*.021, size, size);
      }
    }
  }
  function setView(value) {
    mine.style.setProperty('--split', value + '%');
    view.value = value;
    mine.classList.toggle('at-end', value <= 0 || value >= 100);
    view.setAttribute('aria-valuetext', Math.round(100 - value) + '% en puntos');
    const points = value < 50;
    if (mode.classList.contains('active') !== points) {
      mode.classList.toggle('active', points);
      $('span',mode).textContent = points ? 'Ver ilustración' : 'Ver nube de puntos';
    }
  }
  function glide(from, to) {
    cancelAnimationFrame(sweep);
    if (reducedMotion.matches) return setView(to);
    const start = performance.now();
    function move(now) {
      const progress = Math.max(0, Math.min(1, (now-start)/1050));
      setView(from + (to-from) * (.5 - Math.cos(Math.PI*progress)/2));
      if (progress < 1) sweep = requestAnimationFrame(move);
    }
    sweep = requestAnimationFrame(move);
  }
  photo.addEventListener('load', survey);
  new ResizeObserver(survey).observe(mine);
  survey();
  view.addEventListener('input', () => { cancelAnimationFrame(sweep); setView(view.valueAsNumber); });
  view.addEventListener('pointerdown', () => cancelAnimationFrame(sweep));
  mode.addEventListener('click', () => glide(view.valueAsNumber, view.valueAsNumber < 50 ? 100 : 0));
  if (reducedMotion.matches || saveData) setView(78);
  else glide(35,78);

  const topics = $$('.topics button');
  const subjects = {
    waits: ['loading','Carga y despacho', $('#case-copy h3').textContent, $('.caption').textContent],
    trips: ['haul','Control de viajes','¿Qué viajes faltan en el parte?', 'Compará las entradas y salidas visibles con los registros de balanza. Una diferencia te lleva al instante que vale la pena revisar. El peso lo aporta la balanza.'],
    fleet: ['aerial','Uso de flota','¿Hace falta otro camión?', 'Seguí el ritmo de llegada y la duración de cada ciclo. Antes de ampliar la flota, probá cómo cambia la fila al espaciar los despachos.'],
    ppe: ['people','Seguridad de personas','Antes de entrar al frente.', 'En un punto de paso, revisá posibles faltas de casco o chaleco. La imagen del evento le da contexto al responsable de seguridad.'],
    access: ['aerial','Accesos','Cada zona tiene su horario.', 'Definí los límites y horarios de cada sector. El equipo de seguridad puede revisar el momento en que una persona o un vehículo cruza una zona restringida.'],
    assets: ['loading','Control patrimonial','El último movimiento del día.', 'Detectá actividad fuera de horario en depósitos y perímetros. Contrastá el evento con las autorizaciones del turno antes de intervenir.']
  };
  let selectedGoal = 'waits';
  let selectedIndex = 0;
  let visible = false;
  let paused = reducedMotion.matches || saveData;
  const play = $('.play');
  const videos = $$('figure video');
  function videoState() {
    const video = $('figure video:not([hidden])');
    play.hidden = !video;
    if (!video) return;
    play.textContent = video.paused ? '▶' : 'Ⅱ';
    play.setAttribute('aria-label',video.paused ? 'Reproducir video' : 'Pausar video');
  }
  function syncVideo() {
    for (const v of videos) {
      if (!v.hidden && !paused && visible && !document.hidden) v.play().catch(videoState);
      else v.pause();
    }
    videoState();
  }
  for (const v of videos) {
    v.addEventListener('playing', videoState);
    v.addEventListener('pause', videoState);
  }
  play.addEventListener('click', () => {
    paused = !$('figure video:not([hidden])').paused;
    syncVideo();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncVideo();
  }).observe($('figure'));
  document.addEventListener('visibilitychange',syncVideo);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) { paused = true; cancelAnimationFrame(sweep); syncVideo(); }
  });

  function selectTopic(index) {
    selectedIndex = (index + topics.length) % topics.length;
    selectedGoal = topics[selectedIndex].dataset.topic;
    const [media, label, title, caption] = subjects[selectedGoal];
    for (const item of $$('figure img,figure video')) item.hidden = item.id !== media;
    for (const item of topics) {
      if (item.dataset.topic === selectedGoal) item.setAttribute('aria-current','true');
      else item.removeAttribute('aria-current');
    }
    $('.index').textContent = '0'+(selectedIndex+1)+' / 06';
    $('#case-copy .label').textContent = label;
    $('#case-copy h3').textContent = title;
    $('.caption').textContent = caption;
    $('figcaption').textContent = media === 'haul' ? 'Ilustración' : 'Imagen de referencia';
    if (!reducedMotion.matches) $('#case-copy').animate(
      [{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
      {duration:380,easing:'ease-out'}
    );
    syncVideo();
  }
  topics.forEach((button,i) => button.addEventListener('click', () => selectTopic(i)));
  for (const button of $$('[data-step]')) button.addEventListener('click', () => selectTopic(selectedIndex + Number(button.dataset.step)));
  function openSection() {
    if (location.hash === '#seguridad' || location.hash === '#operacion') {
      selectTopic(location.hash === '#seguridad' ? 3 : 0);
    }
  }
  openSection();
  addEventListener('hashchange',openSection);

  const calcInputs = Object.fromEntries(['trips', 'minutes', 'days', 'rate'].map(key => [key, $(`#${key}`)]));
  let savingsScenario = null;
  function updateCalculator() {
    const values = Object.fromEntries(Object.entries(calcInputs).map(([key, input]) => [key, input.valueAsNumber]));
    const valid = Object.values(calcInputs).every(input => input.value !== '' && input.checkValidity() && Number.isFinite(input.valueAsNumber));
    $('#trips-value').textContent = number.format(values.trips);
    $('#minutes-value').textContent = `${number.format(values.minutes)} min`;
    for (const knob of [calcInputs.trips,calcInputs.minutes]) {
      knob.style.setProperty('--level', 100 * knob.valueAsNumber / Number(knob.max) + '%');
    }
    $('#calc-error').hidden = valid;
    if (!valid) {
      $('#calc-error').textContent = 'Usá de 1 a 31 días y un costo por hora entre USD 0 y 10.000, con hasta dos decimales.';
      $('#savings-value').textContent = '—'; $('#hours-value').textContent = '—'; savingsScenario = null; return;
    }
    const hours = values.trips * values.minutes * values.days / 60;
    const savings = hours * values.rate;
    savingsScenario = { ...values, hours, savings };
    $('#savings-value').textContent = number.format(savings);
    const formattedHours = hoursNumber.format(hours);
    $('#hours-value').textContent = formattedHours;
    $('.hours').classList.toggle('compact', formattedHours.length > 5);
  }
  Object.values(calcInputs).forEach(input => input.addEventListener('input', updateCalculator));
  updateCalculator();

  const pilotPoint = $('#pilot-point');
  ['Punto de control de EPP', 'Zona restringida', 'Perímetro / depósito'].forEach(label => pilotPoint.add(new Option(label, label)));
  const pilotGoal = $('#pilot-goal');
  [['ppe','Supervisar EPP'],['access','Monitorear zonas restringidas'],['assets','Control patrimonial']].forEach(([value,label]) => pilotGoal.add(new Option(label, value)));
  const scopeCopy = {
    waits: 'Registrar llegadas, inicio de atención y salidas. Contrastar tiempos con registros manuales y evaluar un cambio de programación.',
    trips: 'Registrar vehículos, ingresos y salidas. Conciliar eventos con partes de servicio y registros de balanza para revisar diferencias.',
    fleet: 'Registrar llegadas, esperas y ciclos visibles. Evaluar cambios de programación manteniendo el volumen de operación.',
    ppe: 'Definir un punto de paso con visibilidad suficiente. Evaluar detección de casco y chaleco contra revisión humana, incluyendo eventos omitidos y falsas alertas.',
    access: 'Delimitar una zona y sus horarios. Registrar presencia de personas o vehículos y evaluar avisos con el responsable de seguridad. Si se requiere autorización individual, definir su integración con el control de accesos.',
    assets: 'Definir un perímetro o sector patrimonial y horarios autorizados. Revisar movimientos con evidencia visual y contrastarlos con los registros de la operación.'
  };
  pilotGoal.addEventListener('change', () => { $('#brief-preview p').textContent = scopeCopy[pilotGoal.value]; });
  let dialogTrigger = null;
  function openDialog(dialog, trigger) {
    dialogTrigger = trigger;
    if (!dialog.open) dialog.showModal();
  }
  $$('[data-open-pilot]').forEach(button => button.addEventListener('click', () => {
    pilotGoal.value = button.classList.contains('calculator-cta') ? 'waits' : selectedGoal;
    pilotPoint.value = { waits: 'Zona de carga', trips: 'Balanza', fleet: 'Zona de carga', ppe: 'Punto de control de EPP', access: 'Zona restringida', assets: 'Perímetro / depósito' }[pilotGoal.value];
    pilotGoal.dispatchEvent(new Event('change'));
    $('#form-status').textContent = '';
    openDialog($('#pilot-dialog'), button);
  }));
  $$('[data-open-dialog]').forEach(button => button.addEventListener('click', () => openDialog(document.getElementById(button.dataset.openDialog), button)));
  $$('[data-close-dialog]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
  $$('dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => { if (dialogTrigger && document.contains(dialogTrigger)) dialogTrigger.focus({ preventScroll: true }); });
  });
  $('#pilot-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const company = $('#company').value.trim();
    if (!company) { $('#company').setCustomValidity('Ingresá el nombre del proyecto.'); $('#company').reportValidity(); return; }
    const goal = pilotGoal.value;
    const lines = ['VOXXEL.AI — BRIEF INICIAL DE PILOTO', '', `Empresa / proyecto: ${company}`, `Punto a observar: ${pilotPoint.value}`, `Objetivo: ${pilotGoal.selectedOptions[0].textContent}`, '', 'ALCANCE PROPUESTO', scopeCopy[goal], '', 'DATOS PARA DEFINIR EL PILOTO', '- Responsable del proceso y del seguimiento.', '- Muestra autorizada de video y condiciones del punto de captura.', '- Registros actuales para contrastar los eventos.', '- Línea de base, criterio de éxito y plazo a acordar.', '- Requisitos de instalación, integración, privacidad y conservación de evidencia.', ''];
    if (goal === 'waits' && savingsScenario) {
      const s = savingsScenario;
      lines.push('ESCENARIO ILUSTRATIVO — NO ES UN RESULTADO OBSERVADO', `Viajes/día: ${s.trips}`, `Minutos a recuperar/viaje: ${s.minutes}`, `Días/mes: ${s.days}`, `Costo efectivamente evitable/hora: USD ${s.rate}`, `Horas potencialmente liberadas/mes: ${hoursNumber.format(s.hours)}`, `Ahorro bruto potencial/mes: USD ${number.format(s.savings)}`, 'Antes de software, cámaras, instalación y soporte. El resultado debe validarse en la operación.', '');
    }
    lines.push('Este brief se generó localmente. No fue enviado a Voxxel ni a terceros.');
    const url = URL.createObjectURL(new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'voxxel-brief-piloto.txt'; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    $('#form-status').textContent = 'Brief generado. Podés compartir el archivo con tu equipo.';
  });
  $('#company').addEventListener('input', () => $('#company').setCustomValidity(''));
})();
