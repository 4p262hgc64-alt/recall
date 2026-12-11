function petHash(text){
  text=String(text||'');
  let h=2166136261>>>0;
  for(let i=0;i<text.length;i++){
    h^=text.charCodeAt(i);
    h=Math.imul(h,16777619)>>>0;
  }
  return h>>>0;
}
function petRand(seed){
  seed=(seed+0x6D2B79F5)>>>0;
  let t=Math.imul(seed^(seed>>>15),1|seed);
  t^=t+Math.imul(t^(t>>>7),61|t);
  return ((t^(t>>>14))>>>0)/4294967296;
}
function petPick(list,seed,offset=0){return list[Math.floor(petRand((seed+offset)>>>0)*list.length)%list.length]}
function petClamp(v,a,b){return Math.max(a,Math.min(b,v))}
function petAlpha(hex,a){
  let h=String(hex||'#000').replace('#','');
  if(h.length===3)h=h.split('').map(x=>x+x).join('');
  let n=parseInt(h,16);
  return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`;
}
function petRarityName(r){return ['Common','Rare','Epic','Legendary','Mythic'][r]||'Pet'}
const PET_BACKGROUND_THEMES={
  meadow:{label:'Meadow',sky:['#5b8d72','#cfdc9c'],ground:['#33593e','#203b2a'],accent:'#f6cc7d',motif:'hills'},
  autumn:{label:'Autumn',sky:['#7a402f','#f0b36f'],ground:['#4f2f22','#2b1c16'],accent:'#ffd17b',motif:'forest'},
  grove:{label:'Grove',sky:['#2a5342','#89b676'],ground:['#1f3427','#15241c'],accent:'#f2d486',motif:'forest'},
  blossom:{label:'Blossom',sky:['#6d4f7f','#f3b4cc'],ground:['#4d355a','#2d1d37'],accent:'#fff0c8',motif:'petals'},
  ocean:{label:'Tide',sky:['#214f70','#79c6d3'],ground:['#163d57','#0f2435'],accent:'#d8fff5',motif:'waves'},
  reef:{label:'Reef',sky:['#205a65','#7ad0bc'],ground:['#13414b','#102734'],accent:'#ffcb8c',motif:'coral'},
  glacier:{label:'Glacier',sky:['#31567e','#d4eefb'],ground:['#28506b','#18384b'],accent:'#f4fbff',motif:'ice'},
  desert:{label:'Dune',sky:['#8b5c2c','#f0c77a'],ground:['#6e4420','#412812'],accent:'#fff0b8',motif:'dunes'},
  storm:{label:'Storm',sky:['#233a63','#7d8fcb'],ground:['#1a2b45','#111b2c'],accent:'#f8f0bc',motif:'storm'},
  volcanic:{label:'Ember',sky:['#4f2332','#ff8e4d'],ground:['#2d151f','#170d12'],accent:'#ffd28f',motif:'volcano'},
  crystal:{label:'Crystal',sky:['#3e497d','#c7b8ff'],ground:['#28345d','#18203a'],accent:'#fff3ff',motif:'crystals'},
  night:{label:'Moonlit',sky:['#1a2547','#6d86c6'],ground:['#161f39','#0d1326'],accent:'#fff1bf',motif:'stars'},
  sky:{label:'Sky',sky:['#2f5582','#91c8ff'],ground:['#284566','#19324d'],accent:'#fff7c8',motif:'clouds'},
  celestial:{label:'Celestial',sky:['#221b48','#a985ff'],ground:['#171334','#0f0b26'],accent:'#ffe7bf',motif:'cosmos'},
  aurora:{label:'Aurora',sky:['#0c1f3e','#46a6b1'],ground:['#0f2138','#081220'],accent:'#c7ffd8',motif:'aurora'},
  sacred:{label:'Sanctuary',sky:['#43315f','#e8be88'],ground:['#2a1f3e','#171121'],accent:'#fff3d0',motif:'temple'}
};
function petThemeFor(pet){
  let name=(pet?.name||'').toLowerCase();
  let rarity=pet?.rarity||0;
  let rules=[
    ['kraken|orca|leviathan|nautilus|koi|seahorse|seal|otter|jellyfish|octopus|crab|lobster|tide', 'ocean'],
    ['reef|coral', 'reef'],
    ['glacier|frost|snow|winter|ice', 'glacier'],
    ['desert|dune|fennec|meerkat|scarab|basilisk', 'desert'],
    ['volcanic|ember|inferno|cinder|obsidian|solar phoenix|salamander', 'volcanic'],
    ['crystal|amethyst|prism|opal|diamond', 'crystal'],
    ['storm|thunder|tempest', 'storm'],
    ['moon|lunar|night|eclipse|twilight|astral', 'night'],
    ['cosmic|nebula|event horizon|chronos|infinity|atlas', 'celestial'],
    ['aurora|qilin|seraphic|heavens|celestial|empyrean|sphinx', 'aurora'],
    ['blossom|sakura|orchid', 'blossom'],
    ['owl|eagle|bird|macaw|hummingbird|crane|moth|phoenix|firebird|griffin|wing', 'sky'],
    ['forest|wolf|fox|fawn|deer|hart|stag|tabby|retriever|panda|koala|raccoon|hedgehog|hare|rabbit|bunny|capybara|calf|colossus', 'grove'],
    ['elephant|lion|tiger|mammoth|ankylosaur', 'sacred']
  ];
  for(const [pattern,theme] of rules) if(new RegExp(pattern).test(name)) return PET_BACKGROUND_THEMES[theme];
  return [PET_BACKGROUND_THEMES.meadow,PET_BACKGROUND_THEMES.grove,PET_BACKGROUND_THEMES.sky,PET_BACKGROUND_THEMES.ocean,PET_BACKGROUND_THEMES.crystal][rarity%5];
}
function petBackgroundName(pet,theme,seed){
  const suffixes={
    hills:['Horizon','Pasture','Field','Vale'],
    forest:['Canopy','Glen','Thicket','Hollow'],
    petals:['Garden','Bloomfield','Blossom Way','Petal Vale'],
    waves:['Lagoon','Tideway','Seascape','Harbor Glow'],
    coral:['Reeflight','Coral Garden','Shoal','Tide Pool'],
    ice:['Crown','Icefield','Fjord','Snowfall'],
    dunes:['Mirage','Sandsea','Sun Dunes','Oasis'],
    storm:['Stormreach','Thunderhead','Rainspire','Tempest Bay'],
    volcano:['Caldera','Cinderfall','Lava Reach','Ashfield'],
    crystals:['Sanctum','Gemrise','Prism Vale','Shard Garden'],
    stars:['Moonrise','Starfield','Silver Night','Nocturne'],
    clouds:['Cloudreach','Blue Skies','Sunwind','Aerie'],
    cosmos:['Nebula Gate','Starwell','Cosmos','Astral Reach'],
    aurora:['Lights','Aurora Veil','Skyglow','Northwind'],
    temple:['Summit','Sun Court','Golden Realm','Royal Reach']
  };
  let pool=suffixes[theme.motif]||['Vista','Haven','Sanctuary','Realm'];
  return `${theme.label} ${petPick(pool,seed,31)}`;
}
function sceneShapes(type,theme,seed,rarity){
  const dark=theme.ground[0], mid=theme.ground[1], accent=theme.accent;
  const stars=()=>{
    let out='';
    let n=26+Math.floor(petRand(seed+9)*24)+rarity*7;
    for(let i=0;i<n;i++){
      let x=Math.floor(petRand(seed+i*13)*1440), y=Math.floor(petRand(seed+i*17+3)*550), r=(0.8+petRand(seed+i*19+7)*2.2).toFixed(1), o=(0.18+petRand(seed+i*23+5)*0.5).toFixed(2);
      out+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${accent}" opacity="${o}"/>`;
    }
    return out;
  };
  const clouds=()=>{
    let out='';
    for(let i=0;i<5;i++){
      let x=Math.floor(petRand(seed+41*i)*1400)-60, y=70+Math.floor(petRand(seed+47*i)*260), rx=90+Math.floor(petRand(seed+53*i)*140), ry=26+Math.floor(petRand(seed+59*i)*34);
      out+=`<g opacity="${(0.16+petRand(seed+61*i)*0.18).toFixed(2)}" fill="#ffffff"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse cx="${x+rx*.45}" cy="${y-12}" rx="${Math.round(rx*.72)}" ry="${Math.round(ry*1.1)}"/><ellipse cx="${x-rx*.4}" cy="${y+8}" rx="${Math.round(rx*.62)}" ry="${Math.round(ry*.92)}"/></g>`;
    }
    return out;
  };
  const mountains=()=>{
    let pts='M-80 760';
    for(let i=0;i<8;i++){
      let x=i*210, peak=330+Math.floor(petRand(seed+73*i)*190), dip=540+Math.floor(petRand(seed+79*i)*130);
      pts+=` L${x} ${dip} L${x+110} ${peak} L${x+220} ${dip+25}`;
    }
    return `<path d="${pts} L1600 760 L1600 1000 L-80 1000 Z" fill="${petAlpha(mid,.68)}"/><path d="M-80 860${[...Array(9)].map((_,i)=>{let x=i*180,y=650+Math.floor(petRand(seed+83*i)*180);return` L${x} ${y}`}).join('')} L1600 840 L1600 1000 L-80 1000 Z" fill="${dark}" opacity="0.95"/>`;
  };
  const hills=()=>`<path d="M-100 1000 L-100 670 C110 600 220 720 360 670 S590 590 770 690 S1030 610 1220 700 S1450 620 1600 720 L1600 1000 Z" fill="${petAlpha(mid,.78)}"/><path d="M-100 1000 L-100 780 C80 720 170 845 320 790 S560 710 730 810 S1010 725 1180 820 S1420 735 1600 830 L1600 1000 Z" fill="${dark}"/>`;
  const dunes=()=>`<path d="M-100 1000 L-100 650 Q120 590 290 660 T650 670 T1040 650 T1600 690 L1600 1000 Z" fill="${petAlpha(mid,.83)}"/><path d="M-100 1000 L-100 760 Q140 705 320 790 T700 785 T1080 765 T1600 810 L1600 1000 Z" fill="${dark}"/>`;
  const waves=()=>{
    let out=`<path d="M-50 1000 L-50 640 C120 600 170 700 330 660 S540 605 720 666 S980 613 1160 670 S1390 610 1490 648 L1490 1000 Z" fill="${petAlpha(mid,.82)}"/>`;
    out+=`<path d="M-50 1000 L-50 735 C130 695 210 770 360 736 S620 688 790 742 S1050 692 1220 750 S1425 690 1490 724 L1490 1000 Z" fill="${dark}"/>`;
    for(let i=0;i<6;i++){
      let y=690+i*28;
      out+=`<path d="M-30 ${y} C110 ${y-20} 180 ${y+15} 320 ${y} S560 ${y-18} 720 ${y} S1040 ${y-16} 1240 ${y} S1410 ${y-16} 1500 ${y}" fill="none" stroke="${petAlpha('#ffffff',0.12)}" stroke-width="4"/>`;
    }
    return out;
  };
  const flora=()=>{
    let out='';
    for(let i=0;i<8;i++){
      let x=80+i*180+Math.floor(petRand(seed+97*i)*45), h=80+Math.floor(petRand(seed+101*i)*140);
      out+=`<g opacity="0.82"><rect x="${x}" y="${900-h}" width="7" height="${h}" rx="3" fill="${petAlpha('#271a10',.55)}"/><circle cx="${x+3}" cy="${900-h+10}" r="${22+Math.floor(h/8)}" fill="${petAlpha(mid,.58)}"/><circle cx="${x-14}" cy="${900-h+28}" r="${18+Math.floor(h/10)}" fill="${petAlpha(mid,.52)}"/><circle cx="${x+20}" cy="${900-h+26}" r="${16+Math.floor(h/11)}" fill="${petAlpha(mid,.48)}"/></g>`;
    }
    return out;
  };
  const crystals=()=>{
    let out='';
    for(let i=0;i<9;i++){
      let x=80+i*155+Math.floor(petRand(seed+109*i)*55), h=60+Math.floor(petRand(seed+113*i)*115), w=24+Math.floor(petRand(seed+127*i)*26), y=915-h;
      out+=`<polygon points="${x},915 ${x+w/2},${y} ${x+w},915" fill="${petAlpha(accent,.38)}" stroke="${petAlpha('#ffffff',.18)}" stroke-width="2"/>`;
    }
    return out;
  };
  const petals=()=>{
    let out='';
    for(let i=0;i<36;i++){
      let x=Math.floor(petRand(seed+131*i)*1440), y=150+Math.floor(petRand(seed+137*i)*680), rx=5+Math.floor(petRand(seed+139*i)*6), ry=10+Math.floor(petRand(seed+149*i)*10), rot=Math.floor(petRand(seed+151*i)*180);
      out+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${petAlpha('#ffd8ef',0.12+petRand(seed+157*i)*0.2)}"/>`;
    }
    return out;
  };
  const coral=()=>{
    let out='';
    for(let i=0;i<8;i++){
      let x=80+i*175+Math.floor(petRand(seed+163*i)*35), y=915, h=55+Math.floor(petRand(seed+167*i)*90);
      out+=`<path d="M${x} ${y} C${x-12} ${y-28} ${x+4} ${y-52} ${x-9} ${y-h} M${x} ${y-16} C${x+20} ${y-42} ${x+8} ${y-64} ${x+18} ${y-h+12} M${x} ${y-8} C${x-24} ${y-30} ${x-10} ${y-56} ${x-21} ${y-h+18}" fill="none" stroke="${petAlpha(accent,.38)}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return out;
  };
  const lightning=()=>{
    let out='';
    for(let i=0;i<3+rarity;i++){
      let x=220+i*360+Math.floor(petRand(seed+173*i)*140), y=160+Math.floor(petRand(seed+179*i)*220);
      out+=`<polygon points="${x},${y} ${x+24},${y+10} ${x+3},${y+72} ${x+38},${y+78} ${x-12},${y+160} ${x+1},${y+96} ${x-26},${y+92}" fill="${petAlpha(accent,.16)}"/>`;
    }
    return out;
  };
  const aurora=()=>{
    let out='';
    for(let i=0;i<4;i++){
      let x=-100+i*370, y=120+Math.floor(petRand(seed+181*i)*80);
      out+=`<path d="M${x} ${y} C${x+180} ${y-120}, ${x+280} ${y+160}, ${x+520} ${y+12} S${x+940} ${y+110}, ${x+1220} ${y-28}" fill="none" stroke="${petAlpha(i%2?accent:'#8ff0ff',0.22)}" stroke-width="70" stroke-linecap="round"/>`;
    }
    return out;
  };
  const ring=()=>`<ellipse cx="1120" cy="220" rx="220" ry="56" fill="none" stroke="${petAlpha(accent,.24)}" stroke-width="16" transform="rotate(-12 1120 220)"/><ellipse cx="1120" cy="220" rx="300" ry="84" fill="none" stroke="${petAlpha('#ffffff',.08)}" stroke-width="8" transform="rotate(-12 1120 220)"/>`;
  const moonSun=`<circle cx="${220+Math.floor(petRand(seed+11)*900)}" cy="${120+Math.floor(petRand(seed+13)*210)}" r="${58+Math.floor(petRand(seed+15)*48)}" fill="${accent}" opacity="0.72"/><circle cx="${230+Math.floor(petRand(seed+11)*900)}" cy="${130+Math.floor(petRand(seed+13)*210)}" r="${120+Math.floor(petRand(seed+17)*90)}" fill="${petAlpha(accent,.18)}"/>`;
  let pieces={hills,mountains,dunes,waves,forest:()=>hills()+flora(),coral:()=>waves()+coral(),ice:()=>mountains()+crystals(),storm:()=>mountains()+lightning(),volcano:()=>mountains()+`<path d="M640 760 L770 420 L910 760 Z" fill="${petAlpha('#271217',.58)}"/><path d="M770 420 L812 540 L728 540 Z" fill="${petAlpha('#ff9d62',.45)}"/>`+`<g>${[...Array(22)].map((_,i)=>{let x=770+Math.floor((petRand(seed+191*i)-.5)*160), y=370+Math.floor(petRand(seed+193*i)*120), r=(2+petRand(seed+197*i)*5).toFixed(1);return`<circle cx="${x}" cy="${y}" r="${r}" fill="${petAlpha('#ffd9ab',0.18+petRand(seed+199*i)*0.22)}"/>`;}).join('')}</g>`,crystals:()=>hills()+crystals(),stars:()=>mountains()+stars(),clouds:()=>mountains()+clouds(),cosmos:()=>mountains()+stars()+ring(),aurora:()=>mountains()+aurora()+stars(),temple:()=>hills()+`<g opacity="0.42" fill="${petAlpha('#f9ddb0',.22)}"><rect x="1020" y="560" width="180" height="170" rx="8"/><rect x="1040" y="500" width="140" height="70" rx="10"/><rect x="1060" y="470" width="100" height="36" rx="8"/></g>`+crystals(),petals:()=>hills()+petals()};
  return moonSun + (pieces[type]?pieces[type]():hills());
}
function buildPetBackground(pet){
  let seed=petHash(pet.id+'|'+pet.name), theme=petThemeFor(pet), rarity=pet.rarity||0;
  let skyTop=theme.sky[0], skyBottom=theme.sky[1], groundDark=theme.ground[0], groundMid=theme.ground[1], accent=theme.accent;
  let extraGlow=rarity>=3?`<ellipse cx="1120" cy="180" rx="380" ry="160" fill="${petAlpha(accent,0.12+rarity*0.03)}"/>`:'';
  let details=sceneShapes(theme.motif,theme,seed,rarity);
  let atmosphere='';
  if(['night','celestial','aurora'].includes(Object.keys(PET_BACKGROUND_THEMES).find(k=>PET_BACKGROUND_THEMES[k]===theme))) atmosphere+=sceneShapes('stars',theme,seed+500,rarity);
  if(theme.motif==='clouds') atmosphere+=sceneShapes('clouds',theme,seed+700,rarity);
  if(theme.motif==='storm') atmosphere+=sceneShapes('clouds',theme,seed+900,rarity);
  if(theme.motif==='aurora') atmosphere+=sceneShapes('aurora',theme,seed+1100,rarity);
  let vignette=`<rect width="1440" height="960" fill="url(#vig)"/>`;
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 960" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${skyTop}"/><stop offset="1" stop-color="${skyBottom}"/></linearGradient><radialGradient id="vig" cx="50%" cy="35%" r="78%"><stop offset="0" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(5,8,18,0.52)"/></radialGradient></defs><rect width="1440" height="960" fill="url(#sky)"/>${extraGlow}${atmosphere}${details}${vignette}</svg>`;
  return {name:petBackgroundName(pet,theme,seed),svg};
}
const RecallIllustratedBackgrounds = {
  "portrait-0-0": {
    "name": "Sunset Cottage Valley",
    "image": "backgrounds/portrait-0-0.webp"
  },
  "portrait-0-1": {
    "name": "Lakeside Cottage Porch",
    "image": "backgrounds/portrait-0-1.webp"
  },
  "portrait-0-2": {
    "name": "Clover Burrow",
    "image": "backgrounds/portrait-0-2.webp"
  },
  "portrait-0-3": {
    "name": "Redwood Forest",
    "image": "backgrounds/portrait-0-3.webp"
  },
  "portrait-0-4": {
    "name": "Moonlit Barn Loft",
    "image": "backgrounds/portrait-0-4.webp"
  },
  "portrait-0-5": {
    "name": "Autumn Mountain Path",
    "image": "backgrounds/portrait-0-5.webp"
  },
  "portrait-0-6": {
    "name": "Mushroom Hollow",
    "image": "backgrounds/portrait-0-6.webp"
  },
  "portrait-0-7": {
    "name": "Sunrise Sandstone Dunes",
    "image": "backgrounds/portrait-0-7.webp"
  },
  "portrait-0-8": {
    "name": "Mossy River",
    "image": "backgrounds/portrait-0-8.webp"
  },
  "portrait-0-9": {
    "name": "Hydrangea Garden",
    "image": "backgrounds/portrait-0-9.webp"
  },
  "portrait-1-0": {
    "name": "Illustrated Realm 1-1-1",
    "image": "backgrounds/portrait-1-0.webp"
  },
  "portrait-1-1": {
    "name": "Illustrated Realm 1-1-2",
    "image": "backgrounds/portrait-1-1.webp"
  },
  "portrait-1-2": {
    "name": "Illustrated Realm 1-1-3",
    "image": "backgrounds/portrait-1-2.webp"
  },
  "portrait-1-3": {
    "name": "Illustrated Realm 1-2-1",
    "image": "backgrounds/portrait-1-3.webp"
  },
  "portrait-1-4": {
    "name": "Illustrated Realm 1-2-2",
    "image": "backgrounds/portrait-1-4.webp"
  },
  "portrait-1-5": {
    "name": "Illustrated Realm 1-2-3",
    "image": "backgrounds/portrait-1-5.webp"
  },
  "portrait-1-6": {
    "name": "Illustrated Realm 1-3-1",
    "image": "backgrounds/portrait-1-6.webp"
  },
  "portrait-1-7": {
    "name": "Illustrated Realm 1-3-2",
    "image": "backgrounds/portrait-1-7.webp"
  },
  "portrait-1-8": {
    "name": "Illustrated Realm 1-3-3",
    "image": "backgrounds/portrait-1-8.webp"
  },
  "portrait-1-9": {
    "name": "Illustrated Realm 2-1-1",
    "image": "backgrounds/portrait-1-9.webp"
  },
  "portrait-2-0": {
    "name": "Illustrated Realm 2-1-2",
    "image": "backgrounds/portrait-2-0.webp"
  },
  "portrait-2-1": {
    "name": "Illustrated Realm 2-1-3",
    "image": "backgrounds/portrait-2-1.webp"
  },
  "portrait-2-2": {
    "name": "Illustrated Realm 2-2-1",
    "image": "backgrounds/portrait-2-2.webp"
  },
  "portrait-2-3": {
    "name": "Illustrated Realm 2-2-2",
    "image": "backgrounds/portrait-2-3.webp"
  },
  "portrait-2-4": {
    "name": "Illustrated Realm 2-2-3",
    "image": "backgrounds/portrait-2-4.webp"
  },
  "portrait-2-5": {
    "name": "Illustrated Realm 2-3-1",
    "image": "backgrounds/portrait-2-5.webp"
  },
  "portrait-2-6": {
    "name": "Illustrated Realm 2-3-2",
    "image": "backgrounds/portrait-2-6.webp"
  },
  "portrait-2-7": {
    "name": "Illustrated Realm 2-3-3",
    "image": "backgrounds/portrait-2-7.webp"
  },
  "portrait-2-8": {
    "name": "Illustrated Realm 3-1-1",
    "image": "backgrounds/portrait-2-8.webp"
  },
  "portrait-2-9": {
    "name": "Illustrated Realm 3-1-2",
    "image": "backgrounds/portrait-2-9.webp"
  },
  "portrait-2-10": {
    "name": "Illustrated Realm 3-1-3",
    "image": "backgrounds/portrait-2-10.webp"
  },
  "portrait-2-11": {
    "name": "Illustrated Realm 3-2-1",
    "image": "backgrounds/portrait-2-11.webp"
  },
  "portrait-3-0": {
    "name": "Illustrated Realm 3-2-2",
    "image": "backgrounds/portrait-3-0.webp"
  },
  "portrait-3-1": {
    "name": "Illustrated Realm 3-2-3",
    "image": "backgrounds/portrait-3-1.webp"
  },
  "portrait-3-2": {
    "name": "Illustrated Realm 3-3-1",
    "image": "backgrounds/portrait-3-2.webp"
  },
  "portrait-3-3": {
    "name": "Illustrated Realm 3-3-2",
    "image": "backgrounds/portrait-3-3.webp"
  },
  "portrait-3-4": {
    "name": "Illustrated Realm 3-3-3",
    "image": "backgrounds/portrait-3-4.webp"
  },
  "portrait-3-5": {
    "name": "Illustrated Realm 4-1-1",
    "image": "backgrounds/portrait-3-5.webp"
  },
  "portrait-3-6": {
    "name": "Illustrated Realm 4-1-2",
    "image": "backgrounds/portrait-3-6.webp"
  },
  "portrait-3-7": {
    "name": "Illustrated Realm 4-1-3",
    "image": "backgrounds/portrait-3-7.webp"
  },
  "portrait-3-8": {
    "name": "Illustrated Realm 4-2-1",
    "image": "backgrounds/portrait-3-8.webp"
  },
  "portrait-3-9": {
    "name": "Illustrated Realm 4-2-2",
    "image": "backgrounds/portrait-3-9.webp"
  },
  "portrait-4-0": {
    "name": "Illustrated Realm 4-2-3",
    "image": "backgrounds/portrait-4-0.webp"
  },
  "portrait-4-1": {
    "name": "Illustrated Realm 4-3-1",
    "image": "backgrounds/portrait-4-1.webp"
  },
  "portrait-4-2": {
    "name": "Solar Sky Palace",
    "image": "backgrounds/portrait-4-2.webp"
  },
  "portrait-4-3": {
    "name": "Illustrated Realm 4-3-2",
    "image": "backgrounds/portrait-4-3.webp"
  },
  "portrait-4-4": {
    "name": "Illustrated Realm 4-3-3",
    "image": "backgrounds/portrait-4-4.webp"
  },
  "portrait-4-5": {
    "name": "Illustrated Realm 5-1-1",
    "image": "backgrounds/portrait-4-5.webp"
  },
  "portrait-4-6": {
    "name": "Illustrated Realm 5-1-2",
    "image": "backgrounds/portrait-4-6.webp"
  },
  "portrait-4-7": {
    "name": "Illustrated Realm 5-1-3",
    "image": "backgrounds/portrait-4-7.webp"
  },
  "portrait-exp113-0-0": {
    "name": "Illustrated Realm 5-2-1",
    "image": "backgrounds/portrait-exp113-0-0.webp"
  },
  "portrait-exp113-0-1": {
    "name": "Illustrated Realm 5-2-2",
    "image": "backgrounds/portrait-exp113-0-1.webp"
  },
  "portrait-exp113-0-2": {
    "name": "Aurora over the Frozen Bay",
    "image": "backgrounds/portrait-exp113-0-2.webp"
  },
  "portrait-exp113-0-3": {
    "name": "Illustrated Realm 5-2-3",
    "image": "backgrounds/portrait-exp113-0-3.webp"
  },
  "portrait-exp113-0-4": {
    "name": "Illustrated Realm 5-3-1",
    "image": "backgrounds/portrait-exp113-0-4.webp"
  },
  "portrait-exp113-0-5": {
    "name": "Illustrated Realm 5-3-2",
    "image": "backgrounds/portrait-exp113-0-5.webp"
  },
  "portrait-exp113-0-6": {
    "name": "Illustrated Realm 5-3-3",
    "image": "backgrounds/portrait-exp113-0-6.webp"
  },
  "portrait-exp113-0-7": {
    "name": "Illustrated Realm 6-1-1",
    "image": "backgrounds/portrait-exp113-0-7.webp"
  },
  "portrait-exp113-0-8": {
    "name": "Illustrated Realm 6-1-2",
    "image": "backgrounds/portrait-exp113-0-8.webp"
  },
  "portrait-exp113-0-9": {
    "name": "Illustrated Realm 6-1-3",
    "image": "backgrounds/portrait-exp113-0-9.webp"
  },
  "portrait-exp113-1-0": {
    "name": "Illustrated Realm 6-2-1",
    "image": "backgrounds/portrait-exp113-1-0.webp"
  },
  "portrait-exp113-1-1": {
    "name": "Illustrated Realm 6-2-2",
    "image": "backgrounds/portrait-exp113-1-1.webp"
  },
  "portrait-exp113-1-2": {
    "name": "Illustrated Realm 6-2-3",
    "image": "backgrounds/portrait-exp113-1-2.webp"
  },
  "portrait-exp113-1-3": {
    "name": "Illustrated Realm 6-3-1",
    "image": "backgrounds/portrait-exp113-1-3.webp"
  },
  "portrait-exp113-1-4": {
    "name": "Illustrated Realm 6-3-2",
    "image": "backgrounds/portrait-exp113-1-4.webp"
  },
  "portrait-exp113-1-5": {
    "name": "Illustrated Realm 6-3-3",
    "image": "backgrounds/portrait-exp113-1-5.webp"
  },
  "portrait-exp113-1-6": {
    "name": "Illustrated Realm 7-1-1",
    "image": "backgrounds/portrait-exp113-1-6.webp"
  },
  "portrait-exp113-1-7": {
    "name": "Illustrated Realm 7-1-2",
    "image": "backgrounds/portrait-exp113-1-7.webp"
  },
  "portrait-exp113-1-8": {
    "name": "Illustrated Realm 7-1-3",
    "image": "backgrounds/portrait-exp113-1-8.webp"
  },
  "portrait-exp113-1-9": {
    "name": "Illustrated Realm 7-2-1",
    "image": "backgrounds/portrait-exp113-1-9.webp"
  },
  "portrait-exp113-2-0": {
    "name": "Illustrated Realm 7-2-2",
    "image": "backgrounds/portrait-exp113-2-0.webp"
  },
  "portrait-exp113-2-1": {
    "name": "Illustrated Realm 7-2-3",
    "image": "backgrounds/portrait-exp113-2-1.webp"
  },
  "portrait-exp113-2-2": {
    "name": "Illustrated Realm 7-3-1",
    "image": "backgrounds/portrait-exp113-2-2.webp"
  },
  "portrait-exp113-2-3": {
    "name": "Illustrated Realm 7-3-2",
    "image": "backgrounds/portrait-exp113-2-3.webp"
  },
  "portrait-exp113-2-4": {
    "name": "Illustrated Realm 7-3-3",
    "image": "backgrounds/portrait-exp113-2-4.webp"
  },
  "portrait-exp113-2-5": {
    "name": "Golden Clockwork Workshop",
    "image": "backgrounds/portrait-exp113-2-5.webp"
  },
  "portrait-exp113-2-6": {
    "name": "Illustrated Realm 8-1-1",
    "image": "backgrounds/portrait-exp113-2-6.webp"
  },
  "portrait-exp113-2-7": {
    "name": "Illustrated Realm 8-1-2",
    "image": "backgrounds/portrait-exp113-2-7.webp"
  },
  "portrait-exp113-2-8": {
    "name": "Illustrated Realm 8-1-3",
    "image": "backgrounds/portrait-exp113-2-8.webp"
  },
  "portrait-exp113-2-9": {
    "name": "Illustrated Realm 8-2-1",
    "image": "backgrounds/portrait-exp113-2-9.webp"
  },
  "portrait-exp113-3-0": {
    "name": "Illustrated Realm 8-2-2",
    "image": "backgrounds/portrait-exp113-3-0.webp"
  },
  "portrait-exp113-3-1": {
    "name": "Illustrated Realm 8-2-3",
    "image": "backgrounds/portrait-exp113-3-1.webp"
  },
  "portrait-exp113-3-2": {
    "name": "Illustrated Realm 8-3-1",
    "image": "backgrounds/portrait-exp113-3-2.webp"
  },
  "portrait-exp113-3-3": {
    "name": "Illustrated Realm 8-3-2",
    "image": "backgrounds/portrait-exp113-3-3.webp"
  },
  "portrait-exp113-3-4": {
    "name": "Illustrated Realm 8-3-3",
    "image": "backgrounds/portrait-exp113-3-4.webp"
  },
  "portrait-exp113-3-5": {
    "name": "Illustrated Realm 9-1-1",
    "image": "backgrounds/portrait-exp113-3-5.webp"
  },
  "portrait-exp113-3-6": {
    "name": "Illustrated Realm 9-1-2",
    "image": "backgrounds/portrait-exp113-3-6.webp"
  },
  "portrait-exp113-3-7": {
    "name": "Illustrated Realm 9-1-3",
    "image": "backgrounds/portrait-exp113-3-7.webp"
  },
  "portrait-exp113-3-8": {
    "name": "Illustrated Realm 9-2-1",
    "image": "backgrounds/portrait-exp113-3-8.webp"
  },
  "portrait-exp113-3-9": {
    "name": "Luminous Crystal Cavern",
    "image": "backgrounds/portrait-exp113-3-9.webp"
  },
  "portrait-exp113-4-0": {
    "name": "Illustrated Realm 9-2-2",
    "image": "backgrounds/portrait-exp113-4-0.webp"
  },
  "portrait-exp113-4-1": {
    "name": "Illustrated Realm 9-2-3",
    "image": "backgrounds/portrait-exp113-4-1.webp"
  },
  "portrait-exp113-4-2": {
    "name": "Event Horizon Vortex",
    "image": "backgrounds/portrait-exp113-4-2.webp"
  },
  "portrait-exp113-4-3": {
    "name": "Eternal Clockwork Ruins",
    "image": "backgrounds/portrait-exp113-4-3.webp"
  },
  "portrait-exp113-4-4": {
    "name": "Enchanted Worldtree Valley",
    "image": "backgrounds/portrait-exp113-4-4.webp"
  },
  "portrait-exp113-4-5": {
    "name": "Illustrated Realm 9-3-1",
    "image": "backgrounds/portrait-exp113-4-5.webp"
  },
  "portrait-exp113-4-6": {
    "name": "Aurora Sanctuary",
    "image": "backgrounds/portrait-exp113-4-6.webp"
  },
  "portrait-exp113-4-7": {
    "name": "Illustrated Realm 9-3-2",
    "image": "backgrounds/portrait-exp113-4-7.webp"
  },
  "portrait-exp113-4-8": {
    "name": "Illustrated Realm 9-3-3",
    "image": "backgrounds/portrait-exp113-4-8.webp"
  },
  "portrait-exp113-4-9": {
    "name": "Celestial Moon Garden",
    "image": "backgrounds/portrait-exp113-4-9.webp"
  }
};
const RecallPetBackgrounds = Object.fromEntries(RecallPetCatalog.map(p=>[p.id,RecallIllustratedBackgrounds[p.id]||buildPetBackground(p)]));
function petBackgroundURL(id){const b=RecallPetBackgrounds[id];if(!b)return "";return b.image?`url("${b.image}")`:`url("data:image/svg+xml,${encodeURIComponent(b.svg)}")`;}
