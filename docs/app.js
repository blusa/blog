(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const mine = $('.mine');
  const cloud = $('.cloud');
  const motion = $('.motion');
  let animations = [];

  function control(action) {
    const labels = {pause:'Pausar la animación', play:'Continuar la animación', replay:'Repetir la animación'};
    motion.dataset.action = action;
    motion.setAttribute('aria-label', labels[action]);
  }

  function settle() {
    mine.classList.remove('developing');
    for (const effect of animations) effect.cancel();
    animations = [];
    control('replay');
  }

  function develop() {
    // The two crops share a focal point at the truck. The expanding mask
    // reveals the point field from there, leaving the camera fixed.
    mine.classList.add('developing');
    const timing = {duration:4200, fill:'both', easing:'ease-in-out'};
    const tint = $('.tint').animate([
      {opacity:0,offset:0}, {opacity:0,offset:.14},
      {opacity:.88,offset:.43}, {opacity:.76,offset:.80}, {opacity:0}
    ],timing);
    const field = cloud.animate([
      {opacity:0,maskSize:'1% 1%',offset:0},
      {opacity:0,maskSize:'1% 1%',offset:.4},
      {opacity:1,maskSize:'57% 70%',offset:.59},
      {opacity:1,maskSize:'420% 420%'}
    ],timing);
    animations = [tint,field];
    field.onfinish = settle;
    control('pause');
  }

  motion.addEventListener('click', () => {
    if (!animations.length) return develop();
    const pause = motion.dataset.action === 'pause';
    for (const effect of animations) pause ? effect.pause() : effect.play();
    control(pause ? 'play' : 'pause');
  });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) settle(); });

  // A slow connection or an unavailable second image should leave the original visible.
  function start() {
    if (mine.classList.contains('ready')) return;
    if (![...mine.querySelectorAll('img')].every(img => img.complete && img.naturalWidth)) return;
    mine.classList.add('ready');
    if (!cloud.animate) return;
    motion.hidden = false;
    if (reducedMotion.matches || navigator.connection?.saveData || location.hash) settle();
    else develop();
  }
  for (const img of mine.querySelectorAll('img')) img.addEventListener('load',start);
  start();

  const goals = {
    people: {
      point:'Portería del turno de la mañana',
      scope:'Contar entradas y salidas por franja horaria, sin identificar a cada persona. Comparar los picos de circulación con un conteo manual.'
    },
    access: {
      point:'Entrada al área de mantenimiento',
      scope:'Marcar el límite y los horarios de la zona restringida. Contrastar los cruces de personas o vehículos con las autorizaciones del turno y revisar las diferencias con el responsable.'
    },
    paths: {
      point:'Cruce entre el taller y la zona de carga',
      scope:'Trazar recorridos de peatones y vehículos en el área visible. Medir cuántas veces coinciden en un cruce antes y después de cambiar la circulación.'
    },
    waits: {
      point:'Ingreso al muelle de carga',
      scope:'Medir desde la llegada hasta el inicio de la atención. Comparar la espera por turno antes y después de espaciar las salidas.'
    },
    fleet: {
      point:'Circuito entre carga y descarga',
      scope:'Separar los tiempos de traslado, espera y maniobra. Comparar la duración de cada ciclo con los partes de los equipos para probar otro esquema de despacho.'
    },
    trips: {
      point:'Balanza de salida',
      scope:'Comparar el paso de vehículos con los tickets de balanza y revisar viajes faltantes o duplicados. El peso proviene de la balanza.'
    },
    ppe: {
      point:'Ingreso al frente de trabajo',
      scope:'Revisar el uso de casco y chaleco en un punto de paso. Comparar los avisos con una revisión manual y contar omisiones y falsas alertas.'
    },
    assets: {
      point:'Perímetro del depósito',
      scope:'Definir el horario de actividad y revisar los movimientos de personas o vehículos fuera de esa franja junto con los registros del sitio.'
    },
    custom: {
      point:'Lugar donde se observa el evento',
      scope:'Acordar qué evento se puede ver en cámara y cómo medirlo. Elegir una referencia para comparar los resultados y un criterio para decidir si conviene ampliar el piloto.'
    }
  };
  const form = $('#pilot-form');
  const goal = $('#pilot-goal');
  const point = $('#pilot-point');
  const question = $('#question');
  const estimate = $('#ahorro');
  const inputs = [...estimate.querySelectorAll('input')];
  const status = $('#form-status');
  const note = status.textContent;
  const placeExample = point.placeholder;
  const format = new Intl.NumberFormat('es-AR', {maximumFractionDigits: 2});

  function calculate() {
    const enabled = goal.value === 'waits' && estimate.open;
    for (const input of inputs) input.disabled = !enabled;
    if (!enabled) return '';
    if (!inputs.every(input => input.validity.valid)) {
      $('#estimate').textContent = 'Revisá los valores para estimar el ahorro.';
      return '';
    }
    const [trips,minutes,days,rate] = inputs.map(input => input.valueAsNumber);
    const hours = trips * minutes * days / 60;
    const result = format.format(hours) + ' h recuperables al mes. Ahorro bruto estimado de USD ' + format.format(hours * rate) + ' por mes.';
    $('#estimate').textContent = result;
    return result;
  }

  function configure() {
    const selected = goals[goal.value];
    const custom = goal.value === 'custom';
    $('#custom').hidden = !custom;
    question.disabled = !custom;
    question.required = custom;
    point.placeholder = selected?.point || placeExample;
    $('#scope').textContent = selected?.scope || '';
    estimate.hidden = goal.value !== 'waits';
    if (estimate.hidden) estimate.open = false;
    calculate();
    status.textContent = note;
  }
  goal.addEventListener('change',configure);
  form.addEventListener('input', event => {
    event.target.setCustomValidity('');
    status.textContent = note;
    if (estimate.contains(event.target)) calculate();
  });
  estimate.addEventListener('toggle', () => { calculate(); status.textContent = note; });
  configure();

  // Keep previously shared calculator links usable without making waits the default.
  function followLink() {
    if (location.hash !== '#ahorro') return;
    goal.value = 'waits';
    configure();
    estimate.open = true;
    calculate();
    estimate.scrollIntoView({block:'center'});
  }
  followLink();
  addEventListener('hashchange',followLink);

  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const input of [question,point]) {
      if (input.required && !input.value.trim()) {
        input.setCustomValidity('Completá este campo.');
        input.reportValidity();
        return;
      }
    }
    const company = $('#company').value.trim();
    const objective = goal.value === 'custom' ? question.value.trim() : goal.selectedOptions[0].textContent;
    const lines = ['VOXXEL.AI — PLAN DEL PILOTO', ''];
    if (company) lines.push('Proyecto: ' + company);
    lines.push('Objetivo: ' + objective, 'Lugar: ' + point.value.trim(), '',
      'QUÉ VAMOS A MEDIR', goals[goal.value].scope, '',
      'CÓMO LO VALIDAMOS',
      'Acordar el período, la medida de referencia y el criterio de éxito con el equipo a cargo.',
      'Usar una muestra autorizada de video. Revisar cobertura, iluminación, acceso a las imágenes y plazo de conservación.',
      'Contrastar los eventos con registros o una revisión manual. Cuantificar omisiones y falsas alertas.');
    const result = calculate();
    if (result) {
      const [trips,minutes,days,rate] = inputs.map(input => format.format(input.valueAsNumber));
      lines.push('', 'ESTIMACIÓN ILUSTRATIVA', trips + ' viajes por día · ' + minutes + ' minutos a recuperar por viaje · ' + days + ' días por mes.',
        'Costo evitable por hora: USD ' + rate + '.', result, 'Excluye instalación, software y soporte.');
    }
    lines.push('', 'Borrador generado en tu dispositivo. El equipo de Voxxel no recibió una copia.');
    const url = URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'voxxel-brief-piloto.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    status.textContent = 'Plan generado. Podés compartir el archivo con tu equipo.';
  });

  for (const button of document.querySelectorAll('[data-open-dialog]')) {
    const dialog = document.getElementById(button.dataset.openDialog);
    button.addEventListener('click', () => dialog.showModal());
    dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  }
})();
