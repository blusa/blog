(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const language = $('#language');
  let lang = 'en';
  try {
    if (localStorage.getItem('voxxel-lang') === 'es') lang = 'es';
  } catch { /* A blocked storage API should not disable the language control. */ }

  const labels = {
    en: {pause:'Pause animation', play:'Play animation', replay:'Replay animation'},
    es: {pause:'Pausar la animación', play:'Reproducir la animación', replay:'Repetir la animación'}
  };
  const translations = [...document.querySelectorAll('[data-es], [data-alt-es], [data-label-es]')].map(node => {
    const attr = node.dataset.altEs ? 'alt' : node.dataset.labelEs ? 'aria-label' : null;
    const en = attr ? node.getAttribute(attr) : node.textContent;
    const es = node.dataset.es || node.dataset.altEs || node.dataset.labelEs;
    return () => {
      const value = lang === 'es' ? es : en;
      if (attr) node.setAttribute(attr, value);
      else node.textContent = value;
    };
  });

  function setLanguage() {
    document.documentElement.lang = lang;
    for (const update of translations) update();
    language.textContent = lang === 'en' ? 'ES' : 'EN';
    language.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
    for (const button of document.querySelectorAll('.motion')) {
      control(button.dataset.action || 'replay', button);
    }
    if ($('.copy')) {
      $('.copy').title = $('.copy').getAttribute('aria-label');
      $('.feedback').textContent = '';
    }
  }
  language.addEventListener('click', () => {
    lang = lang === 'en' ? 'es' : 'en';
    try { localStorage.setItem('voxxel-lang', lang); } catch {}
    setLanguage();
  });
  setLanguage();
  language.hidden = false;

  const mine = $('.mine');
  if (!mine) return; // The error page shares the language switch.
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const cloud = $('.cloud');
  const motion = $('.motion');
  let animations = [];

  function control(action, button = motion) {
    button.dataset.action = action;
    button.setAttribute('aria-label', labels[lang][action]);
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

  function setupScene(figure) {
    const clip = document.createElement('video');
    if (!clip.canPlayType('video/mp4')) return;
    clip.muted = true;
    clip.playsInline = true;
    clip.preload = 'none';
    clip.setAttribute('aria-hidden', 'true');

    const button = motion.cloneNode(true);
    button.hidden = false;
    button.setAttribute('aria-describedby', figure.closest('section').getAttribute('aria-labelledby'));
    control('play', button);
    figure.append(clip, button);

    // Keep the user's choice separate from temporary pauses while scrolling.
    let requested = !reducedMotion.matches && !navigator.connection?.saveData;
    let visible = false;
    function sync() {
      if (!requested || !visible || document.hidden) {
        clip.pause();
        return;
      }
      if (!clip.src) clip.src = figure.dataset.src;
      if (clip.ended) clip.currentTime = 0;
      clip.play().catch(error => {
        if (error.name === 'AbortError') return;
        requested = false;
        control('play', button);
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .42) visible = true;
      else if (entry.intersectionRatio < .05) visible = false;
      sync();
    }, {threshold:[.05, .42]});
    observer.observe(figure);
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        requested = false;
        sync();
      }
    });
    button.addEventListener('click', () => {
      requested = clip.paused;
      visible = true;
      sync();
    });
    clip.addEventListener('play', () => control('pause', button));
    clip.addEventListener('playing', () => figure.classList.add('has-frame'));
    clip.addEventListener('pause', () => control('play', button));
    clip.addEventListener('ended', () => {
      requested = false;
      control('replay', button);
    });
    clip.addEventListener('error', () => {
      requested = false;
      observer.disconnect();
      figure.classList.remove('has-frame');
      button.hidden = true;
    });
  }
  if ('IntersectionObserver' in window) document.querySelectorAll('.scene').forEach(setupScene);

  const copy = $('.copy');
  if (navigator.clipboard?.writeText) {
    const address = $('#email');
    const feedback = $('.feedback');
    let clearFeedback;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address.textContent);
        feedback.textContent = lang === 'en' ? 'Email address copied' : 'Correo copiado';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        feedback.textContent = lang === 'en' ? 'Select Copy to save the address' : 'Seleccioná Copiar para guardar el correo';
      }
      clearTimeout(clearFeedback);
      clearFeedback = setTimeout(() => { feedback.textContent = ''; }, 3500);
    });
  }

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
