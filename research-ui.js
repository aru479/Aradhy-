(()=>{
const $=s=>document.querySelector(s), app=$('#app');
let selectedPaper='p1',filterPaper='All';
let rq={questions:[],pos:0,score:0,selected:null,results:[],finished:false};
let rm={questions:[],pos:0,score:0,selected:null,results:[],finished:false};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const data=()=>window.SAE_RESEARCH;
const paper=id=>data().papers.find(p=>p.id===id)||data().papers[0];
const statusClass=s=>s.includes('Scan-limited')?'scan':'verified';
function renderLibrary(){
 const q=($('#search').value||'').trim().toLowerCase(),papers=data().papers.filter(p=>(p.title+' '+p.authors+' '+p.area+' '+p.tags.join(' ')+' '+p.overview).toLowerCase().includes(q));
 if(!papers.some(p=>p.id===selectedPaper))selectedPaper=papers[0]?.id||'p1';
 const p=paper(selectedPaper);
 app.innerHTML='<div class="research-hero"><div><div class="research-kicker">PRIMARY SOURCES · 1936—2020</div><h2>Research Papers Library</h2><p>Read the papers as a connected history of computation, information theory, learning systems, search and modern language models.</p></div><div class="research-count"><strong>'+data().papers.length+'</strong><span>CORE PAPERS</span><i></i><strong>'+data().questions.length+'</strong><span>WRITTEN QUESTIONS</span><i></i><strong>'+data().mcqs.length+'</strong><span>RESEARCH MCQs</span></div></div><div class="research-layout"><aside class="research-list"><div class="research-list-head">PAPER INDEX <span>'+papers.length+' / 10</span></div>'+papers.map(x=>'<button class="research-paper-link '+(x.id===selectedPaper?'active':'')+'" data-paper="'+x.id+'"><span class="research-no">'+x.no+'</span><span class="research-link-copy"><b>'+esc(x.short)+'</b><small>'+esc(x.year)+' · '+esc(x.authors)+'</small><em class="'+statusClass(x.status)+'">'+esc(x.status)+'</em></span></button>').join('')+(papers.length?'':'<div class="empty-state">No papers match this search.</div>')+'</aside><article class="research-detail reveal"><div class="research-paper-heading"><div class="research-kicker">PAPER '+p.no+' · '+esc(p.year)+' · '+esc(p.area.toUpperCase())+'</div><span class="research-status '+statusClass(p.status)+'">'+esc(p.status)+'</span><h2>'+esc(p.title)+'</h2><p class="research-authors">'+esc(p.authors)+'</p><div class="research-tags">'+p.tags.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div></div><section class="research-block"><h3>What this paper is about</h3><p>'+esc(p.overview)+'</p></section><div class="research-two-col"><section class="research-block"><h3>Research problem</h3><p>'+esc(p.problem)+'</p></section><section class="research-block"><h3>Main contribution</h3><p>'+esc(p.contribution)+'</p></section></div><section class="research-block"><h3>How the paper approaches it</h3><p>'+esc(p.method)+'</p></section><section class="research-block"><h3>Key ideas to retain</h3><ul>'+p.key.map(k=>'<li>'+esc(k)+'</li>').join('')+'</ul></section><section class="research-block"><h3>Important terminology</h3><div class="research-terms">'+p.terms.map(t=>'<div><b>'+esc(t[0])+'</b><p>'+esc(t[1])+'</p></div>').join('')+'</div></section><section class="research-block"><h3>Concept walkthrough</h3><div class="research-steps">'+p.walkthrough.map((s,i)=>'<div class="research-step"><span>'+String(i+1).padStart(2,'0')+'</span><div><b>'+esc(s[0])+'</b><p>'+esc(s[1])+'</p></div></div>').join('')+'</div></section><section class="research-block research-caution"><h3>Limitations and reading notes</h3><p>'+esc(p.limits)+'</p><small>'+esc(p.sourceNote)+'</small><div class="research-reading-guide"><b>HOW TO STUDY THIS PAPER</b><p>'+esc(p.readingGuide||'Read the source carefully and separate the authors’ claims from later interpretations.')+'</p></div></section><section class="research-block exam-focus"><h3>Exam focus</h3><p>'+esc(p.exam)+'</p></section><div class="research-actions"><button class="btn btn-dark" id="paper-questions">Practice this paper <span>↗</span></button><button class="btn btn-quiet" id="paper-mcqs">Take its MCQ round <span>→</span></button></div><div class="research-source-line">'+esc(p.pages)+'</div></article></div>';
 app.querySelectorAll('[data-paper]').forEach(b=>b.onclick=()=>{selectedPaper=b.dataset.paper;renderLibrary();});
 $('#paper-questions').onclick=()=>{window.SAE_RESEARCH_TAB('research-questions',p.id)};
 $('#paper-mcqs').onclick=()=>{window.SAE_RESEARCH_TAB('research-mcq',p.id)};
}
function renderWritten(){
 const q=($('#search').value||'').trim().toLowerCase();
 const pool=data().questions.filter(x=>(filterPaper==='All'||x.paper===filterPaper)&&(x.q+' '+x.a+' '+paper(x.paper).title).toLowerCase().includes(q));
 app.innerHTML='<div class="research-hero compact"><div><div class="research-kicker">58 WRITTEN PROMPTS · PAPER-ALIGNED</div><h2>Research Paper Questions</h2><p>Attempt each prompt, then reveal a source-aligned answer framework. Filter by paper to prepare one paper at a time.</p></div><div class="research-count"><strong>'+pool.length+'</strong><span>QUESTIONS SHOWN</span></div></div><div class="research-filters"><button class="filter-btn '+(filterPaper==='All'?'active':'')+'" data-qpaper="All">All papers</button>'+data().papers.map(p=>'<button class="filter-btn '+(filterPaper===p.id?'active':'')+'" data-qpaper="'+p.id+'">'+p.no+' · '+esc(p.short)+'</button>').join('')+'</div><div class="question-tools"><span>'+pool.length+' paper questions</span><span>Define → explain the paper → connect significance</span></div>'+pool.map((x,i)=>'<article class="question-card research-question-card"><div class="question-meta"><span>'+esc(paper(x.paper).no)+'</span><span class="difficulty">RESEARCH PAPER</span><span>QUESTION '+String(i+1).padStart(2,'0')+'</span></div><h4>'+esc(x.q)+'</h4><details><summary>REVEAL ANSWER FRAMEWORK</summary><p>'+esc(x.a)+'</p></details></article>').join('')||'<div class="empty-state">No research questions match this filter.</div>';
 app.querySelectorAll('[data-qpaper]').forEach(b=>b.onclick=()=>{filterPaper=b.dataset.qpaper;renderWritten()});
}
function startQuiz(kind){
 const isMcq=kind==='mcq',source=isMcq?data().mcqs:data().questions;
 const state=isMcq?rm:rq;
 const select=$('#research-quiz-paper')?.value||'All',size=$('#research-quiz-size')?.value||'10';
 let pool=source.filter(x=>select==='All'||x.paper===select).slice().sort(()=>Math.random()-.5);
 state.questions=pool.slice(0,size==='all'?pool.length:+size);state.pos=0;state.score=0;state.selected=null;state.results=[];state.finished=false;
 if(!state.questions.length){app.insertAdjacentHTML('beforeend','<div class="empty-state">No questions available for this selection.</div>');return}
 renderQuiz(kind);
}
function renderQuizSetup(kind){
 const isMcq=kind==='mcq',count=isMcq?data().mcqs.length:data().questions.length;
 app.innerHTML='<div class="research-hero compact"><div><div class="research-kicker">'+(isMcq?'50 MCQs · EXPLANATIONS INCLUDED':'58 WRITTEN PROMPTS · SOURCED')+'</div><h2>'+(isMcq?'Research Paper MCQ Lab':'Research Paper Written Practice')+'</h2><p>'+(isMcq?'Test the concepts, methods, results and limitations of the ten papers. Each question includes a reasoned explanation.':'Work through paper-oriented long and short questions with answer frameworks based on the uploaded sources.')+'</p></div><div class="research-count"><strong>'+count+'</strong><span>AVAILABLE</span></div></div><div class="research-quiz-setup"><div class="research-setup-copy"><h3>Prepare a focused round</h3><p>Select one paper or mix the complete research set. This practice pool is separate from the general course MCQ and written-question sections.</p><div class="research-setup-note">Source-aware question bank · Paper-wise grouping · Independent scoring</div></div><div class="quiz-control"><label for="research-quiz-paper">CHOOSE PAPER</label><select id="research-quiz-paper"><option value="All">All research papers</option>'+data().papers.map(p=>'<option value="'+p.id+'">'+p.no+' · '+esc(p.short)+'</option>').join('')+'</select><label for="research-quiz-size">ROUND LENGTH</label><select id="research-quiz-size"><option value="10">10 questions</option><option value="15">15 questions</option><option value="all">All available</option></select><button class="btn btn-dark" id="research-start">'+(isMcq?'Start MCQ round':'Start written round')+' ↗</button></div></div>';
 $('#research-start').onclick=()=>startQuiz(kind);
}
function renderQuiz(kind){
 const isMcq=kind==='mcq',state=isMcq?rm:rq;
 if(state.finished)return renderResult(kind);
 const x=state.questions[state.pos],progress=Math.round(state.pos/state.questions.length*100),paperInfo=paper(x.paper);
 const qtext=isMcq?x.q:x.q;
 app.innerHTML='<div class="research-quiz-head"><button class="small-btn" id="research-back">← ROUND SETUP</button><div class="research-quiz-meta">PAPER '+paperInfo.no+' · '+esc(paperInfo.short)+' <span>QUESTION '+(state.pos+1)+' / '+state.questions.length+'</span></div><div class="quiz-progress"><span style="width:'+progress+'%"></span></div></div><article class="quiz-question research-quiz-card"><div class="question-meta"><span>'+esc(paperInfo.year)+'</span><span>'+esc(paperInfo.area.toUpperCase())+'</span></div><h3>'+esc(qtext)+'</h3>'+(isMcq?'<div class="quiz-options">'+x.options.map((o,i)=>'<button class="quiz-option" data-research-answer="'+i+'">'+String.fromCharCode(65+i)+'. '+esc(o)+'</button>').join('')+'</div>':'<div class="written-attempt"><p>Write your answer first, then reveal the answer framework to compare.</p><textarea id="written-draft" rows="7" placeholder="Structure your answer: concept → explanation → specific paper evidence → significance…"></textarea><details class="research-answer-reveal"><summary>REVEAL ANSWER FRAMEWORK</summary><p>'+esc(x.a)+'</p></details></div>')+'<div class="quiz-feedback '+(state.selected!==null?'show':'')+'" id="research-feedback"></div><div class="quiz-footer"><span class="pill-label">'+(isMcq?'CHOOSE ONE ANSWER':'WRITE AND SELF-CHECK')+'</span><button class="btn-next" id="research-next">'+(state.pos===state.questions.length-1?'Finish round':'Next question →')+'</button></div></article>';
 $('#research-back').onclick=()=>renderQuizSetup(kind);
 if(isMcq){
 app.querySelectorAll('[data-research-answer]').forEach(b=>b.onclick=()=>{if(state.selected!==null)return;const i=+b.dataset.researchAnswer;state.selected=i;const correct=String.fromCharCode(65+i)===x.correct;state.results[state.pos]={correct,selected:i,correctIndex:x.correct};if(correct)state.score++;app.querySelectorAll('[data-research-answer]').forEach(btn=>{const j=+btn.dataset.researchAnswer;btn.disabled=true;if(String.fromCharCode(65+j)===x.correct)btn.classList.add('correct');else if(j===i)btn.classList.add('incorrect')});$('#research-feedback').classList.add('show');$('#research-feedback').innerHTML='<b>'+(correct?'Correct.':'Not quite.')+'</b> '+esc(x.explain);$('#research-next').disabled=false;$('.pill-label').textContent=correct?'CORRECT':'REVIEW THE EXPLANATION';});
 $('#research-next').disabled=state.selected===null;
 } else {
 $('#research-next').onclick=()=>{const d=$('#written-draft').value.trim();if(!d){$('#written-draft').focus();$('#written-draft').classList.add('needs-answer');return}state.results[state.pos]={response:d};advance(kind);};
 }
 if(isMcq)$('#research-next').onclick=()=>advance(kind);
}
function advance(kind){const state=kind==='mcq'?rm:rq;state.pos++;state.selected=null;if(state.pos>=state.questions.length){state.finished=true;renderResult(kind)}else renderQuiz(kind)}
function renderResult(kind){
 const isMcq=kind==='mcq',state=isMcq?rm:rq,pct=isMcq?Math.round(state.score/state.questions.length*100):null;
 app.innerHTML='<div class="research-result"><div class="research-kicker">ROUND COMPLETE</div><h2>'+(isMcq?state.score+' / '+state.questions.length+' correct':state.questions.length+' written prompts attempted')+'</h2><p>'+(isMcq?pct+'% accuracy · review each explanation and revisit any paper where you struggled.':'Use the answer frameworks below to check coverage, evidence and accuracy in your own responses.')+'</p><div class="research-result-review">'+state.questions.map((x,i)=>{const p=paper(x.paper),ok=state.results[i]?.correct;return '<article class="question-card"><div class="question-meta"><span>PAPER '+p.no+'</span><span class="difficulty">'+(isMcq?(ok?'CORRECT':'REVIEW'):'SELF-CHECK')+'</span></div><h4>'+esc(x.q)+'</h4><p>'+(isMcq?'<b>Correct answer:</b> '+esc(x.answer)+' ('+esc(x.correct)+')<br>':'')+esc(isMcq?x.explain:x.a)+'</p></article>'}).join('')+'</div><button class="btn btn-dark" id="research-restart">Start another round ↗</button></div>';
 $('#research-restart').onclick=()=>renderQuizSetup(kind);
}
window.SAE_RESEARCH_RENDER={
 library:renderLibrary,
 questions:renderWritten,
 mcq:()=>renderQuizSetup('mcq'),
 initQuiz:(type)=>renderQuizSetup(type)
};
window.SAE_RESEARCH_SEARCH=()=>{const tabName=document.querySelector('.nav-link.active')?.dataset.tab;if(tabName==='research')renderLibrary();else if(tabName==='research-questions')renderWritten();};
window.SAE_RESEARCH_TAB=(tab,pid)=>{
 if(pid){selectedPaper=pid;filterPaper=pid;$('#search').value=''}
 window.SAE_SET_TAB(tab);
};
})();