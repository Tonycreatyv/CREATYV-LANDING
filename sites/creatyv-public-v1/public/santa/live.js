import {callWindow} from './call-window.js';
const panel=document.getElementById('panel');
const id=panel.dataset.voiceAgent || 'agent_6201ma270t1mfzeasfskr470yat1';
const character=panel.dataset.personaje || 'Santa';
const hosts=new Set(['creatyv.io','www.creatyv.io']);
const ui=Object.fromEntries(['open','panel','close','status','clock','progress','call','call-label'].map(key=>[key,document.getElementById(key)]));
let phase='idle', session=null, generation=0, connectingTimer=null, attemptPending=false;
const text=(line)=>ui.status.textContent=line;
function display(elapsed){ui.clock.textContent='0:'+String(elapsed).padStart(2,'0');ui.progress.value=elapsed;}
function controls(){
  ui.call.dataset.phase=phase;
  ui.call.disabled=phase==='closing'||(attemptPending&&phase==='idle');
  ui.call.setAttribute('aria-pressed',String(phase==='live'));
  ui['call-label'].textContent=phase==='connecting'?'Cancelar conexión':phase==='live'?'Colgar':phase==='closing'?'Colgando…':'Iniciar llamada';
}
async function safeEnd(s){if(s){try{await s.endSession();}catch{}}}
const timer=callWindow({render:display,end:()=>void stop('Se acabaron los 45 segundos. La llamada se cerró.')});
function clearConnecting(){clearTimeout(connectingTimer);connectingTimer=null;}
async function stop(line){
  if(phase==='idle'||phase==='closing')return;
  ++generation; clearConnecting(); timer.stop();
  const active=session; session=null;
  phase='closing';controls();
  text(line);
  await safeEnd(active);
  phase='idle';controls();
}
async function start(){
  if(phase!=='idle'||attemptPending)return;
  if(!hosts.has(location.hostname)){text('Abrí creatyv.io/santa para hacer la llamada.');return;}
  if(!navigator.mediaDevices?.getUserMedia){text('Abrí esta página en Safari o Chrome para permitir el micrófono.');return;}
  const current=++generation;
  phase='connecting';attemptPending=true;display(0);controls();text(`Conectando con ${character}…`);
  connectingTimer=setTimeout(()=>{if(current===generation&&phase==='connecting')void stop('No se pudo conectar. Podés volver a intentar.');},23000);
  try{
    const {Conversation}=await import('./eleven-sdk.js');
    if(current!==generation)return;
    const next=await Conversation.startSession({
      agentId:id,connectionType:'websocket',
      onConnect:()=>{if(current!==generation)return;clearConnecting();phase='live';text(`Al aire. ${character} te escucha.`);controls();timer.start();},
      onDisconnect:()=>{if(current===generation)void stop('La llamada terminó.');},
      onError:()=>{if(current===generation)void stop('Se cortó la conexión. Si querés, probá de nuevo.');}
    });
    if(current!==generation){await safeEnd(next);return;}
    session=next;
  }catch(err){
    if(current===generation){
      const denied=err?.name==='NotAllowedError'||/permission|denied|microphone/i.test(err?.message??'');
      void stop(denied?'Permití el micrófono en tu navegador e intentá de nuevo.':'No se pudo iniciar la llamada. Probá más tarde.');
    }
  }finally{attemptPending=false;controls();}
}
ui.open.addEventListener('click',()=>{if(phase==='idle'){display(0);text('¿Qué le vas a pedir?');}ui.panel.showModal();});
ui.call.addEventListener('click',()=>phase==='idle'?void start():void stop('Colgaste. La llamada se cerró.'));
ui.close.addEventListener('click',()=>{void stop('La llamada se cerró.');ui.panel.close();});
ui.panel.addEventListener('cancel',()=>void stop('La llamada se cerró.'));
window.addEventListener('pagehide',()=>void stop('La llamada se cerró.'));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='live')void stop('Se cerró la llamada al salir de la página.');else timer.check();});
