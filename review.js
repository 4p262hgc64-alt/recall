/* Session-based retrieval practice and weakness tracking. */
const RecallReview=(()=>{
 // Review eligibility is separate from grading and session completion.
 const needsReview=e=>e.kind!=='correct'||e.intendedMismatch===true;
 // Stable per-answer variation: reloading, undoing or rendering must not reroll a due turn.
 function retryGap(e,n,r){let h=2166136261;for(const c of `${e.id||''}|${e.key}|${e.at||0}|${n}`){h=Math.imul(h^c.charCodeAt(0),16777619)}h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;h=Math.imul(h,0x846ca68b);h=(h^(h>>>16))>>>0;
  const min=e.kind==='correct'?4:2,max=e.kind==='correct'?9:r.misses>=3?4:r.misses===2?5:6;return min+h%(max-min+1);
 }
 function state(items,events){const map=new Map(items.map(i=>[i.key,{item:i,seen:0,missed:false,misses:0,streak:0,last:-1,due:0}]));events.forEach((e,n)=>{let r=map.get(e.key);if(!r)return;r.seen++;r.last=n;if(e.kind==='correct'){r.streak++}else{r.missed=true;r.misses++;r.streak=0}r.event=e});return [...map.values()].map(({event,...r})=>({...r,due:event?r.last+1+retryGap(event,r.last,r):0,clear:r.streak>=(r.missed?2:1)}))}
 // A mistake stays active until two subsequent correct recalls. Dates never affect eligibility.
 function weaknesses(history,records={}){const map=new Map();for(const e of history){if(!e.key)continue;let r=map.get(e.key)||{missed:false,streak:0};if(!needsReview(e)){r.streak++;if(r.streak>=2)r.missed=false}else{r.missed=true;r.streak=0}map.set(e.key,r)}for(const [key,r] of Object.entries(records)){if(!map.has(key)&&r?.attempts)map.set(key,{missed:!!r.misses&&(r.streak||0)<2,streak:r.streak||0})}return map}
 function weak(i,plan){return plan.get(i.key)?.missed===true}
 function weighted(rows,weight,rng){if(!rows.length)return null;const w=rows.map(weight);let n=rng()*w.reduce((a,b)=>a+b,0);return rows.find((r,i)=>(n-=w[i])<0)||rows.at(-1)}
 function dueRetry(pending,turn,hasOther,rng){const due=pending.filter(r=>r.due<=turn);if(!due.length)return null;
  // Long-overdue cards take priority; otherwise mix retries with other material.
  const urgent=due.filter(r=>turn-r.due>=4);if(urgent.length){const oldest=Math.min(...urgent.map(r=>r.due));return weighted(urgent.filter(r=>r.due===oldest),r=>1+Math.min(4,r.misses),rng)}
  const pressure=Math.min(.92,.55+.08*(due.length-1)+.06*Math.max(...due.map(r=>turn-r.due))+.04*Math.max(...due.map(r=>Math.min(3,r.misses-1))));
  return !hasOther||rng()<pressure?weighted(due,r=>1+Math.min(4,r.misses)+2*(turn-r.due),rng):null;
 }
 function pick(items,events,records={},rng=Math.random,plan=new Map()){let rows=state(items,events).filter(r=>!r.clear),last=events.at(-1)?.key,turn=events.length;if(rows.length>1)rows=rows.filter(r=>r.item.key!==last);let unseen=rows.filter(r=>!r.seen),pending=rows.filter(r=>r.seen),retry=dueRetry(pending,turn,unseen.length>0,rng);if(retry)return retry.item;
  if(unseen.length){let priority=unseen.filter(r=>weak(r.item,plan));let pool=priority.length?priority:unseen;return pool[Math.floor(rng()*pool.length)].item}
  // Short sessions may exhaust eligible cards before a retry is due. Prefer the longest gap rather than repeat immediately.
  return weighted(pending,r=>1+Math.max(0,turn-r.last-1)**2+Math.min(4,r.misses),rng)?.item||null;
 }
 function pickContinuous(items,events,records,turn,intensity,last,remove,rng,aggregate,enginePick){let pool=items.filter(x=>!remove||(records[x.key]?.score||0)<90);if(pool.length>1)pool=pool.filter(x=>x.key!==last);if(!pool.length)return null;let rows=state(pool,events),unseen=rows.filter(r=>!r.seen);if(unseen.length&&events.length%4===0)return unseen[Math.floor(rng()*unseen.length)].item;let pending=rows.filter(r=>r.missed&&!r.clear),keys=new Set(pending.map(r=>r.item.key)),other=pool.filter(x=>!keys.has(x.key)),retry=dueRetry(pending,events.length,other.length>0,rng);if(retry)return retry.item;
  if(other.length)return enginePick(other,records,turn,intensity,last,false,rng,aggregate);
  return weighted(pending,r=>1+Math.max(0,events.length-r.last-1)**2+Math.min(4,r.misses),rng)?.item||null;
 }
 return {needsReview,state,pick,pickContinuous,weaknesses,weak};
})();
