/* Recall 1.7 — local-only cosmetic collection. No payment or educational locks. */
const RecallShop=(()=>{
'use strict';
const rarities=['Common','Rare','Epic','Legendary','Mythic'],colors=['#a3aab5','#60a5fa','#b78af5','#e4b34b','#f08db7'],resale=[10,25,50,125,500],awards=[0,50,100,175];
const chests=[{name:'Basic',cost:75,odds:[45,32,18,4.5,.5],animation:'Crystal Break',ms:3000},{name:'Enhanced',cost:150,odds:[23,32,32,11,2],animation:'Arcane Awakening',ms:3800},{name:'Royal',cost:300,odds:[10,30,35,20,5],animation:'Celestial Ascension',ms:4600}];
const legacyTypes=['Background','Flashcard skin','Text style','Answer effect','Full theme'];
// Hand-selected palette families. Each family has its own motif and coordinated colors.
const palettes=[
['Mist','#d7e4ed','#a9c6dd','#487997'],['Oat','#f3e7d4','#d8c0a0','#947145'],['Sage','#cbded0','#91b5a2','#467761'],['Slate','#202b3c','#394c68','#8eb3eb'],['Blush','#f2dce1','#d5a6b4','#a95d78'],['Sea Glass','#cee8e5','#8cc6c2','#317b83'],['Lavender','#e4dff3','#b9a7e0','#8062be'],['Ink','#17202c','#35404d','#a4bdce'],['Sandstone','#e9d4b9','#c8a686','#916e48'],['Cloud','#e9eef7','#bdcce9','#637eb3'],['Fern','#233e33','#436e50','#a1d5a2'],['Peach','#f8dfd2','#efb7a1','#af6b50'],['Ice','#d9f0fa','#a6d5ed','#3a7d9e'],['Graphite','#272a30','#484e59','#b5bbc9'],['Lilac','#ebd8f2','#c9a2da','#9867af'],['Amber','#f6e3bd','#d5b474','#a06d27'],['Lake','#d9e7f5','#9bbce5','#426dad'],['Mint','#daf2e4','#b0d8bb','#478965'],['Parchment','#f4eddd','#dfd3b8','#8b764d'],['Dusk','#34334a','#555070','#c2b3e5'],
['Sunset','#362138','#a95e65','#ffd1a0'],['Frost','#102b40','#447994','#baf4ff'],['Café','#3c2926','#89614d','#efc69b'],['Rain','#182e45','#366482','#a0d7f2'],['Orchid','#3d2355','#905bb0','#f5c7ff'],['Malachite','#142d28','#37745e','#ace6b3'],['Coral','#442c39','#bf6e78','#ffe1be'],['Indigo','#171f4a','#455ca0','#b8c7ff'],['Copper','#422a26','#a76a47','#ffcf9f'],['Glacier','#e3f5ff','#91c0d8','#35768e'],['Rosewood','#38232c','#865263','#eeb8cc'],['Lagoon','#123d49','#247c81','#9df1dd'],['Plum','#2d203b','#755489','#e5c5ff'],['Desert','#f5ddbb','#cc9b66','#895329'],['Nightfall','#131b32','#3f4871','#b9c4fd'],
['Aurora','#12283e','#35666f','#91f0d5'],['Sakura Night','#292037','#875879','#ffd4ec'],['Ember','#311b25','#8d3933','#ffc279'],['Electric Violet','#1c1640','#5c3f99','#e3afff'],['Ocean Depth','#102c48','#205781','#8edaff'],['Chrome','#26313d','#748392','#edf6ff'],['Stardust','#181c35','#474271','#d8ccff'],['Jade','#15392f','#357e65','#c4ffd7'],['Opal','#e6e2f7','#b8cbd8','#6e6198'],['Solar Flare','#42282a','#a56738','#ffe2a0'],
['Obsidian Gold','#16171d','#3b3430','#f0cb79'],['Ivory Silver','#f1f3f8','#c6d0dc','#596f89'],['Royal Crystal','#211a44','#584184','#e4c4ff'],['Emerald Prestige','#102a25','#205c4d','#c6eac1'],['Midnight Luxe','#101d36','#33476e','#c4d8ff'],['Scarlet Lacquer','#351923','#782e45','#ffbdc9'],['Celestial Gold','#25253c','#5a4a56','#ffdd94'],
['Void Prism','#10132e','#54398b','#e7c9ff'],['Solar Crown','#352325','#906238','#fff0ad'],['Frozen Nova','#132b46','#426b91','#c9f7ff'],['Heavenly Marble','#f7f3ee','#c9c0d7','#5c537e'],['Aurora Crown','#122b32','#386c71','#baffdd'],['Pearl Nebula','#eae4f4','#b4bbd9','#64588e'],['Eclipse Gold','#161724','#544238','#ffe2a5']];
const ranges=[[0,20],[20,15],[35,10],[45,7],[52,7]],counts=[[20,20,10,10,10],[15,15,7,7,11],[10,10,4,4,7],[7,7,3,3,5],[3,3,1,1,7]];
const motifs=['gradient','grid','dots','waves','linen','rings','diagonal','horizon','facets','bloom','stars','aurora','marble','metal','prism'];
const suffix=['Backdrop','Card','Lettering','Feedback','Theme'];
const fonts=['system-ui, sans-serif','Georgia, serif','"Trebuchet MS", sans-serif','"Palatino Linotype", Georgia, serif','"Courier New", monospace','Verdana, sans-serif','Arial, sans-serif','"Times New Roman", serif'];
const items=[];
for(let r=0;r<5;r++)for(let t=0;t<5;t++)for(let j=0;j<counts[r][t];j++){
 const [start,len]=ranges[r],p=palettes[start+(j+(t===4&&r<4?2:0))%len], [name,a,b,c]=p;
 const motif=motifs[r===0?j%5:r===1?3+j%7:r===2?7+j%6:r===3?9+j%5:10+j%5];
 items.push(Object.freeze({id:`cos-${r}-${t}-${j}`,name:`${name} ${suffix[t]}`,rarity:r,type:t,a,b,c,motif,font:fonts[(j+r*3)%fonts.length],weight:[500,600,700,400][(j+r)%4],spacing:[0,.6,1.3,-.5][(j+r)%4]+(t===2?j*.075+r*.04:0),effect:(j+r*3)%8,round:[12,18,24,30,8][(j+r)%5]}));
}
const legacyById=new Map(items.map(i=>[i.id,i]));
const species=[
['Cat','cat'],['Dog','dog'],['Rabbit','rabbit'],['Hamster','hamster'],['Mouse','mouse'],['Chick','bird'],['Duck','duck'],['Frog','frog'],['Turtle','turtle'],['Goldfish','fish'],['Sheep','sheep'],['Piglet','pig'],['Bear','bear'],['Penguin','penguin'],
['Fox','fox'],['Owl','owl'],['Raccoon','raccoon'],['Red Panda','redpanda'],['Seal','seal'],['Otter','otter'],['Deer','deer'],['Koala','koala'],['Axolotl','axolotl'],['Hedgehog','hedgehog'],['Parrot','parrot'],
['Wolf','wolf'],['Lynx','lynx'],['Snow Leopard','leopard'],['Manta Ray','ray'],['Kitsune','kitsune'],['Baby Dragon','dragon'],['Griffin','griffin'],
['Phoenix','phoenix'],['Unicorn','unicorn'],['Celestial Stag','stag'],['Crystal Serpent','serpent'],['Moon Spirit','spirit'],
['Cosmic Dragon','cosmic'],['Astral Leviathan','leviathan'],['Eclipse Phoenix','eclipse']];
const variants=[['Honey','#e6b36c','#fff0ce','#925b37'],['Cloud','#c6d6e9','#f8fcff','#637f9f'],['Cocoa','#9b715d','#ead2bb','#563d49'],['Moss','#8eb99e','#e8f3c5','#426b65'],['Blossom','#dca3b8','#ffe3ec','#975b8d']];
const special=[['Ember','#e58c61','#ffe2ad','#a64b63'],['Glacier','#75bbd9','#dcfaff','#4663a8'],['Twilight','#9278c8','#f6d7ff','#4d417c'],['Jade','#60bda4','#d3ffe1','#267c77'],['Starlight','#e7c66f','#fff4c5','#8d6aaf']];
const previousCatalog=Object.freeze(species.flatMap(([name,shape],i)=> (i<14?variants:special).map(([v,a,b,c],j)=>Object.freeze({id:`pet-${i}-${j}`,name:`${v} ${name}`,shape,rarity:i<14?0:i<25?1:i<32?2:i<37?3:4,type:0,a,b,c,variant:j}))));
const catalog=Object.freeze(RecallPetCatalog.map(Object.freeze)),previousById=new Map(previousCatalog.map(i=>[i.id,i]));
const types=['Pet'],byId=new Map(catalog.map(i=>[i.id,i])),pools=rarities.map((_,r)=>catalog.filter(i=>i.rarity===r));
const empty=()=>({version:3,receipts:[],equip:{},equipHistory:[],legacyReceipts:[],previousPetReceipts:[]});
// Highest reward entitlement per level, independent of highest medal. Legacy attempts retain full rewards.
const timerOptions=Object.freeze([3,3.5,4,4.5,5]);
const defaultTimer=5;
function validTimer(seconds){return timerOptions.includes(seconds)?seconds:defaultTimer}
function timerFactor(seconds){return [2,1.5,1.1,.8,.6][timerOptions.indexOf(validTimer(seconds))]}
const maxReward=awards[3]*timerFactor(3);
// Verb sets have 23–24 entries versus a typical 40. Old attempts retain their original rate.
function levelRate(n){return verbLevelIds.includes(+n)?.6:1}
function payout(rank,factor,rate=1){return Math.round(awards[rank]*factor*rate*2)/2}
function rewardFactor(a){if(a.rewardPolicy===1146||a.rewardPolicy===1109)return a.timed===true?timerFactor(a.secondsPerWord):.5;if(a.rewardPolicy===1108)return a.timed===true?[1,.9,.8,.7,.6][timerOptions.indexOf(validTimer(a.secondsPerWord))]:.5;return a.rewardPolicy===172&&a.timed!==true?.5:1}
const creditValues=new Set(awards.flatMap(a=>[.5,.6,.7,.8,.9,1,1.1,1.5,2].map(f=>Math.round(a*f*2)/2)));
const verbCreditValues=new Set([...creditValues,...[1,2,3].flatMap(rank=>[.5,...timerOptions.map(timerFactor)].map(f=>payout(rank,f,.6)))]);
function reward(a,n){if(!a||!Number.isInteger(a.correct)||!Number.isInteger(a.total)||a.total<=0||a.correct<0||a.correct>a.total)return 0;let rank=a.correct===a.total?3:a.correct*100>=a.total*95?2:a.correct*100>=a.total*90?1:0;return payout(rank,rewardFactor(a),a.rewardPolicy===1146?levelRate(n):1)}
function credits(db){let out={};for(let n of [...Array.from({length:observedLevels()},(_,i)=>i+1),...verbLevelIds]){let best=0;let saved=db.shardCredits?.[n];if((verbLevelIds.includes(n)?verbCreditValues:creditValues).has(saved))best=saved;for(let d of ['forward','reverse']){for(let a of [...(db.levelTests?.[n]?.[d]||[]),...Object.values(db.levelBests?.[n]?.[d]||{}),db.levelAchievements?.[n]?.[d]])best=Math.max(best,reward(a,n))}if(best)out[n]=best}return out}
function mergeCredits(target,source=target){let a=credits(target),b=credits(source);for(let n of Object.keys(b))a[n]=Math.max(a[n]||0,b[n]);target.shardCredits=a;return a}
function earned(db){return Object.values(credits(db)).reduce((a,b)=>a+b,0)}
function legacyLedger(raw,budget){let balance=budget,receipts=[],seen=new Set(),owned=new Set();for(let r of Array.isArray(raw)?raw:[]){const chest=chests[r?.chest],item=legacyById.get(r?.item);if(!r||typeof r.id!=='string'||seen.has(r.id)||!chest||!item||balance<chest.cost)break;seen.add(r.id);balance-=chest.cost;let duplicate=owned.has(item.id);owned.add(item.id);if(duplicate&&r.settled===true)balance+=resale[item.rarity];receipts.push({id:r.id,chest:r.chest,item:r.item,settled:r.settled===true});if(r.settled!==true)break}return {balance,receipts}}
// Preserve the old purchase ledger. Convert each first-time acquisition into a distinct new pet
// of the same rarity. If that tier is full, refund the original chest cost. Historical duplicate
// sales keep their old payout; a pending old reward is automatically kept or sold on migration.
function convertPrevious(raw,budget){let balance=budget,refund=0,receipts=[],seen=new Set(),mapped=new Map(),owned=new Set();
 for(const r of Array.isArray(raw)?raw:[]){const chest=chests[r?.chest],old=previousById.get(r?.item);if(!r||typeof r.id!=='string'||seen.has(r.id)||!chest||!old||balance<chest.cost)break;
  seen.add(r.id);balance-=chest.cost;
  if(mapped.has(old.id))balance+=resale[old.rarity];else{const pool=pools[old.rarity].filter(p=>!p.id.startsWith("portrait-exp113-"));const index=previousCatalog.indexOf(old)%pool.length;let selected=null;for(let k=0;k<pool.length;k++){const candidate=pool[(index+k)%pool.length];if(!owned.has(candidate.id)){selected=candidate;break}}mapped.set(old.id,selected?.id||null);if(selected)owned.add(selected.id);else refund+=chest.cost;}
  receipts.push({id:r.id,chest:r.chest,item:r.item,settled:true});if(r.settled!==true)break;
 }return {balance:balance+refund,refund,receipts,mapped,owned,seen};}
function normalize(raw,budget){const state=empty();const v=raw?.version;
 let legacy=legacyLedger(v===2||v===3?raw.legacyReceipts:raw?.receipts,budget);state.legacyReceipts=legacy.receipts;
 const prev=convertPrevious(v===3?raw.previousPetReceipts:v===2?raw.receipts:[],Math.max(budget,legacy.balance));state.previousPetReceipts=prev.receipts;
 let balance=prev.balance,pending=null,owned=prev.owned,seen=prev.seen;
 for(let r of v===3&&Array.isArray(raw.receipts)?raw.receipts:[]){if(!r||typeof r.id!=='string'||seen.has(r.id)||pending)break;const free=r.chest==='platinum30',chest=free?{cost:0}:chests[r.chest],item=byId.get(r.item);if(!chest||!item||balance<chest.cost||(free&&(r.id!=='milestone-platinum-30'||item.rarity!==4||r.settled!==true)))break;seen.add(r.id);balance-=chest.cost;let duplicate=owned.has(item.id);if(!duplicate)owned.add(item.id);let settled=r.settled===true;if(duplicate&&settled)balance+=resale[item.rarity];const record={id:r.id,chest:r.chest,item:item.id,settled};state.receipts.push(record);if(!settled)pending={...record,duplicate};}
 const equipId=v===2?prev.mapped.get(raw?.equip?.pet):raw?.equip?.pet;if(owned.has(equipId)){state.equip.pet=equipId;if(raw?.equip?.pairBackground===true&&hasPetBackground(equipId))state.equip.pairBackground=true;}
 // Most recently equipped first, independent of purchases and rarity. Seed old saves with the active pet.
 const savedHistory=Array.isArray(raw?.equipHistory)?raw.equipHistory:[];
 state.equipHistory=[...new Set([state.equip.pet,...savedHistory].filter(id=>owned.has(id)))];

 return {state,balance,owned,pending,earned:budget,refund:Math.max(0,budget-legacy.balance),petRefund:prev.refund};}
function isPrefix(a,b){return a.length<=b.length&&a.every((r,i)=>{let s=b[i];return r.id===s.id&&r.chest===s.chest&&r.item===s.item&&(!r.settled||s.settled)})}
// Recover the longest compatible transaction chain across storage and backup. Never sum divergent ledgers.
function recover(db,storage){let budget=earned(db),ar=db.shop,br=null;try{br=JSON.parse(storage.getItem('recall-shards-v1')||'null')}catch{};let a=normalize(ar,budget).state,b=normalize(br,budget).state;let chosen;
 const keys=['legacyReceipts','previousPetReceipts','receipts'];
 const prefix=(x,y)=>keys.every(k=>isPrefix(x[k],y[k]));
 if(prefix(b,a)&&!prefix(a,b))chosen=a;else if(prefix(a,b)&&!prefix(b,a))chosen=b;else if(prefix(a,b)&&prefix(b,a))chosen=br?(ar?.version===3&&br?.version!==3?a:b):a;else chosen=br?b:a;
 return normalize(chosen,budget)}
function roll(chest,rng=Math.random){let x=rng()*100,sum=0,r=4;for(let i=0;i<5;i++){sum+=chests[chest].odds[i];if(x<sum){r=i;break}}let pool=pools[r];return pool[Math.min(pool.length-1,Math.floor(rng()*pool.length))]}
function open(raw,budget,chest,rng=Math.random,receiptId){let x=normalize(raw,budget);if(x.pending||!chests[chest]||x.balance<chests[chest].cost)return null;let item=roll(chest,rng);x.state.receipts.push({id:receiptId,chest,item:item.id,settled:false});return normalize(x.state,budget)}
// The milestone is a one-time, zero-cost settled transaction in the existing pet ledger.
function claimPlatinum(raw,budget,count,rng=Math.random){let x=normalize(raw,budget);if(!Number.isInteger(count)||count<30||x.pending||x.state.receipts.some(r=>r.id==='milestone-platinum-30'))return null;let pool=pools[4].filter(p=>!x.owned.has(p.id));if(!pool.length)return null;let item=pool[Math.min(pool.length-1,Math.max(0,Math.floor(rng()*pool.length)))];x.state.receipts.push({id:'milestone-platinum-30',chest:'platinum30',item:item.id,settled:true});return normalize(x.state,budget)}
function settle(raw,budget,receiptId,equip=false){let x=normalize(raw,budget);if(!x.pending||x.pending.id!==receiptId)return null;let p=x.pending;x.state.receipts.at(-1).settled=true;if(equip&&!p.duplicate)applyEquip(x.state,byId.get(p.item));return normalize(x.state,budget)}
function applyEquip(state,item){
 if(state.equip.pet!==item.id)state.equip={pet:item.id};
 state.equipHistory=[item.id,...(state.equipHistory||[]).filter(id=>id!==item.id)];
}
function unequip(raw,budget){let x=normalize(raw,budget);if(x.pending||!x.state.equip.pet)return null;x.state.equip={};return normalize(x.state,budget)}
function collectionOrder(x,rarity='all'){
 const ranks=new Map(x.state.equipHistory.map((id,n)=>[id,n]));
 return catalog.filter(i=>x.owned.has(i.id)&&(rarity==='all'||i.rarity===+rarity))
  .sort((a,b)=>(ranks.get(a.id)??catalog.length)-(ranks.get(b.id)??catalog.length));
}
function pairBackground(raw,budget,itemId,enabled){let x=normalize(raw,budget);if(x.pending||!x.owned.has(itemId)||x.state.equip.pet!==itemId)return null;if(enabled===true&&!hasPetBackground(itemId))return null;if(enabled===true)x.state.equip.pairBackground=true;else delete x.state.equip.pairBackground;return normalize(x.state,budget)}
function equip(raw,budget,itemId){let x=normalize(raw,budget),item=byId.get(itemId);if(!item||!x.owned.has(itemId)||x.pending)return null;applyEquip(x.state,item);return normalize(x.state,budget)}
function pattern(i){let {a,b,c,motif}=i;let grad=`linear-gradient(135deg,${a},${b})`;switch(motif){case'grid':return `linear-gradient(90deg,${c}25 1px,transparent 1px),linear-gradient(${c}25 1px,transparent 1px),${grad}`;case'dots':return `radial-gradient(${c}45 1px,transparent 1px),${grad}`;case'waves':return `repeating-radial-gradient(ellipse at 0 0,transparent 0 26px,${c}30 28px 29px,transparent 30px 48px),${grad}`;case'linen':return `repeating-linear-gradient(45deg,${c}12 0 1px,transparent 1px 5px),${grad}`;case'rings':return `repeating-radial-gradient(ellipse at 85% 15%,${c}28 0 2px,transparent 3px 25px),${grad}`;case'diagonal':return `repeating-linear-gradient(115deg,transparent 0 23px,${c}24 24px 25px,transparent 26px 48px),${grad}`;case'horizon':return `linear-gradient(165deg,${a} 0 45%,${c}45 46%,${b} 70%,${a} 100%)`;case'facets':return `conic-gradient(from 40deg at 75% 20%,${a},${b},${a},${c}70,${a},${b},${a})`;case'bloom':return `radial-gradient(ellipse at 18% 18%,${c}70,transparent 48%),radial-gradient(ellipse at 85% 80%,${b},transparent 65%),${a}`;case'stars':return `radial-gradient(circle at 20% 25%,${c} 1px,transparent 2px),radial-gradient(circle at 73% 62%,${c} 1px,transparent 2px),radial-gradient(ellipse at 80% 10%,${b},transparent 60%),${a}`;case'aurora':return `radial-gradient(ellipse at 12% 0%,${c}85,transparent 55%),radial-gradient(ellipse at 90% 90%,${b},transparent 70%),linear-gradient(125deg,${a},${b},${a})`;case'marble':return `repeating-linear-gradient(151deg,transparent 0 29px,${c}2a 31px,transparent 34px 61px),radial-gradient(ellipse at 25% 35%,${b},transparent 70%),${a}`;case'metal':return `linear-gradient(120deg,${a} 5%,${b} 28%,${c}55 38%,${a} 50%,${b} 73%,${a} 100%)`;case'prism':return `conic-gradient(from 215deg at 80% 15%,${a},${b},${c}75,${a},${b},${a}),${grad}`;default:return grad}}
function ink(hex){const rgb=hex.slice(1).match(/../g).map(v=>{let x=parseInt(v,16)/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]>.179?'#101722':'#ffffff'}
return {rarities,colors,resale,awards,chests,types,catalog,byId,pools,timerOptions,defaultTimer,validTimer,timerFactor,maxReward,levelRate,payout,rewardFactor,reward,credits,mergeCredits,earned,normalize,recover,roll,open,claimPlatinum,settle,equip,unequip,collectionOrder,pairBackground,pattern,ink,empty};})();
