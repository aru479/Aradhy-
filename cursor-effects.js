(()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if(reduce||!fine)return;
  const halo=document.createElement('span');halo.className='cursor-halo';halo.setAttribute('aria-hidden','true');
  const core=document.createElement('span');core.className='cursor-core';core.setAttribute('aria-hidden','true');
  document.body.append(halo,core);document.body.classList.add('custom-cursor');
  let x=-100,y=-100,hx=-100,hy=-100,frame=0,visible=false,active=false,pressed=false;
  const move=e=>{x=e.clientX;y=e.clientY;if(!visible){visible=true;halo.classList.add('is-visible');core.classList.add('is-visible');}core.style.transform='translate3d('+x+'px,'+y+'px,0)';if(!frame)frame=requestAnimationFrame(tick);};
  function tick(){hx+=(x-hx)*.23;hy+=(y-hy)*.23;halo.style.transform='translate3d('+hx+'px,'+hy+'px,0)';if(Math.abs(x-hx)+Math.abs(y-hy)>.15){frame=requestAnimationFrame(tick)}else frame=0;}
  const target=e=>e.target.closest('a,button,[role="button"],summary,input,select,label,.study-card,.course-tile');
  document.addEventListener('pointermove',move,{passive:true});
  document.addEventListener('pointerover',e=>{if(target(e)){active=true;halo.classList.add('is-active');}});
  document.addEventListener('pointerout',e=>{if(target(e)&&!target(e.relatedTarget)){active=false;halo.classList.remove('is-active');}});
  document.addEventListener('pointerdown',()=>{pressed=true;halo.classList.add('is-pressed');});
  document.addEventListener('pointerup',()=>{pressed=false;halo.classList.remove('is-pressed');});
  document.addEventListener('pointerleave',()=>{visible=false;halo.classList.remove('is-visible');core.classList.remove('is-visible');});
  window.addEventListener('blur',()=>{visible=false;halo.classList.remove('is-visible');core.classList.remove('is-visible');});
})();
