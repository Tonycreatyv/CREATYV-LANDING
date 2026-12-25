(() => {
  'use strict';
  // Optional: set a GA4 ID only after the owner chooses measurement and reviews the privacy disclosure.
  const measurementId = '';
  if (/^G-[A-Z0-9]+$/.test(measurementId)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    const tag = document.createElement('script');
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
    tag.async = true;
    document.head.append(tag);
    window.gtag('js', new Date());
    window.gtag('config', measurementId);
  }
  const track = (name, fields = {}) => {
    // No messages, user identifiers, phone numbers, or order data are accepted here.
    if (measurementId && typeof window.gtag === 'function') window.gtag('event', name, fields);
  };

  const dialog = document.getElementById('santa-dialog');
  const open = document.querySelector('[data-santa-open]');
  const close = document.querySelector('[data-santa-close]');
  const simulate = document.querySelector('[data-santa-simulate]');
  const wave = dialog.querySelector('[data-wave-state]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let waveTimer;
  let goingToChat = false;
  const transcript = dialog.querySelector('.santa-transcript');
  const chatLink = dialog.querySelector('[data-santa-chat]');
  chatLink?.addEventListener('click', () => { goingToChat = true; dialog.close(); });
  const status = document.getElementById('santa-call-status');
  open.addEventListener('click', () => {
    track('santa_cta_click', {mode: 'preview'});
    status.textContent = 'En la versión en vivo, aquí comienza la llamada.';
    window.clearTimeout(waveTimer);
    if (wave) wave.dataset.waveState = 'ready';
    transcript.hidden = true;
    simulate.hidden = false;
    dialog.showModal();
    close.focus();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    window.clearTimeout(waveTimer);
    if (wave) wave.dataset.waveState = 'ready';
    if (goingToChat) {
      goingToChat = false;
      document.getElementById('chat-demo-title')?.focus({preventScroll:true});
    } else open.focus();
  });
  simulate.addEventListener('click', () => {
    track('santa_preview_example_open');
    status.textContent = 'Así podría responder Santa.';
    if (wave && !reduced.matches) {
      wave.dataset.waveState = 'playing';
      waveTimer = window.setTimeout(() => { wave.dataset.waveState = 'ready'; }, 1450);
    }
    transcript.hidden = false;
    simulate.hidden = true;
    close.focus();
  });

  document.querySelector('.santa-example a[href="/demo/"]')?.addEventListener('click', () => track('santa_followup_demo_click'));


  // Live integration checklist: record santa_call_connected once from the SDK's confirmed
  // connect callback (not from clicks); record first reply from a real agent response,
  // without text/audio/IDs. No such events are emitted by this simulation.
})();
