/* Recall full-vocabulary diagnostic and editable saved vocabulary sets. */
// The verb levels reference their main-level counterparts; keep distinct senses.
function diagnosticCards(){
 const seen=new Set();
 return RecallVocabulary.cards.filter(c=>c.level>0&&!c.archived194&&!c.duplicateOf162&&!c.grammarOnly163&&!db.overrides?.[c.id]?.excluded)
  .sort((a,b)=>Number(!!a.verbLevel)-Number(!!b.verbLevel)||a.level-b.level||(a.sourceRank||0)-(b.sourceRank||0))
  .filter(c=>{const k=c.studyIdentity||c.id;if(seen.has(k))return false;seen.add(k);return true});
}
function diagnosticCardMap(){return new Map(RecallVocabulary.cards.map(c=>[c.id,c]))}
function savedVocabularySets(){return Array.isArray(db.customVocabularySets)?db.customVocabularySets:[]}
function availableSetIds(set){const valid=new Set(diagnosticCards().map(c=>c.id));return [...new Set((set.ids||[]).map(canonicalVocabularyId162))].filter(x=>valid.has(x))}
function diagnosticPanel(){
 const active=db.session?.diagnostic;
 return `<div class="panel"><div class="row spread"><div><h3>Full vocabulary check</h3><small class="muted">${active?`${db.session.events.length}/${db.session.ids.length} answered · Saved on this device`:'Test every vocabulary word once and save your mistakes as a custom set.'}</small></div><div class="row"><button class="primary" id="diag-open">${active?'Resume check':'Start check'}</button><button id="sets-open">Custom sets (${savedVocabularySets().length})</button></div></div></div>`;
}
function mountDiagnosticPanel(){
 const h=$('#app h2');if(!h)return;
 const tabs=$('.vocabulary-tabs');(tabs||h).insertAdjacentHTML('afterend',diagnosticPanel());
 $('#diag-open').onclick=()=>go(db.session?.diagnostic?'study':'diagnostic');
 $('#sets-open').onclick=()=>go('customsets');
}
function diagnostic(){
 if(db.session?.diagnostic){go('study');return}
 const cards=diagnosticCards();
 $('#app').innerHTML=`<h2>Full vocabulary check</h2><section class="panel"><h3>${cards.length.toLocaleString()} vocabulary entries</h3><p>Every main-level word and additional verb, once each. No grammar exercises or repeated verb-level copies.</p><p class="muted">Untimed. See your result and the answer immediately. Your position is saved on this device, so you can take breaks. After the last answer, Recall automatically saves wrong answers and intended answer mistakes in an editable custom set. This check does not award medals or shards.</p>${directionDropdown()}<div class="row"><button class="primary" id="diag-start" ${cards.length?'':'disabled'}>Start vocabulary check</button><button id="diag-back">Back to vocabulary</button></div></section>`;
 bindDirection();
 $('#diag-start').onclick=()=>startDiagnostic(cards.map(c=>c.id),vocabularyDirection());
 $('#diag-back').onclick=()=>go('curriculum');
}
let diagnosticCache;
function startDiagnostic(ids,dir){
 if(!ids.length)return;
 if(db.session&&!confirm('Replace your saved practice or test session?'))return;
 const queue=[...new Set(ids)];
 // Use a fixed shuffled queue that survives navigation and refreshes.
 for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
 db.session={diagnostic:true,id:id(),ids:queue,dir,events:[],turn:0,pendingFeedback:false,startedAt:Date.now()};
 diagnosticCache=null;save();go('study');
}
function diagnosticContext(s){
 if(diagnosticCache?.session!==s)diagnosticCache={session:s,byId:diagnosticCardMap(),reverse:curriculumReverse(),links:curriculumLinks()};
 return diagnosticCache;
}
function renderDiagnostic(){
 clearTimeout(timer);
 const s=db.session;if(!s?.diagnostic)return;
 const total=s.ids.length;
 if(s.events.length>=total&&!s.pendingFeedback){finishDiagnostic(s);return}
 const idx=s.pendingFeedback?s.events.length-1:s.events.length;
 const {byId,reverse,links}=diagnosticContext(s);
 let c=byId.get(s.ids[idx]);
 // A retired card in a previously saved session is omitted, not counted as a mistake.
 if(!c&&!s.pendingFeedback){s.ids.splice(idx,1);save();renderDiagnostic();return}
 const previous=s.pendingFeedback?s.events[idx]:null;
 const q=previous?{id:previous.cardId,q:previous.q,intended:previous.intended,answers:previous.expected}:vocabularyQuestion(c,s.dir,reverse);
 const key=previous?.key||((links.get(q.id)||q.id)+(s.dir==='forward'?':f':':r'));
 const correct=s.events.filter(e=>e.kind==='correct').length;
 setLiveStudy(`<div class="study"><div class="row spread"><h2>Vocabulary check</h2><button id="diag-pause">Save &amp; exit</button></div><div class="row spread"><small class="muted">Question ${idx+1} of ${total}</small><small class="muted" id="diag-count">${correct} correct · ${s.events.length-correct} wrong</small></div><progress id="diag-progress" value="${s.events.length}" max="${total||1}"></progress>${flashMarkup({key,q:q.q,answers:q.answers,c:{type:'Vocabulary'}},{hints:'disabled'})}<div class="accents">${[...'éèêëàâçùûüîïôœ'].map(x=>`<button type="button" data-accent="${x}">${x}</button>`).join('')}</div><div class="row"><button id="diag-quit">Discard check</button></div></div>`,'diagnostic');
 const a=$('#answer'),submit=$('#submit'),form=$('#answerform');
 // Keep the same editable input mounted through feedback so mobile keyboards stay open.
 a.readOnly=false;a.value='';a.autocorrect='off';a.setAttribute('autocorrect','off');
 a.enterKeyHint='next';a.placeholder='Your answer';submit.textContent='Check';
 const skip=document.createElement('button');skip.type='button';skip.id='diag-skip';skip.textContent="Don't know";form.append(skip);
 skip.onpointerdown=e=>{if(document.activeElement===a)e.preventDefault()};
 const began=performance.now();
 const active=()=>db.session===s&&$('#submit')===submit;
 function advance(){
  if(!active()||!s.pendingFeedback||s.events.length!==idx+1)return;
  clearTimeout(timer);s.pendingFeedback=false;
  if(s.events.length<total)save();
  renderDiagnostic();
 }
 a.onbeforeinput=e=>{if(s.pendingFeedback)e.preventDefault()};
 a.oninput=()=>{if(s.pendingFeedback)a.value=s.events[idx].answer||''};
 function feedbackView(event){
  const ok=event.kind==='correct',delay=ok?db.settings.correct:db.settings.wrong;
  a.value=event.answer||'';skip.disabled=true;skip.style.visibility='hidden';
  $('#flash').classList.add(ok?'correct':'wrong','flip');
  $('#prompt').innerHTML=esc(event.expected.join(' / ')||event.intended)+`<small style="font-size:14px;font-weight:400">${esc(event.q)}</small>`;
  $('#status').innerHTML=`<strong>${ok?'✓ Correct':'✕ Incorrect'}</strong>${event.intendedMismatch?' · Accepted alternative':''}${event.answer?'':' · Not recalled'}<div class="bar"><span style="width:100%;--delay:${delay}ms"></span></div>`;
  const hits=correct+Number(!previous&&ok);
  $('#diag-count').textContent=`${hits} correct · ${s.events.length-hits} wrong`;
  $('#diag-progress').value=s.events.length;
  submit.textContent=s.events.length===total?'See results':'Next';
  timer=setTimeout(advance,delay);
 }
 function record(answer){
  if(!active()||s.pendingFeedback||s.events.length!==idx)return;
  const g=s.dir==='reverse'&&c.verbEntry?gradeVerbVocabulary(answer,q.answers,db.settings.tolerance):E.grade(answer,q.answers,db.settings.tolerance,[],false,true,s.dir==='forward'?'en':'fr');
  const event={id:id(),key,...vocabularyResult(q,answer,g,s.dir,c),ms:Math.min(60000,Math.round(performance.now()-began)),at:Date.now()};
  db.records[key]=E.update(db.records[key],g.kind,db.history.length,total);db.history.push(event);
  s.events.push(event);s.turn=s.events.length;s.pendingFeedback=true;save();feedbackView(event);
 }
 let composing=false;
 a.oncompositionstart=()=>{composing=true};
 a.oncompositionend=()=>{composing=false};
 form.onkeydown=e=>{if(e.key==='Enter'&&e.repeat)e.preventDefault()};
 form.onsubmit=e=>{
  e.preventDefault();
  if(!active()||composing)return;
  if(s.pendingFeedback)advance();
  else if(a.value.trim())record(a.value);
  else focusStudyAnswer();
 };
 skip.onclick=()=>record('');
 if(previous)feedbackView(previous);
 focusStudyAnswer();
 $('#diag-pause').onclick=()=>go('curriculum');
 $('#diag-quit').onclick=()=>{if(confirm('Discard this vocabulary check? Answer history will remain, but no custom mistake set will be created.')){db.session=null;diagnosticCache=null;save();go('curriculum')}};
 document.querySelectorAll('[data-accent]').forEach(b=>b.onclick=()=>{if(s.pendingFeedback)return;a.setRangeText(b.dataset.accent,a.selectionStart,a.selectionEnd,'end');focusStudyAnswer()});
}
function finishDiagnostic(s){
 if(db.session!==s||s.events.length!==s.ids.length)return;
 const misses=s.events.filter(e=>e.kind!=='correct'),correct=s.events.length-misses.length,stamp=Date.now();
 const set={id:s.id||id(),name:'Vocabulary mistakes — '+new Date(stamp).toLocaleDateString(),ids:[...new Set(s.events.filter(RecallReview.needsReview).map(e=>e.cardId))],dir:s.dir,createdAt:stamp,diagnostic:{total:s.events.length,correct}};
 const sets=savedVocabularySets();db.customVocabularySets=[set,...sets.filter(x=>x.id!==set.id)];db.session=null;diagnosticCache=null;const saved=save();
 leaveLiveStudy();
 $('#app').innerHTML=`<h2>Vocabulary check complete</h2><div class="grid"><div class="metric"><small>Correct</small><strong>${correct}/${s.events.length}</strong></div><div class="metric"><small>Incorrect</small><strong>${misses.length}</strong></div><div class="metric"><small>Accuracy</small><strong>${s.events.length?Math.round(correct/s.events.length*100):0}%</strong></div></div><section class="panel"><h3>${saved?'Custom set created':'Custom set created in memory'}</h3><p>${esc(set.name)} · ${set.ids.length} words</p>${saved?'':'<p class="notice">Saving failed. Export a backup before closing.</p>'}<div class="row"><button class="primary" id="diag-edit">Edit custom set</button><button id="diag-practice" ${set.ids.length?'':'disabled'}>Practice mistake set</button><button id="diag-done">All custom sets</button></div></section><section class="panel"><h3>Wrong answers (${misses.length})</h3>${reviewRows(misses)||'<p>Perfect! No wrong answers.</p>'}${intendedAnswerMarkup(s.events)}${fullSpellingMarkup(s.events)}</section>`;
 $('#diag-edit').onclick=()=>openVocabularySet(set.id);$('#diag-practice').onclick=()=>practiceVocabularySet(set);$('#diag-done').onclick=()=>go('customsets');window.scrollTo(0,0);
}
function practiceVocabularySet(set){
 const ids=availableSetIds(set);if(!ids.length)return;
 if(db.session&&!confirm('Replace your saved practice or test session?'))return;
 // Keep all selected words, regardless of global mistake-only filtering.
 db.session={ids,dir:set.dir==='forward'?'forward':'reverse',intensity:db.settings.intensity,remove:false,useHistory:false,records:{},turn:0,events:[],current:null,excluded:[],undo:null,aggregate:{}};
 save();go('study');
}
function customsets(){
 const sets=savedVocabularySets();
 $('#app').innerHTML=`<h2>Custom vocabulary sets</h2><p class="muted">Saved sets can be edited and practiced whenever you want.</p><div class="row"><button id="set-new" class="primary">New set</button><button id="set-back">Back to vocabulary</button></div><div class="panel" style="margin-top:16px">${sets.length?sets.map((set,i)=>`<section class="material"><div class="row spread"><div><strong>${esc(set.name)}</strong><small class="material-ref">${availableSetIds(set).length} words · ${set.dir==='forward'?'French → English':'English → French'}</small></div><div class="row"><button data-set-practice="${i}" ${availableSetIds(set).length?'':'disabled'}>Practice</button><button data-set-edit="${i}">Edit</button><button data-set-delete="${i}">Delete</button></div></div></section>`).join(''):'<p>No saved sets yet. Complete a full vocabulary check or create your own.</p>'}</div>`;
 $('#set-back').onclick=()=>go('curriculum');
 $('#set-new').onclick=()=>{let set={id:id(),name:'New vocabulary set',ids:[],dir:vocabularyDirection(),createdAt:Date.now()};db.customVocabularySets=[set,...sets];save();openVocabularySet(set.id)};
 document.querySelectorAll('[data-set-edit]').forEach(b=>b.onclick=()=>openVocabularySet(sets[+b.dataset.setEdit].id));
 document.querySelectorAll('[data-set-practice]').forEach(b=>b.onclick=()=>practiceVocabularySet(sets[+b.dataset.setPractice]));
 document.querySelectorAll('[data-set-delete]').forEach(b=>b.onclick=()=>{const set=sets[+b.dataset.setDelete];if(confirm('Delete "'+set.name+'"? Your flashcards and learning progress will stay intact.')){db.customVocabularySets=sets.filter(x=>x.id!==set.id);save();customsets()}});
}
function openVocabularySet(setId){
 leaveLiveStudy();page='customsets';document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page==='curriculum'));
 const set=savedVocabularySets().find(x=>x.id===setId);if(!set){customsets();return}
 const cards=diagnosticCards(),chosen=new Set(availableSetIds(set));let offset=0,only=chosen.size>0;
 $('#app').innerHTML=`<h2>Edit custom set</h2><section class="panel"><form id="set-nameform"><label>Name<input id="set-name" maxlength="120" required value="${esc(set.name)}"></label><label>Translation direction<select id="set-dir"><option value="reverse" ${set.dir!=='forward'?'selected':''}>English to French</option><option value="forward" ${set.dir==='forward'?'selected':''}>French to English</option></select></label><div class="row"><button class="primary" type="submit">Save name &amp; direction</button><button type="button" id="set-practice-edit">Practice set</button><button type="button" id="set-finish-edit">Done</button></div></form></section><section class="panel"><h3 id="set-count"></h3><p class="muted">Check or uncheck words to edit the set. Changes to membership save automatically.</p><label>Show<select id="set-filter"><option value="selected" ${only?'selected':''}>Only words in this set</option><option value="all" ${only?'':'selected'}>All vocabulary (add words)</option></select></label><input type="search" id="set-search" aria-label="Search vocabulary" placeholder="Search French or English"><div id="set-list" class="list"></div><div class="row spread"><button id="set-prev">Previous</button><small id="set-page"></small><button id="set-next">Next</button></div></section>`;
 function saveMeta(){const name=$('#set-name').value.trim();if(!name){$('#set-name').reportValidity();return false}set.name=name;set.dir=$('#set-dir').value;return save()}
 function draw(){
  const norm=x=>E.norm(x).normalize('NFD').replace(/\p{M}/gu,'');const search=norm($('#set-search').value);
  const shown=cards.filter(c=>(!only||chosen.has(c.id))&&(!search||norm(vocabFrenchPrompt(c)+' '+c.answers.join(' ')+' '+vocabPrompt(c)).includes(search)));
  offset=Math.max(0,Math.min(offset,Math.max(0,Math.floor((shown.length-1)/60)*60)));
  $('#set-count').textContent=chosen.size+' words in this set';$('#set-practice-edit').disabled=!chosen.size;
  $('#set-list').innerHTML=shown.slice(offset,offset+60).map(c=>`<label class="material level-row"><input type="checkbox" data-set-word="${esc(c.id)}" ${chosen.has(c.id)?'checked':''}><span><strong>${esc(vocabFrenchPrompt(c))}</strong><small class="material-ref">${esc(displayEnglishAnswers(c).join(' / '))}</small></span></label>`).join('')||'<p class="muted">No matching words. Choose All vocabulary to add words.</p>';
  $('#set-page').textContent=shown.length?`${offset+1}–${Math.min(offset+60,shown.length)} of ${shown.length}`:'0 words';$('#set-prev').disabled=!offset;$('#set-next').disabled=offset+60>=shown.length;
  document.querySelectorAll('[data-set-word]').forEach(b=>b.onchange=()=>{b.checked?chosen.add(b.dataset.setWord):chosen.delete(b.dataset.setWord);set.ids=[...chosen];save();draw()});
 }
 $('#set-nameform').onsubmit=e=>{e.preventDefault();if(saveMeta())$('#set-name').value=set.name};
 $('#set-practice-edit').onclick=()=>{if(saveMeta())practiceVocabularySet(set)};
 $('#set-finish-edit').onclick=()=>{if(saveMeta())go('customsets')};
 $('#set-filter').onchange=()=>{only=$('#set-filter').value==='selected';offset=0;draw()};
 $('#set-search').oninput=()=>{offset=0;draw()};
 $('#set-prev').onclick=()=>{offset-=60;draw()};$('#set-next').onclick=()=>{offset+=60;draw()};draw();window.scrollTo(0,0);
}
