'use strict';const E=RecallEngine,$=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const defaults={intensity:85,tolerance:1,defaultTestSeconds:5,correct:1500,wrong:2500,theme:'system',grammarHints:'off',background:'solid',bgColor:'',bgSecond:'#526bde',accentColor:'',wallpaper:'',wallpaperDim:25,cardFont:'system',cardSize:36,cardWeight:650,cardText:'',cardColor:'',cardOpacity:100,cardWidth:'standard',cardHeight:'standard',cardLayout:'classic',cardRound:20,cardAnimation:'flip',wallpaperBlur:0,immersiveMobile:'on',immersiveBrightness:90,immersiveFit:'cover',reduceMotion:false};
// Keep small saves as plain JSON. Large saves use UTF-8 literals and four-byte
// backreferences. 255 is never a valid UTF-8 byte. Backups and cloud stay JSON.
const localSave=(()=>{
 const prefix='RecallLZ1:',encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
 function pack(json){
  const bytes=encoder.encode(json),out=new Uint8Array(bytes.length),last=new Uint32Array(65536);
  let i=0,n=0;
  while(i<bytes.length){
   if(i+5<=bytes.length){
    const h=(((bytes[i]*251+bytes[i+1])*251+bytes[i+2])*251+bytes[i+3])&65535;
    const j=last[h]-1,d=i-j;last[h]=i+1;
    if(j>=0&&d<=65535){
     let k=0;while(k<255&&i+k<bytes.length&&bytes[j+k]===bytes[i+k])k++;
     if(k>=5){out[n++]=255;out[n++]=d>>8;out[n++]=d&255;out[n++]=k;i+=k;continue}
    }
   }
   out[n++]=bytes[i++];
  }
  if(n*4/3+32>=json.length)return json;
  let binary='';
  for(let p=0;p<n;p+=8192)binary+=String.fromCharCode(...out.subarray(p,Math.min(p+8192,n)));
  return prefix+bytes.length+':'+btoa(binary);
 }
 function unpack(raw){
  if(!raw.startsWith(prefix))return raw;
  const split=raw.indexOf(':',prefix.length),size=Number(raw.slice(prefix.length,split));
  if(!Number.isSafeInteger(size)||size<1||size>128*1024*1024)throw Error('Invalid save size');
  const data=atob(raw.slice(split+1)),out=new Uint8Array(size);
  let n=0;
  for(let i=0;i<data.length;){
   const b=data.charCodeAt(i++);
   if(b!==255){out[n++]=b;continue}
   const d=data.charCodeAt(i++)*256+data.charCodeAt(i++),k=data.charCodeAt(i++);
   if(!d||d>n||!(k>=5)||n+k>size)throw Error('Invalid save data');
   for(let j=0;j<k;j++){out[n]=out[n-d];n++}
  }
  if(n!==size)throw Error('Incomplete save');
  return decoder.decode(out);
 }
 // Reuse verified blocks while the history grows by one answer per save.
 let cache=[],lastRaw=null,lastLevels=null;
 function decode(raw){
  return raw.startsWith('RecallBlocks1:')?JSON.parse(raw.slice(14)).map(unpack).join(''):unpack(raw);
 }
 function encode(json,force=false){
  if(json.length>=750000){
   const blocks=[];
   for(let i=0;i<json.length;){
    let end=Math.min(i+131072,json.length);
    if(end<json.length&&json.charCodeAt(end-1)>=0xd800&&json.charCodeAt(end-1)<=0xdbff)end--;
    const part=json.slice(i,end),idx=blocks.length;
    if(cache[idx]?.part!==part){
     const packed=pack(part);
     if(unpack(packed)!==part)throw Error('Save verification failed');
     cache[idx]={part,packed};
    }
    blocks.push(cache[idx].packed);i=end;
   }
   cache.length=blocks.length;
   const raw='RecallBlocks1:'+JSON.stringify(blocks);
   return raw.length<json.length?raw:json;
  }
  cache=[];
  if(!force&&json.length<750000)return json;
  const result=pack(json);
  if(result!==json&&unpack(result)!==json)throw Error('Save verification failed');
  return result;
 }
 function write(json,force=false){
  const raw=encode(json,force);
  try{localStorage.setItem('recall-v1',raw)}
  catch(err){if(force||raw!==json||!quota(err))throw err;localStorage.setItem('recall-v1',encode(json,true));lastRaw=null;return}
  const {levelTests,levelBests,levelAchievements,shardCredits}=db;
  lastLevels=JSON.parse(JSON.stringify({levelTests,levelBests,levelAchievements,shardCredits}));
  lastRaw=raw;
 }
 function quota(e){return e?.name==='QuotaExceededError'||e?.code===22||e?.code===1014}
 function read(levelsOnly=false){const raw=localStorage.getItem('recall-v1');if(levelsOnly&&raw&&raw===lastRaw)return lastLevels;return raw?JSON.parse(decode(raw)):null}
 return {read,write,encode,quota};
})();
function downloadProgress(){
 db.selected=[...selected];db.schemaVersion=15;
 const url=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='recall-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
function saveWarning(error){
 let box=document.getElementById('save-warning');
 if(!error){if(box){box.remove();window.RecallCloud?.draw?.()}return}
 console.error('Recall save failed',error);
 if(box)return;
 window.dispatchEvent(new Event('recall-save-error'));
 box=document.createElement('section');box.id='save-warning';box.setAttribute('role','alert');
 box.style.cssText='position:fixed;inset:8px 8px auto;max-width:540px;margin:auto;z-index:2147483647;padding:14px;background:#431b23;color:white;border:2px solid #ffbcbc;border-radius:12px;box-shadow:0 6px 24px #0005';
 box.innerHTML='<strong>'+(localSave.quota(error)?'Browser storage is full.':'Could not save on this device.')+'</strong> Recent progress may be unsaved. Download a backup before refreshing or closing this tab.<div class="row"><button type="button">Download backup</button><button type="button">Retry save</button></div>';
 const [backup,retry]=box.querySelectorAll('button');backup.onclick=downloadProgress;retry.onclick=()=>save();document.body.appendChild(box);window.RecallCloud?.draw?.();
}

// Commit full blocks to IndexedDB before the synchronous checkpoint can reference
// them. The newest answers stay in the checkpoint, even during an archive write.
const archive=(()=>{
 const size=500, cache=new Map();
 let connection=null,working=false;
 function open(){
  if(connection)return connection;
  connection=new Promise((resolve,reject)=>{
   const request=indexedDB.open('recall-history-v1',1);
   const timer=setTimeout(()=>reject(Error('History storage unavailable')),8000);
   request.onupgradeneeded=()=>request.result.createObjectStore('blocks');
   request.onerror=()=>reject(request.error);
   request.onblocked=()=>reject(Error('History database blocked'));
   request.onsuccess=()=>{
    clearTimeout(timer);const store=request.result;
    store.onversionchange=()=>{store.close();connection=null};
    store.onclose=()=>{connection=null};
    resolve(store);
   };
  }).catch(e=>{connection=null;throw e});
  return connection;
 }
 async function transact(mode,run){
  const store=await open();
  return new Promise((resolve,reject)=>{
   const tx=store.transaction('blocks',mode);
   tx.oncomplete=()=>resolve();
   tx.onabort=()=>reject(tx.error||Error('History transaction cancelled'));
   run(tx.objectStore('blocks'));
  });
 }
 async function hydrate(data){
  if(!data?.archive50)return data;
  const {history,events}=data.archive50, blocks=new Map();
  await transact('readonly',store=>{
   for(const key of new Set([...history,...events])){
    const r=store.get(key);r.onsuccess=()=>blocks.set(key,r.result);
   }
  });
  function expand(keys,tail){
   const result=[];
   for(const key of keys){
    const text=blocks.get(key);
    if(typeof text!=='string')throw Error('Missing answer history');
    const rows=JSON.parse(text);
    if(!Array.isArray(rows)||rows.length!==size)throw Error('Incomplete history');
    cache.set(text,key);result.push(...rows);
   }
   return result.concat(tail);
  }
  data.history=expand(history,data.history);
  if(events.length)data.session.events=expand(events,data.session.events);
  delete data.archive50;
  return data;
 }
 function split(data,missing){
  const history=[],events=[];
  function tail(rows,keys){
   if(!Array.isArray(rows))return rows;
   for(let i=0;i+size<=rows.length;i+=size){
    const text=JSON.stringify(rows.slice(i,i+size)),key=cache.get(text);
    if(key)keys.push(key);
    else if(missing)missing.add(text);
    else break;
   }
   return rows.slice(keys.length*size);
  }
  const h=tail(data.history,history),e=tail(data.session?.events,events);
  if(!history.length&&!events.length)return data;
  return {...data,history:h,session:events.length?{...data.session,events:e}:data.session,archive50:{history,events}};
 }
 async function prepare(data){
  const missing=new Set();split(data,missing);
  if(!missing.size)return;
  const entries=[...missing].map(text=>[text,id()]);
  await transact('readwrite',store=>{for(const [text,key] of entries)store.add(text,key)});
  for(const [text,key] of entries)cache.set(text,key);
 }
 async function stage(data){
  if(working||!globalThis.indexedDB)return;
  working=true;
  try{await prepare(data)}catch(e){console.warn('Using inline history',e)}
  finally{working=false}
 }
 function json(data){
  const small=split(data);
  if(small.history.length>=size||small.session?.events?.length>=size)stage(data);
  return JSON.stringify(small);
 }
 return {hydrate,stage,json};
})();
let loadedExisting=false;let db={cards:[],records:{},settings:{...defaults},history:[],session:null};let selected=new Set(db.selected||[]),page='home',timer=null,paused=false,feedback=null,started=0;const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);function migratePracticeDefaults161(){if(db.practiceDefaults161)return;db.curriculumPrefs={...db.curriculumPrefs,levels:[],lifetime:true};db.studyPrefs={...db.studyPrefs,historical:true};db.modePrefs ||= {};db.modePrefs.grammar={...db.modePrefs.grammar,chosen:[],newFormsInitialized:true,lifetime:true};db.modePrefs.verbs={...db.modePrefs.verbs,lifetime:true};db.practiceDefaults161=true}function migrateFeedback1510(){if(db.feedbackDefaults1510)return;for(const [k,old] of Object.entries({correct:500,wrong:1500}))if(db.settings[k]===old)db.settings[k]=defaults[k];db.feedbackDefaults1510=true}function migrateFeedback1511(){if(!db.feedbackDefaults1511){if(db.settings.correct===2000)db.settings.correct=1500;if(db.settings.wrong===3500)db.settings.wrong=2500;db.feedbackDefaults1511=true}delete db.settings.minor}
function save(){
 try{
  mergeLevelBests(db);
  const previous=localSave.read(true);
  if(previous)mergeLevelBests(db,previous);
  db.selected=[...selected];db.schemaVersion=15;
  // Free room in a previously uncompressed save before growing secondary copies.
  try{persistAchievements(db);shopPersist()}
  catch(e){
   if(!localSave.quota(e))throw e;
   shopSync();localSave.write(archive.json(db),true);
   persistAchievements(db);shopPersist();
  }
  localSave.write(archive.json(db));
 }catch(e){saveWarning(e);window.RecallCloud?.changed();return false}
 saveWarning(null);
 try{window.RecallCloud?.changed()}catch(e){console.warn('Sync notification failed',e)}
 return true;
}
function go(p){leaveLiveStudy();clearTimeout(timer);feedback=null;paused=false;page=p;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===p||(['diagnostic','customsets'].includes(p)&&b.dataset.page==='curriculum')));({home,words,study,settings,stats,curriculum,diagnostic,customsets,shop,customize,verbs:()=>mode('verbs'),grammar:()=>mode('grammar')}[p])();window.RecallCloud?.pageChanged()}document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.page));function home(){ $('#app').innerHTML=`<h2>Welcome</h2><p class="muted">Practice French at your own pace.</p><div class="grid"><div class="metric"><small>My flashcards</small><strong>${db.cards.length}</strong></div><div class="metric"><small>Answers</small><strong>${activeStudyHistory().length}</strong></div><div class="metric"><small>Learned answers</small><strong>${learnedStudyCount()}</strong></div></div><div class="panel"><h3>Start learning</h3><p class="muted">Choose vocabulary, grammar or verbs, or make your own cards.</p><div class="row"><button class="primary" id="start">Practice</button><button id="add">Add flashcards</button><button id="curriculumhome">Vocabulary</button><button id="grammarhome">Grammar</button><button id="verbhome">Verbs</button></div></div>`;if(db.singleDirectionNotice191){delete db.singleDirectionNotice191;save()}$('#start').onclick=()=>go('study');$('#add').onclick=()=>go('words');$('#curriculumhome').onclick=()=>go('curriculum');if($('#grammarhome'))$('#grammarhome').onclick=()=>go('grammar');if($('#verbhome'))$('#verbhome').onclick=()=>go('verbs')}
function words(){ $('#app').innerHTML=`<h2>My flashcards</h2><p class="muted">Make your own cards. Built-in words are in Vocabulary.</p><div class="panel"><h3 id="formtitle">New flashcard</h3><form id="addform"><label>English<input id="a" required placeholder="however; nevertheless"></label><small>Separate English meanings with ;</small><label>French<input id="q" required placeholder="pourtant"></label><details><summary>Optional details</summary><label>Word type<input id="type" placeholder="Adverb"></label><label>Example sentence<input id="example"></label><label>Notes<input id="notes"></label></details><div class="row"><button class="primary" type="submit">Save card</button><button type="button" id="cancel" hidden>Cancel edit</button><span id="msg" role="status" class="muted"></span></div></form></div><div class="panel"><h3>Import cards</h3><textarea id="bulk" rows="4" placeholder="souvent | often&#10;faire | to do; to make"></textarea><div class="row"><button id="import">Import pairs</button><small>Paste Duolingo words or French | English pairs.</small></div><p id="importmsg" role="status"></p><div id="importpreview"></div></div><div class="panel"><div class="row spread"><h3>All cards</h3><button class="primary" id="studyselected">Practice selected</button></div><input id="search" placeholder="Search cards"><div class="row spread"><label><input type="checkbox" id="all"> Select shown cards</label><small id="count"></small></div><div class="list" id="list"></div></div>`;let editing=null;function reset(){editing=null;$('#addform').reset();$('#formtitle').textContent='New flashcard';$('#cancel').hidden=true;$('#q').focus()}function insert(c){let dup=findDuplicate(c,editing);if(dup){let choice=prompt('Duplicate question: '+c.q+'\nType merge, replace, separate, or cancel.','cancel');if(choice==='merge'){dup.answers=[...new Set([...dup.answers,...c.answers])];rememberAnswers(dup);return true}if(choice==='replace'){Object.assign(dup,c,{id:dup.id});rememberAnswers(dup);return true}if(choice!=='separate')return false}identify(c);db.cards.push(c);return true}$('#addform').onsubmit=e=>{e.preventDefault();let c={id:editing||id(),q:$('#q').value.trim(),answers:$('#a').value.split(';').map(x=>x.trim()).filter(Boolean),reverse:true,type:$('#type').value.trim(),example:$('#example').value.trim(),notes:$('#notes').value.trim()};if(!c.q||!c.answers.length)return;if(editing){let old=db.cards.find(x=>x.id===editing);if(E.norm(old.q)!==E.norm(c.q)||!old.answers.some(a=>c.answers.some(b=>E.norm(a)===E.norm(b))))identify(c);Object.assign(old,c);rememberAnswers(old)}else if(!insert(c))return;save();reset();$('#msg').textContent='Saved';draw()};$('#cancel').onclick=reset;$('#import').onclick=()=>{let parsed=RecallContent.parse($('#bulk').value);if(parsed.error){$('#importmsg').textContent=parsed.error;$('#importpreview').innerHTML='';return}let seen=new Set(db.cards.map(c=>E.norm(c.q))),duplicates=0;for(let c of parsed.cards){let k=E.norm(c.q);if(seen.has(k))duplicates++;seen.add(k)}$('#importmsg').textContent=`${parsed.cards.length} cards ready · ${duplicates} duplicate questions`;$('#importpreview').innerHTML=`<div class="list">${parsed.cards.map(c=>`<div class="row spread importrow"><strong>${esc(c.q)}</strong><span>${esc(displayEnglishAnswers(c).join(' / '))}</span></div>`).join('')}</div><label>Duplicates<select id="duppolicy"><option value="skip">Keep existing</option><option value="merge">Merge answers</option><option value="replace">Replace answers</option><option value="separate">Keep both cards</option></select></label><button class="primary" id="commitimport">Import all ${parsed.cards.length} cards</button>`;$('#commitimport').onclick=()=>{selected.clear();let policy=$('#duppolicy').value,n=0,skipped=0,updated=0;for(let c of parsed.cards){let dup=findDuplicate(c);if(dup&&policy!=='separate'){if(policy==='skip'){skipped++;selected.add(dup.id);continue}dup.answers=policy==='merge'?[...new Set([...dup.answers,...c.answers])]:c.answers;rememberAnswers(dup);updated++;selected.add(dup.id);continue}let card={id:id(),...c,reverse:true,type:'',example:'',notes:''};identify(card);db.cards.push(card);selected.add(card.id);n++}let ok=save();draw();$('#importpreview').innerHTML='';$('#importmsg').textContent=`${n} added · ${updated} updated · ${skipped} skipped. ${ok?'Saved.':'Not saved; export a backup.'}`;if(ok)$('#bulk').value=''}};$('#bulk').oninput=()=>{$('#importpreview').innerHTML='';$('#importmsg').textContent=''};function visible(){let q=E.norm($('#search').value);return db.cards.filter(c=>E.norm(c.q+' '+c.answers.join(' ')).includes(q))}function draw(){let v=visible();$('#count').textContent=`${selected.size} selected · ${db.cards.length} total`;$('#all').checked=!!v.length&&v.every(c=>selected.has(c.id));$('#studyselected').disabled=!selected.size;$('#list').innerHTML=v.map(c=>`<div class="entry"><input aria-label="Select ${esc(c.q)}" type="checkbox" data-select="${c.id}" ${selected.has(c.id)?'checked':''}><div><strong>${esc(displayEnglishAnswers(c).join(' / '))}</strong><br><small>${esc(c.type)}</small></div><div>${esc(c.q)}</div><div class="row"><button data-edit="${c.id}">Edit</button><button data-delete="${c.id}" aria-label="Delete card">×</button></div></div>`).join('')||'<p class="muted">No cards found.</p>';document.querySelectorAll('[data-select]').forEach(b=>b.onchange=()=>{b.checked?selected.add(b.dataset.select):selected.delete(b.dataset.select);save();draw()});document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{let c=db.cards.find(x=>x.id===b.dataset.edit);editing=c.id;$('#q').value=c.q;$('#a').value=c.answers.join('; ');$('#type').value=c.type||'';$('#example').value=c.example||'';$('#notes').value=c.notes||'';$('#formtitle').textContent='Edit card';$('#cancel').hidden=false;$('#q').focus()});document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Delete this card?')){db.cards=db.cards.filter(c=>c.id!==b.dataset.delete);selected.delete(b.dataset.delete);save();draw()}})}$('#search').oninput=draw;$('#all').onchange=()=>{visible().forEach(c=>$('#all').checked?selected.add(c.id):selected.delete(c.id));save();draw()};$('#studyselected').onclick=()=>{if(db.session&&!confirm('Replace the saved session?'))return;db.session=null;db.studyPrefs={...db.studyPrefs,pool:'selected'};save();go('study')};draw()}
function grammarPrompt(c){let q=c.clean||c.q;if(c.mode==='grammar')return q.trim();while(/\([^()]*\)/.test(q))q=q.replace(/\s*\([^()]*\)/g,'');q=q.trim();if(!/_{3,}/.test(q)){let m=q.match(/^(?:Turn into a question[^:]*|Invert the pronoun and verb|[^:]*):\s*(.+)$/i);if(m)q=m[1].replace(/\s*[.?!]$/,'')+'. → ___';else if(q.includes('→'))q=q.split('→')[0].trim()+' → ___';else q+=' → ___';}return q.replace(/\s+([,.?!;:])/g,'$1').replace(/\s{2,}/g,' ');}
function grammarAlternatives(){let map=new Map();for(const c of RecallContent.cards){if(c.mode!=='grammar'||db.overrides?.[c.id]?.excluded)continue;let k=E.norm(grammarPrompt(c));if(!map.has(k))map.set(k,new Set());for(const a of c.answers)map.get(k).add(a);if(c.q.includes('le médecin, tout va bien')&&c.answers.some(a=>E.norm(a)==='selon'))map.get(k).add('d’après')}return map;}
function items(ids,dir){const wanted=new Set(ids.map(canonicalVocabularyId162)),out=new Map();const grammarMap=RecallContent.cards.some(c=>c.mode==='grammar'&&wanted.has(c.id))?grammarAlternatives():new Map();const map=curriculumLinks();const reverse=curriculumReverse();for(const c of [...db.cards,...RecallContent.cards]){if(!wanted.has(c.id)||c.grammarOnly163||(c.mode==='curriculum'&&(c.archived194||c.level===0)))continue;const ident=c.mode==='curriculum'?(map.get(c.id)||c.id):(c.identity||c.id);const add=(key,q,answers)=>{if(out.has(key)){let old=out.get(key);if(old.c.mode==='curriculum'||c.mode!=='curriculum')old.answers=[...new Set([...old.answers,...answers])]}else out.set(key,{key,q,answers:[...answers],c})};if(c.mode==='grammar'||c.mode==='verbs'){add(ident+':f',c.mode==='grammar'?grammarPrompt(c):c.q,c.mode==='grammar'&&!db.overrides?.[c.id]?.answers?[...new Set([...c.answers,...(grammarMap.get(E.norm(grammarPrompt(c)))||[])])]:c.answers)}else if(dir==='forward'){add(ident+':f',c.mode==='curriculum'?vocabFrenchPrompt(c):c.q,c.mode==='curriculum'||isVocabularyVerb(c)?englishAnswers(c.answers,c):c.answers)}else{let a=c.mode==='curriculum'?curriculumReverseAnswers(c,reverse):db.overrides?.[c.id]?.reverseAnswers||[c.q];add(ident+':r',c.mode==='curriculum'?vocabPrompt(c):displayEnglishAnswers(c).join(' / '),a)}}return [...out.values()]}
function syncCustom(){let cs=RecallContent.cards;for(let i=cs.length-1;i>=0;i--)if(cs[i].id.startsWith('custom-verb-'))cs.splice(i,1)}
function grammarKeys(c){return c.mode==='grammar'?['form:'+c.group+'|'+c.form,'concept:'+c.concept]:[]}
function updateGrammar(s,c,kind,size){let keys=grammarKeys(c);if(!keys.length)return;db.grammarMastery ||= {};s.aggregate ||= {};s.undo.aggregate=keys.map(k=>({k,session:s.aggregate[k]||null,lifetime:db.grammarMastery[k]||null}));for(const k of keys){s.aggregate[k]=E.update(s.aggregate[k],kind,s.turn,size);db.grammarMastery[k]=E.update(db.grammarMastery[k],kind,db.history.length,size)}}
function study(){if(db.session){renderCard();return}const weaknesses=RecallReview.weaknesses(db.history,db.records),isMissed=c=>RecallReview.weak({key:(c.identity||c.id)+(vocabularyDirection()==='forward'?':f':':r')},weaknesses);$('#app').innerHTML=`<div class="study"><h2>Choose practice</h2><div class="panel"><label>Study material<select id="pool"><option value="all">My flashcards (${db.cards.length})</option><option value="curriculum">Selected levels</option><option value="combined">My cards + selected levels</option>${db.cards.some(c=>isMissed(c))?'<option value="missed">Missed cards</option>':''}${selected.size?`<option value="selected" selected>${selected.size} selected cards</option>`:''}</select></label>${directionDropdown()}<label hidden>Focus on difficult items <span id="ival">${db.settings.intensity}%</span><input type="range" id="intensity" min="0" max="100" value="${db.settings.intensity}"></label><label><input type="checkbox" id="historical" checked><span class="check-copy"><span>Use past progress</span><small class="muted">Prioritize mistakes from previous practice and tests.</small></span></label><label><input type="checkbox" id="remove"><span class="check-copy"><span>Practice mistakes only</span><small class="muted">Only include items with unresolved mistakes.</small></span></label><button class="primary" id="begin" >Start practice</button><p id="err" class="notice"></p></div></div>`;if(db.studyPrefs){for(const [k,v] of Object.entries(db.studyPrefs)){let el=$('#'+k);if(el){if(el.type==='checkbox')el.checked=v;else if(k!=='pool'||[...el.options].some(o=>o.value===v))el.value=v}}$('#ival').textContent=$('#intensity').value+'%'}$('#app h2').insertAdjacentHTML('afterend',diagnosticPanel());$('#diag-open').onclick=()=>go('diagnostic');$('#sets-open').onclick=()=>go('customsets');for(const k of ['pool','intensity','historical','remove'])$('#'+k).onchange=()=>{db.studyPrefs=Object.fromEntries(['pool','intensity','historical','remove'].map(k=>[k,$('#'+k).type==='checkbox'?$('#'+k).checked:$('#'+k).value]));save()};bindDirection(()=>study());$('#intensity').oninput=e=>$('#ival').textContent=e.target.value+'%';$('#begin').onclick=()=>{let pool=$('#pool').value, ids=pool==='selected'?[...selected]:pool==='curriculum'?curriculumIds():pool==='combined'?[...db.cards.map(c=>c.id),...curriculumIds()]:db.cards.filter(c=>pool!=='missed'||isMissed(c)).map(c=>c.id),dir=vocabularyDirection(),its=items(ids,dir);if(!its.length){$('#err').textContent=(pool==='curriculum'||pool==='combined')&&!curriculumIds().length?'Select at least one vocabulary level on the Vocabulary levels page to begin.':'No flashcards selected.';return}let records={};if($('#historical').checked)for(let i of its){let r=db.records[i.key];if(r)records[i.key]={...r,last:-100,due:0}}db.session={ids,dir,intensity:+$('#intensity').value,remove:$('#remove').checked,useHistory:$('#historical').checked,records,turn:0,events:[],current:null,excluded:[],undo:null};save();renderCard()}}

// Live study only: keep the real input and its ancestors mounted across questions.
const studyMobile=()=>window.matchMedia('(max-width:700px)').matches;
function syncStudyViewport(){
 let app=$('#app'); if(!app?.classList.contains('live-active')||!app.querySelector(':scope > .live-study'))return;
 let mobile=studyMobile(),tools=app.querySelector('.live-tools');
 if(app.dataset.liveMobile!==String(mobile)){if(tools)tools.open=!mobile;app.dataset.liveMobile=String(mobile)}
 if(!mobile){app.classList.remove('live-short');return}
 let vv=window.visualViewport,h=vv?.height||window.innerHeight,top=vv?.offsetTop||0;
 app.style.setProperty('--live-height',`${Math.round(h)}px`);app.style.setProperty('--live-top',`${Math.round(top)}px`);
 app.classList.toggle('live-short',h<560);
 // Only scroll the inner surface if unusually long content cannot fit.
 requestAnimationFrame(()=>{let a=app.querySelector('#answer'),submit=app.querySelector('#submit');if(!app.classList.contains('live-active')||!studyMobile()||document.activeElement!==a||!submit)return;let v=app.getBoundingClientRect(),r=a.getBoundingClientRect(),b=submit.getBoundingClientRect(),pad=8;if(r.top<v.top+pad)app.scrollTop+=r.top-v.top-pad;else if(b.bottom>v.bottom-pad)app.scrollTop+=Math.min(b.bottom-v.bottom+pad,Math.max(0,r.top-v.top-pad))});
}
window.visualViewport?.addEventListener('resize',syncStudyViewport);
window.visualViewport?.addEventListener('scroll',syncStudyViewport);
window.addEventListener('resize',syncStudyViewport);
function focusStudyAnswer(){let a=$('#answer');if(!a||a.disabled)return;try{a.focus({preventScroll:true})}catch(e){a.focus()}syncStudyViewport()}
function replaceAround(parent,keep,newParent,newKeep){
 for(let el of [...parent.children])if(el!==keep)el.remove();
 let before=true;for(let el of [...newParent.children]){if(el===newKeep){before=false;continue}if(before)parent.insertBefore(el,keep);else parent.append(el)}
}
function setLiveStudy(markup,kind){
 let app=$('#app'),old=app.querySelector(':scope > .live-study'),wasFocused=document.activeElement===$('#answer'),tpl=document.createElement('template');tpl.innerHTML=markup;
 let next=tpl.content.firstElementChild;next.classList.add('live-study');next.dataset.liveKind=kind;
 let head=next.firstElementChild;head.classList.add('live-header');let menu=document.createElement('button');menu.type='button';menu.className='live-menu';menu.textContent='Menu';head.append(menu);
 let flash=next.querySelector('#flash'),form=flash.querySelector('#answerform'),input=form.querySelector('#answer');
 let tools=document.createElement('details');tools.className='live-tools';tools.open=!studyMobile();tools.innerHTML='<summary>Practice tools</summary>';if(kind==='test')tools.firstChild.textContent='Typing tools';
 for(let el=flash.nextElementSibling;el;){let following=el.nextElementSibling;tools.append(el);el=following}next.append(tools);
 let reused=old?.dataset.liveKind===kind&&old.querySelector('#answer');
 if(reused){let oldFlash=old.querySelector('#flash'),oldForm=oldFlash.querySelector('#answerform'),oldInput=oldForm.querySelector('#answer');oldFlash.className=flash.className;replaceAround(oldForm,oldInput,form,input);replaceAround(oldFlash,oldForm,flash,form);replaceAround(old,oldFlash,next,flash);oldInput.value='';oldInput.disabled=false;oldInput.removeAttribute('aria-disabled');}
 else app.replaceChildren(next);
 app.classList.add('live-active');syncStudyViewport();
 if(studyMobile())app.scrollTop=0;
 let a=$('#answer');a.onbeforeinput=e=>{if(feedback)e.preventDefault()};a.oninput=()=>{if(feedback)a.value=a.dataset.feedbackAnswer||''};
 for(let b of app.querySelectorAll('#submit,[data-accent]'))b.onpointerdown=e=>{if(document.activeElement===a)e.preventDefault()};
 app.querySelector('.live-menu').onclick=()=>go('home');
 if(!studyMobile()||!reused||wasFocused)focusStudyAnswer();
}
function leaveLiveStudy(){let app=$('#app');if(!app?.classList.contains('live-active'))return;app.classList.remove('live-active','live-short');delete app.dataset.liveMobile;app.style.removeProperty('--live-height');app.style.removeProperty('--live-top');app.scrollTop=0;}

function renderCard(){clearTimeout(timer);feedback=null;paused=false;let s=db.session;if(!s)return study();if(s.diagnostic)return renderDiagnostic();if(s.test)return renderLevelTest();let its=items(s.ids,s.dir).filter(i=>!s.excluded.includes(i.key)&&!db.overrides?.[i.c.id]?.excluded&&(!s.reviewKeys||s.reviewKeys.includes(i.key)));let plan=RecallReview.weaknesses(db.history,db.records);if(!s.continuous&&s.remove&&!s.reviewKeys){s.reviewKeys=its.filter(i=>RecallReview.weak(i,plan)).map(i=>i.key);its=its.filter(i=>s.reviewKeys.includes(i.key));} let review=RecallReview.state(its,s.events);let current=its.find(i=>i.key===s.current&& (s.continuous||!review.find(r=>r.item.key===i.key)?.clear))||(s.continuous?RecallReview.pickContinuous(its,s.events,s.records,s.turn,s.intensity,s.last,s.remove,Math.random,s.aggregate||{},E.pick):RecallReview.pick(its,s.events,s.records,Math.random,(s.useHistory??!!Object.keys(s.records).length)?plan:new Map()));if(!current){finish();return}s.current=current.key;save();let question=current.c.mode==='curriculum'?{id:current.c.id,q:current.q,intended:vocabIntended(current.c,s.dir),answers:[...current.answers]}:null;let n=s.events.length,correct=s.events.filter(e=>e.kind==='correct').length;setLiveStudy(`<div class="study"><div class="row spread"><h2>Practice</h2><button id="end">Finish</button></div><div class="grid"><div class="metric"><small>Answered</small><strong>${n}</strong></div><div class="metric"><small>Accuracy</small><strong>${n?Math.round(correct/n*100)+'%':'—'}</strong></div><div class="metric"><small>${s.continuous?'Learned':'Remaining'}</small><strong>${s.continuous?its.filter(i=>s.records[i.key]?.score>=90).length:review.filter(r=>!r.clear).length}/${its.length}</strong></div></div>${flashMarkup(current,s)}<div class="accents">${[...'éèêëàâçùûüîïôœ'].map(c=>`<button data-accent="${c}">${c}</button>`).join('')}</div><div class="row spread" style="margin-top:15px"><button id="undo" ${s.undo?'':'disabled'}>Undo</button><button id="pause">Pause</button><button id="removeone">Remove card</button><button id="priority" hidden>Prioritize</button>${current.c.mode==='grammar'?'<button id="report">Edit card</button>':''}</div><p class="muted" id="hint">${s.continuous?'Continuous practice':'Mistakes return later'}</p></div>`,'practice');started=performance.now();function submit(){if(feedback||paused)return;let answer=$('#answer').value;let known=current.c.mode?[]:db.cards.flatMap(c=>[c.q,...c.answers]);let c=current.c,structural=c.mode==='grammar'||c.mode==='verbs',context=structural?{mode:c.mode,group:c.group,verb:c.verb,pron:c.pron,known:RecallContent.cards.filter(x=>c.mode==='verbs'?x.mode==='verbs'&&x.verb===c.verb:x.mode==='grammar'&&x.group===c.group).flatMap(x=>x.answers)}:null;let g=c.mode==='curriculum'&&c.verbEntry&&s.dir==='reverse'?gradeVerbVocabulary(answer,question?.answers||current.answers,db.settings.tolerance):E.grade(answer,question?.answers||current.answers,db.settings.tolerance,known,c.mode==='grammar',!c.mode||c.mode==='curriculum',!structural&&s.dir==='forward'?'en':'fr',context);let vocab=!!question,intended=question?.intended,vf=vocab?vocabularyResult(question,answer,g,s.dir,c):null;let event={id:id(),key:current.key,q:current.q,answer,intended:intended||undefined,intendedMismatch:!!vf?.intendedMismatch,expected:vocab?[intended]:current.c.mode==='grammar'?(g.kind==='correct'&&!current.c.answers.some(a=>E.norm(a)===E.norm(answer))?[current.answers.find(a=>E.norm(a)===E.norm(answer))||answer]:current.c.answers):current.answers,kind:g.kind,reason:g.reason,spellingUsed:g.spellingUsed,spellingBudget:g.spellingBudget,spellingExpected:g.spellingExpected,ms:Math.min(60000,Math.round(performance.now()-started)),at:Date.now(),...(vf||{})};s.undo={key:current.key,session:s.records[current.key]||null,lifetime:db.records[current.key]||null,turn:s.turn,last:s.last||null,event:event.id};updateGrammar(s,current.c,g.kind,its.length);s.records[current.key]=E.update(s.records[current.key],g.kind,s.turn,its.length);db.records[current.key]=E.update(db.records[current.key],g.kind,db.history.length,its.length);s.events.push(event);db.history.push(event);s.turn++;s.last=current.key;s.current=null;save();feedback=g;$('#undo').disabled=false;$('#flash').classList.add(g.kind,'flip');$('#prompt').innerHTML=esc(vocab?event.feedbackText:current.c.mode==='grammar'&&g.kind==='correct'?(current.answers.find(a=>E.norm(a)===E.norm(answer))||answer):current.c.mode==='grammar'?current.c.answers.join(' / '):s.dir==='forward'&&isVocabularyVerb(current.c)?displayEnglishAnswers(current.c,current.c.answers).join(' / '):current.answers.join(' / '))+`<small style="font-size:14px;font-weight:400">${esc(current.q)}</small>${current.c.explanation&&(current.c.mode!=='grammar'||g.kind!=='correct'||current.c.answers.some(a=>E.norm(a)===E.norm(answer)))?`<small>${esc(current.c.explanation)}</small>`:''}`;if(studyMobile()){$('#answer').dataset.feedbackAnswer=answer;}else $('#answer').disabled=true;$('#submit').disabled=true;$('#status').innerHTML=`<strong>${esc(vocab?event.feedbackStatus:g.reason)}</strong>${vocab&&g.kind==='correct'&&!event.intendedMismatch?'':` · ${esc(answer||'No answer')}`}<div class="bar"><span style="width:100%;--delay:${db.settings[g.kind]}ms"></span></div>`;timer=setTimeout(renderCard,db.settings[g.kind]);}$('#answerform').onsubmit=e=>{e.preventDefault();submit()};$('#end').onclick=finish;document.querySelectorAll('[data-accent]').forEach(b=>b.onclick=()=>{let a=$('#answer');if(a.disabled||feedback)return;let pos=a.selectionStart;a.setRangeText(b.dataset.accent,pos,a.selectionEnd,'end');focusStudyAnswer()});$('#pause').onclick=()=>{paused=!paused;clearTimeout(timer);$('#pause').textContent=paused?'Resume':'Pause';$('#flash').classList.toggle('paused',paused);if(!feedback){$('#answer').disabled=paused;$('#submit').disabled=paused;if(!paused)focusStudyAnswer()}$('#hint').textContent=paused?'Paused':(s.continuous?'Continuous practice':'Mistakes return later')+'';if(!paused&&feedback)timer=setTimeout(renderCard,db.settings[feedback.kind]);if(!paused&&!feedback)started=performance.now()};$('#removeone').onclick=()=>{if(feedback)return;s.excluded.push(current.key);s.current=null;save();renderCard()};if($('#report'))$('#report').onclick=()=>{clearTimeout(timer);let a=prompt('Edit answers (separate with ;). Leave blank to hide this card. Your last answer will be undone.',current.answers.join('; '));if(a===null){if(feedback&&!paused)timer=setTimeout(renderCard,db.settings[feedback.kind]);return;}db.overrides ||= {};let aa=a.split(';').map(x=>x.trim()).filter(Boolean);if(a.trim()&&!aa.length){alert('Enter at least one accepted answer.');if(feedback&&!paused)timer=setTimeout(renderCard,db.settings[feedback.kind]);return}if(feedback&&s.undo?.key===current.key){let u=s.undo;if(u.session)s.records[u.key]=u.session;else delete s.records[u.key];if(u.lifetime)db.records[u.key]=u.lifetime;else delete db.records[u.key];for(const x of u.aggregate||[]){if(x.session)s.aggregate[x.k]=x.session;else delete s.aggregate[x.k];if(x.lifetime)db.grammarMastery[x.k]=x.lifetime;else delete db.grammarMastery[x.k]}s.events=s.events.filter(e=>e.id!==u.event);db.history=db.history.filter(e=>e.id!==u.event);s.turn=u.turn;s.last=u.last;s.undo=null}db.overrides[current.c.id]=aa.length?{...db.overrides[current.c.id],excluded:false,[current.key.endsWith(':r')?'reverseAnswers':'answers']:aa}:{...db.overrides[current.c.id],excluded:true};applyOverrides();s.current=null;save();renderCard()};$('#priority').onclick=()=>{if(feedback)return;s.records[current.key]={...s.records[current.key],score:0,due:s.turn};save();$('#hint').textContent='Priority saved.'};$('#undo').onclick=()=>{let u=s.undo;if(!u)return;clearTimeout(timer);if(u.session)s.records[u.key]=u.session;else delete s.records[u.key];if(u.lifetime)db.records[u.key]=u.lifetime;else delete db.records[u.key];for(const a of u.aggregate||[]){if(a.session)s.aggregate[a.k]=a.session;else delete s.aggregate[a.k];if(a.lifetime)db.grammarMastery[a.k]=a.lifetime;else delete db.grammarMastery[a.k]}s.events=s.events.filter(e=>e.id!==u.event);db.history=db.history.filter(e=>e.id!==u.event);s.turn=u.turn;s.last=u.last;s.current=u.key;s.undo=null;save();renderCard()};$('#undo').disabled=!s.undo;}
document.addEventListener('keydown',e=>{if(page!=='study'||!db.session||db.session.diagnostic)return;if(e.key==='Escape'){e.preventDefault();$('#pause')?.click()}if(e.key==='Enter'&&feedback&&!paused&&!e.repeat){e.preventDefault();renderCard()}});function finish(){leaveLiveStudy();clearTimeout(timer);feedback=null;let s=db.session;if(!s)return;let events=s.events,reviewItems=items(s.ids,s.dir).filter(i=>!s.excluded.includes(i.key)&&!db.overrides?.[i.c.id]?.excluded&&(!s.reviewKeys||s.reviewKeys.includes(i.key))),reviewRows=RecallReview.state(reviewItems,events),remaining=reviewRows.filter(r=>!r.clear).length,reviewKeys=new Set(events.filter(RecallReview.needsReview).map(e=>e.key)),recentKeys=reviewRows.filter(r=>reviewKeys.has(r.item.key)||(!r.seen&&s.records[r.item.key]?.misses>0&&(s.records[r.item.key]?.streak||0)<2)).map(r=>r.item.key);db.session=null;save();$('#app').innerHTML=`<div class="study"><h2>${!s.continuous&&!remaining?'Review complete':'Session results'}</h2><p class="muted">${s.continuous?'Continuous practice ended.':(s.remove&&!reviewRows.length?'No unresolved mistakes. Turn off the mistakes-only option to practice all selected cards.':`${reviewRows.length-remaining} of ${reviewRows.length} items cleared · ${remaining} remaining`)}</p><div class="panel"><div class="grid"><div class="metric"><small>Answers</small><strong>${events.length}</strong></div><div class="metric"><small>First try correct</small><strong>${reviewRows.filter(r=>r.seen&&!r.missed).length}</strong></div><div class="metric"><small>Answer time</small><strong>${Math.round(events.reduce((a,e)=>a+e.ms,0)/1000)}s</strong></div></div><h3 style="margin-top:20px">Wrong answers (${events.filter(e=>e.kind!=='correct').length})</h3>${events.filter(e=>e.kind!=='correct').slice(-100).map(e=>`<p>${esc(e.q)} · <span class="danger">${esc(e.answer||'Skipped')}</span> → ${esc(e.expected.join(' / '))}</p>`).join('')||'<p>No wrong answers.</p>'}${intendedAnswerMarkup(events)}${fullSpellingMarkup(events)}<div class="row"><button class="primary" id="continueReview" ${remaining||recentKeys.length?'':'disabled'}>${remaining?'Continue unfinished review':'Keep going — review missed items'}</button>${reviewItems.length?'<button id="continueEndless">Continue practicing</button>':''}<button id="done">Done</button></div></div></div>`;$('#continueReview').onclick=()=>{db.session=remaining?{...s,continuous:false,current:null}:{ids:s.ids,dir:s.dir,hints:s.hints,intensity:s.intensity,remove:false,records:{...s.records},useHistory:s.useHistory,aggregate:s.aggregate||{},turn:0,events:[],current:null,excluded:[...s.excluded],undo:null,reviewKeys:recentKeys};save();go('study')};if($('#continueEndless'))$('#continueEndless').onclick=()=>{db.session={...s,continuous:true,remove:false,current:null};save();go('study')};$('#done').onclick=()=>go('home')}
function restoreFullBackup(x){
 const keys=['recall-v1',achievementStorageKey,'recall-shards-v1'],before=keys.map(k=>localStorage.getItem(k));
 const old=db,oldSelected=selected;try{
 db={...x,settings:{...defaults,...x.settings}};migrate();mergeCurriculumHistory();migrateLevels15();migrateDedup162();migratePracticeDefaults161();migrateFeedback1510();migrateFeedback1511();mergeLevelBests(db);syncCustom();applyOverrides();migrateSingleDirection191();selected=new Set(db.selected||[]);
 const shop=RecallShop.normalize(db.shop,RecallShop.earned(db));db.shop=shop.state;db.selected=[...selected];db.schemaVersion=15;
 const next=[localSave.encode(archive.json(db),true),JSON.stringify({levelAchievements:db.levelAchievements,shardCredits:db.shardCredits}),JSON.stringify(shop.state)];
 keys.forEach((k,i)=>localStorage.setItem(k,next[i]));clearTimeout(timer);feedback=null;paused=false;shopBalance(shop);saveWarning(null);
 }catch(err){db=old;selected=oldSelected;keys.forEach((k,i)=>{try{if(before[i]===null)localStorage.removeItem(k);else localStorage.setItem(k,before[i])}catch{}});syncCustom();applyOverrides();throw err}
}
function settings(){ $('#app').innerHTML=`<h2>Settings</h2><div class="panel" id="cloud-panel"></div><div class="panel settings-link"><div><strong>Appearance</strong><small class="muted">Backgrounds and flashcards</small></div><button id="settingscustomize">Customize →</button></div><div class="panel"><h3>Practice</h3><form id="prefs"><label>Spelling<select name="tolerance"><option value="1" ${db.settings.tolerance>0?'selected':''}>Allow small spelling mistakes</option><option value="0" ${db.settings.tolerance===0?'selected':''}>Require exact spelling</option></select><details class="spelling-info"><summary>Spelling rules</summary><small>1–4 letters: exact. 5–12: one typo. 13+: two typos. Accents and punctuation are optional. Vocabulary accepts optional articles; grammar and verb endings must be correct.</small></details></label>${[['correct','Correct answer delay'],['wrong','Wrong answer delay']].map(([k,l])=>`<label class="seconds-setting">${l} <output id="seconds-${k}">${db.settings[k]/1000}s</output><input type="range" name="${k}" min="0" max="10" step="${db.settings[k]%100===0?'0.1':'0.001'}" value="${db.settings[k]/1000}" aria-label="${l} in seconds"></label>`).join('')}<button class="primary">Save</button></form></div><div class="panel"><h3>Tests</h3><label>Default test seconds per word<select id="defaulttestseconds">${RecallShop.timerOptions.map(sec=>`<option value="${sec}" ${sec===RecallShop.validTimer(db.settings.defaultTestSeconds)?'selected':''}>${sec} seconds${sec===5?' (Default)':''}</option>`).join('')}</select></label><small class="muted">Saved automatically. You can still choose a different speed before each test.</small></div><div class="panel"><h3>Accessibility</h3><label><input id="reducemotion" type="checkbox" ${db.settings.reduceMotion?'checked':''}> Reduce animations</label><small>Skip chest animations and reduce effects.</small></div><div class="panel"><h3>Backups</h3><p class="muted">Download a local backup to keep your progress, pets and settings safe.</p><button id="export">Download backup</button><label>Restore backup<input type="file" id="restore" accept=".json"></label><details><summary>Advanced recovery</summary><label>Restore medals and rewards only<input type="file" id="restoreachievements" accept=".json"></label></details></div>`;window.RecallCloud?.mount();$('#settingscustomize').onclick=()=>{go('customize')};$('#defaulttestseconds').onchange=e=>{let previous=RecallShop.validTimer(db.settings.defaultTestSeconds);db.settings.defaultTestSeconds=RecallShop.validTimer(+e.target.value);if(!save()){db.settings.defaultTestSeconds=previous;e.target.value=String(previous)}};$('#reducemotion').onchange=e=>{db.settings.reduceMotion=e.target.checked;save();applyTheme()};for(let k of ['correct','wrong'])$('#prefs').elements[k].oninput=e=>$('#seconds-'+k).textContent=e.target.value+'s';$('#prefs').onsubmit=e=>{e.preventDefault();for(let [k,v] of new FormData(e.target))db.settings[k]=k==='correct'||k==='wrong'?Math.round(+v*1000):+v;if(save())alert('Preferences saved')};$('#export').onclick=()=>{try{recoverAchievements(db);shopSync()}catch{}downloadProgress()};$('#restoreachievements').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(!x||(!x.levelAchievements&&!x.levelBests&&!x.levelTests))throw Error();mergeLevelBests(db,x);if(!save())throw Error();alert('Your best test scores and medals have been updated. Other progress is unchanged.');go('curriculum')}catch{alert('Achievement import failed.')}finally{e.target.value=''}};$('#restore').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(!x||!Array.isArray(x.cards)||!Array.isArray(x.history)||!x.records||typeof x.records!=='object'||Array.isArray(x.records)||!x.cards.every(c=>typeof c.id==='string'&&/^[\w:-]+$/.test(c.id)&&typeof c.q==='string'&&Array.isArray(c.answers)&&c.answers.every(a=>typeof a==='string')))throw Error();if(confirm('Restore this backup? All current progress, medals, shards, pets, flashcards and settings will be replaced by the backup.')){await archive.stage(x);restoreFullBackup(x);applyTheme();window.RecallCloud?.changed();go('home')}}catch(e){alert(localSave.quota(e)?'Not enough browser storage to restore. Keep your backup file.':'Could not restore this backup. Keep the original file.')}}}

