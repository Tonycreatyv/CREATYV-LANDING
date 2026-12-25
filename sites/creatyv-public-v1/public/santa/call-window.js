export function callWindow({seconds=45,now=Date.now,every=setInterval,clear=clearInterval,render,end}) {
  let timer=null, deadline=null;
  function stop() { if(timer!==null) clear(timer); timer=null; deadline=null; }
  function check() {
    if(deadline===null) return;
    const left=Math.max(0,Math.ceil((deadline-now())/1000));
    render(seconds-left);
    if(left===0){stop();end();}
  }
  return {stop,check,start(){stop();deadline=now()+seconds*1000;render(0);timer=every(check,100);}};
}
