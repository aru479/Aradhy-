(()=>{
const $=s=>document.querySelector(s),app=$('#app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const data=()=>window.SAE_RESEARCH, evo=()=>window.SAE_EVOLUTION;
const paper=id=>data().papers.find(p=>p.id===id);
function renderEvolution(){
 const e=evo();
 app.innerHTML='<div class="research-hero compact"><div><div class="research-kicker">COMPARATIVE ANALYSIS · 1936—2020</div><h2>'+esc(e.title)+'</h2><p>'+esc(e.subtitle)+'</p></div><div class="research-count"><strong>5</strong><span>DEVELOPMENT PHASES</span><i></i><strong>'+e.links.length+'</strong><span>CONCEPT CONNECTIONS</span></div></div>'+
 '<div class="evolution-intro"><span class="evolution-eyebrow">THE BIG PICTURE</span><p>The papers are grouped into five phases. The sequence is chronological and thematic; it does not imply that every later paper directly derives from every earlier one.</p></div>'+
 '<div class="evolution-timeline">'+e.phases.map((phase,i)=>'<section class="evolution-phase"><div class="evolution-phase-marker"><span>'+String(i+1).padStart(2,'0')+'</span><i></i></div><div class="evolution-phase-body"><div class="evolution-phase-meta">'+esc(phase.years)+' · '+esc(phase.name)+'</div><h3>'+esc(phase.name.replace(/^.+?· /,''))+'</h3><p>'+esc(phase.summary)+'</p><div class="evolution-paper-grid">'+phase.papers.map(id=>{const p=paper(id);return '<button class="evolution-paper" data-open-paper="'+id+'"><span>'+esc(p.year)+'</span><b>'+esc(p.short)+'</b><small>'+esc(p.authors)+'</small><em>OPEN ANALYSIS ↗</em></button>'}).join('')+'</div><div class="evolution-connection"><b>HOW THESE PAPERS CONNECT</b><p>'+esc(phase.connection)+'</p></div></div></section>').join('')+'</div>'+
 '<section class="evolution-section"><div class="research-kicker">CROSS-PAPER CONNECTIONS</div><h3>Where ideas meet</h3><div class="evolution-link-list">'+e.links.map(l=>'<article class="evolution-link"><div class="evolution-link-title"><b>'+esc(paper(l.from).short)+'</b><span>→</span><b>'+esc(paper(l.to).short)+'</b></div><h4>'+esc(l.label)+'</h4><p>'+esc(l.note)+'</p></article>').join('')+'</div></section>'+
 '<section class="evolution-section"><div class="research-kicker">ANALYST SYNTHESIS</div><h3>What the combined reading tells us</h3><div class="evolution-synthesis">'+e.synthesis.map(s=>'<article><h4>'+esc(s.title)+'</h4><p>'+esc(s.body)+'</p></article>').join('')+'</div></section>'+
 '<section class="evolution-section evolution-cautions"><div class="research-kicker">SOURCE AND INTERPRETATION CONTROL</div><h3>Read the connections carefully</h3><ul>'+e.cautions.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>';
 app.querySelectorAll('[data-open-paper]').forEach(b=>b.onclick=()=>{window.SAE_RESEARCH_TAB('research',b.dataset.openPaper)});
}
window.SAE_EVOLUTION_RENDER=renderEvolution;
})();