function applyTheme(){let r=document.documentElement,s=db.settings;r.dataset.reduceMotion=s.reduceMotion?'yes':'no';let wall=s.wallpaper||'';if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(wall)){r.style.setProperty('--wallpaper',`url("${wall}")`);r.style.setProperty('--wall-dim',Math.max(0,Math.min(85,Number(s.wallpaperDim)||0))/100);r.dataset.wallpaper='on'}else{r.style.removeProperty('--wallpaper');delete r.dataset.wallpaper}r.dataset.theme=s.theme||'system';r.dataset.background=['solid','gradient','dots','grid','waves'].includes(s.background)?s.background:'solid';for(const k of ['--custom-bg','--custom-second','--accent'])r.style.removeProperty(k);let st=getComputedStyle(r);for(const [k,v,fallback] of [['--study-bg',s.bgColor,st.getPropertyValue('--bg').trim()],['--study-second',s.bgSecond,'#526bde'],['--study-accent',s.accentColor,st.getPropertyValue('--accent').trim()]])r.style.setProperty(k,safeColor(v)?v:fallback);applyCardTheme();applyShopAppearance();r.dataset.immersiveMobile=s.immersiveMobile==='off'?'off':'on';r.style.setProperty('--immersive-dim',String(1-Math.max(40,Math.min(100,Number(s.immersiveBrightness)||90))/100));r.style.setProperty('--immersive-fit',s.immersiveFit==='contain'?'contain':'cover');let equipped=RecallShop.byId.get(db.shop?.equip?.pet);r.style.setProperty('--immersive-rarity',r.dataset.petBackground&&equipped?RecallShop.colors[equipped.rarity]:'#a8c4ec')}

