(()=>{
  const root=document.documentElement;
  const reduceQuery=window.matchMedia("(prefers-reduced-motion: reduce)");
  const fineQuery=window.matchMedia("(pointer: fine)");
  const coarseQuery=window.matchMedia("(pointer: coarse)");
  let reduce=reduceQuery.matches;
  let fine=fineQuery.matches&&!coarseQuery.matches;
  let pointer=null, pointerListeners=false, pointerX=0, pointerY=0;

  if(reduce) root.classList.add("reduced-motion");

  function ensureCursor(){
    if(reduce||!fine){
      pointer?.remove();
      pointer=null;
      root.classList.remove("motion-ready","cursor-hover","cursor-press");
      root.classList.add("motion-native-cursor");
      return;
    }
    root.classList.remove("motion-native-cursor");
    if(!pointer){
      pointer=document.createElement("span");
      pointer.className="cursor-dot";
      pointer.setAttribute("aria-hidden","true");
      document.body.append(pointer);
    }
    root.classList.add("motion-ready");
  }

  function bindPointerListeners(){
    if(pointerListeners||reduce||!fine) return;
    pointerListeners=true;
    document.addEventListener("pointermove",e=>{
      if(e.pointerType==="touch") return;
      pointerX=e.clientX;
      pointerY=e.clientY;
      if(pointer){
        pointer.style.transform="translate3d("+pointerX+"px,"+pointerY+"px,0) translate(-50%,-50%)";
      }
    },{passive:true});
    const interactive="a,button,input,summary,.module-card,.course-tile,.option,.lesson-btn";
    document.addEventListener("pointerover",e=>{
      if(e.target instanceof Element&&e.target.closest(interactive)) root.classList.add("cursor-hover");
    });
    document.addEventListener("pointerout",e=>{
      const target=e.target instanceof Element?e.target:null;
      const next=e.relatedTarget instanceof Element?e.relatedTarget:null;
      if(target?.closest(interactive)&&!next?.closest(interactive)) root.classList.remove("cursor-hover");
    });
    document.addEventListener("pointerdown",e=>{
      if(e.pointerType!=="touch") root.classList.add("cursor-press");
    });
    document.addEventListener("pointerup",()=>root.classList.remove("cursor-press"));
    document.addEventListener("pointercancel",()=>root.classList.remove("cursor-press"));
    document.addEventListener("pointerleave",()=>root.classList.remove("cursor-hover","cursor-press"));
    document.addEventListener("visibilitychange",()=>{
      if(document.hidden) root.classList.remove("cursor-hover","cursor-press");
    });
  }

  ensureCursor();
  bindPointerListeners();

  const revealTargets="#app > *, .module-card, .course-tile, .reading, .side-panel, .quiz-panel, .stats > div";
  if(!reduce&&"IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.08,rootMargin:"0px 0px -28px 0px"});
    const observe=()=>document.querySelectorAll(revealTargets).forEach(el=>{
      if(!el.classList.contains("is-visible")&&!el.classList.contains("reveal-pending")){
        el.classList.add("reveal-pending");
        observer.observe(el);
      }
    });
    observe();
    const app=document.querySelector("#app");
    if(app) new MutationObserver(observe).observe(app,{childList:true,subtree:true});
  }

  function updateMotion(){
    reduce=reduceQuery.matches;
    fine=fineQuery.matches&&!coarseQuery.matches;
    root.classList.toggle("reduced-motion",reduce);
    ensureCursor();
    if(!reduce&&fine) bindPointerListeners();
  }
  reduceQuery.addEventListener?.("change",updateMotion);
  fineQuery.addEventListener?.("change",updateMotion);
  coarseQuery.addEventListener?.("change",updateMotion);

  document.addEventListener("click",e=>{
    if(!(e.target instanceof Element)||reduce||!fine||e.detail===0) return;
    const target=e.target.closest("button,.module-card,.course-tile");
    if(!target||target.disabled||!target.isConnected) return;
    const rect=target.getBoundingClientRect();
    const ripple=document.createElement("span");
    ripple.className="interaction-ripple";
    ripple.setAttribute("aria-hidden","true");
    ripple.style.left=Math.max(0,Math.min(rect.width,e.clientX-rect.left))+"px";
    ripple.style.top=Math.max(0,Math.min(rect.height,e.clientY-rect.top))+"px";
    target.appendChild(ripple);
    ripple.addEventListener("animationend",()=>ripple.remove(),{once:true});
    window.setTimeout(()=>ripple.remove(),650);
  });
})();
