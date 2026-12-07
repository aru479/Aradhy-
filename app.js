(()=>{
const $=s=>document.querySelector(s);
let tab='home',lectureIndex=0,cheatGroup='All',quiz={questions:[],position:0,score:0,answered:0,selected:null,finished:false,mode:'all',size:15,results:[]};
const researchTabs=['research','research-evolution','research-questions','research-mcq'];
const isSelfSociety=()=>tab==='self-society';
window.SAE_START_TOPIC_QUIZ=startTopicQuiz;
const researchTitles={'research':['Research Papers Library','Ten foundational papers — analysed, organised and connected to the course.'],'research-evolution':['Research Evolution','A comparative timeline showing how ideas connect across the ten papers.'],'research-questions':['Research Paper Questions','Paper-wise written practice with source-aligned answer frameworks.'],'research-mcq':['Research Paper MCQ Lab','An independent MCQ bank built only from the ten uploaded research papers.'],'revision':['Revision Desk','Review your quiz history, identify weak topics and launch targeted practice.']};
window.SAE_SET_TAB=setTab;
const titles={home:['Choose how you want to study.','Go from first principles to a focused test of understanding.'],'self-society':['Self & Society study hub','Four source-aligned modules with simplified notes, visual diagrams and a knowledge check.'],notes:['Lecture workspace','Read in sequence, expand the sections that matter and revise the exam takeaway.'],cheats:['Quick reference library','Find a command, formula, permission pattern or workflow without digging through the full notes.'],questions:['Written practice','Build clear answers with definitions, comparisons, sequences and worked calculations.'],mcq:['MCQ practice lab','Answer in focused rounds, review why an option is right and track your accuracy.']};
const iconFor={notes:'▤',cheats:'⌘',questions:'☷',mcq:'◉'};
const $app=$('#app');
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function search(){return ($('#search').value||'').trim().toLowerCase();}
function setTab(name){tab=name;document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));const meta=researchTitles[name]||titles[name];$('#heading').textContent=meta[0];$('#subheading').textContent=meta[1];$('#search').placeholder=name==='cheats'?'Search commands, values, formulas…':name==='mcq'?'Search MCQ topics or questions…':researchTabs.includes(name)?'Search paper titles, concepts, methods…':'Search topics, terms, concepts…';if(!researchTabs.includes(name))$('#search').value='';render();$('.primary-nav').classList.remove('open');window.scrollTo({top:document.querySelector('.workspace-head').offsetTop-88,behavior:'smooth'});}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
$('#menu-toggle').addEventListener('click',()=>$('.primary-nav').classList.toggle('open'));
$('#search').addEventListener('input',()=>{if(researchTabs.includes(tab)){SAE_RESEARCH_SEARCH();return;}if(tab==='mcq'&&quiz.questions.length&&quiz.position<quiz.questions.length){renderQuizQuestion();}else render();});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').focus();}});
function metrics(){$('#metric-lectures').textContent=SAE.lectures.length;$('#metric-sheets').textContent=SAE.cheatSheets.length;$('#metric-questions').textContent=SAE.questions.length;$('#metric-mcqs').textContent=SAE.mcqs.length;}
function render(){if(tab==='self-society'){renderSelfSociety();return;}if(tab==='home')return renderHome();if(tab==='notes')return renderNotes();if(tab==='cheats')return renderCheats();if(tab==='questions')return renderQuestions();if(tab==='mcq')return quiz.questions.length?renderQuizQuestion():renderQuizSetup();if(tab==='research')return SAE_RESEARCH_RENDER.library();if(tab==='research-evolution')return SAE_EVOLUTION_RENDER();if(tab==='research-questions')return SAE_RESEARCH_RENDER.questions();if(tab==='research-mcq')return SAE_RESEARCH_RENDER.mcq();if(tab==='revision')return SAE_REVISION.render();}
let ssView='overview',ssLesson=0,ssQuiz=[],ssPos=0,ssScore=0,ssAnswered=false,ssSelected=null;
function ssEsc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function ssFlow(title,steps){return '<div class="ss-visual"><div class="ss-visual-title">'+ssEsc(title)+'</div><div class="ss-flow">'+steps.map((s,i)=>(i?'<span>→</span>':'')+'<b>'+ssEsc(s)+'</b>').join('')+'</div></div>';}
function renderSelfSociety(){
 if(ssView==='overview')return ssRenderOverview();
 if(ssView==='quiz')return ssRenderQuiz();
 const m=SS.modules.find(x=>x.id===ssView);if(!m)return ssRenderOverview();
 const q=search();let lessons=m.sections.map((s,i)=>({s,i})).filter(x=>(x.s.title+' '+x.s.lead+' '+x.s.simple+' '+x.s.points.join(' ')+' '+x.s.example).toLowerCase().includes(q));
 let current=lessons.find(x=>x.i===ssLesson)||lessons[0];if(!current){$app.innerHTML='<div class="empty-state">No lesson matches this search. Clear search to show all lessons.</div>';return;}ssLesson=current.i;
 const s=current.s;
 $app.innerHTML='<div class="ss-layout"><aside class="ss-sidebar"><div class="ss-side-label">'+ssEsc(m.tag)+' · CONTENTS</div>'+lessons.map(x=>'<button class="ss-lesson '+(x.i===ssLesson?'active':'')+'" data-ss-lesson="'+x.i+'"><span>'+String(x.i+1).padStart(2,'0')+'</span>'+ssEsc(x.s.title)+'</button>').join('')+'</aside><article class="ss-reading"><div class="ss-source">'+ssEsc(m.source)+'</div><h2>'+ssEsc(m.title)+'</h2><p class="ss-intro">'+ssEsc(m.intro)+'</p>'+ssVisual(m.id,s)+'<h3>'+ssEsc(s.title)+'</h3><p class="ss-lead">'+ssEsc(s.lead)+'</p><p class="ss-body">'+ssEsc(s.simple)+'</p><div class="ss-bullets">'+s.points.map(p=>'<div>'+ssEsc(p)+'</div>').join('')+'</div><div class="ss-example"><b>EXAMPLE</b>'+ssEsc(s.example)+'</div><div class="ss-section-head"><b>EXPLORE ALL LESSONS</b><span>'+m.sections.length+' CONCEPTS</span></div>'+m.sections.map((x,i)=>'<details class="ss-details" '+(i===ssLesson?'open':'')+'><summary><span>'+String(i+1).padStart(2,'0')+'</span>'+ssEsc(x.title)+'</summary><div class="ss-detail-body"><p><b>'+ssEsc(x.lead)+'</b></p><p>'+ssEsc(x.simple)+'</p><ul>'+x.points.map(p=>'<li>'+ssEsc(p)+'</li>').join('')+'</ul><div class="ss-example"><b>EXAMPLE</b>'+ssEsc(x.example)+'</div></div></details>').join('')+'<div class="ss-takeaway"><b>MODULE TAKEAWAY</b>'+ssEsc(m.takeaway)+'</div><div class="ss-actions"><button class="small-btn" id="ss-back">← ALL MODULES</button><button class="small-btn" id="ss-quiz">KNOWLEDGE CHECK ↗</button></div></article></div>';
 $app.querySelectorAll('[data-ss-lesson]').forEach(b=>b.onclick=()=>{ssLesson=+b.dataset.ssLesson;renderSelfSociety();});
 $('#ss-back').onclick=()=>{ssView='overview';renderSelfSociety();};
 $('#ss-quiz').onclick=()=>{ssView='quiz';ssQuiz=[];renderSelfSociety();};
}
function ssVisual(id,s){
 if(id==='m1'&&s.title.includes('East and West'))return '<div class="ss-two"><div><b>WESTERN PERSPECTIVE</b><p>Personal mind · thoughts and feelings are central · mental wellbeing, self-expression and self-actualisation</p></div><div><b>INDIAN PERSPECTIVE</b><p>Timeless, universal spirit · thoughts as tools or disturbances · spiritual freedom (Moksha)</p></div></div><small class="ss-note">Broad comparison presented in the uploaded slide; not a rule about every tradition.</small>';
 if(id==='m1'&&s.title.includes('identity'))return ssFlow('FIVE DIMENSIONS OF IDENTITY',['Personal','Social','Academic / professional','Relational','Aspirational']);
 if(id==='m1'&&s.title.includes('strengths'))return '<div class="ss-two"><div><b>STRENGTHS</b><p>Empathy · Creativity · Leadership · Communication · Resilience · Curiosity · Responsibility · Adaptability</p></div><div><b>AREAS FOR GROWTH</b><p>Procrastination · Overthinking · Time management · Anger management · Fear of criticism · Difficulty saying no · Lack of confidence</p></div></div>';
 if(id==='m1'&&s.title.includes('iceberg'))return ssFlow('LOOK BENEATH THE SURFACE',['Visible emotion','Hurt','Fear / rejection','Disappointment','Need to be heard']);
 if(id==='m1'&&s.title.includes('reaction'))return ssFlow('STOP WORKFLOW',['STOP','TAKE A BREATH','OBSERVE','PROCEED']);
 if(id==='m1'&&s.title.includes('self-esteem'))return ssFlow('HEALTHY SELF-ESTEEM',['Accept strengths & limits','Learn from mistakes','Receive feedback','Respect self & others']);
 if(id==='m2'&&s.title.includes('family'))return ssFlow('RELATIONSHIP PATHWAY',['Family models values','Attachment & security','Friendship & trust','Social skills']);
 if(id==='m2'&&s.title.includes('peer'))return ssFlow('PEER INFLUENCE CHECK',['Group influence','Positive or negative?','Compare with values','Choose thoughtfully']);
 if(id==='m2'&&s.title.includes('Social identity'))return ssFlow('SOCIAL IDENTITY',['Group membership','Self-categorisation','In-group / out-group','Multiple identities']);
 if(id==='m2'&&s.title.includes('Culture'))return ssFlow('CULTURE & DIVERSITY',['Norms & traditions','Different orientations','Exposure to diversity','Broader perspective']);
 if(id==='m2'&&s.title.includes('Understanding differences'))return ssFlow('INCLUSION PRACTICE',['Notice assumptions','Ask & listen','Recognise bias','Include others']);
 if(id==='m2'&&s.title.includes('Digital'))return ssFlow('DIGITAL IDENTITY',['Curated posts','Digital footprint','Public perception','Authenticity & awareness']);
 if(id==='h1'&&s.title.includes('PERMA'))return '<div class="ss-perma">'+[['P','Positive emotions','Joy, gratitude, hope'],['E','Engagement','Deep involvement'],['R','Relationships','Meaningful connections'],['M','Meaning','Purpose and significance'],['A','Accomplishment','Progress and mastery']].map(x=>'<div><b>'+x[0]+'</b><strong>'+x[1]+'</strong><small>'+x[2]+'</small></div>').join('')+'</div>';
 if(id==='h1'&&s.title.includes('Sukha'))return '<div class="ss-two"><div><b>SUKHA · TEMPORARY PLEASURE</b><p>Temporary comfort · dependent on time, place and circumstances · pleasure that comes and goes</p></div><div><b>ANANDA · INNER FULFILMENT</b><p>Arises from within · independent of external conditions · self-awareness and compassion</p></div></div>';
 if(id==='h2'&&s.title.includes('stress'))return ssFlow('PAUSE · PRIORITISE · ACT',['Pressure / trigger','Pause & breathe','Prioritise','Take small steps']);
 if(id==='h2'&&s.title.includes('emotions'))return ssFlow('FEEL → UNDERSTAND → RESPOND',['Name emotion','Pause','Accept without judgement','Respond constructively']);
 if(id==='h2'&&s.title.includes('coping'))return ssFlow('ONE-MINUTE MINDFULNESS',['Breathe','Notice','Accept','Refocus']);
 if(id==='h2'&&s.title.includes('relationships'))return ssFlow('MEANINGFUL CONNECTION',['Listen','Share & ask for help','Respect boundaries','Express gratitude']);
 if(id==='h2'&&s.title.includes('happiness plan'))return ssFlow('FIVE DIMENSIONS',['Mind','Emotion','Body','Connection','Purpose']);
 return '';
}
function ssRenderOverview(){
 const q=search(),mods=SS.modules.filter(m=>(m.title+' '+m.intro+' '+m.sections.map(x=>x.title+' '+x.simple).join(' ')).toLowerCase().includes(q));
 const labels=['01 / SELF-DISCOVERY','02 / SOCIAL WORLD','03 / FLOURISHING','04 / EVERYDAY WELLBEING'];
 $app.innerHTML='<div class="ss-cards">'+mods.map((m,i)=>'<article class="ss-card" data-ss-module="'+m.id+'"><small>'+labels[SS.modules.indexOf(m)]+'</small><span>'+['◎','◌','☼','≈'][SS.modules.indexOf(m)]+'</span><h3>'+ssEsc(m.title)+'</h3><p>'+ssEsc(m.subtitle+'. '+m.intro.slice(0,112))+'…</p><b>OPEN MODULE ↗</b></article>').join('')+'</div><div class="ss-section-head"><b>THE LEARNING JOURNEY</b><span>FOUR CONNECTED MODULES</span></div>'+ssFlow('FROM INNER UNDERSTANDING TO FLOURISHING',['Know the inner self','Connect with others','Understand happiness','Practise wellbeing'])+'<div class="ss-section-head"><b>QUICK CONCEPT MAP</b><span>FILTERED BY SEARCH</span></div><div class="ss-quick">'+SS.modules.flatMap(m=>m.sections.map((s,i)=>({m,s,i}))).filter(x=>(x.s.title+' '+x.s.lead).toLowerCase().includes(q)).map(x=>'<button data-ss-open="'+x.m.id+'" data-ss-index="'+x.i+'"><small>'+x.m.tag+'</small><b>'+ssEsc(x.s.title)+'</b><span>'+ssEsc(x.s.lead)+'</span></button>').join('')+'</div>';
 $app.querySelectorAll('[data-ss-module]').forEach(b=>b.onclick=()=>{ssView=b.dataset.ssModule;ssLesson=0;renderSelfSociety();});
 $app.querySelectorAll('[data-ss-open]').forEach(b=>b.onclick=()=>{ssView=b.dataset.ssOpen;ssLesson=+b.dataset.ssIndex;renderSelfSociety();});
}
function ssRenderQuiz(){
 const q=search(),terms=SS.glossary.filter(x=>x.join(' ').toLowerCase().includes(q));
 if(!ssQuiz.length){$app.innerHTML='<div class="ss-two"><section class="ss-quiz-box"><h3>Knowledge check</h3><p>Test concepts across the four uploaded presentations. Each answer includes a short explanation.</p>'+ssFlow('QUIZ WORKFLOW',['Read question','Choose answer','Review why','See score'])+'<button class="small-btn" id="ss-start">START QUIZ ↗</button></section><section class="ss-quiz-box"><h3>Quick glossary</h3><div class="ss-glossary">'+terms.map(t=>'<div><b>'+ssEsc(t[0])+'</b><p>'+ssEsc(t[1])+'</p><small>'+ssEsc(t[2])+'</small></div>').join('')+'</div></section></div>';$('#ss-start').onclick=ssStartQuiz;return;}
 if(ssPos>=ssQuiz.length){$app.innerHTML='<section class="ss-quiz-box ss-result"><small>QUIZ COMPLETE</small><strong>'+ssScore+' / '+ssQuiz.length+'</strong><h3>'+Math.round(ssScore/ssQuiz.length*100)+'% score</h3><p>Review the answers, revisit uncertain lessons and try again.</p><button class="small-btn" id="ss-retry">TRY AGAIN ↗</button><button class="small-btn" id="ss-home">BACK TO MODULES</button></section>';$('#ss-retry').onclick=ssStartQuiz;$('#ss-home').onclick=()=>{ssView='overview';ssQuiz=[];renderSelfSociety();};return;}
 const x=ssQuiz[ssPos];
 $app.innerHTML='<section class="ss-quiz-box"><div class="ss-section-head"><b>KNOWLEDGE CHECK</b><span>QUESTION '+(ssPos+1)+' / '+ssQuiz.length+'</span></div><div class="ss-progress"><i style="width:'+((ssPos+(ssAnswered?1:0))/ssQuiz.length*100)+'%"></i></div><small>'+x.m.toUpperCase()+'</small><h3>'+ssEsc(x.q)+'</h3><div class="ss-options">'+x.o.map((o,i)=>'<button data-ss-option="'+i+'" '+(ssAnswered?'disabled':'')+'>'+String.fromCharCode(65+i)+'. '+ssEsc(o)+'</button>').join('')+'</div><div class="ss-feedback '+(ssAnswered?'show':'')+'">'+(ssAnswered?(ssSelected===x.a?'<b>Correct.</b> ':'<b>Not quite.</b> ')+ssEsc(x.e):'')+'</div><div class="ss-actions"><button class="small-btn" id="ss-exit">EXIT</button><button class="small-btn" id="ss-next" '+(!ssAnswered?'disabled':'')+'>'+(ssPos===ssQuiz.length-1?'SEE RESULTS':'NEXT →')+'</button></div></section>';
 $app.querySelectorAll('[data-ss-option]').forEach(b=>b.onclick=()=>{if(ssAnswered)return;ssSelected=+b.dataset.ssOption;ssAnswered=true;if(ssSelected===x.a)ssScore++;ssRenderQuiz();$app.querySelectorAll('[data-ss-option]').forEach(o=>{const n=+o.dataset.ssOption;if(n===x.a)o.classList.add('correct');else if(n===ssSelected)o.classList.add('wrong');});});
 $('#ss-next').onclick=()=>{if(!ssAnswered)return;ssPos++;ssAnswered=false;ssSelected=null;ssRenderQuiz();};
 $('#ss-exit').onclick=()=>{ssQuiz=[];ssRenderQuiz();};
}
function ssStartQuiz(){ssQuiz=[...SS.quiz].sort(()=>Math.random()-.5);ssPos=0;ssScore=0;ssAnswered=false;ssSelected=null;ssRenderQuiz();}
function renderHome(){
 const q=search();
 const cards=[
 ['self-society','01 / SELF & SOCIETY','Four visual modules','Inner Self, Outer Self and both Science of Happiness modules with simplified notes and flowcharts.','◎'],
 ['notes','02 / LEARN','Lecture notes','Build a connected understanding with the full course explained in lecture order.','↗'],
 ['cheats','02 / QUICK REVISE','Cheat sheets','Commands, syntax, permission tables, protocols, workflows and formulas.','⌘'],
 ['questions','03 / APPLY','Written questions','Practise definitions, comparisons, scenarios, calculations and long answers.','✎'],
 ['mcq','04 / TEST','MCQ lab','Run focused quizzes with instant feedback and a review at the end.','◎'],
 ['research','05 / PRIMARY SOURCES','Research papers','Study ten foundational papers through structured analysis, key ideas and source notes.','⌁'],
 ['research-evolution','06 / CONNECT THE IDEAS','Research evolution','Trace the development of computation, learning, search and language models across the papers.','↗'],
 ['research-questions','07 / DEEP PRACTICE','Research questions','Paper-wise written questions with answer frameworks.','☷'],
 ['research-mcq','08 / SELF TEST','Research MCQs','A dedicated multiple-choice bank for all ten papers.','◈'],
 ['revision','09 / PERSONAL REVIEW','Revision desk','Track quiz performance, find weak areas and practise specific topics.','◎']
 ];
 const filtered=SAE.lectures.filter(l=>(l.title+' '+l.summary+' '+l.sections.flat().join(' ')).toLowerCase().includes(q));
 $app.innerHTML='<div class="study-grid stagger">'+cards.map(c=>'<article class="study-card" data-tab="'+c[0]+'"><span class="card-no">'+c[1]+'</span><span class="card-icon">'+c[4]+'</span><h3>'+c[2]+'</h3><p>'+c[3]+'</p><span class="card-link">OPEN SECTION ↗</span></article>').join('')+'</div><div class="section-intro"><div><h3>Course map</h3><p>20 connected modules · select a lecture to open the study notes</p></div><span class="section-kicker">C01 — C20</span></div><div class="course-map stagger">'+filtered.map(l=>'<button class="course-tile" data-lecture="'+SAE.lectures.indexOf(l)+'"><small>C'+String(l.no).padStart(2,'0')+'</small><b>'+esc(l.title)+'</b><span>'+esc(l.summary)+'</span></button>').join('')+'</div>';
 $app.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
 $app.querySelectorAll('[data-lecture]').forEach(b=>b.onclick=()=>{lectureIndex=+b.dataset.lecture;setTab('notes')});
}
function flowFor(l){
 const flows={
 1:['INPUT','PROCESS','OUTPUT','STORE'],2:['APPLICATIONS','OPERATING SYSTEM','HARDWARE'],3:['COMMAND','SHELL','PROGRAM / BUILT-IN','RESPONSE'],4:['USER','CLI · GUI','INTERFACE / API','SYSTEM'],5:['PROGRAM ON DISK','LOAD INTO RAM','PROCESS CREATED','CPU TIME'],7:['SOURCE CODE','COMPILER / RUNTIME','MACHINE INSTRUCTIONS','CPU'],8:['BITS','BYTES','ENCODING','DATA'],9:['CHANGE','STAGE','COMMIT','HISTORY'],10:['LOCAL REPOSITORY','PUSH / PULL','REMOTE REPOSITORY','COLLABORATE'],11:['CLIENT','DNS / NETWORK','SERVER','RESPONSE'],12:['LOCATE','CAPTURE','INSPECT','ANALYSE'],13:['PURPOSE','SYNTAX','SMALLEST EXAMPLE','TEST'],15:['INPUT','PERCEPTRON / NETWORK','ERROR','WEIGHT UPDATE'],16:['TOKENISE','EMBED','ATTENTION','PREDICT'],18:['FORWARD PASS','ERROR','BACKPROPAGATE','UPDATE WEIGHTS'],20:['AI','MACHINE LEARNING','DEEP LEARNING','GENERATIVE AI']};
 return flows[l.no]||null;
}
function renderNotes(){
 const q=search(),l=SAE.lectures[lectureIndex]||SAE.lectures[0];
 const ls=SAE.lectures.filter(x=>(x.title+' '+x.summary+' '+x.sections.flat().join(' ')).toLowerCase().includes(q));
 const flow=flowFor(l);
 const visibleLecture=ls.some(x=>x.no===l.no)?l:(ls[0]||l); if(visibleLecture.no!==l.no) lectureIndex=SAE.lectures.indexOf(visibleLecture);
 $app.innerHTML='<div class="content-layout"><aside class="side-panel"><div class="side-title">COURSE CONTENT · C01–C20</div><div class="lecture-list">'+ls.map(x=>'<button class="lecture-btn '+(x.no===l.no?'active':'')+'" data-no="'+SAE.lectures.indexOf(x)+'"><span>C'+String(x.no).padStart(2,'0')+'</span><b>'+esc(x.title)+'</b></button>').join('')+'</div>'+(ls.length?'':'<div class="empty-state">No lecture matches this search. Clear the search field to see all modules.</div>')+'</aside><article class="reading-panel reveal"><div class="reading-head"><span class="source-ref">'+esc(l.source||'SYSTEM & AI ESSENTIALS')+'</span><h2>'+esc(l.title)+'</h2><p>'+esc(l.summary)+'</p></div>'+(flow?'<div class="diagram"><div class="diagram-title">CONCEPT FLOW · QUICK VISUAL</div><div class="flow">'+flow.map((s,i)=>(i?'<span class="flow-arrow">→</span>':'')+'<div class="flow-step">'+esc(s)+'</div>').join('')+'</div></div>':'')+l.sections.map((s,i)=>'<details class="reading-section" '+(i===0?'open':'')+'><summary><span class="section-index">'+String(i+1).padStart(2,'0')+'</span>'+esc(s[0])+'</summary><div class="section-body">'+esc(s[1])+'</div></details>').join('')+'<div class="exam-note"><b>EXAM TAKEAWAY</b><br>'+esc(l.key)+'</div><div class="note-actions"><button class="small-btn" onclick="window.print()">PRINT / SAVE PDF ↗</button><button class="small-btn" id="related-cheats">OPEN CHEAT SHEETS →</button><button class="small-btn" id="next-lecture">NEXT LECTURE ↗</button></div></article></div>';
 $app.querySelectorAll('[data-no]').forEach(b=>b.onclick=()=>{lectureIndex=+b.dataset.no;renderNotes()});
 $('#related-cheats').onclick=()=>setTab('cheats');
 $('#next-lecture').onclick=()=>{lectureIndex=(lectureIndex+1)%SAE.lectures.length;renderNotes();$('.reading-panel').scrollIntoView({behavior:'smooth',block:'start'});};
}
function renderCheats(){
 const q=search(),groups=['All',...new Set(SAE.cheatSheets.map(s=>s.group))];
 const sheets=SAE.cheatSheets.filter(s=>(cheatGroup==='All'||s.group===cheatGroup)&&(s.title+' '+s.items.flat().join(' ')+' '+(s.note||'')).toLowerCase().includes(q));
 $app.innerHTML='<div class="sheet-filters">'+groups.map(g=>'<button class="filter-btn '+(cheatGroup===g?'active':'')+'" data-group="'+esc(g)+'">'+esc(g)+'</button>').join('')+'</div><div class="section-intro"><div><h3>'+sheets.length+' reference sheets</h3><p>Concise lookup tables with practical syntax and memory cues.</p></div><button class="small-btn" onclick="window.print()">PRINT ALL ↗</button></div><div class="sheet-grid stagger">'+sheets.map(s=>'<article class="sheet-card"><div class="sheet-group">'+esc(s.group.toUpperCase())+'</div><h3>'+esc(s.title)+'</h3><div class="sheet-table-wrap"><table class="sheet-table"><thead><tr><th>ITEM</th><th>SYNTAX / VALUE</th><th>MEANING</th></tr></thead><tbody>'+s.items.map(row=>'<tr><td>'+esc(row[0])+'</td><td><code>'+esc(row[1])+'</code></td><td>'+esc(row[2])+'</td></tr>').join('')+'</tbody></table></div>'+(s.note?'<div class="sheet-note">'+esc(s.note)+'</div>':'')+'</article>').join('')+'</div>';
 $app.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{cheatGroup=b.dataset.group;renderCheats()});
}
function renderQuestions(){
 const q=search(),a=SAE.questions.filter(x=>(x.q+' '+x.a+' '+x.level+' '+x.lecture).toLowerCase().includes(q));
 const levels=['All','Conceptual','Recall','Practical','Applied','Comparison','Sequence','Calculation','Formula','Safety','Privacy'];
 $app.innerHTML='<div class="sheet-filters">'+levels.map(x=>'<button class="filter-btn '+((window.questionLevel||'All')===x?'active':'')+'" data-level="'+x+'">'+x+'</button>').join('')+'</div><div class="question-tools"><span>'+a.filter(x=>(window.questionLevel||'All')==='All'||x.level===(window.questionLevel||'All')).length+' prompts · reveal answer points after attempting</span><span>Answer structure: define → explain → example</span></div>'+a.filter(x=>(window.questionLevel||'All')==='All'||x.level===(window.questionLevel||'All')).map((x,i)=>'<article class="question-card"><div class="question-meta"><span>C'+String(x.lecture).padStart(2,'0')+'</span><span class="difficulty '+esc(x.level.toLowerCase())+'">'+esc(x.level)+'</span><span>QUESTION '+String(i+1).padStart(2,'0')+'</span></div><h4>'+esc(x.q)+'</h4><details><summary>REVEAL ANSWER / MARKING POINTS</summary><p>'+esc(x.a)+'</p></details></article>').join('')||'<div class="empty-state">No questions match this search.</div>';
 $app.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{window.questionLevel=b.dataset.level;renderQuestions()});
}
function renderQuizSetup(){
 const topics=['All',...new Set(SAE.mcqs.map(x=>x.topic))];
 $app.innerHTML='<div class="quiz-top"><div class="quiz-score"><small>YOUR PRACTICE HISTORY · THIS SESSION</small><strong>Ready when you are.</strong><span>'+SAE.mcqs.length+' questions available across '+(topics.length-1)+' topics.</span></div><div class="quiz-control"><label for="quiz-topic">CHOOSE TOPIC</label><select id="quiz-topic">'+topics.map(t=>'<option value="'+esc(t)+'">'+esc(t)+'</option>').join('')+'</select><label for="quiz-size">ROUND LENGTH</label><select id="quiz-size"><option value="10">10 questions</option><option value="15" selected>15 questions</option><option value="25">25 questions</option><option value="all">All available</option></select></div></div><div class="panel-intro"><h3>Practice with intention.</h3><p class="muted">Questions are drawn from the uploaded course material. Each answer gives a short explanation. At the end, review every question and its correct answer.</p><button class="btn btn-dark" id="start-quiz">Start practice round ↗</button></div>';
 $('#start-quiz').onclick=()=>startTopicQuiz($('#quiz-topic').value,$('#quiz-size').value);
}
function startTopicQuiz(topic,size='all') { let pool=SAE.mcqs.filter(x=>topic==='All'||x.topic===topic); pool=pool.slice().sort(()=>Math.random()-.5); quiz={questions:pool.slice(0,size==='all'?pool.length:+size),position:0,score:0,answered:0,selected:null,finished:false,mode:topic,size,results:[]}; if(!quiz.questions.length){$app.insertAdjacentHTML('beforeend','<div class=\"empty-state\">No MCQs are available for this topic yet.</div>');return;} setTab('mcq'); renderQuizQuestion(); }
function renderQuizQuestion(){
 if(quiz.finished)return renderQuizResult();
 const x=quiz.questions[quiz.position],progress=Math.round(quiz.answered/quiz.questions.length*100);
 $app.innerHTML='<div class="quiz-top"><div class="quiz-score"><small>PRACTICE ROUND · '+esc(quiz.mode)+'</small><strong>'+quiz.score+' / '+quiz.answered+'</strong><span>Correct answers so far · '+(quiz.questions.length-quiz.answered)+' remaining</span><div class="quiz-progress"><span style="width:'+progress+'%"></span></div></div><div class="quiz-control"><label>ROUND PROGRESS</label><strong>'+String(quiz.position+1).padStart(2,'0')+' / '+quiz.questions.length+'</strong><label>TOPIC</label><span>'+esc(x.topic)+'</span></div></div><article class="quiz-question"><div class="question-meta"><span>QUESTION '+String(quiz.position+1).padStart(2,'0')+'</span><span>'+esc(x.topic.toUpperCase())+'</span></div><h3>'+esc(x.q)+'</h3><div class="quiz-options">'+x.o.map((o,i)=>'<button class="quiz-option" data-answer="'+i+'">'+String.fromCharCode(65+i)+'. '+esc(o)+'</button>').join('')+'</div><div class="quiz-feedback" id="feedback"></div><div class="quiz-footer"><span class="pill-label">'+(quiz.selected===null?'SELECT ONE ANSWER':'ANSWER RECORDED')+'</span><button class="btn-next" id="next-question" disabled>'+(quiz.position===quiz.questions.length-1?'See results':'Next question →')+'</button></div></article>';
 $app.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>chooseAnswer(+b.dataset.answer));
 $('#next-question').onclick=()=>{if(quiz.position<quiz.questions.length-1){quiz.position++;quiz.selected=null;renderQuizQuestion()}else{quiz.finished=true;SAE_REVISION.record({topic:quiz.mode,correct:quiz.score,total:quiz.questions.length});renderQuizResult()}};
}
function chooseAnswer(i){
 if(quiz.selected!==null)return;
 quiz.selected=i;const x=quiz.questions[quiz.position],correct=i===x.a;quiz.answered++;if(correct)quiz.score++;quiz.results[quiz.position]={selected:i,correct};
 $app.querySelectorAll('[data-answer]').forEach(b=>{let v=+b.dataset.answer;b.disabled=true;if(v===x.a)b.classList.add('correct');else if(v===i)b.classList.add('incorrect')});
 $('#feedback').classList.add('show');$('#feedback').innerHTML='<b>'+(correct?'Correct.':'Not quite.')+'</b> '+esc(x.explain);
 $('#next-question').disabled=false;$('.pill-label').textContent=correct?'CORRECT':'REVIEW THE EXPLANATION';
}
function renderQuizResult(){
 const pct=quiz.questions.length?Math.round(quiz.score/quiz.questions.length*100):0;
 const judgement=pct>=85?'Strong command of this topic.':pct>=65?'Good progress. Review the missed concepts.':pct>=45?'The foundations are forming. Revisit the explanations.':'Use this as a diagnostic and revise the topic again.';
 $app.innerHTML='<div class="quiz-top"><div class="quiz-score"><small>ROUND COMPLETE · '+esc(quiz.mode)+'</small><strong>'+quiz.score+' / '+quiz.questions.length+'</strong><span>'+pct+'% accuracy · '+esc(judgement)+'</span><div class="quiz-progress"><span style="width:'+pct+'%"></span></div></div><div class="quiz-control"><label>ROUND REVIEW</label><strong>'+pct+'% accuracy</strong><button class="small-btn" id="again">TRY ANOTHER ROUND ↗</button></div></div><div class="section-intro"><div><h3>Review your answers</h3><p>Revisit the explanation for each question before you move on.</p></div></div>'+quiz.questions.map((x,i)=>'<article class="question-card"><div class="question-meta"><span>Q'+String(i+1).padStart(2,'0')+'</span><span>'+esc(x.topic)+'</span><span class="difficulty">'+(quiz.results&&quiz.results[i]&&quiz.results[i].correct?'CORRECT':'REVIEW')+'</span></div><h4>'+esc(x.q)+'</h4><p class="muted"><b>Correct answer:</b> '+esc(x.o[x.a])+'</p><p class="muted">'+esc(x.explain)+'</p></article>').join('')+'<button class="btn btn-dark" id="restart">Start another practice round ↗</button>';
  $('#again').onclick=()=>{quiz.questions=[];quiz.finished=false;$('#search').value='';renderQuizSetup()};$('#restart').onclick=()=>{quiz.questions=[];quiz.finished=false;$('#search').value='';renderQuizSetup()};
}
metrics();render();
})();