function learnedStudyCount(){let keys=new Set();for(const [k,r] of Object.entries(db.records))if(r.score>=90)keys.add(k.replace(/:[fr]$/,''));return keys.size}
function activeStudyHistory(){return db.history.filter(e=>e.key?.endsWith(':r')||e.key?.endsWith(':f'))}
function migrateSingleDirection191(){if(!['forward','reverse'].includes(db.settings.vocabDirection))db.settings.vocabDirection='reverse';if(db.studyPrefs)delete db.studyPrefs.dir;if(db.curriculumPrefs)delete db.curriculumPrefs.dir}
function stats(){let h=activeStudyHistory(),correct=h.filter(e=>e.kind==='correct').length;$('#app').innerHTML=`<h2>Progress</h2><div class="grid"><div class="metric"><small>Answers</small><strong>${h.length}</strong></div><div class="metric"><small>Accuracy</small><strong>${h.length?Math.round(correct/h.length*100)+'%':'—'}</strong></div><div class="metric"><small>Incorrect</small><strong>${h.length-correct}</strong></div></div><div class="panel"><h3>Mistakes</h3><div class="list">${h.filter(e=>e.kind!=='correct').slice(-100).reverse().map(e=>`<p>${esc(e.q)} · <span class="danger">${esc(e.answer||'Skipped')}</span> → ${esc(e.expected.join(' / '))}</p>`).join('')||'<p class="muted">No mistakes yet.</p>'}</div></div><div class="panel"><h3>My flashcards</h3><p class="muted">Learned at 90% practice score. Separate from tests.</p><div class="list">${db.cards.map(c=>`<div class="row spread importrow"><strong>${esc(displayEnglishAnswers(c).join(' / '))}</strong><small>${Math.max(db.records[(c.identity||c.id)+':r']?.score??-1,db.records[(c.identity||c.id)+':f']?.score??-1)>=0?Math.max(db.records[(c.identity||c.id)+':r']?.score??0,db.records[(c.identity||c.id)+':f']?.score??0):'—'}${(db.records[(c.identity||c.id)+':r']||db.records[(c.identity||c.id)+':f'])?'%':''}</small></div>`).join('')||'<p class="muted">No custom flashcards yet.</p>'}</div></div>`;$('#app').insertAdjacentHTML('beforeend',curriculumProgress());let gm=Object.entries(db.grammarMastery||{});if(gm.length){let panel=document.createElement('div');panel.className='panel';panel.innerHTML=`<h3>Grammar progress</h3><p class="muted">Practice scores by topic, not test results.</p>${['form','concept'].map(t=>`<details><summary>${t==='form'?'Grammatical forms':'Concepts'} (${gm.filter(([k])=>k.startsWith(t+':')).length})</summary>${gm.filter(([k])=>k.startsWith(t+':')).sort((a,b)=>a[1].score-b[1].score).map(([k,r])=>`<div class="row spread mastery-row"><span>${esc(k.slice(t.length+1).replace('|',' · '))}</span><small>${r.score}% · ${r.attempts} attempts</small></div>`).join('')}</details>`).join('')}`;$('#app').append(panel)}}
function findDuplicate(c,exclude){let same=db.cards.filter(x=>E.norm(x.q)===E.norm(c.q)&&x.id!==exclude);return same.find(x=>x.answers.some(a=>c.answers.some(b=>E.norm(a)===E.norm(b))))||same[0]}
function rememberAnswers(c){let r=db.identities?.find(x=>x.id===c.identity);if(r)r.answers=[...new Set([...r.answers,...c.answers.map(E.norm)])]}
function identify(c){db.identities ||= [];let q=E.norm(c.q),a=c.answers.map(E.norm);let match=db.identities.find(x=>x.q===q&&x.answers.some(y=>a.includes(y)));if(!match){let curriculumMatch=matchingCurriculum(c);match={q,answers:a,id:curriculumMatch?.id||'word-'+id()};db.identities.push(match)}else match.answers=[...new Set([...match.answers,...a])];c.identity=match.id;return c.identity}
function migrate(){db.identities ||= [];db.records ||= {};db.history ||= [];let combine=(a,b)=>!a?{...b}:!b?a:{...a,score:Math.max(a.score||0,b.score||0),attempts:(a.attempts||0)+(b.attempts||0),misses:(a.misses||0)+(b.misses||0),streak:Math.max(a.streak||0,b.streak||0),last:Math.max(a.last??-100,b.last??-100),due:Math.max(a.due??0,b.due??0)};for(const c of db.cards){if(!c.identity){let k=identify(c);for(const d of ['f','r']){let old=c.id+':'+d,n=k+':'+d;if(db.records[old])db.records[n]=combine(db.records[n],db.records[old]);if(db.session?.records?.[old]){db.session.records[n]=combine(db.session.records[n],db.session.records[old]);delete db.session.records[old]}for(const e of [...db.history,...(db.session?.events||[])])if(e.key===old)e.key=n;if(db.session?.current===old)db.session.current=n;if(db.session?.last===old)db.session.last=n;if(db.session?.undo?.key===old)db.session.undo.key=n;if(db.session?.excluded)db.session.excluded=db.session.excluded.map(x=>x===old?n:x);delete db.records[old]}}}if(!db.grammarMastery){db.grammarMastery={};let map=new Map(RecallContent.cards.filter(c=>c.mode==='grammar').map(c=>[c.id+':f',c]));for(const [i,e] of db.history.entries()){let c=map.get(e.key);if(c&&['correct','minor','wrong'].includes(e.kind))for(const k of grammarKeys(c))db.grammarMastery[k]=E.update(db.grammarMastery[k],e.kind,i,10000)}}if(db.session&&!db.session.aggregate){db.session.aggregate={};let map=new Map(RecallContent.cards.filter(c=>c.mode==='grammar').map(c=>[c.id+':f',c]));for(const [i,e] of (db.session.events||[]).entries()){let c=map.get(e.key);if(c&&['correct','minor','wrong'].includes(e.kind))for(const k of grammarKeys(c))db.session.aggregate[k]=E.update(db.session.aggregate[k],e.kind,i,db.session.ids.length)}}}
function mergeCurriculumHistory(){const links=curriculumLinks();db.curriculumHistoryMigrations ||= {};for(const [cid,id] of links){if(cid===id||db.curriculumHistoryMigrations[cid]===id)continue;for(const dir of ['f','r']){let a=db.records[cid+':'+dir],b=db.records[id+':'+dir];if(a&&(!b||(a.score||0)>(b.score||0)))db.records[id+':'+dir]={...a,attempts:Math.max(a.attempts||0,b?.attempts||0),misses:Math.max(a.misses||0,b?.misses||0)};}db.curriculumHistoryMigrations[cid]=id;}}
function applyOverrides(){for(const c of RecallContent.cards){if(c.mode==='curriculum'&&db.overrides?.[c.id])delete db.overrides[c.id];c.originalAnswers ||= c.answers.slice();c.answers=db.overrides?.[c.id]?.answers||c.originalAnswers.slice()}}
function mode(kind){
 const grammar=kind==='grammar', levels=['A1','A2'], pron=['je','tu','il/elle','nous','vous','ils/elles'];
 const cards=RecallContent.cards.filter(c=>c.mode===kind), groups=[...new Set(cards.map(c=>c.group))], verbs=[...new Set(cards.map(c=>c.verb))].filter(Boolean);
 const essentials=RecallContent.sourceVerbOrder.filter(v=>RecallContent.verbs[v].sourceLevel===1);
 const common=RecallContent.sourceVerbOrder.filter(v=>RecallContent.verbs[v].sourceLevel<=3);
 const tenseOrder=['Présent','Passé composé','Imparfait','Futur proche','Futur simple','Conditionnel présent','Passé récent','Impératif'];
 const tenseExamples=['je fais','j’ai fait','je faisais','je vais faire','je ferai','je ferais','je viens de faire','fais !'];
 const literary=new Set();
 const groupOrder=['Articles','Contractions','Subject pronouns','Possessives','Demonstratives','Agreement','Prepositions','Negation','Question formation','Reflexive verbs','Object pronouns','Quantifiers','Comparisons','Connectors','Auxiliaries','Infinitive constructions','Time expressions','Relative pronouns','Tense selection','Conditional'];
 const groupLabel={Possessives:'Possessives',Demonstratives:'This / that / these / those',Agreement:'Gender & number',Conditional:'Conditional', 'Verb-dependent prepositions':'Verb + preposition', 'Infinitive constructions':'Infinitives', 'Question formation':'Questions', 'Past participle agreement':'Past participles'};
 const formLabel={'inversion':'Inversion','intonation':'Intonation','m singular':'Masculine singular','f singular':'Feminine singular','m plural':'Masculine plural','f plural':'Feminine plural'};
 const refs={};
 const formExamples={};
 const meaning=v=>infinitiveGloss(RecallContent.verbs[v]?.en||cards.find(c=>c.verb===v)?.meaning||'');
 const family=v=>RecallContent.verbs[v]?.family||cards.find(c=>c.verb===v)?.family||'Other';
 db.modePrefs ||= {};let pref=db.modePrefs[kind]||{};
 let chosen=new Set(pref.chosen??(grammar?[]:essentials.filter(v=>verbs.includes(v))));
 if(grammar&&pref.chosen&&!pref.newFormsInitialized&&['au','aux','du','des'].every(f=>chosen.has('Contractions|'+f)))for(const f of ['à la','à l’','de la','de l’'])chosen.add('Contractions|'+f);
 let chosenConcepts=new Set(grammar&&pref.curriculum197!==true?cards.map(c=>c.concept):pref.concepts??(grammar?cards.map(c=>c.concept):[]));let gs=new Set((pref.groups??(grammar?groups:['Présent'])).filter(g=>groups.includes(g))), ps=new Set(pref.pron??pron), level=levels.includes(pref.level)?pref.level:'All', sort=pref.sort||'frequency', opened=new Set(), referenceOpened=new Set(), expandedTenses=false;
 if(!grammar&&pref.curriculum197!==true&&!gs.size)gs.add('Présent');
 const key=c=>grammar?c.group+'|'+c.form:c.verb;
 const allowedKeys=new Set(cards.map(key));chosen=new Set([...chosen].filter(k=>allowedKeys.has(k)));
 const rank=new Map(RecallContent.sourceVerbOrder.map((v,i)=>[v,i]));
 const lookup=new Map();for(const c of cards){const k=grammar?c.group:c.verb;if(!lookup.has(k))lookup.set(k,new Set());lookup.get(k).add(grammar?c.form:c.verb)}
 const eligible=()=>cards.filter(c=>!db.overrides?.[c.id]?.excluded&&chosen.has(key(c))&&(grammar?(level==='All'||c.level===level)&&chosenConcepts.has(c.concept):gs.has(c.group)&&ps.has(c.pron)));
 const savePrefs=()=>{db.modePrefs[kind]={chosen:[...chosen],concepts:[...chosenConcepts],groups:[...gs],pron:[...ps],level,sort,newFormsInitialized:true,curriculum197:true,intensity:+$('#modeint').value,lifetime:$('#modehistory').checked,remove:$('#moderemove').checked,hints:$('#sessionhints')?.value};save()};
 const tenses=groups.slice().sort((a,b)=>(tenseOrder.includes(a)?tenseOrder.indexOf(a):99)-(tenseOrder.includes(b)?tenseOrder.indexOf(b):99));
 const tenseRow=t=>`<label class="tense-row"><input type="checkbox" data-tense="${esc(t)}" ${gs.has(t)?'checked':''}><span>${esc(t)}<small>${esc(tenseExamples[tenseOrder.indexOf(t)]||'Custom tense')}</small></span></label>`;
 $('#app').innerHTML=`<h2>${grammar?'Grammar practice':'Verb conjugations'}</h2><p class="muted">${cards.length.toLocaleString()} exercises${grammar?' · '+groups.length+' grammar categories':' · '+verbs.length+' verbs'}</p><div class="panel course-panel"><h3>${grammar?'Choose topics':'Choose verbs'}</h3>${grammar?`<label>Difficulty<select id="level">${['All',...levels].map(l=>`<option ${l===level?'selected':''}>${l}</option>`).join('')}</select></label>`:`<input id="verbsearch" placeholder="Search French or English" aria-label="Search verbs"><label>Sort verbs by<select id="verbsort"><option value="frequency">Verb set</option><option value="family">Verb ending</option><option value="alphabet">Alphabetical</option></select></label>`}<div class="row material-actions"><button id="modeall">Select all</button><button id="modenone">Clear</button>${grammar?'':'<button id="essential">Essential verbs</button><button id="common">Common verbs</button><button id="irregular">Irregular</button><button id="regular">Regular</button>'}</div>${grammar?'<p class="muted">Choose a topic. Some blanks have more than one valid answer.</p>':''}<div id="groups"></div>${grammar?`<details><summary>Edited / hidden cards</summary><div id="edited"></div></details>`:`<h3>Tenses</h3><div class="row"><button id="tenseall">Select all</button><button id="tensenone">Clear</button></div><div class="choicegrid">${tenses.filter(t=>!literary.has(t)).map(tenseRow).join('')}</div><h3>Pronouns</h3><div class="choicegrid">${pron.map(p=>`<label><input type="checkbox" data-pron="${p}" ${ps.has(p)?'checked':''}> ${p}</label>`).join('')}</div>`}<div class="selection-total course-selection" id="modecount" role="status"></div><label hidden>Focus on difficult items <span id="modeintlabel">${pref.intensity??db.settings.intensity}%</span><input id="modeint" type="range" min="0" max="100" value="${pref.intensity??db.settings.intensity}"></label><label><input type="checkbox" id="modehistory" ${pref.lifetime!==false?'checked':''}><span class="check-copy"><span>Use past progress</span><small class="muted">Prioritize mistakes from previous practice and tests.</small></span></label><label><input type="checkbox" id="moderemove" ${pref.remove?'checked':''}><span class="check-copy"><span>Practice mistakes only</span><small class="muted">Only include items with unresolved mistakes.</small></span></label><button class="primary" id="modebegin">Start practice</button><p id="modeerr" class="notice"></p></div>`;
 if(!grammar)$('#verbsort').value=sort;
 function count(){let n=eligible().length;$('#modecount').textContent=n.toLocaleString()+' exercises selected'+(!grammar?' · '+[...chosen].filter(v=>verbs.includes(v)).length+' verbs':'');$('#modebegin').disabled=!n}
 function draw(){
   const searchNorm=x=>E.norm(x).normalize('NFD').replace(/\p{M}/gu,'');const query=searchNorm($('#verbsearch')?.value||'');let grouped=new Map();
   if(grammar){for(const g of groupOrder.concat(groups.filter(g=>!groupOrder.includes(g)))){const forms=[...(lookup.get(g)||[])];if(forms.length)grouped.set(g,forms)}}
   else{for(const v of verbs){let g=sort==='family'?family(v):sort==='alphabet'?v[0].normalize('NFD').replace(/\p{M}/gu,'').toUpperCase():'Verb set '+RecallContent.verbs[v].sourceLevel;if(!grouped.has(g))grouped.set(g,[]);grouped.get(g).push(v)}
    let order=['Essential verbs','Common everyday verbs','Irregular','Spelling-changing -er','Regular -er','Regular -ir','Regular -re','Reflexive','Reflexive verbs','Custom verbs'];grouped=new Map([...grouped].sort(([a],[b])=>sort==='frequency'?Number(a.split(' ').at(-1))-Number(b.split(' ').at(-1)):sort==='alphabet'?a.localeCompare(b):((order.includes(a)?order.indexOf(a):99)-(order.includes(b)?order.indexOf(b):99)||a.localeCompare(b))));}
   const byKey=new Map();for(const c of cards){if(db.overrides?.[c.id]?.excluded||(grammar&&((level!=='All'&&c.level!==level))))continue;let k=key(c);byKey.set(k,(byKey.get(k)||0)+1)}
   $('#groups').innerHTML=[...grouped].map(([g,all])=>{let forms=grammar?all:all.filter(v=>!query||searchNorm(v+' '+meaning(v)).includes(query));if(grammar&&level!=='All')forms=forms.filter(f=>byKey.has(g+'|'+f));if(!forms.length)return '';if(!grammar)forms.sort((a,b)=>sort==='frequency'?(rank.get(a)-rank.get(b)):a.localeCompare(b,'fr'));let keys=forms.map(f=>grammar?g+'|'+f:f),n=keys.filter(k=>chosen.has(k)).length;let sample=grammar?(refs[g]||(all.length<=15?all.map(f=>formLabel[f]||f).join(', '):all.slice(0,6).map(f=>formLabel[f]||f).join(', ')+'…')):forms.slice(0,3).join(', ')+(forms.length>3?'…':'');let lv=grammar?[...new Set(cards.filter(c=>c.group===g).map(c=>c.level))].sort():[];let lvText=lv.length>1?lv[0]+'–'+lv.at(-1):lv[0]||'';let total=keys.reduce((s,k)=>s+(byKey.get(k)||0),0);let concepts=grammar?[...new Set(cards.filter(c=>c.group===g&&(level==='All'||c.level===level)).map(c=>c.concept))]:[];let nc=concepts.filter(c=>chosenConcepts.has(c)).length;let fully=n===keys.length&&(!grammar||nc===concepts.length);let partial=n>0&&!fully;let open=opened.has(g)||!!query;return `<section class="material" data-name="${esc(g)}"><div class="material-head"><input type="checkbox" aria-label="Select ${esc(g)}" data-group="${esc(g)}" ${fully?'checked':''} ${partial?'data-partial="1"':''}><button class="material-toggle" data-expand="${esc(g)}" aria-expanded="${open}"><span><strong>${esc(groupLabel[g]||g)}</strong> <small>${grammar?'('+total.toLocaleString()+')':forms.length+' verbs'} ${esc(lvText)}</small><small class="material-ref">${esc(sample)}</small><small>${n}/${keys.length} selected</small></span><span aria-hidden="true">${open?'▴':'▾'}</span></button></div>${grammar?referenceMarkup(g,cards,referenceOpened.has(g)):''}${open?`${grammar&&concepts.length>1?`<details class="concept-filter" ${nc!==concepts.length?'open':''}><summary>Rules · ${nc}/${concepts.length}</summary><div class="choicegrid">${concepts.map(c=>`<label><input type="checkbox" data-concept="${esc(c)}" ${chosenConcepts.has(c)?'checked':''}> ${esc(c.split(' / ').slice(1).join(' / '))}</label>`).join('')}</div></details><small class="muted">Forms</small>`:''}<div class="choicegrid">${forms.map((f,i)=>`<div class="form-choice"><label><input type="checkbox" data-choice="${esc(keys[i])}" ${chosen.has(keys[i])?'checked':''}> <span>${esc(formLabel[f]||f)}${grammar?` <small>(${byKey.get(keys[i])||0})</small>${formExamples[f]?`<small class="material-ref">${esc(formExamples[f])}</small>`:''}`:`<small class="material-ref">${esc(meaning(f))}</small>`}</span></label>${grammar?'':`<button type="button" data-table="${esc(f)}" aria-label="Conjugation table for ${esc(f)}">Table</button>`}</div>`).join('')}</div>`:''}</section>`}).join('')||'<p class="muted">No matching exercises.</p>';
   document.querySelectorAll('[data-reference]').forEach(x=>x.ontoggle=()=>{if(x.open)referenceOpened.add(x.dataset.reference);else referenceOpened.delete(x.dataset.reference)});
   document.querySelectorAll('[data-partial]').forEach(x=>x.indeterminate=true);
   document.querySelectorAll('[data-expand]').forEach(x=>x.onclick=()=>{let g=x.dataset.expand;opened.has(g)?opened.delete(g):opened.add(g);draw()});
   document.querySelectorAll('[data-group]').forEach(x=>x.onchange=()=>{let g=x.dataset.group,fs=grouped.get(g);for(const f of fs){let k=grammar?g+'|'+f:f;if(grammar&&level!=='All'&&!byKey.has(k))continue;if(!grammar&&query&&!searchNorm(f+' '+meaning(f)).includes(query))continue;x.checked?chosen.add(k):chosen.delete(k)}if(grammar&&x.checked){for(const c of cards)if(c.group===g&&(level==='All'||c.level===level))chosenConcepts.add(c.concept)}draw();count();savePrefs()});
   document.querySelectorAll('[data-concept]').forEach(x=>x.onchange=()=>{x.checked?chosenConcepts.add(x.dataset.concept):chosenConcepts.delete(x.dataset.concept);draw();count();savePrefs()});
   document.querySelectorAll('[data-choice]').forEach(x=>x.onchange=()=>{x.checked?chosen.add(x.dataset.choice):chosen.delete(x.dataset.choice);draw();count();savePrefs()});
   document.querySelectorAll('[data-table]').forEach(x=>x.onclick=()=>{let v=x.dataset.table;let d=document.createElement('dialog');d.innerHTML=`<div class="row spread"><h3>${esc(v)} — ${esc(meaning(v))}</h3><button>Close</button></div>${tenses.filter(t=>cards.some(c=>c.verb===v&&c.group===t)).map(t=>`<h4>${esc(t)}</h4><table class="conjtable"><thead><tr><th scope="col">Pronoun</th><th scope="col">Form</th></tr></thead><tbody>${cards.filter(c=>c.verb===v&&c.group===t).map(c=>`<tr><th scope="row">${esc(c.pron)}</th><td>${esc(c.answers.join(' / '))}</td></tr>`).join('')}</tbody></table>`).join('')}`;document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()});
 }
 function change(){draw();count();savePrefs()}
 $('#modeall').onclick=()=>{for(const c of cards)if(!grammar||level==='All'||c.level===level){chosen.add(key(c));if(grammar)chosenConcepts.add(c.concept)}change()};$('#modenone').onclick=()=>{if(grammar&&level!=='All'){for(const c of cards)if(c.level===level)chosen.delete(key(c))}else chosen.clear();change()};
 if(!grammar){const preset=fn=>{chosen=new Set(verbs.filter(fn));change()};$('#essential').onclick=()=>preset(v=>essentials.includes(v));$('#common').onclick=()=>preset(v=>essentials.includes(v)||common.includes(v));$('#irregular').onclick=()=>preset(v=>family(v)==='Irregular'||family(v)==='Spelling-changing -er');$('#regular').onclick=()=>preset(v=>family(v).startsWith('Regular'));$('#verbsearch').oninput=draw;$('#verbsort').onchange=e=>{sort=e.target.value;opened.clear();change()};$('#tenseall').onclick=()=>{gs=new Set(tenses.filter(t=>!literary.has(t)));document.querySelectorAll('[data-tense]').forEach(x=>x.checked=gs.has(x.dataset.tense));count();savePrefs()};$('#tensenone').onclick=()=>{gs.clear();document.querySelectorAll('[data-tense]').forEach(x=>x.checked=false);count();savePrefs()};
 }else{$('#level').onchange=e=>{level=e.target.value;change()};let edits=Object.entries(db.overrides||{}).filter(([id])=>cards.some(c=>c.id===id));$('#edited').innerHTML=edits.length?edits.map(([id,o])=>`<div class="row spread"><small>${esc(cards.find(c=>c.id===id).q)} — ${o.excluded?'Excluded':'Edited'}</small><button data-resetcard="${esc(id)}">Restore original</button></div>`).join(''):'<p class="muted">No changes.</p>';document.querySelectorAll('[data-resetcard]').forEach(x=>x.onclick=()=>{delete db.overrides[x.dataset.resetcard];applyOverrides();savePrefs();mode('grammar')})}
 document.querySelectorAll('[data-tense],[data-pron]').forEach(x=>x.onchange=()=>{let set=x.dataset.tense?gs:ps,k=x.dataset.tense||x.dataset.pron;x.checked?set.add(k):set.delete(k);count();savePrefs()});
 for(const el of ['modeint','modehistory','moderemove','sessionhints'])if($('#'+el))$('#'+el).onchange=savePrefs;$('#modeint').oninput=e=>$('#modeintlabel').textContent=e.target.value+'%';
 $('#modebegin').onclick=()=>{let ids=eligible().map(c=>c.id);if(!ids.length)return;if(db.session&&!confirm('Replace your saved session?'))return;savePrefs();let records={},aggregate={};if($('#modehistory').checked){for(let i of items(ids,'forward'))if(db.records[i.key])records[i.key]={...db.records[i.key],last:-100,due:0};aggregate=Object.fromEntries(Object.entries(db.grammarMastery||{}).map(([k,r])=>[k,{...r,last:-100,due:0}]))}db.session={ids,dir:'forward',hints:$('#sessionhints')?.value,intensity:+$('#modeint').value,remove:$('#moderemove').checked,useHistory:$('#modehistory').checked,records,aggregate,turn:0,events:[],current:null,excluded:[],undo:null};save();go('study')};draw();count();
}

