(() => {
  'use strict';
  const options=[...document.querySelectorAll('[data-tone]')];
  const sample=document.getElementById('tone-greeting');
  const greetings={
    close:'«¡Hola! Contame qué ocupás y te ayudo.»',
    pro:'«Gracias por llamar. ¿En qué podemos ayudarle?»',
    character:'«Va, contame qué ocupás y vamos al grano.»'
  };
  for(const option of options) option.addEventListener('click',()=>{
    const key=option.dataset.tone;
    if(!Object.hasOwn(greetings,key))return;
    for(const item of options)item.setAttribute('aria-pressed',String(item===option));
    sample.textContent=greetings[key];
  });
})();
