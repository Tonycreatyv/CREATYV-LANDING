const stories=window.CREATYVFilms.main;
const q=(s)=>document.querySelector(s);
const el=(tag,text,cls)=>{const x=document.createElement(tag);if(text)x.textContent=text;if(cls)x.className=cls;return x;};
const tabs=[...document.querySelectorAll('[data-story]')];
const card=q('#story-card'), log=q('#story-messages'), result=q('#story-result'), next=q('#story-next'), step=q('#story-step');
let key='consulta', i=1, picked='';
const lines=(data)=>data.frames.slice(0,i+1).flatMap((f)=>f.messages).slice(-3);
function render(){
  const s=stories[key], f=s.frames[i], done=Boolean(f.complete), r=s.receipt;
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.story===key)));
  q('#story-name').textContent=s.business;q('#story-avatar').textContent=s.avatar;
  card.replaceChildren();
  if(s.card){const photo=el('img');photo.src='/'+s.card.image;photo.alt=s.card.alt;photo.loading='lazy';card.append(photo);}
  const info=el('div');info.append(el('small',s.example),el('h3',s.card?.name??s.business),el('p',s.card?.description??s.context));if(s.card?.price)info.append(el('strong',s.card.price));card.append(info);
  const messages=lines(s);
  if(done&&picked&&['consulta','reserva'].includes(key)){
    messages.splice(-2,2,{role:'customer',text:'Me sirve: '+picked+'.'},
      {role:'business',text:(key==='consulta'?'Tu visita a Casa Mirador queda agendada para ':'Tu reserva para 4 queda confirmada para el sábado a las ')+picked+'.'});
  }
  log.replaceChildren(...messages.map(m=>el('p',m.text,m.role==='customer'?'customer':'business-reply')));
  if(f.options){const options=el('div',null,'chat-options');for(const [label] of f.options){const b=el('button',label);b.type='button';b.onclick=()=>{picked=label;i++;render();};options.append(b);}log.append(options);}
  next.textContent=done?'Repetir chat':f.options?'Usar primer horario':'Continuar chat';
  step.textContent=done?'Completado':f.stage;
  result.dataset.complete=String(done);
  result.replaceChildren(el('small','PARA TU EQUIPO'),el('h3',done?r.status:'Primero, la conversación'),el('p',done?[r.name,r.item].filter(Boolean).join(' · '):'Acá aparece el resultado cuando completás el chat.'));
  if(done&&(picked||r.day||r.time))result.append(el('p',picked||[r.day,r.time].filter(Boolean).join(' · ')));
  if(done&&r.notice)result.append(el('small',r.notice));
}
next.addEventListener('click',()=>{const s=stories[key],f=s.frames[i];if(f.complete){picked='';i=1;}else{if(f.options)picked=f.options[0][0];i++;}render();});
for(const t of tabs)t.addEventListener('click',()=>{key=t.dataset.story;i=1;picked='';render();});
render();
