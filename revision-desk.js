window.SAE_REVISION = (() => {
  const KEY = 'sae-study-revision-v1';
  const read = () => {
    try { const value = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(value) ? value : []; }
    catch (_) { return []; }
  };
  const write = value => { try { localStorage.setItem(KEY, JSON.stringify(value.slice(-100))); } catch (_) {} };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const topicStats = () => {
    const history = read(), stats = {};
    history.forEach(attempt => {
      const s = stats[attempt.topic] || (stats[attempt.topic] = {topic:attempt.topic, correct:0, total:0, last:attempt.date});
      s.correct += attempt.correct; s.total += attempt.total;
      if (attempt.date > s.last) s.last = attempt.date;
    });
    return Object.values(stats).map(s => ({...s, accuracy:Math.round(s.correct/s.total*100)})).sort((a,b)=>a.accuracy-b.accuracy || b.total-a.total);
  };
  const summary = () => {
    const h=read(), total=h.reduce((n,a)=>n+a.total,0), correct=h.reduce((n,a)=>n+a.correct,0);
    return {rounds:h.length, total, correct, accuracy:total?Math.round(correct/total*100):0, topics:topicStats()};
  };
  const record = attempt => {
    const history=read(); history.push({...attempt,date:new Date().toISOString()}); write(history);
  };
  const clear = () => { try { localStorage.removeItem(KEY); } catch (_) {} };
  const render = () => {
    const root=document.querySelector('#app'), s=summary(), weakest=s.topics.filter(t=>t.accuracy<80).slice(0,6);
    const date = value => { try { return new Date(value).toLocaleDateString(undefined,{day:'numeric',month:'short'}); } catch(_){return '';} };
    root.innerHTML =
      '<div class="revision-hero"><div><span class="revision-kicker">PERSONAL REVISION SYSTEM</span><h2>Know what to revise next.</h2><p>Your quiz attempts are saved in this browser. Topic accuracy updates after every completed round.</p></div><div class="revision-total"><strong>'+s.accuracy+'%</strong><span>OVERALL ACCURACY</span></div></div>'+
      '<div class="revision-stats"><article><small>ROUNDS COMPLETED</small><strong>'+s.rounds+'</strong></article><article><small>QUESTIONS ATTEMPTED</small><strong>'+s.total+'</strong></article><article><small>ANSWERS CORRECT</small><strong>'+s.correct+'</strong></article><article><small>TOPICS TRACKED</small><strong>'+s.topics.length+'</strong></article></div>'+
      '<div class="revision-columns"><section class="revision-panel"><div class="revision-panel-head"><div><h3>Priority topics</h3><p>Lowest accuracy first · practise these again</p></div><span class="revision-tag">FOCUS</span></div>'+
      (weakest.length?weakest.map(t=>'<div class="revision-topic"><div><b>'+esc(t.topic)+'</b><span>'+t.correct+'/'+t.total+' correct · last practised '+date(t.last)+'</span></div><strong>'+t.accuracy+'%</strong><div class="revision-bar"><i style="width:'+t.accuracy+'%"></i></div><button data-revise="'+esc(t.topic)+'">PRACTISE TOPIC ↗</button></div>').join(''):'<div class="revision-empty">'+(s.total?'No weak topics detected. Keep practising to maintain your accuracy.':'No attempts recorded yet. Start a quiz to build your revision profile.')+'</div>')+
      '</section><section class="revision-panel"><div class="revision-panel-head"><div><h3>Topic coverage</h3><p>Every topic you have attempted</p></div></div>'+
      (s.topics.length?s.topics.map(t=>'<div class="coverage-row"><span>'+esc(t.topic)+'</span><div class="revision-bar"><i style="width:'+t.accuracy+'%"></i></div><b>'+t.accuracy+'%</b></div>').join(''):'<div class="revision-empty">Your topic map will appear here after your first quiz.</div>')+
      '</section></div>'+
      '<section class="revision-panel revision-history"><div class="revision-panel-head"><div><h3>Recent attempts</h3><p>Saved on this device only · latest 100 rounds</p></div><button class="revision-reset" id="revision-reset">CLEAR HISTORY</button></div>'+
      (s.rounds?read().slice().reverse().slice(0,8).map(a=>'<div class="revision-attempt"><div><b>'+esc(a.topic)+'</b><span>'+date(a.date)+' · '+a.total+' questions</span></div><strong>'+a.correct+'/'+a.total+' <small>'+(a.total?Math.round(a.correct/a.total*100):0)+'%</small></strong></div>').join(''):'<div class="revision-empty">No quiz attempts saved yet.</div>')+
      '</section><p class="revision-note">Your revision history is stored locally in this browser. It is not uploaded to a server and will not automatically transfer to another device or browser.</p>';
    root.querySelectorAll('[data-revise]').forEach(b=>b.onclick=()=>window.SAE_START_TOPIC_QUIZ(b.dataset.revise));
    const reset=root.querySelector('#revision-reset'); if(reset)reset.onclick=()=>{if(confirm('Clear all saved revision attempts from this browser?')){clear();render();}};
  };
  return {record,summary,render,clear};
})();
