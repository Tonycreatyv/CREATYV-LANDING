(() => {
  'use strict';
  const drawer = document.getElementById('business-drawer');
  const exit = drawer.querySelector('[data-business-close]');
  const quote = drawer.querySelector('[data-business-quote]');
  const answer = drawer.querySelector('.business-answer');
  const choices = [...drawer.querySelectorAll('[data-business-topic]')];
  const topics = {
    test: ['Probalo antes de decidir', 'Hacé de cliente con una solicitud ficticia y mirá cómo se registra. Para una muestra con tu marca, hay que definir una pregunta frecuente de tu negocio.'],
    whatsapp: ['WhatsApp va por separado', 'Si tu canal ya está conectado y autorizado, evaluamos si la respuesta puede salir desde tu WhatsApp Business. El Santa de la portada es una prueba web, no un número de WhatsApp.'],
    orders: ['Pedidos o citas, con tus reglas', 'Puede recoger una solicitud y pasarla a tu equipo. Para confirmar pedidos o citas reales, primero hay que verificar tu proceso y conectar el catálogo o el calendario.']
  };
  let opener;
  let openingQuote=false;
  for (const b of document.querySelectorAll('[data-business-open]')) b.addEventListener('click', () => {
    opener=b; openingQuote=false; answer.hidden=true;
    for (const choice of choices) choice.setAttribute('aria-pressed','false');
    drawer.showModal(); exit.focus();
  });
  exit.addEventListener('click', () => drawer.close());
  drawer.addEventListener('close', () => {if (!openingQuote) opener?.focus();});
  for (const choice of choices) choice.addEventListener('click', () => {
    for (const b of choices) b.setAttribute('aria-pressed', String(b===choice));
    [drawer.querySelector('#business-answer-title').textContent, drawer.querySelector('#business-answer-content').textContent] = topics[choice.dataset.businessTopic];
    answer.hidden=false;
  });
  drawer.querySelector('[data-business-example]')?.addEventListener('click', () => drawer.close());
  quote.addEventListener('click', () => {
    openingQuote=true;
    drawer.close();
    const entry=document.querySelector('#contacto [data-proposal]');
    entry?.click();
  });
})();
