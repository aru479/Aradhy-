(()=>{
  const root=document.documentElement;
  const reduceQuery=window.matchMedia("(prefers-reduced-motion: reduce)");
  const fineQuery=window.matchMedia("(pointer: fine)");
  let reduce=reduceQuery.matches;
  let fine=fineQuery.matches;
  root.classList.add("motion-ready");
  if(reduce) root.classList.add("reduced-motion");
  let pointer=null, ring=null, raf=0, x=0, y=0, tx=0, ty=0;
  function ensureCursor(){
    if(reduce||!fine){
      pointer?.remove();ring?.remove();pointer=null;ring=null;
      root.classList.add("motion-native-cursor");
      return;
    }
    root.classList.remove("motion-native-cursor");
    if(!pointer){
      pointer=document.createElement("span");pointer.className="cursor-dot";pointer.setAttribute("aria-hidden","true");
      ring=document.createElement("span");ring.className="cursor-ring";ring.setAttribute("aria-hidden","true");
      document.body.append(pointer,ring);
    }
  }
  ensureCursor();
  if(fine&&!reduce){
    pointer=document.createElement("span");
    pointer.className="cursor-dot";
    pointer.setAttribute("aria-hidden","true");
    ring=document.createElement("span");
    ring.className="cursor-ring";
    ring.setAttribute("aria-hidden","true");
    document.body.append(pointer,ring);
    document.addEventListener("pointermove",e=>{
      x=e.clientX;y=e.clientY;
      if(!raf) raf=requestAnimationFrame(draw);
    },{passive:true});
    function draw(){
      tx+=(x-tx)*.32;ty+=(y-ty)*.32;
      pointer.style.transform="translate3d("+x+"px,"+y+"px,0) translate(-50%,-50%)";
      ring.style.transform="translate3d("+tx+"px,"+ty+"px,0) translate(-50%,-50%)";
      raf=0;
      if(Math.abs(x-tx)+Math.abs(y-ty)>.2) raf=requestAnimationFrame(draw);
    }
    const interactive="a,button,input,summary,.module-card,.course-tile,.option,.lesson-btn";
    document.addEventListener("pointerover",e=>{
      if(e.target.closest(interactive)) root.classList.add("cursor-hover");
    });
    document.addEventListener("pointerout",e=>{
      const next=e.relatedTarget instanceof Element?e.relatedTarget:null;
      if(e.target.closest(interactive)&&!next?.closest(interactive)) root.classList.remove("cursor-hover");
    });
    document.addEventListener("pointerdown",()=>root.classList.add("cursor-press"));
    document.addEventListener("pointerup",()=>root.classList.remove("cursor-press"));
    document.addEventListener("pointercancel",()=>root.classList.remove("cursor-press"));
    document.addEventListener("pointerleave",()=>root.classList.remove("cursor-hover","cursor-press"));
  }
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
    reduce=reduceQuery.matches;fine=fineQuery.matches;
    root.classList.toggle("reduced-motion",reduce);
    ensureCursor();
    if(reduce||!fine){
      root.classList.remove("cursor-hover","cursor-press");
      if(raf) cancelAnimationFrame(raf);
      raf=0;
    }
  }
  reduceQuery.addEventListener?.("change",updateMotion);
  fineQuery.addEventListener?.("change",updateMotion);
  document.addEventListener("click",e=>{
    const target=e.target.closest("button,.module-card,.course-tile");
    if(!target||reduce||!fine||target.disabled||!target.isConnected) return;
    const rect=target.getBoundingClientRect();
    const ripple=document.createElement("span");
    ripple.className="interaction-ripple";
    ripple.style.left=(e.clientX-rect.left)+"px";
    ripple.style.top=(e.clientY-rect.top)+"px";
    target.appendChild(ripple);
    ripple.addEventListener("animationend",()=>ripple.remove(),{once:true});
  });
})();