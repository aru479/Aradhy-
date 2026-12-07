(()=>{
const $=s=>document.querySelector(s),app=$("#app");
let view="overview",lesson=0,quiz={items:[],pos:0,score:0,answered:false,done:false,selected:null};
const meta={
 overview:["Choose a module to begin.","Simple explanations, visual summaries and useful revision prompts."],
 m1:["Module I · The Inner Self","Discover who you are beyond labels, recognise your strengths and practise thoughtful self-regulation."],
 m2:["Module II · The Outer Self","Explore how family, peers, groups, culture and digital spaces shape the social self."],
 h1:["Science of Happiness · I","Understand happiness, PERMA flourishing and the distinction between Sukha and Ananda."],
 h2:["Science of Happiness · II","Learn about stress, difficult emotions, coping, mindfulness and meaningful relationships."],
 quiz:["Quiz & Revision","Check your understanding, then review terms across all four modules."]
};
const icons={m1:"◎",m2:"◌",h1:"☼",h2:"≈"};
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function search(){return ($("#search").value||"").trim().toLowerCase();}
function setView(v){
 if(!meta[v]) return;
 view=v;lesson=0;quiz={items:[],pos:0,score:0,answered:false,done:false,selected:null};
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===v));
 $("#heading").textContent=meta[v][0];$("#subheading").textContent=meta[v][1];
 $("#search").value="";$("#search").placeholder=v==="quiz"?"Search glossary terms…":"Search concepts, terms and examples…";
 render();
 if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.querySelector(".workspace-head").scrollIntoView({behavior:"smooth",block:"start"});
 closeMenu();
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.go)));
function closeMenu(){
 const nav=$("#nav"),button=$("#menu");nav.classList.remove("open");button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Open navigation");
}
$("#menu").addEventListener("click",()=>{
 const nav=$("#nav"),button=$("#menu"),open=!nav.classList.contains("open");
 nav.classList.toggle("open",open);button.setAttribute("aria-expanded",String(open));button.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
document.addEventListener("click",e=>{if(!e.target.closest("#nav")&&!e.target.closest("#menu"))closeMenu();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
$("#search").addEventListener("input",()=>render());
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#search").focus();}});
function flow(title,steps,note=""){return '<div class="visual-panel"><div class="visual-title">'+esc(title)+'</div><div class="flow-row">'+steps.map((x,i)=>(i?'<span class="flow-arrow">→</span>':'')+'<div class="flow-node">'+esc(x)+'</div>').join("")+'</div>'+(note?'<div class="diagram-note">'+esc(note)+'</div>':'')+'</div>';}
function visual(id,s){
 if(id==="m1"){
  if(s.title.includes("East and West"))return '<div class="grid-two"><div class="compare-card"><h4>WESTERN PERSPECTIVE</h4><p><b>Nature:</b> personal mind</p><p><b>Mind:</b> thoughts and feelings are central</p><p><b>Goal:</b> mental wellbeing, self-expression and self-actualisation</p></div><div class="compare-card"><h4>INDIAN PERSPECTIVE</h4><p><b>Nature:</b> timeless, universal spirit</p><p><b>Mind:</b> thoughts can be tools or disturbances</p><p><b>Goal:</b> spiritual freedom (Moksha)</p></div></div><div class="diagram-note">This is the broad comparison made by the uploaded slide; it should not be treated as a description of every Western or Indian tradition.</div>';
  if(s.title.includes("identity"))return flow("FIVE DIMENSIONS OF IDENTITY",["Personal self","Social self","Academic / professional","Relational self","Aspirational self"]);
  if(s.title.includes("strengths"))return '<div class="grid-two"><div class="compare-card"><h4>STRENGTHS</h4><ul><li>Empathy</li><li>Creativity</li><li>Leadership</li><li>Communication</li><li>Resilience</li><li>Curiosity</li><li>Responsibility</li><li>Adaptability</li></ul></div><div class="compare-card"><h4>AREAS FOR GROWTH</h4><ul><li>Procrastination</li><li>Overthinking</li><li>Time management</li><li>Anger management</li><li>Fear of criticism</li><li>Difficulty saying no</li><li>Lack of confidence</li></ul></div></div>';
  if(s.title.includes("iceberg"))return flow("LOOK BENEATH THE SURFACE",["Visible emotion","Possible hurt","Fear / rejection","Disappointment","Need to be heard"]);
  if(s.title.includes("reaction"))return flow("STOP WORKFLOW",["STOP","TAKE A BREATH","OBSERVE","PROCEED"],"Create a pause between emotion and action.");
  if(s.title.includes("self-esteem"))return flow("HEALTHY SELF-ESTEEM",["Accept strengths & limits","Learn from mistakes","Receive feedback","Respect self & others","Value beyond approval"]);
 }
 if(id==="m2"){
  if(s.title.includes("family"))return flow("RELATIONSHIP PATHWAY",["Family models values","Attachment & security","Friendship & trust","Social skills"]);
  if(s.title.includes("peer"))return flow("PEER INFLUENCE CHECK",["Group influence","Positive or negative?","Compare with values","Choose to follow or stand apart"]);
  if(s.title.includes("Social identity"))return flow("SOCIAL IDENTITY",["Group membership","Self-categorisation","In-group / out-group","Multiple identities"]);
  if(s.title.includes("Culture"))return flow("CULTURE & DIVERSITY",["Norms & traditions","Different orientations","Exposure to diversity","Broader perspective"]);
  if(s.title.includes("Understanding differences"))return flow("INCLUSION PRACTICE",["Notice assumptions","Ask & listen","Recognise bias","Include others"]);
  if(s.title.includes("Digital"))return flow("DIGITAL IDENTITY",["Create / post","Digital footprint","Public perception","Authenticity & awareness"]);
 }
 if(id==="h1"&&s.title.includes("PERMA"))return '<div class="perma-grid">'+[["P","Positive emotions","Joy, gratitude, hope"],["E","Engagement","Deep involvement"],["R","Relationships","Meaningful connections"],["M","Meaning","Purpose and significance"],["A","Accomplishment","Progress and mastery"]].map(x=>'<div class="perma"><b>'+x[0]+'</b><strong>'+x[1]+'</strong><small>'+x[2]+'</small></div>').join("")+'</div>';
 if(id==="h1"&&s.title.includes("Sukha"))return '<div class="grid-two"><div class="compare-card"><h4>SUKHA · TEMPORARY PLEASURE</h4><ul><li>Temporary comfort</li><li>Dependent on time, place and circumstances</li><li>Pleasure that comes and goes</li></ul></div><div class="compare-card"><h4>ANANDA · INNER FULFILMENT</h4><ul><li>Arises from within</li><li>Independent of external conditions</li><li>Self-awareness, stable wellbeing and compassion</li></ul></div></div>';
 if(id==="h2"&&s.title.includes("stress"))return flow("STRESS RESPONSE: PAUSE · PRIORITISE · ACT",["Pressure / trigger","Pause & breathe","Prioritise","Take small steps"]);
 if(id==="h2"&&s.title.includes("emotions"))return flow("FEEL → UNDERSTAND → RESPOND",["Name emotion","Pause","Accept without judgement","Respond constructively"]);
 if(id==="h2"&&s.title.includes("coping"))return flow("ONE-MINUTE MINDFULNESS",["Breathe","Notice","Accept","Refocus"]);
 if(id==="h2"&&s.title.includes("relationships"))return flow("BUILD MEANINGFUL CONNECTION",["Listen","Share & ask for help","Respect boundaries","Express gratitude"]);
 if(id==="h2"&&s.title.includes("happiness plan"))return flow("FIVE DIMENSIONS",["Mind","Emotion","Body","Connection","Purpose"]);
 return "";
}
function renderOverview(){
 const q=search(),cards=SS.modules.map((m,i)=>({m,i})).filter(({m})=>(m.title+" "+m.intro+" "+m.sections.map(s=>s.title+" "+s.simple).join(" ")).toLowerCase().includes(q));
 const labels=["01 / SELF-DISCOVERY","02 / SOCIAL WORLD","03 / FLOURISHING","04 / EVERYDAY WELLBEING"];
 app.innerHTML='<div class="module-grid fade">'+cards.map(({m,i})=>'<button type="button" class="module-card" data-module="'+m.id+'" aria-label="Open '+esc(m.title)+' module"><span class="module-tag">'+labels[i]+'</span><span class="module-icon">'+icons[m.id]+'</span><h3>'+esc(m.title)+'</h3><p>'+esc(m.subtitle)+'. '+esc(m.intro.slice(0,110))+'…</p><span class="module-open">OPEN MODULE ↗</span></button>').join("")+'</div><div class="section-intro"><div><h3>The learning journey</h3><p>Move from self-understanding to relationships, flourishing and everyday wellbeing.</p></div><span class="section-kicker">4 CONNECTED MODULES</span></div>'+flow("FROM INNER UNDERSTANDING TO FLOURISHING",["Know the inner self","Connect with others","Understand happiness","Practise wellbeing"],"This is a learning pathway across the four presentations, not a clinical or diagnostic model.")+'<div class="section-intro"><div><h3>Quick revision map</h3><p>Open a tile to jump directly into its topic.</p></div></div><div class="course-map">'+SS.modules.flatMap(m=>m.sections.map((s,i)=>({m,s,i}))).filter(x=>(x.s.title+" "+x.s.lead).toLowerCase().includes(q)).map(x=>'<button class="course-tile" data-open="'+x.m.id+'" data-lesson="'+x.i+'"><small>'+x.m.tag+'</small><b>'+esc(x.s.title)+'</b><span>'+esc(x.s.lead)+'</span></button>').join("")+'</div>';
 app.querySelectorAll("[data-module]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.module)));
 app.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.open;lesson=+b.dataset.lesson;document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.view===view));$("#heading").textContent=meta[view][0];$("#subheading").textContent=meta[view][1];render();closeMenu();if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)document.querySelector(".workspace-head").scrollIntoView({behavior:"smooth",block:"start"});}));
}
function renderModule(){
 const mod=SS.modules.find(m=>m.id===view),q=search();
 if(!mod){setView("overview");return;}
 let items=mod.sections.map((s,i)=>({s,i})).filter(x=>(x.s.title+" "+x.s.lead+" "+x.s.simple+" "+x.s.points.join(" ")+" "+x.s.example).toLowerCase().includes(q));
 let selected=items.find(x=>x.i===lesson)||items[0];if(!selected){app.innerHTML='<div class="empty">No lessons match this search. Clear the search field to see all lessons.</div>';return;}lesson=selected.i;const s=selected.s;
 app.innerHTML='<div class="module-layout fade"><aside class="side-panel"><div class="side-title">'+esc(mod.tag)+' · CONTENTS</div><div class="lesson-list">'+items.map(x=>'<button class="lesson-btn '+(x.i===lesson?'active':'')+'" data-lesson="'+x.i+'"><span>'+String(x.i+1).padStart(2,"0")+'</span>'+esc(x.s.title)+'</button>').join("")+'</div></aside><article class="reading"><div class="reading-head"><span class="source-ref">'+esc(mod.source)+'</span><h2>'+esc(mod.title)+'</h2><p>'+esc(mod.intro)+'</p></div>'+visual(mod.id,s)+'<div class="lead">'+esc(s.lead)+'</div><div class="simple">'+esc(s.simple)+'</div><div class="bullet-grid">'+s.points.map(p=>'<div class="bullet">• '+esc(p)+'</div>').join("")+'</div><div class="example"><b>UNDERSTAND WITH AN EXAMPLE</b>'+esc(s.example)+'</div><div class="section-intro"><div><h3>Explore the lesson</h3><p>Each section expands into a focused explanation.</p></div></div>'+items.map(x=>'<details class="reading-section" '+(x.i===lesson?'open':'')+'><summary><span class="section-num">'+String(x.i+1).padStart(2,"0")+'</span>'+esc(x.s.title)+'</summary><div class="section-body"><p><b>'+esc(x.s.lead)+'</b></p><p>'+esc(x.s.simple)+'</p><div class="bullet-grid">'+x.s.points.map(p=>'<div class="bullet">'+esc(p)+'</div>').join("")+'</div><div class="example"><b>EXAMPLE</b>'+esc(x.s.example)+'</div></div></details>').join("")+'<div class="takeaway"><b>MODULE TAKEAWAY</b>'+esc(mod.takeaway)+'</div><div class="quiz-actions"><button class="btn-small" id="back-overview">← ALL MODULES</button><button class="btn-small dark" id="go-quiz">PRACTISE THIS MATERIAL ↗</button></div></article></div>';
 app.querySelectorAll("[data-lesson]").forEach(b=>b.addEventListener("click",()=>{lesson=+b.dataset.lesson;renderModule();app.querySelector(".reading")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});}));
 $("#back-overview").onclick=()=>setView("overview");$("#go-quiz").onclick=()=>setView("quiz");
}
function renderQuiz(){
 const q=search(),terms=SS.glossary.filter(x=>(x.join(" ")+"").toLowerCase().includes(q));
 if(!quiz.items.length||quiz.done){
 app.innerHTML='<div class="grid-two"><section class="quiz-panel"><div class="quiz-head"><h3>Knowledge check</h3><span>'+SS.quiz.length+' QUESTIONS</span></div><p class="simple">A balanced round from the four uploaded presentations. Answer first, then read the explanation.</p>'+flow("HOW THE QUIZ WORKS",["Read question","Choose one answer","Review explanation","See your score"])+'<div class="quiz-actions"><span class="diagram-note">Questions are drawn from the source-aligned study notes.</span><button class="btn-small dark" id="start-quiz">START QUIZ ↗</button></div></section><section class="quiz-panel"><div class="section-intro"><div><h3>Quick glossary</h3><p>'+terms.length+' matching terms</p></div></div><div class="glossary">'+terms.map(t=>'<div class="term"><b>'+esc(t[0])+'</b><p>'+esc(t[1])+'</p><small>'+esc(t[2])+'</small></div>').join("")+'</div></section></div>';
 $("#start-quiz").onclick=startQuiz;return;
 }
 renderQuestion();
}
function startQuiz(){if(!Array.isArray(SS.quiz)||!SS.quiz.length){app.innerHTML="<div class=\"empty\">Quiz questions are not available right now.</div>";return;}quiz={items:[...SS.quiz].sort(()=>Math.random()-.5),pos:0,score:0,answered:false,done:false,selected:null};renderQuestion();}
function renderQuestion(){
 const item=quiz.items[quiz.pos],total=quiz.items.length;
 if(!item||!total){quiz={items:[],pos:0,score:0,answered:false,done:false,selected:null};renderQuiz();return;}
 app.innerHTML='<section class="quiz-panel fade"><div class="quiz-head"><h3>Knowledge check</h3><span>QUESTION '+(quiz.pos+1)+' / '+total+'</span></div><div class="quiz-progress"><span style="width:'+((quiz.pos+(quiz.answered?1:0))/total*100)+'%"></span></div><div class="eyebrow">'+esc(item.m.toUpperCase())+'</div><div class="quiz-question">'+esc(item.q)+'</div><div class="options">'+item.o.map((o,i)=>'<button class="option" data-option="'+i+'" '+(quiz.answered?'disabled':'')+'>'+String.fromCharCode(65+i)+'. '+esc(o)+'</button>').join("")+'</div><div class="feedback '+(quiz.answered?'show':'')+'">'+(quiz.answered?(quiz.selected===item.a?'<b>Correct.</b> ':'<b>Not quite.</b> ')+esc(item.e):"")+'</div><div class="quiz-actions"><button class="btn-small" id="exit-quiz">EXIT QUIZ</button><button class="btn-small dark" id="next-question" '+(!quiz.answered?'disabled':'')+'>'+(quiz.pos===total-1?'SEE RESULTS':'NEXT QUESTION →')+'</button></div></section>';
 app.querySelectorAll("[data-option]").forEach(b=>b.onclick=()=>{if(quiz.answered)return;quiz.selected=+b.dataset.option;quiz.answered=true;if(quiz.selected===item.a)quiz.score++;renderQuestion();app.querySelectorAll("[data-option]").forEach(o=>{const n=+o.dataset.option;if(n===item.a)o.classList.add("correct");else if(n===quiz.selected)o.classList.add("wrong");});const next=$("#next-question");if(next)next.focus();});
 $("#exit-quiz").onclick=()=>{quiz={items:[],pos:0,score:0,answered:false,done:false,selected:null};renderQuiz();$("#start-quiz")?.focus();};
 $("#next-question").onclick=()=>{if(!quiz.answered)return;if(quiz.pos===total-1){quiz.done=true;showResults();}else{quiz.pos++;quiz.answered=false;quiz.selected=null;renderQuestion();}};
}
function showResults(){app.innerHTML='<section class="quiz-panel quiz-results fade"><div class="eyebrow">QUIZ COMPLETE</div><strong>'+quiz.score+' / '+quiz.items.length+'</strong><h3>'+Math.round(quiz.score/quiz.items.length*100)+'% score</h3><p>'+ (quiz.score/quiz.items.length>=.8?"Strong work. Review the explanations and keep the concepts connected.":quiz.score/quiz.items.length>=.5?"Good start. Revisit the lessons where you felt uncertain.":"Use this as a map for revision. Read the module summaries and try again.")+'</p><div class="quiz-actions" style="justify-content:center"><button class="btn-small" id="review-quiz">REVIEW ANSWERS</button><button class="btn-small dark" id="retry">TRY AGAIN ↗</button></div></section>';
 $("#retry").onclick=startQuiz;$("#review-quiz").onclick=()=>{app.innerHTML='<div class="section-intro"><div><h3>Answer review</h3><p>Your selected answers and the source-aligned explanations.</p></div></div>'+quiz.items.map((x,i)=>'<section class="quiz-panel" style="margin-bottom:9px"><div class="eyebrow">QUESTION '+(i+1)+' · '+esc(x.m.toUpperCase())+'</div><p class="quiz-question">'+esc(x.q)+'</p><p class="simple"><b>Correct answer:</b> '+esc(x.o[x.a])+'</p><p class="simple">'+esc(x.e)+'</p></section>').join("")+'<button class="btn-small dark" id="back-to-result">BACK TO SCORE</button>';$("#back-to-result").onclick=showResults;};
}
function render(){if(view==="overview")renderOverview();else if(view==="quiz")renderQuiz();else renderModule();}
window.addEventListener("error",e=>console.error("Self & Society runtime error:",e.message));
render();
})();