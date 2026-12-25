(() => {
  'use strict';
  const button = document.querySelector('[data-mirador-replay]');
  const thread = document.querySelector('[data-mirador-thread]');
  const result = document.querySelector('[data-mirador-result]');
  if (!button || !thread || !result) return;
  let timers=[];
  const bubbles=[...thread.querySelectorAll('.mirador-bubble')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  button.addEventListener('click', () => {
    timers.forEach(clearTimeout);timers=[];
    for(const b of bubbles)b.hidden=false;
    result.hidden=false;
    if (reduced.matches) return;
    result.hidden=true;
    for (const b of bubbles) b.hidden=true;
    bubbles.forEach((b,i)=>timers.push(setTimeout(()=>{b.hidden=false;},i*650)));
    timers.push(setTimeout(()=>{result.hidden=false;},1720));
  });
})();