function flashMarkup(current,s){let grammar=current.c.mode==='grammar',verb=current.c.mode==='verbs',label='';return `<div class="flash panel clean-card${grammar?' grammar-card':''}" id="flash"><div class="row spread card-top"><small>${esc(label)}</small><span class="card-pet">${petBadge()}</span></div><div class="prompt" id="prompt">${esc(grammar?grammarPrompt(current.c):current.q)}${verb?`<small>${esc(current.c.type||current.c.group)}</small>`:''}</div><form class="answerform" id="answerform"><input id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your answer" aria-label="Your answer"><button class="primary" id="submit">Submit</button></form><div id="status" class="status" role="status"></div></div>`}


window.recallReady=(async()=>{
 const nav=document.querySelector('nav');nav.inert=true;
 $('#app').textContent='Loading saved progress…';
 try{
  const x=await archive.hydrate(localSave.read());
  if(x){db={...db,...x,settings:{...defaults,...x.settings}};loadedExisting=true}
  selected=new Set(db.selected||[]);
  migrate();mergeCurriculumHistory();migrateLevels15();migrateDedup162();migratePracticeDefaults161();migrateFeedback1510();migrateFeedback1511();recoverAchievements(db);
  await archive.stage(db);
 }catch(e){
  console.error(e);
  $('#app').innerHTML='<div class="panel"><h2>Could not load saved progress</h2><p>Your save has been left untouched. Close other Recall tabs and retry. Keep your backups.</p><button id="retryLoad">Retry</button></div>';
  $('#retryLoad').onclick=()=>location.reload();
  return false;
 }
 nav.inert=false;
 syncCustom();applyOverrides();migrateSingleDirection191();shopSync();if(loadedExisting||Object.keys(db.levelAchievements||{}).length)save();shopBalance();applyTheme();go(db.session?.test&&db.session.timed===true?'study':RecallShop.normalize(db.shop,RecallShop.earned(db)).pending?'shop':'home');
if(window.matchMedia){matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(db.settings.theme==='system')applyTheme()})}

 let retryDelay=5000,retryTimer;
 function retry(){
  clearTimeout(retryTimer);
  if(!$('#save-warning')){retryDelay=5000;return}
  if(!save()){retryDelay=Math.min(60000,retryDelay*2);retryTimer=setTimeout(retry,retryDelay)}
 }
 window.addEventListener('online',retry);
 document.addEventListener('visibilitychange',()=>{if($('#save-warning'))retry()});
 window.addEventListener('recall-save-error',()=>{clearTimeout(retryTimer);retryTimer=setTimeout(retry,retryDelay)});
 if($('#save-warning'))retryTimer=setTimeout(retry,retryDelay);
 return true;
})();
