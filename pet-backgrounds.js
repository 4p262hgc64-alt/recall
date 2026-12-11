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
function petAlpha(hex,a){
  let h=String(hex||'#000').replace('#','');
  if(h.length===3) h=h.split('').map(x=>x+x).join('');
  let n=parseInt(h,16);
  return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`;
}
function pick(list,seed,off=0){ return list[Math.floor(petRand(seed+off)*list.length)%list.length]; }
function escRe(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}

const BG_PRESETS={
  sunset_meadow:{title:'Sunset Meadow', skyTop:'#7bc6ff', skyBottom:'#ffe0a0', accent:'#ffe7b8', land:'#74b96a', shade:'#3e7d46', special:'#ffb86b', mood:'sun', scene:'meadow', landmark:'cottage', frame:'flowers'},
  country_garden:{title:'Country Garden', skyTop:'#88d4ff', skyBottom:'#fff0c8', accent:'#fff7dc', land:'#80be73', shade:'#467e4f', special:'#ffd98d', mood:'sun', scene:'meadow', landmark:'gardenhouse', frame:'flowers'},
  clover_meadow:{title:'Clover Meadow', skyTop:'#8cd2ff', skyBottom:'#fff3c6', accent:'#ffffff', land:'#8cc86d', shade:'#568645', special:'#ffd89a', mood:'sun', scene:'meadow', landmark:'burrow', frame:'flowers'},
  forest_spring:{title:'Forest Spring', skyTop:'#7dc3d9', skyBottom:'#dff3d6', accent:'#f7f6d5', land:'#71b26d', shade:'#315b39', special:'#8fd1b3', mood:'mist', scene:'forest', landmark:'waterfall', frame:'vines'},
  moon_roost:{title:'Moonlit Roost', skyTop:'#223870', skyBottom:'#6e8dd3', accent:'#fff7d8', land:'#355278', shade:'#1d2946', special:'#b6cbff', mood:'moon', scene:'cliffs', landmark:'arches', frame:'wisteria'},
  autumn_courtyard:{title:'Autumn Courtyard', skyTop:'#ffbd7f', skyBottom:'#ffe7b7', accent:'#fff2d4', land:'#c78844', shade:'#7b4024', special:'#ffddb0', mood:'sun', scene:'forest', landmark:'bridge', frame:'leaves'},
  hedgehog_hollow:{title:'Hedgehog Hollow', skyTop:'#b8dcff', skyBottom:'#f6f0cb', accent:'#fff5e4', land:'#8fbe6c', shade:'#557048', special:'#f5c38a', mood:'mist', scene:'forest', landmark:'mushrooms', frame:'flowers'},
  desert_oasis:{title:'Desert Oasis', skyTop:'#78b7ff', skyBottom:'#f8d796', accent:'#fff2bf', land:'#d4ba66', shade:'#a27033', special:'#3db8c5', mood:'sun', scene:'desert', landmark:'oasis', frame:'palms'},
  river_harbor:{title:'River Harbor', skyTop:'#8fd5ff', skyBottom:'#eff8ff', accent:'#fff8df', land:'#6cb680', shade:'#2c6e62', special:'#9fe7ff', mood:'mist', scene:'river', landmark:'dock', frame:'reeds'},
  bluebird_orchard:{title:'Bluebird Orchard', skyTop:'#89d6ff', skyBottom:'#fff4ce', accent:'#ffffff', land:'#8cca72', shade:'#4b8a58', special:'#89b4ff', mood:'sun', scene:'meadow', landmark:'gazebo', frame:'flowers'},
  bamboo_vale:{title:'Bamboo Vale', skyTop:'#9bd4ff', skyBottom:'#f3fcd8', accent:'#fffce8', land:'#7bc276', shade:'#3f7a45', special:'#b5f0ae', mood:'mist', scene:'forest', landmark:'pagoda', frame:'bamboo'},
  polar_bay:{title:'Polar Bay', skyTop:'#8ad0ff', skyBottom:'#ffd9c8', accent:'#f8ffff', land:'#dceeff', shade:'#7fb3d6', special:'#bde7ff', mood:'sun', scene:'ice', landmark:'icebergs', frame:'icecrystals'},
  savanna_outlook:{title:'Savanna Outlook', skyTop:'#f0b86e', skyBottom:'#fff0b9', accent:'#fff7d8', land:'#d6c06d', shade:'#988d42', special:'#ffdc98', mood:'sun', scene:'savanna', landmark:'acacia', frame:'grasses'},
  eucalyptus_grove:{title:'Eucalyptus Grove', skyTop:'#9fd8ff', skyBottom:'#f1ffe0', accent:'#fffff2', land:'#8ec28b', shade:'#4f8666', special:'#cce7d6', mood:'mist', scene:'forest', landmark:'boardwalk', frame:'leaves'},
  raccoon_lanterns:{title:'Lantern Hollow', skyTop:'#6376b5', skyBottom:'#d4a777', accent:'#ffe8c6', land:'#4d6d4d', shade:'#293d2e', special:'#ffbf67', mood:'twilight', scene:'forest', landmark:'lanterns', frame:'lanterns'},
  highland_farm:{title:'Highland Farm', skyTop:'#92d2ff', skyBottom:'#fff0d0', accent:'#ffffff', land:'#95c56b', shade:'#5c824d', special:'#f1c5a2', mood:'sun', scene:'hills', landmark:'barn', frame:'flowers'},
  lemur_ruins:{title:'Canopy Ruins', skyTop:'#95d4ff', skyBottom:'#ecffd6', accent:'#fff7e7', land:'#78b66d', shade:'#3b6d42', special:'#d3d6ff', mood:'mist', scene:'forest', landmark:'ruins', frame:'vines'},
  macaw_cliffs:{title:'Tropical Cliffs', skyTop:'#87d0ff', skyBottom:'#ffe6ac', accent:'#fff5d5', land:'#61b58d', shade:'#2f6f68', special:'#76d6ff', mood:'sun', scene:'cliffs', landmark:'waterfall', frame:'tropical'},
  seal_lagoon:{title:'Harbor Lagoon', skyTop:'#8dcfff', skyBottom:'#eff9ff', accent:'#ffffff', land:'#9fcad8', shade:'#4d7c96', special:'#8fe6ff', mood:'mist', scene:'coast', landmark:'lighthouse', frame:'shells'},

  frost_pack:{title:'Frost Peak', skyTop:'#5f92d9', skyBottom:'#e4f6ff', accent:'#ffffff', land:'#e4f0ff', shade:'#5f86a3', special:'#bde5ff', mood:'mist', scene:'ice', landmark:'glacier', frame:'icecrystals'},
  foxfire_woods:{title:'Foxfire Woods', skyTop:'#774a65', skyBottom:'#ffc680', accent:'#ffefdd', land:'#7d9f61', shade:'#3f4d29', special:'#ffd26f', mood:'twilight', scene:'forest', landmark:'bridge', frame:'lanterns'},
  raven_amethyst:{title:'Amethyst Watch', skyTop:'#3f3f7d', skyBottom:'#c8b9ff', accent:'#fff2ff', land:'#5f5d8d', shade:'#2e2848', special:'#cf9eff', mood:'moon', scene:'cliffs', landmark:'tower', frame:'crystals'},
  snow_leopard:{title:'Snow Palace', skyTop:'#7099df', skyBottom:'#eff7ff', accent:'#ffffff', land:'#e5efff', shade:'#7298bf', special:'#d1f2ff', mood:'sun', scene:'ice', landmark:'palace', frame:'icecrystals'},
  crystal_tortoise:{title:'Crystal Grotto', skyTop:'#6f7acc', skyBottom:'#d4ddff', accent:'#ffffff', land:'#89a6c8', shade:'#405a7c', special:'#f0a6ff', mood:'moon', scene:'crystal', landmark:'cave', frame:'crystals'},
  blossom_fox:{title:'Blossom Shrine', skyTop:'#7b76d1', skyBottom:'#ffd1e7', accent:'#fff9f1', land:'#84bf8c', shade:'#4a6b50', special:'#ffc8ef', mood:'spring', scene:'meadow', landmark:'shrine', frame:'wisteria'},
  tide_serpent:{title:'Tide Serpent Coast', skyTop:'#478fc7', skyBottom:'#c8fff1', accent:'#efffff', land:'#66b4b2', shade:'#25576f', special:'#76e1d8', mood:'mist', scene:'coast', landmark:'seaarches', frame:'shells'},
  ember_antler:{title:'Ember Antler Grove', skyTop:'#6d3750', skyBottom:'#ffb06e', accent:'#fff0cb', land:'#8b7443', shade:'#51301e', special:'#ff7f5f', mood:'dusk', scene:'forest', landmark:'waterfall', frame:'embers'},
  moonstream_koi:{title:'Moonstream Garden', skyTop:'#314987', skyBottom:'#adc5ff', accent:'#fff8ef', land:'#6cb8a6', shade:'#2a5d63', special:'#a6f0ff', mood:'moon', scene:'river', landmark:'bridge', frame:'wisteria'},
  violet_hare:{title:'Violet Moon Meadow', skyTop:'#5264c0', skyBottom:'#cdbdff', accent:'#fff9ff', land:'#8db18b', shade:'#53507e', special:'#e1b5ff', mood:'moon', scene:'meadow', landmark:'arches', frame:'flowers'},
  opal_axolotl:{title:'Opal Springs', skyTop:'#6289d5', skyBottom:'#fde0f5', accent:'#fffefc', land:'#5bb8b3', shade:'#2f6069', special:'#f5b7ff', mood:'mist', scene:'watergarden', landmark:'springs', frame:'crystals'},
  armadillo_meadow:{title:'Armadillo Terrace', skyTop:'#98cfff', skyBottom:'#fff2cc', accent:'#fffced', land:'#a1c676', shade:'#657b43', special:'#dbb888', mood:'sun', scene:'hills', landmark:'stonecircle', frame:'wildflowers'},
  amber_chameleon:{title:'Amber Canopy', skyTop:'#89d0ff', skyBottom:'#ffe3a9', accent:'#fff7dd', land:'#6db889', shade:'#355e3d', special:'#ffaf5d', mood:'sun', scene:'jungle', landmark:'vines', frame:'tropical'},
  glacier_ibex:{title:'Glacier Stair', skyTop:'#6b92d8', skyBottom:'#edf8ff', accent:'#ffffff', land:'#d9e8ff', shade:'#5f7fa8', special:'#dff3ff', mood:'sun', scene:'ice', landmark:'mountaintemple', frame:'icecrystals'},
  ember_frog:{title:'Ember Rainforest', skyTop:'#4f2d55', skyBottom:'#ff9f6d', accent:'#ffefcf', land:'#4d8d56', shade:'#253f2b', special:'#ff684d', mood:'dusk', scene:'jungle', landmark:'waterfall', frame:'mushrooms'},
  nautilus_pearl:{title:'Pearl Reef Grotto', skyTop:'#4f77c7', skyBottom:'#ffd8ef', accent:'#fffef8', land:'#52a8be', shade:'#284f6b', special:'#ffcbec', mood:'moon', scene:'undersea', landmark:'reefcavern', frame:'coral'},
  bronze_pangolin:{title:'Bronze Steppe', skyTop:'#e0b27a', skyBottom:'#fff0c8', accent:'#fff8e1', land:'#b6ad63', shade:'#7d6433', special:'#d69a62', mood:'sun', scene:'savanna', landmark:'stonegate', frame:'grasses'},
  windglider_squirrel:{title:'Windglider Canopy', skyTop:'#8fd6ff', skyBottom:'#eef8ff', accent:'#ffffff', land:'#7fc484', shade:'#427651', special:'#9ed1ff', mood:'sun', scene:'forest', landmark:'treebridges', frame:'vines'},
  jewel_hummingbird:{title:'Jewel Nectar Garden', skyTop:'#7bc9ff', skyBottom:'#ffe9c2', accent:'#ffffff', land:'#82c77c', shade:'#4a7b4a', special:'#7ee6ff', mood:'sun', scene:'garden', landmark:'gazebo', frame:'flowers'},
  coral_seahorse:{title:'Coral Seahorse Bay', skyTop:'#5b8bd2', skyBottom:'#ffd9c7', accent:'#fffef8', land:'#59a9c9', shade:'#2e5e7b', special:'#ffb89f', mood:'sun', scene:'undersea', landmark:'coralpalace', frame:'coral'},

  nightwing_sky:{title:'Nightwing Aerie', skyTop:'#1f2d61', skyBottom:'#9074d7', accent:'#fff8e6', land:'#6d7ea8', shade:'#293554', special:'#9fc4ff', mood:'moon', scene:'sky', landmark:'floatingisles', frame:'wings'},
  storm_hart:{title:'Stormhart Highlands', skyTop:'#29406f', skyBottom:'#9cb6ff', accent:'#fff5d5', land:'#5a8b74', shade:'#2d4a43', special:'#b0d3ff', mood:'storm', scene:'mountains', landmark:'stormshrine', frame:'lightning'},
  obsidian_hound:{title:'Obsidian Bastion', skyTop:'#2b2438', skyBottom:'#b66d59', accent:'#ffe7c8', land:'#665148', shade:'#231919', special:'#ff7f61', mood:'dusk', scene:'volcanic', landmark:'fortress', frame:'embers'},
  cloud_wyrm:{title:'Cloud Wyrm Skies', skyTop:'#6bb9ff', skyBottom:'#fff0d5', accent:'#ffffff', land:'#dbe5ef', shade:'#6e8da8', special:'#d4f0ff', mood:'sun', scene:'sky', landmark:'skybridge', frame:'clouds'},
  griffin_aerie:{title:'Golden Aerie', skyTop:'#8ccfff', skyBottom:'#ffe0b0', accent:'#fff7e1', land:'#9cb687', shade:'#5d6c4c', special:'#ffcf6b', mood:'sun', scene:'cliffs', landmark:'suntemple', frame:'arches'},
  rune_golem:{title:'Runic Sanctuary', skyTop:'#5d78b5', skyBottom:'#d9dbff', accent:'#fff8f0', land:'#78968d', shade:'#3a4f53', special:'#bcd6ff', mood:'mist', scene:'ruins', landmark:'monoliths', frame:'runes'},
  cinder_stallion:{title:'Cinder Run', skyTop:'#4e2b4c', skyBottom:'#ffae6a', accent:'#ffefdc', land:'#886241', shade:'#4a281f', special:'#ff7f52', mood:'dusk', scene:'volcanic', landmark:'lavafalls', frame:'embers'},
  moon_wisp:{title:'Wisp Lily Pool', skyTop:'#263777', skyBottom:'#adbfff', accent:'#fff9ff', land:'#6687a0', shade:'#31445a', special:'#dbaeff', mood:'moon', scene:'watergarden', landmark:'moonpool', frame:'lilies'},
  astral_jelly:{title:'Astral Tides', skyTop:'#241f63', skyBottom:'#946fd7', accent:'#fff4ff', land:'#5d88b7', shade:'#263556', special:'#79d3ff', mood:'cosmic', scene:'undersea', landmark:'starlagoon', frame:'stars'},
  abyss_panther:{title:'Abyssal Cathedral', skyTop:'#141c3e', skyBottom:'#5e74b1', accent:'#fff2de', land:'#31526d', shade:'#152334', special:'#86b3ff', mood:'moon', scene:'cliffs', landmark:'abyssarch', frame:'crystals'},
  grovekeeper:{title:'Ancient Grove', skyTop:'#78bfde', skyBottom:'#e9fcd2', accent:'#fff9ea', land:'#7ebe70', shade:'#335a35', special:'#b8ea9b', mood:'sun', scene:'forest', landmark:'greattree', frame:'vines'},
  prism_drake:{title:'Prism Spires', skyTop:'#566fca', skyBottom:'#ffd4fd', accent:'#ffffff', land:'#7796b9', shade:'#36486f', special:'#ff9ee2', mood:'moon', scene:'crystal', landmark:'spires', frame:'crystals'},
  volcanic_rhino:{title:'Molten Caldera', skyTop:'#3f2435', skyBottom:'#ff9657', accent:'#ffe6bf', land:'#82513f', shade:'#2d1916', special:'#ff6545', mood:'dusk', scene:'volcanic', landmark:'volcano', frame:'embers'},
  manta_constellation:{title:'Constellation Bay', skyTop:'#182b5f', skyBottom:'#a084e1', accent:'#fff8ff', land:'#6c8ec2', shade:'#2a3f67', special:'#9cc9ff', mood:'cosmic', scene:'coast', landmark:'moonarches', frame:'stars'},
  jade_mantis:{title:'Jade Terrace', skyTop:'#83cff0', skyBottom:'#f5fbd3', accent:'#fffef0', land:'#8cc46d', shade:'#45764d', special:'#aaf0ac', mood:'sun', scene:'garden', landmark:'teaterrace', frame:'bamboo'},
  amethyst_scorp:{title:'Amethyst Dunes', skyTop:'#5a4e88', skyBottom:'#ffcb9d', accent:'#fff7ef', land:'#b59267', shade:'#714f35', special:'#d0a0ff', mood:'moon', scene:'desert', landmark:'crystalruins', frame:'crystals'},
  lantern_octopus:{title:'Lantern Grotto', skyTop:'#224877', skyBottom:'#69d6cf', accent:'#fff7dc', land:'#316d78', shade:'#173545', special:'#ffd36a', mood:'moon', scene:'undersea', landmark:'lanternreef', frame:'lanterns'},
  clockwork_beetle:{title:'Clockwork Workshop', skyTop:'#7e623f', skyBottom:'#f0d19a', accent:'#fff6e1', land:'#9f7e58', shade:'#5b412d', special:'#ffd16f', mood:'sun', scene:'clockwork', landmark:'gears', frame:'gears'},
  thunder_bison:{title:'Thunder Plains', skyTop:'#395c92', skyBottom:'#d0c3ff', accent:'#fff6e0', land:'#7b9c79', shade:'#42554d', special:'#bfd1ff', mood:'storm', scene:'prairie', landmark:'totems', frame:'lightning'},
  prismatic_butterfly:{title:'Prismatic Bloom', skyTop:'#5e76d6', skyBottom:'#ffd8f8', accent:'#fffef9', land:'#7fc882', shade:'#4c7b5e', special:'#d7a2ff', mood:'spring', scene:'garden', landmark:'moonarch', frame:'wisteria'},
  reef_crab:{title:'Crown Reef', skyTop:'#4e87c2', skyBottom:'#ffd1ae', accent:'#fffaf2', land:'#59a8bc', shade:'#2a5a70', special:'#ffb86f', mood:'sun', scene:'undersea', landmark:'reefthrone', frame:'coral'},
  spectral_croc:{title:'Spectral Marsh', skyTop:'#32477d', skyBottom:'#87b6a3', accent:'#fff6dc', land:'#5f8b73', shade:'#274438', special:'#b2e2db', mood:'moon', scene:'swamp', landmark:'ghostruins', frame:'mist'},

  imperial_eagle:{title:'Imperial Heights', skyTop:'#86cfff', skyBottom:'#fff0ce', accent:'#ffffff', land:'#a4b4cf', shade:'#54687a', special:'#ffd36a', mood:'sun', scene:'cliffs', landmark:'palace', frame:'arches'},
  sakura_unicorn:{title:'Sakura Dreamfields', skyTop:'#7691e0', skyBottom:'#ffd4eb', accent:'#fffef8', land:'#89c68d', shade:'#5a7a65', special:'#ffb1de', mood:'spring', scene:'meadow', landmark:'bridge', frame:'wisteria'},
  gilded_tempest:{title:'Gilded Tempest Crown', skyTop:'#2a4169', skyBottom:'#d1c4ff', accent:'#fff6db', land:'#6f88af', shade:'#35465d', special:'#ffe17f', mood:'storm', scene:'sky', landmark:'goldenspire', frame:'lightning'},
  volcanic_sovereign:{title:'Sovereign Caldera', skyTop:'#311b2f', skyBottom:'#ff8f58', accent:'#fff0d7', land:'#7a4f3f', shade:'#241311', special:'#ff6f4f', mood:'dusk', scene:'volcanic', landmark:'throne', frame:'embers'},
  skyborne_leviathan:{title:'Skyborne Expanse', skyTop:'#76beff', skyBottom:'#fff2cf', accent:'#ffffff', land:'#d8e6ff', shade:'#6e8ca6', special:'#c7ecff', mood:'sun', scene:'sky', landmark:'floatingtemples', frame:'clouds'},
  sunlit_guardian:{title:'Sunlit Citadel', skyTop:'#8ed5ff', skyBottom:'#ffe7be', accent:'#fffef6', land:'#9ec39a', shade:'#56745e', special:'#ffe08e', mood:'sun', scene:'mountains', landmark:'citadel', frame:'arches'},
  crimson_ninetails:{title:'Crimson Shrine', skyTop:'#6c3c59', skyBottom:'#ffb487', accent:'#fff4e5', land:'#9e8352', shade:'#4e3427', special:'#ff7b7b', mood:'dusk', scene:'forest', landmark:'torii', frame:'lanterns'},
  prismatic_firebird:{title:'Prismatic Fire Sky', skyTop:'#4b355d', skyBottom:'#ffb676', accent:'#fff6e8', land:'#9c8b73', shade:'#5c463d', special:'#ffa65c', mood:'sunset', scene:'sky', landmark:'sunpalace', frame:'crystals'},
  lion_sun:{title:'Lion Sun Court', skyTop:'#94d6ff', skyBottom:'#ffe09d', accent:'#fff8e3', land:'#c2b067', shade:'#756338', special:'#ffd05d', mood:'sun', scene:'savanna', landmark:'suntemple', frame:'arches'},
  heavenwing_hart:{title:'Heavenwing Vale', skyTop:'#8dd4ff', skyBottom:'#ffeed1', accent:'#fffef8', land:'#87c284', shade:'#516c56', special:'#d4f6ff', mood:'sun', scene:'meadow', landmark:'waterfalls', frame:'flowers'},
  imperial_elephant:{title:'Imperial Elephant Court', skyTop:'#9bc7ff', skyBottom:'#fff0d0', accent:'#fffce8', land:'#b8b073', shade:'#756d44', special:'#f4d29d', mood:'sun', scene:'savanna', landmark:'marblecourt', frame:'lanterns'},
  dune_basilisk:{title:'Basilisk Mirage', skyTop:'#7c6bb9', skyBottom:'#f9ca93', accent:'#fff7e2', land:'#c3a469', shade:'#7c5434', special:'#ffe18d', mood:'dusk', scene:'desert', landmark:'miragepalace', frame:'palms'},
  solar_scarab:{title:'Solar Scarab Shrine', skyTop:'#9ed2ff', skyBottom:'#ffe39f', accent:'#fff9e5', land:'#d0b66f', shade:'#86683a', special:'#ffd057', mood:'sun', scene:'desert', landmark:'goldentemple', frame:'arches'},
  moonveil_crane:{title:'Moonveil Sanctuary', skyTop:'#30457e', skyBottom:'#cdbdff', accent:'#fffef8', land:'#7ab8ac', shade:'#365d63', special:'#d9f1ff', mood:'moon', scene:'watergarden', landmark:'moongate', frame:'wisteria'},
  orchid_mantis:{title:'Orchid Conservatory', skyTop:'#7ecfff', skyBottom:'#ffe2f6', accent:'#fffef8', land:'#83c57d', shade:'#497051', special:'#ffb4ef', mood:'spring', scene:'garden', landmark:'glasshouse', frame:'orchids'},
  regal_peacock:{title:'Regal Peacock Court', skyTop:'#5b8ed2', skyBottom:'#ffe3c1', accent:'#fffdf5', land:'#7fc3ae', shade:'#2c6b62', special:'#6fe7ff', mood:'sun', scene:'palacegarden', landmark:'fountaincourt', frame:'arches'},
  frostbound_mammoth:{title:'Frostbound Gate', skyTop:'#6b93d8', skyBottom:'#edf7ff', accent:'#ffffff', land:'#dfeaf7', shade:'#6681a1', special:'#d1f4ff', mood:'sun', scene:'ice', landmark:'icepalace', frame:'icecrystals'},
  inferno_salamander:{title:'Inferno Forges', skyTop:'#341b2f', skyBottom:'#ff8557', accent:'#fff2dd', land:'#78483c', shade:'#2d1714', special:'#ff6b4a', mood:'dusk', scene:'volcanic', landmark:'forge', frame:'embers'},
  obsidian_anky:{title:'Obsidian Ramparts', skyTop:'#2c2636', skyBottom:'#ae6d5b', accent:'#fff0dc', land:'#66534f', shade:'#261b1b', special:'#ff906e', mood:'dusk', scene:'volcanic', landmark:'wall', frame:'embers'},
  diamond_lobster:{title:'Diamond Sea Cavern', skyTop:'#476bc5', skyBottom:'#d9dcff', accent:'#ffffff', land:'#6aaad6', shade:'#2d5575', special:'#dbc3ff', mood:'moon', scene:'undersea', landmark:'diamondcavern', frame:'crystals'},

  lunar_fox:{title:'Lunar Fox Garden', skyTop:'#293f8b', skyBottom:'#d2c2ff', accent:'#fffef8', land:'#83b7a2', shade:'#395460', special:'#e8c2ff', mood:'moon', scene:'celestial', landmark:'moonarches', frame:'wisteria'},
  eclipse_dragon:{title:'Eclipse Dragon Bastion', skyTop:'#171b41', skyBottom:'#7a4b77', accent:'#fff2d8', land:'#5a5e82', shade:'#241c34', special:'#ffb18e', mood:'eclipse', scene:'cosmic', landmark:'eclipsecitadel', frame:'stars'},
  solar_phoenix:{title:'Solar Phoenix Sky Palace', skyTop:'#7052ac', skyBottom:'#ffcc79', accent:'#fff7e5', land:'#f0d8bc', shade:'#c58f4d', special:'#ffaf44', mood:'sun', scene:'sky', landmark:'solarpalace', frame:'arches'},
  nebula_leviathan:{title:'Nebula Leviathan Sea', skyTop:'#1d265c', skyBottom:'#946dce', accent:'#fff4ff', land:'#5a88bc', shade:'#273758', special:'#8ec5ff', mood:'cosmic', scene:'coast', landmark:'nebulawhirlpool', frame:'stars'},
  crown_winter:{title:'Crown of Winter Palace', skyTop:'#618dd8', skyBottom:'#edf8ff', accent:'#ffffff', land:'#dce8fb', shade:'#6483a5', special:'#d3f3ff', mood:'moon', scene:'ice', landmark:'winterpalace', frame:'icecrystals'},
  twilight_cosmic_dragon:{title:'Twilight Cosmic Court', skyTop:'#271f64', skyBottom:'#c789e8', accent:'#fff6ff', land:'#718cc3', shade:'#324266', special:'#d8a4ff', mood:'cosmic', scene:'celestial', landmark:'cosmicarches', frame:'stars'},
  celestial_sentinel:{title:'Celestial Sentinel Garden', skyTop:'#2c3f8b', skyBottom:'#d3d9ff', accent:'#fffefb', land:'#83bda0', shade:'#3e5963', special:'#9ec8ff', mood:'moon', scene:'celestial', landmark:'sentinelgarden', frame:'flowers'},
  astral_thunder_tiger:{title:'Astral Thunder Court', skyTop:'#1f2d63', skyBottom:'#9a82f1', accent:'#fff8e6', land:'#6b8bc3', shade:'#32445f', special:'#a5d8ff', mood:'storm', scene:'celestial', landmark:'stormpalace', frame:'lightning'},
  cosmic_orca:{title:'Cosmic Orca Sea', skyTop:'#131b4b', skyBottom:'#7b79d8', accent:'#fff7ff', land:'#507db2', shade:'#233555', special:'#7fd1ff', mood:'cosmic', scene:'coast', landmark:'cosmicsea', frame:'stars'},
  sphinx_heavens:{title:'Heavens Sphinx Court', skyTop:'#8bcfff', skyBottom:'#ffe7c8', accent:'#fffdf6', land:'#b9c096', shade:'#7b835e', special:'#ffe298', mood:'sun', scene:'celestial', landmark:'heavenpalace', frame:'arches'},
  event_horizon:{title:'Event Horizon Vortex', skyTop:'#120f2f', skyBottom:'#6c4cb0', accent:'#fff2ff', land:'#3a4d77', shade:'#1b213e', special:'#c06cff', mood:'cosmic', scene:'cosmic', landmark:'blackhole', frame:'stars'},
  chronos_chimera:{title:'Chronos Ruins', skyTop:'#6c7ed0', skyBottom:'#f7d6be', accent:'#fffef9', land:'#c4c7e6', shade:'#76779a', special:'#ffd192', mood:'dawn', scene:'clockwork', landmark:'timetemple', frame:'gears'},
  worldtree_colossus:{title:'Worldtree Valley', skyTop:'#8ed5ff', skyBottom:'#eefad7', accent:'#fffef8', land:'#93c878', shade:'#5e7f55', special:'#b3f2b2', mood:'sun', scene:'forest', landmark:'worldtree', frame:'flowers'},
  seraphic_seahorse:{title:'Seraphic Bay', skyTop:'#314b95', skyBottom:'#ffd9ea', accent:'#fffef8', land:'#6ab1c6', shade:'#315b77', special:'#ffbfe1', mood:'moon', scene:'undersea', landmark:'seraphlagoon', frame:'coral'},
  aurora_qilin:{title:'Aurora Sanctuary', skyTop:'#3447a0', skyBottom:'#dbcbff', accent:'#fffefb', land:'#81be95', shade:'#4d6b72', special:'#7ff6df', mood:'aurora', scene:'celestial', landmark:'aurorapalace', frame:'wisteria'},
  empyrean_serpent:{title:'Empyrean Temple', skyTop:'#7ecfff', skyBottom:'#ffeac9', accent:'#fffef8', land:'#9cc58c', shade:'#597562', special:'#ffe1aa', mood:'sun', scene:'celestial', landmark:'empyreantemple', frame:'arches'},
  infinity_nautilus:{title:'Infinity Nautilus Grotto', skyTop:'#243779', skyBottom:'#c0b4ff', accent:'#fff6ff', land:'#67a2c0', shade:'#2f4f6c', special:'#d8b0ff', mood:'cosmic', scene:'undersea', landmark:'spiralgrotto', frame:'crystals'},
  atlas_moth:{title:'Atlas Moth Garden', skyTop:'#253f8b', skyBottom:'#cfd7ff', accent:'#fffefb', land:'#84bf98', shade:'#465f67', special:'#f5e4ff', mood:'moon', scene:'celestial', landmark:'moonwaterfalls', frame:'flowers'}
};

function presetForPet(pet){
  const name=pet.name;
  const M={
    'Meadow Tabby':'sunset_meadow','Golden Retriever':'country_garden','Cottontail':'clover_meadow','Woodland Fawn':'forest_spring','Moon Barn Owl':'moon_roost','Autumn Red Panda':'autumn_courtyard','Little Hedgehog':'hedgehog_hollow','Desert Fennec':'desert_oasis','River Otter':'river_harbor','Azure Bluebird':'bluebird_orchard','Capybara':'river_harbor','Bamboo Panda':'bamboo_vale','Emperor Penguin Chick':'polar_bay','Savanna Meerkat':'savanna_outlook','Eucalyptus Koala':'eucalyptus_grove','Woodland Raccoon':'raccoon_lanterns','Highland Calf':'highland_farm','Ring-tailed Lemur':'lemur_ruins','Blue-and-Gold Macaw':'macaw_cliffs','Harbor Seal':'seal_lagoon',
    'Frost Wolf':'frost_pack','Autumn Fox':'foxfire_woods','Amethyst Raven':'raven_amethyst','Snow Leopard':'snow_leopard','Crystal Tortoise':'crystal_tortoise','Blossom Spirit Fox':'blossom_fox','Tide Serpent':'tide_serpent','Ember Antler':'ember_antler','Moonstream Koi':'moonstream_koi','Violet Hare':'violet_hare','Opal Axolotl':'opal_axolotl','Meadow Armadillo':'armadillo_meadow','Amber Chameleon':'amber_chameleon','Glacier Ibex':'glacier_ibex','Ember Dart Frog':'ember_frog','Pearlescent Nautilus':'nautilus_pearl','Bronze Pangolin':'bronze_pangolin','Windglider Squirrel':'windglider_squirrel','Jewel Hummingbird':'jewel_hummingbird','Coral Seahorse':'coral_seahorse',
    'Nightwing':'nightwing_sky','Storm Hart':'storm_hart','Obsidian Warhound':'obsidian_hound','Cloud Wyrm':'cloud_wyrm','Aureate Griffin':'griffin_aerie','Rune Golem':'rune_golem','Cinder Stallion':'cinder_stallion','Little Moon Wisp':'moon_wisp','Astral Jellyfish':'astral_jelly','Abyss Panther':'abyss_panther','Ancient Grovekeeper':'grovekeeper','Prism Drake':'prism_drake','Volcanic Rhinoceros':'volcanic_rhino','Constellation Manta':'manta_constellation','Jade Mantis':'jade_mantis','Amethyst Scorpion':'amethyst_scorp','Lantern Octopus':'lantern_octopus','Clockwork Beetle':'clockwork_beetle','Thunder Bison':'thunder_bison','Prismatic Butterfly':'prismatic_butterfly','Reef Crown Crab':'reef_crab','Spectral Crocodile':'spectral_croc',
    'Imperial Eagle':'imperial_eagle','Sakura Unicorn':'sakura_unicorn','Gilded Tempest':'gilded_tempest','Volcanic Sovereign':'volcanic_sovereign','Skyborne Leviathan':'skyborne_leviathan','Sunlit Guardian':'sunlit_guardian','Crimson Nine-Tails':'crimson_ninetails','Prismatic Firebird':'prismatic_firebird','Lion of the Sun':'lion_sun','Heavenwing Hart':'heavenwing_hart','Imperial Elephant':'imperial_elephant','Dune Basilisk':'dune_basilisk','Solar Scarab':'solar_scarab','Moonveil Crane':'moonveil_crane','Orchid Mantis':'orchid_mantis','Regal Peacock':'regal_peacock','Frostbound Mammoth':'frostbound_mammoth','Inferno Salamander':'inferno_salamander','Obsidian Ankylosaur':'obsidian_anky','Diamond Lobster':'diamond_lobster',
    'Lunar Fox Spirit':'lunar_fox','Eclipse Dragon':'eclipse_dragon','Solar Phoenix':'solar_phoenix','Nebula Leviathan':'nebula_leviathan','Crown of Winter':'crown_winter','Twilight Cosmic Dragon':'twilight_cosmic_dragon','Celestial Sentinel':'celestial_sentinel','Astral Thunder Tiger':'astral_thunder_tiger','Cosmic Orca':'cosmic_orca','Sphinx of the Heavens':'sphinx_heavens','Event Horizon Kraken':'event_horizon','Chronos Chimera':'chronos_chimera','Worldtree Colossus':'worldtree_colossus','Seraphic Seahorse':'seraphic_seahorse','Aurora Qilin':'aurora_qilin','Empyrean Serpent':'empyrean_serpent','Infinity Nautilus':'infinity_nautilus','Celestial Atlas Moth':'atlas_moth'
  };
  return BG_PRESETS[M[name]||'sunset_meadow'];
}

function buildBackgroundName(pet,preset){ return `${pet.name} — ${preset.title}`; }

function skyLayer(p,seed){
  const parts=[];
  parts.push(`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${p.skyTop}"/><stop offset="1" stop-color="${p.skyBottom}"/></linearGradient>`);
  parts.push(`<radialGradient id="haze" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="${petAlpha('#ffffff',0.18)}"/><stop offset="1" stop-color="${petAlpha('#ffffff',0)}"/></radialGradient>`);
  return `<defs>${parts.join('')}</defs><rect width="1440" height="960" fill="url(#sky)"/><rect width="1440" height="960" fill="url(#haze)"/>`;
}
function stars(accent,seed,dense=40){ let o=''; for(let i=0;i<dense;i++){ let x=Math.floor(petRand(seed+i*17)*1440), y=Math.floor(petRand(seed+i*31)*480), r=(.8+petRand(seed+i*7)*2.1).toFixed(1), a=(.22+petRand(seed+i*13)*.55).toFixed(2); o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${accent}" opacity="${a}"/>`; } return o; }
function sunMoon(p,seed){
  let x=220+Math.floor(petRand(seed+2)*880), y=120+Math.floor(petRand(seed+5)*170), r=60+Math.floor(petRand(seed+7)*55);
  if(['moon','cosmic','aurora','eclipse'].includes(p.mood)){
    let moon=`<circle cx="${x}" cy="${y}" r="${r}" fill="${petAlpha('#fff9ee',0.92)}"/><circle cx="${x+r*.22}" cy="${y-r*.16}" r="${Math.round(r*1.4)}" fill="${petAlpha('#fff7df',0.18)}"/>`;
    if(p.mood==='eclipse') moon += `<circle cx="${x+12}" cy="${y+8}" r="${Math.round(r*.92)}" fill="${petAlpha('#261628',0.78)}"/>`;
    return moon;
  }
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${petAlpha(p.special,0.72)}"/><circle cx="${x}" cy="${y}" r="${Math.round(r*1.75)}" fill="${petAlpha(p.special,0.14)}"/>`;
}
function clouds(seed,opacity=.18,count=5){let o=''; for(let i=0;i<count;i++){ let x=-80+petRand(seed+i*19)*1500, y=70+petRand(seed+i*23)*250, rx=90+petRand(seed+i*29)*180, ry=30+petRand(seed+i*31)*42; o+=`<g opacity="${(opacity+petRand(seed+i*37)*opacity).toFixed(2)}" fill="#ffffff"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse cx="${x+rx*.44}" cy="${y-10}" rx="${Math.round(rx*.72)}" ry="${Math.round(ry*1.12)}"/><ellipse cx="${x-rx*.38}" cy="${y+6}" rx="${Math.round(rx*.58)}" ry="${Math.round(ry*.9)}"/></g>`; } return o; }
function aurora(p,seed){ let o=''; for(let i=0;i<4;i++){ let y=110+petRand(seed+i*11)*110; let hue=i%2?p.special:'#7ff4da'; o+=`<path d="M${-120+i*120} ${y} C${120+i*120} ${y-110}, ${320+i*140} ${y+160}, ${680+i*110} ${y+6} S${1240+i*40} ${y+100}, 1560 ${y-28}" fill="none" stroke="${petAlpha(hue,.24)}" stroke-width="72" stroke-linecap="round"/>`; } return o; }
function cosmicSwirls(p,seed){ return `<ellipse cx="1120" cy="130" rx="220" ry="60" fill="none" stroke="${petAlpha(p.special,.34)}" stroke-width="18" transform="rotate(-12 1120 130)"/><ellipse cx="1120" cy="130" rx="300" ry="84" fill="none" stroke="${petAlpha('#ffffff',.12)}" stroke-width="8" transform="rotate(-12 1120 130)"/><path d="M760 180 C870 100, 970 100, 1080 180 S1290 280, 1380 180" fill="none" stroke="${petAlpha(p.special,.32)}" stroke-width="7"/>`; }
function terrain(scene,p,seed){
  const land=p.land, shade=p.shade;
  const hill1=`<path d="M-90 1000 L-90 640 C120 560 240 700 380 650 S610 560 800 668 S1060 570 1250 670 S1470 570 1530 640 L1530 1000 Z" fill="${petAlpha(land,.92)}"/>`;
  const hill2=`<path d="M-90 1000 L-90 770 C120 705 260 820 400 780 S640 700 820 805 S1090 715 1260 808 S1460 720 1530 788 L1530 1000 Z" fill="${shade}"/>`;
  const mts=`<path d="M-60 760 ${[...Array(8)].map((_,i)=>{let x=i*210, peak=300+petRand(seed+i*17)*190, dip=520+petRand(seed+i*23)*90; return `L${x} ${dip.toFixed(0)} L${x+110} ${peak.toFixed(0)} L${x+220} ${(dip+28).toFixed(0)}`;}).join(' ')} L1600 760 L1600 1000 L-60 1000 Z" fill="${petAlpha('#ffffff',.28)}" opacity="0.6"/>`;
  const dunes=`<path d="M-70 1000 L-70 690 Q140 610 320 690 T700 680 T1080 670 T1530 710 L1530 1000 Z" fill="${petAlpha(land,.94)}"/><path d="M-70 1000 L-70 790 Q180 730 340 800 T710 790 T1120 782 T1530 820 L1530 1000 Z" fill="${shade}"/>`;
  const river=`<path d="M980 1000 C860 860 740 760 640 650 C560 560 430 520 280 500 L220 520 C380 560 540 650 640 760 C740 870 870 960 1030 1000 Z" fill="${petAlpha('#d5f7ff',.55)}"/>`;
  const pool=`<ellipse cx="720" cy="835" rx="460" ry="120" fill="${petAlpha('#c8f4ff',.33)}"/>`;
  const coast=`<path d="M-60 1000 L-60 650 C220 610 330 720 510 690 S770 620 930 700 S1180 620 1350 700 S1470 680 1530 650 L1530 1000 Z" fill="${petAlpha('#90e0eb',.58)}"/><path d="M-60 1000 L-60 760 C180 735 330 790 500 770 S760 725 940 780 S1190 725 1350 785 S1480 760 1530 740 L1530 1000 Z" fill="${shade}"/>`;
  const ice=`<path d="M-70 1000 L-70 680 C130 610 270 720 420 670 S700 600 900 690 S1180 605 1340 690 S1470 630 1530 680 L1530 1000 Z" fill="${petAlpha('#edf8ff',.78)}"/><path d="M-70 1000 L-70 790 C150 730 300 828 450 790 S720 720 920 810 S1200 730 1360 815 S1480 755 1530 790 L1530 1000 Z" fill="${petAlpha('#8fbad8',.92)}"/>`;
  const undersea=`<rect y="610" width="1440" height="350" fill="${petAlpha('#72d7df',.18)}"/><path d="M-80 1000 L-80 720 C180 690 310 770 500 740 S760 700 930 760 S1180 690 1360 750 S1490 710 1530 730 L1530 1000 Z" fill="${petAlpha('#5ab7c3',.42)}"/><path d="M-80 1000 L-80 820 C180 790 310 850 500 830 S760 790 930 850 S1180 790 1360 845 S1490 810 1530 830 L1530 1000 Z" fill="${shade}"/>`;
  const skyisles=`<g opacity="0.9"><path d="M145 610 C200 560 320 560 370 610 L350 670 C320 690 220 690 160 670 Z" fill="${shade}"/><path d="M1030 590 C1090 540 1220 540 1280 592 L1255 662 C1200 688 1115 690 1050 665 Z" fill="${shade}"/><path d="M650 500 C715 455 820 455 890 506 L865 575 C810 598 730 600 670 576 Z" fill="${shade}"/></g>`;
  const cliffs=`<path d="M-40 1000 L-40 520 L170 520 L170 1000 Z" fill="${shade}" opacity="0.55"/><path d="M1280 1000 L1280 550 L1530 550 L1530 1000 Z" fill="${shade}" opacity="0.55"/>`;
  const swamps=`${hill1}${hill2}<ellipse cx="760" cy="855" rx="420" ry="100" fill="${petAlpha('#b4ead0',.22)}"/>`;
  const prairie=`${hill1}${hill2}`;
  const table={meadow:hill1+hill2,hills:mts+hill1+hill2,forest:mts+hill1+hill2,jungle:mts+hill1+hill2,mountains:mts+hill1+hill2,desert:dunes,river:mts+hill1+hill2+river,watergarden:hill1+hill2+pool,coast:coast,cliffs:mts+coast+cliffs,ice:mts+ice,undersea:undersea,crystal:mts+hill1+hill2,sky:mts+skyisles+hill2,savanna:mts+hill1+hill2,palacegarden:mts+hill1+hill2,ruins:mts+hill1+hill2,clockwork:mts+hill1+hill2,volcanic:mts+hill1+hill2,swamp:swamps,celestial:mts+hill1+hill2,cosmic:mts+coast+hill2,prairie:prairie,garden:hill1+hill2};
  return table[scene]||hill1+hill2;
}
function landmarks(kind,p,seed){
  const A=p.accent, S=p.special, shade=p.shade;
  const arch=(x,y,w,h,o=.5)=>`<g opacity="${o}"><path d="M${x} ${y+h} L${x} ${y+50} Q${x+w/2} ${y} ${x+w} ${y+50} L${x+w} ${y+h}" fill="none" stroke="${petAlpha('#fff8ef',.55)}" stroke-width="8"/><path d="M${x+20} ${y+h} L${x+20} ${y+88}" stroke="${petAlpha('#fff8ef',.42)}" stroke-width="10"/><path d="M${x+w-20} ${y+h} L${x+w-20} ${y+88}" stroke="${petAlpha('#fff8ef',.42)}" stroke-width="10"/></g>`;
  const waterfall=(x,y,h,w=56)=>`<g opacity="0.85"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${petAlpha('#d5f8ff',.46)}" rx="18"/><rect x="${x+12}" y="${y}" width="${Math.max(12,w-24)}" height="${h}" fill="${petAlpha('#ffffff',.18)}" rx="12"/></g>`;
  const cottage=`<g><rect x="1030" y="540" width="170" height="110" rx="8" fill="${petAlpha('#d7b38a',.8)}"/><path d="M1010 550 L1115 470 L1220 550 Z" fill="${petAlpha('#7e4d35',.85)}"/><rect x="1095" y="585" width="38" height="65" rx="4" fill="${petAlpha('#6e4629',.8)}"/><rect x="1055" y="575" width="32" height="24" rx="4" fill="${petAlpha('#fff1b5',.75)}"/><rect x="1150" y="575" width="32" height="24" rx="4" fill="${petAlpha('#fff1b5',.75)}"/></g>`;
  const gardenhouse=`<g><rect x="1015" y="530" width="190" height="120" rx="10" fill="${petAlpha('#f0dfc9',.75)}" stroke="${petAlpha('#ffffff',.32)}" stroke-width="4"/><path d="M995 540 L1110 455 L1225 540 Z" fill="${petAlpha('#c98f6d',.8)}"/></g>`;
  const burrow=`<g><ellipse cx="1080" cy="660" rx="90" ry="42" fill="${petAlpha('#7f5a3f',.75)}"/><ellipse cx="1080" cy="660" rx="58" ry="28" fill="${petAlpha('#1e1915',.45)}"/></g>`;
  const dock=`<g><path d="M950 705 L1220 705 L1350 780 L1080 780 Z" fill="${petAlpha('#8b6a4b',.7)}"/><path d="M1080 780 L1220 780 L1220 820 L1080 820 Z" fill="${petAlpha('#5b4634',.72)}"/></g>`;
  const bridge=`<g><path d="M200 620 C320 560 460 560 580 620" fill="none" stroke="${petAlpha('#f2e6d5',.46)}" stroke-width="10"/><path d="M210 620 L210 660 M260 600 L260 650 M310 585 L310 640 M360 578 L360 635 M410 580 L410 638 M460 592 L460 648 M510 608 L510 658 M560 620 L560 666" stroke="${petAlpha('#f2e6d5',.38)}" stroke-width="6"/></g>`;
  const pagoda=`<g><rect x="1040" y="525" width="150" height="125" rx="8" fill="${petAlpha('#ddeccf',.55)}"/><path d="M1020 550 L1115 500 L1210 550 Z" fill="${petAlpha('#688d55',.8)}"/><path d="M1030 510 L1115 465 L1200 510 Z" fill="${petAlpha('#7ba164',.76)}"/></g>`;
  const lighthouse=`<g><rect x="1130" y="470" width="40" height="170" rx="12" fill="${petAlpha('#f4f5f7',.72)}"/><rect x="1120" y="440" width="60" height="40" rx="10" fill="${petAlpha('#fff1ba',.72)}"/></g>`;
  const tower=`<g><rect x="1070" y="430" width="90" height="210" rx="10" fill="${petAlpha('#d4caff',.38)}" stroke="${petAlpha('#ffffff',.22)}" stroke-width="4"/><path d="M1050 450 L1115 380 L1180 450 Z" fill="${petAlpha('#a18fe6',.72)}"/></g>`;
  const shrine=`<g><path d="M1040 560 L1115 515 L1190 560" fill="none" stroke="${petAlpha('#fff8ee',.52)}" stroke-width="8"/><rect x="1070" y="560" width="90" height="85" rx="8" fill="${petAlpha('#f8e6ea',.45)}"/></g>`;
  const seaarches=`<g>${arch(980,380,240,240,.42)}${arch(160,410,180,200,.35)}</g>`;
  const icebergs=`<g><path d="M230 660 L320 520 L410 660 Z" fill="${petAlpha('#f3fbff',.55)}"/><path d="M1080 640 L1170 490 L1260 640 Z" fill="${petAlpha('#f3fbff',.55)}"/></g>`;
  const ruins=`<g>${arch(1120,390,170,210,.35)}${arch(160,410,180,220,.26)}</g>`;
  const cave=`<g><ellipse cx="1085" cy="650" rx="120" ry="80" fill="${petAlpha('#201b2d',.36)}"/><g opacity="0.7">${[...Array(7)].map((_,i)=>{let x=980+i*35; let h=60+((i*13)%50); return `<polygon points="${x},690 ${x+14},${690-h} ${x+28},690" fill="${petAlpha(S,.34)}"/>`;}).join('')}</g></g>`;
  const oasis=`<g><ellipse cx="1090" cy="700" rx="150" ry="54" fill="${petAlpha('#7de4e5',.5)}"/><path d="M980 650 C965 610 955 565 965 500" stroke="${petAlpha('#694925',.62)}" stroke-width="10" fill="none"/><path d="M965 515 C930 490 905 480 875 490 M970 535 C930 520 900 520 880 542" stroke="${petAlpha('#85c26d',.7)}" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
  const acacia=`<g><rect x="1085" y="520" width="12" height="120" rx="6" fill="${petAlpha('#704d2e',.7)}"/><ellipse cx="1090" cy="500" rx="120" ry="44" fill="${petAlpha('#8db45b',.75)}"/></g>`;
  const boardwalk=`<g><path d="M1110 1000 C1020 890 980 820 1000 730" stroke="${petAlpha('#b3906d',.55)}" stroke-width="46" fill="none" stroke-linecap="round"/></g>`;
  const waterfallGate=`<g>${waterfall(1040,470,220,60)}${waterfall(1160,500,190,44)}${arch(980,360,270,240,.28)}</g>`;
  const tropicalFalls=`<g>${waterfall(1120,460,230,70)}${arch(120,390,180,200,.22)}</g>`;
  const glacier=`<g>${arch(1050,370,210,260,.25)}${waterfall(1140,500,180,42)}</g>`;
  const moongate=`<g><circle cx="1100" cy="570" r="92" fill="none" stroke="${petAlpha('#fff7e8',.38)}" stroke-width="16"/><path d="M1070 660 L1130 660" stroke="${petAlpha('#fff7e8',.3)}" stroke-width="8"/></g>`;
  const suntemple=`<g>${arch(1010,320,280,280,.36)}<rect x="1080" y="470" width="140" height="120" fill="${petAlpha('#fff2d3',.22)}"/></g>`;
  const monoliths=`<g>${[0,1,2].map(i=>`<rect x="${960+i*80}" y="${500-i*20}" width="46" height="${150+i*25}" rx="10" fill="${petAlpha('#d6dddf',.3)}"/>`).join('')}</g>`;
  const lavafalls=`<g><path d="M1180 490 C1170 560 1210 620 1190 720" stroke="${petAlpha('#ff6f4d',.52)}" stroke-width="28" fill="none" stroke-linecap="round"/></g>`;
  const moonpool=`<g><ellipse cx="1100" cy="720" rx="180" ry="58" fill="${petAlpha('#ccf7ff',.45)}"/>${arch(1010,400,180,210,.22)}</g>`;
  const greattree=`<g><path d="M1110 690 C1100 550 1120 460 1100 360" stroke="${petAlpha('#795133',.7)}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M1100 360 C1000 250 940 230 850 230 M1100 360 C1200 250 1280 240 1360 265" stroke="${petAlpha('#795133',.58)}" stroke-width="20" fill="none" stroke-linecap="round"/><ellipse cx="1100" cy="320" rx="230" ry="120" fill="${petAlpha('#9ed47f',.54)}"/></g>`;
  const spires=`<g>${[0,1,2,3].map(i=>{let x=920+i*80,h=120+(i%2)*80; return `<polygon points="${x},690 ${x+24},${690-h} ${x+48},690" fill="${petAlpha(S,.38)}"/>`;}).join('')}</g>`;
  const volcano=`<g><path d="M1040 700 L1140 430 L1240 700 Z" fill="${petAlpha('#38202a',.56)}"/><path d="M1140 430 L1175 515 L1105 515 Z" fill="${petAlpha('#ff8d60',.4)}"/></g>`;
  const gears=`<g opacity="0.46"><circle cx="1110" cy="540" r="74" fill="none" stroke="${petAlpha('#ffd27e',.45)}" stroke-width="18"/><circle cx="1235" cy="450" r="50" fill="none" stroke="${petAlpha('#ffe1ab',.32)}" stroke-width="14"/><path d="M1020 640 L1300 640" stroke="${petAlpha('#ffd89e',.24)}" stroke-width="8"/></g>`;
  const totems=`<g>${[980,1090,1200].map((x,i)=>`<rect x="${x}" y="${530-i*20}" width="34" height="${130+i*24}" rx="8" fill="${petAlpha('#d9c0a0',.34)}"/>`).join('')}</g>`;
  const reefcavern=`<g>${cave}${[980,1060,1140,1220].map((x,i)=>`<path d="M${x} 715 C${x-10} 680 ${x+5} 645 ${x-8} ${595-i*10} M${x} 690 C${x+20} 660 ${x+8} 625 ${x+18} ${585-i*8}" fill="none" stroke="${petAlpha('#ffa57b',.38)}" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>`;
  const palace=`<g>${arch(980,330,280,280,.42)}<rect x="1040" y="500" width="160" height="120" fill="${petAlpha('#fff8ee',.22)}"/></g>`;
  const fortress=`<g><rect x="1000" y="500" width="250" height="145" rx="10" fill="${petAlpha('#463339',.45)}"/><rect x="1035" y="460" width="54" height="60" rx="8" fill="${petAlpha('#463339',.5)}"/><rect x="1161" y="460" width="54" height="60" rx="8" fill="${petAlpha('#463339',.5)}"/></g>`;
  const timetemple=`<g>${arch(950,320,340,310,.34)}${gears}<circle cx="1110" cy="490" r="80" fill="none" stroke="${petAlpha('#fff0db',.3)}" stroke-width="10"/></g>`;
  const skyisles = ()=>`<g><path d="M1010 520 C1080 470 1190 470 1260 525 L1230 600 C1180 625 1085 628 1038 600 Z" fill="${petAlpha(shade,.7)}"/><path d="M180 620 C240 580 330 580 390 620 L370 680 C320 700 260 700 205 680 Z" fill="${petAlpha(shade,.62)}"/></g>`;
  const floatingtemples=skyisles()+arch(970,300,230,210,.28)+arch(180,360,160,180,.22);
  const coralpalace=`<g>${arch(980,360,250,230,.26)}${[980,1200].map(x=>`<path d="M${x} 720 C${x-12} 680 ${x+4} 640 ${x-10} 590 M${x+15} 720 C${x+30} 680 ${x+20} 640 ${x+32} 595" fill="none" stroke="${petAlpha('#ffb898',.38)}" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>`;
  const underwaterPalace=`<g>${coralpalace}<path d="M1025 700 C1010 650 1000 610 1020 560" stroke="${petAlpha('#ffd7b5',.3)}" stroke-width="9" fill="none"/></g>`;
  const moonarches=`<g>${arch(1020,350,210,220,.34)}${arch(170,390,180,200,.2)}</g>`;
  const nebulawhirlpool=`<g><ellipse cx="1120" cy="680" rx="200" ry="64" fill="none" stroke="${petAlpha('#a4bbff',.32)}" stroke-width="16"/><ellipse cx="1120" cy="680" rx="120" ry="36" fill="none" stroke="${petAlpha('#ffffff',.2)}" stroke-width="8"/></g>`;
  const blackhole=`<g><circle cx="1110" cy="190" r="70" fill="${petAlpha('#05050a',.88)}"/><ellipse cx="1110" cy="190" rx="170" ry="40" fill="none" stroke="${petAlpha('#b96cff',.46)}" stroke-width="22" transform="rotate(-12 1110 190)"/><ellipse cx="1110" cy="190" rx="250" ry="62" fill="none" stroke="${petAlpha('#7bafff',.22)}" stroke-width="12" transform="rotate(-12 1110 190)"/></g>`;
  const worldtree=`<g><path d="M1120 760 C1110 590 1140 470 1120 290" stroke="${petAlpha('#8e6d47',.72)}" stroke-width="48" fill="none" stroke-linecap="round"/><path d="M1120 360 C980 210 850 185 700 210 M1120 360 C1270 205 1370 210 1480 250 M1120 430 C980 325 850 315 750 335" stroke="${petAlpha('#8e6d47',.56)}" stroke-width="26" fill="none" stroke-linecap="round"/><ellipse cx="1130" cy="285" rx="360" ry="140" fill="${petAlpha('#a8dc8f',.55)}"/>${waterfall(1230,470,210,48)}${waterfall(1350,500,180,42)}</g>`;
  const moongateGarden=`<g>${moongate}${waterfall(1220,520,170,38)}</g>`;
  const entries={
    cottage,cottageValley:cottage,gardenhouse,burrow,waterfall:waterfallGate,bridge,pagoda,dock,arches:seaarches,icebergs,oasis,acacia,boardwalk,lanterns:bridge+`<g>${[240,320,400].map((x,i)=>`<circle cx="${x}" cy="${560-i*15}" r="14" fill="${petAlpha('#ffd888',.6)}"/>`).join('')}</g>`,barn:`<g>${cottage}<rect x="960" y="560" width="70" height="90" fill="${petAlpha('#bc5745',.65)}"/></g>`,gazebo:arch(1000,400,230,220,.36),ruins,seaarches,glacier,moongate:moongate,suntemple,monoliths,lavafalls,moonpool,greattree,spires,volcano,teaterrace:`<g>${arch(1030,430,180,180,.28)}<path d="M930 1000 C980 900 1040 840 1120 790" stroke="${petAlpha('#efe6d4',.4)}" stroke-width="28" fill="none" stroke-linecap="round"/></g>`,crystalruins:ruins+spires,lanternreef:reefcavern+`<g>${[980,1080,1180].map(x=>`<circle cx="${x}" cy="${600+(x%2?25:0)}" r="16" fill="${petAlpha('#ffd36e',.58)}"/>`).join('')}</g>`,gears,totems,reefthrone:reefcavern+arch(1040,410,150,170,.18),ghostruins:ruins+`<ellipse cx="1120" cy="610" rx="230" ry="90" fill="${petAlpha('#e2fff2',.14)}"/>`,glasshouse:`<g><rect x="1010" y="480" width="220" height="150" rx="12" fill="${petAlpha('#fff7f8',.12)}" stroke="${petAlpha('#ffffff',.28)}" stroke-width="4"/><path d="M1010 560 L1230 560" stroke="${petAlpha('#ffffff',.2)}" stroke-width="4"/></g>`,fountaincourt:`<g>${arch(995,370,250,220,.22)}<ellipse cx="1110" cy="705" rx="90" ry="26" fill="${petAlpha('#d2fbff',.5)}"/></g>`,icepalace:palace,winterpalace:palace,forge:fortress+lavafalls,wall:`<g><rect x="960" y="520" width="300" height="120" fill="${petAlpha('#50403f',.45)}"/><rect x="990" y="485" width="40" height="40" fill="${petAlpha('#50403f',.5)}"/><rect x="1185" y="485" width="40" height="40" fill="${petAlpha('#50403f',.5)}"/></g>`,diamondcavern:cave+spires,moonarches,solarpalace:palace+suntemple,nebulawhirlpool:`<g><ellipse cx="1120" cy="680" rx="200" ry="64" fill="none" stroke="${petAlpha('#a4bbff',.32)}" stroke-width="16"/><ellipse cx="1120" cy="680" rx="120" ry="36" fill="none" stroke="${petAlpha('#ffffff',.2)}" stroke-width="8"/></g>`,cosmicarches:moonarches+cosmicSwirls(p,seed),sentinelgarden:moongateGarden,stormpalace:palace+`<path d="M1020 240 L1080 350 L1048 350 L1095 450 L1062 450 L1128 560" fill="none" stroke="${petAlpha('#d7eaff',.3)}" stroke-width="10"/>`,cosmicsea:nebulawhirlpool+moonarches,heavenpalace:palace+arch(120,370,200,220,.18),eclipsecitadel:blackhole+fortress,blackhole,timetemple,worldtree,seraphlagoon:underwaterPalace,aurorapalace:palace+moonarches,empyreantemple:palace+arch(120,390,180,210,.16),spiralgrotto:cave+`<path d="M1080 640 C1160 580 1210 600 1240 640 C1270 680 1250 725 1215 748 C1160 785 1080 765 1050 705 C1020 650 1040 590 1100 550" fill="none" stroke="${petAlpha('#e7c8ff',.42)}" stroke-width="16"/>`,moonwaterfalls:moongateGarden+arch(120,390,180,200,.18),floatingisles:skyisles()+arch(970,330,210,200,.26),skybridge:skyisles()+bridge,stormshrine:arch(1040,410,180,190,.26),abyssarch:arch(1020,360,220,250,.2),goldenspire:arch(1050,320,170,250,.34)+`<polygon points="1135,320 1160,250 1185,320" fill="${petAlpha('#ffe28a',.55)}"/>`,throne:`<g>${fortress}<rect x="1080" y="560" width="70" height="80" fill="${petAlpha('#cf8a5a',.34)}"/></g>`,citadel:palace,torii:`<g><path d="M1020 470 L1210 470" stroke="${petAlpha('#d8644e',.62)}" stroke-width="18"/><path d="M1050 470 L1050 645 M1180 470 L1180 645" stroke="${petAlpha('#d8644e',.55)}" stroke-width="14"/><path d="M1000 520 L1230 520" stroke="${petAlpha('#d8644e',.45)}" stroke-width="10"/></g>`,marblecourt:palace,miragepalace:palace+`<ellipse cx="1110" cy="420" rx="300" ry="130" fill="${petAlpha('#ffffff',.12)}"/>`,goldentemple:palace+suntemple,sunpalace:palace+spires,mountaintemple:arch(980,330,280,260,.32),mountaintemple2:palace,reefcrown:reefcavern,mushrooms:'',springs:moonpool,stonecircle:arch(980,430,240,180,.22),vines:'',treebridges:bridge,moonarch:moongate,waterfalls:waterfallGate,starlagoon:moonpool,fortress,coralpalace,forestgate:arch(980,400,220,200,.22),seaquest:reefcavern};
  return entries[kind]||'';
}
function frameDecor(frame,p,seed){
  const A=p.accent,S=p.special;
  const flowers=()=>`${[80,180,1280,1360].map((x,i)=>`<g><circle cx="${x}" cy="${840+i%2*70}" r="18" fill="${petAlpha('#fff7ef',.9)}"/><circle cx="${x-22}" cy="${840+i%2*70}" r="12" fill="${petAlpha('#ffd7ef',.75)}"/><circle cx="${x+22}" cy="${840+i%2*70}" r="12" fill="${petAlpha('#ffd7ef',.75)}"/></g>`).join('')}`;
  const wisteria=()=>`${[60,160,1260,1370].map(x=>`<path d="M${x} 0 C${x+10} 90 ${x+16} 120 ${x+18} 170" stroke="${petAlpha('#7d976a',.45)}" stroke-width="4" fill="none"/><ellipse cx="${x+18}" cy="150" rx="18" ry="44" fill="${petAlpha('#d7b4ff',.35)}"/>`).join('')}`;
  const vines=()=>`${[0,1320].map((x,i)=>`<path d="M${x+40} 0 C${x+55} 80 ${x+(i?20:70)} 160 ${x+90} 250" stroke="${petAlpha('#6ca06f',.52)}" stroke-width="8" fill="none"/>`).join('')}`;
  const leaves=()=>`${[120,210,1260,1340].map((x,i)=>`<ellipse cx="${x}" cy="${120+i*35}" rx="16" ry="34" fill="${petAlpha('#ffb16b',.38)}" transform="rotate(${i*12} ${x} ${120+i*35})"/>`).join('')}`;
  const palms=()=>`${[70,1290].map(x=>`<path d="M${x} 920 C${x+20} 820 ${x+10} 730 ${x+40} 660" stroke="${petAlpha('#86623c',.5)}" stroke-width="10" fill="none"/><path d="M${x+40} 660 C${x-15} 625 ${x-35} 615 ${x-70} 625 M${x+40} 660 C${x+80} 620 ${x+100} 610 ${x+130} 620" stroke="${petAlpha('#98cf74',.55)}" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}`;
  const reeds=()=>`${[40,80,120,1280,1320,1360].map(x=>`<path d="M${x} 960 C${x+8} 900 ${x+14} 830 ${x+10} 770" stroke="${petAlpha('#7fb59e',.38)}" stroke-width="6" fill="none"/>`).join('')}`;
  const bamboo=()=>`${[70,130,1230,1290,1350].map((x,i)=>`<rect x="${x}" y="${100+i*20}" width="18" height="${700-i*20}" rx="8" fill="${petAlpha('#8bc274',.26)}"/>`).join('')}`;
  const icecrystals=()=>`${[80,160,1280,1360].map((x,i)=>`<polygon points="${x},900 ${x+18},840 ${x+36},900" fill="${petAlpha('#dff7ff',.5)}"/><polygon points="${x+20},875 ${x+34},828 ${x+48},875" fill="${petAlpha('#ffffff',.4)}"/>`).join('')}`;
  const shells=()=>`${[100,180,1250,1330].map((x,i)=>`<path d="M${x} 920 q24 -34 48 0 q-24 18 -48 0" fill="${petAlpha('#ffd5c9',.4)}"/>`).join('')}`;
  const tropical=()=>`${[100,1320].map((x,i)=>`<ellipse cx="${x}" cy="${870-i*50}" rx="34" ry="90" fill="${petAlpha('#77c88d',.32)}" transform="rotate(${i?16:-16} ${x} ${870-i*50})"/>`).join('')}`;
  const mushrooms=()=>`${[120,210,1240,1330].map((x,i)=>`<rect x="${x}" y="${890+i*10}" width="8" height="32" rx="4" fill="${petAlpha('#e9d8c2',.5)}"/><ellipse cx="${x+4}" cy="${890+i*10}" rx="22" ry="14" fill="${petAlpha('#ff8f71',.4)}"/>`).join('')}`;
  const lanterns=()=>`${[140,1250].map((x,i)=>`<path d="M${x} 200 L${x} 320" stroke="${petAlpha('#bfa17b',.55)}" stroke-width="4"/><rect x="${x-18}" y="320" width="36" height="48" rx="10" fill="${petAlpha('#ffd27a',.4)}" stroke="${petAlpha('#fff2c2',.5)}" stroke-width="3"/>`).join('')}`;
  const gears=()=>`${[160,1290].map((x,i)=>`<circle cx="${x}" cy="${180+i*60}" r="56" fill="none" stroke="${petAlpha('#ffd892',.28)}" stroke-width="14"/>`).join('')}`;
  const lightning=()=>`${[110,1270].map((x,i)=>`<polygon points="${x},80 ${x+20},88 ${x+2},140 ${x+30},146 ${x-10},220 ${x+4},162 ${x-16},156" fill="${petAlpha('#d4edff',.36)}"/>`).join('')}`;
  const starsF=()=>stars('#fff8ef',seed+400,24);
  const mist=()=>`<rect y="610" width="1440" height="220" fill="${petAlpha('#ffffff',.12)}"/>`;
  const map={flowers,wisteria,vines,leaves,palms,reeds,bamboo,icecrystals,shells,tropical,mushrooms,lanterns,gears,lightning,stars:starsF,embers:()=>`${[90,150,1280,1340].map(x=>`<circle cx="${x}" cy="${860+(x%2?40:0)}" r="6" fill="${petAlpha('#ff9a63',.42)}"/>`).join('')}`,orchids:flowers,grasses:reeds,wings:starsF,clouds:clouds(seed+800,.16,3),coral:()=>`${[80,140,1290,1350].map((x,i)=>`<path d="M${x} 930 C${x-12} 895 ${x+6} 860 ${x-8} 815 M${x+15} 930 C${x+25} 892 ${x+12} 860 ${x+24} 820" fill="none" stroke="${petAlpha('#ffb09b',.36)}" stroke-width="8" stroke-linecap="round"/>`).join('')}`};
  const deco = map[frame];
  return ((typeof deco==='function')?deco():(deco||'')) + (['mist','moon','storm','cosmic','aurora'].includes(p.mood)?mist():'');
}
function extraAtmosphere(p,seed){
  let out='';
  if(['moon','cosmic','aurora','eclipse'].includes(p.mood)) out+=stars('#fff6ed',seed+200,46);
  if(['sun','sunset','dawn','spring'].includes(p.mood)) out+=clouds(seed+300,.12,4);
  if(p.mood==='storm') out+=clouds(seed+320,.18,6);
  if(p.mood==='aurora') out+=aurora(p,seed+500)+stars('#fff8f0',seed+540,34);
  if(['cosmic','eclipse'].includes(p.mood)) out+=cosmicSwirls(p,seed+610);
  return out;
}
function buildPetBackground(pet){
  const seed=petHash(pet.id+'|'+pet.name), preset=presetForPet(pet);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 960" preserveAspectRatio="xMidYMid slice">${skyLayer(preset,seed)}${sunMoon(preset,seed)}${extraAtmosphere(preset,seed)}${terrain(preset.scene,preset,seed)}${landmarks(preset.landmark,preset,seed)}${frameDecor(preset.frame,preset,seed)}<rect width="1440" height="960" fill="${petAlpha('#09111d',.12)}"/></svg>`;
  return {name:buildBackgroundName(pet,preset),svg};
}
const RecallPetBackgrounds = Object.fromEntries(RecallPetCatalog.map(p=>[p.id,buildPetBackground(p)]));
function petBackgroundURL(id){ const b=RecallPetBackgrounds[id]; return b?`url("data:image/svg+xml,${encodeURIComponent(b.svg)}")`:''; }
