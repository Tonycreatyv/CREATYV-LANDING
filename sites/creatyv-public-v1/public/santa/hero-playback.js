const video=document.querySelector('#inicio video');const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(video){const sync=()=>{if(reduce.matches){video.autoplay=false;video.pause();}else{video.autoplay=true;video.play().catch(()=>{});}};reduce.addEventListener('change',sync);sync();}
