(()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if(reduce||!fine)return;
  const halo=document.createElement('span');halo.className='cursor-halo';halo.setAttribute('aria-hidden','true');
  const core=document.createElement('span');core.className='cursor-core';core.setAttribute('aria-hidden','true');
  document.body.append(halo,core);document.body.classList.add('custom-cursor');
  let x=-100,y=-100,hx=-100,hy=-100,frame=0,visible=false;
  const target=node=>node&&node.nodeType===1&&typeof node.closest==='function'?node.closest('a,button,[role="button"],summary,input,select,label,.study-card,.course-tile'):null;
  const move=e=>{x=e.clientX;y=e.clientY;if(!visible){visible=true;halo.classList.add('is-visible');core.classList.add('is-visible');}core.style.transform='translate3d('+x+'px,'+y+'px,0)';if(!frame)frame=requestAnimationFrame(tick);};
  function tick(){hx+=(x-hx)*.23;hy+=(y-hy)*.23;halo.style.transform='translate3d('+hx+'px,'+hy+'px,0)';if(Math.abs(x-hx)+Math.abs(y-hy)>.15){frame=requestAnimationFrame(tick)}else frame=0;}
  document.addEventListener('pointermove',move,{passive:true});
  document.addEventListener('pointerover',e=>{if(target(e.target))halo.classList.add('is-active');});
  document.addEventListener('pointerout',e=>{const from=target(e.target),to=target(e.relatedTarget);if(from&&!to)halo.classList.remove('is-active');});
  document.addEventListener('pointerdown',()=>halo.classList.add('is-pressed'));
  document.addEventListener('pointerup',()=>halo.classList.remove('is-pressed'));
  document.addEventListener('pointerleave',()=>{visible=false;halo.classList.remove('is-visible','is-active','is-pressed');core.classList.remove('is-visible');});
  window.addEventListener('blur',()=>{visible=false;halo.classList.remove('is-visible','is-active','is-pressed');core.classList.remove('is-visible');});
})();
