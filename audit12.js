/* Selected corrections to inherited 1.1 content, preserving IDs. This is not an exhaustive linguistic audit. */
(()=>{
const gloss={reposer:'put down again / rest',réveiller:'wake someone up',coucher:'put to bed / lay down',habiller:'dress someone',promener:'take for a walk',dépêcher:'dispatch / send off',amuser:'amuse / entertain',tromper:'deceive / mislead / cheat',voler:'fly / steal',manquer:'miss / lack / be missing',savoir:'know / know how',connaître:'know / be familiar with',devoir:'must / have to / owe',pouvoir:'can / be able to',vouloir:'want / wish',parler:'speak / talk',aimer:'like / love',chercher:'look for / search for / seek',regarder:'watch / look at',écouter:'listen to / listen',demander:'ask / request',faire:'do / make',dire:'say / tell',prendre:'take / catch',mettre:'put / place',passer:'pass / spend / go by',porter:'carry / wear',réussir:'succeed / manage to',commencer:'begin / start',terminer:'finish / end / complete',finir:'finish / end',habiter:'live / reside',rentrer:'return home / go back inside',attendre:'wait / wait for / expect',entendre:'hear / understand',recevoir:'receive / get',croire:'believe / think',répondre:'answer / reply / respond',utiliser:'use / utilize / utilise',laisser:'leave / let / allow',gagner:'win / earn / gain',perdre:'lose',rendre:'return / give back / render',louer:'rent / hire / praise',profiter:'benefit / take advantage',réfléchir:'think / reflect / ponder',défendre:'defend / protect / forbid',prétendre:'claim / assert',saisir:'seize / grasp / understand',subir:'undergo / endure / suffer',fournir:'provide / supply',avertir:'warn / notify',sourire:'smile',acheter:'buy / purchase',payer:'pay',essayer:'try / attempt',choisir:'choose / select',aider:'help / assist',apporter:'bring',emporter:'take away / carry away',retirer:'remove / withdraw',supprimer:'delete / remove / eliminate',changer:'change / alter',corriger:'correct / fix',protéger:'protect / safeguard',ranger:'tidy / put away',annoncer:'announce',prononcer:'pronounce / utter',effacer:'erase / wipe off',monter:'go up / climb / rise',descendre:'go down / descend / get off',sortir:'go out / take out',partir:'leave / depart',arriver:'arrive / happen',tomber:'fall',rester:'stay / remain',tourner:'turn / film',marcher:'walk / work / function',rouler:'roll / drive',réparer:'repair / fix',créer:'create / make',dîner:'have dinner / dine',déjeuner:'have lunch / eat lunch / have breakfast',remercier:'thank',saluer:'greet / salute',avouer:'admit / confess',casser:'break / smash',préparer:'prepare / get ready',travailler:'work',penser:'think',souhaiter:'wish / hope',"se tromper":'be mistaken / make a mistake',"s’amuser":'have fun / enjoy oneself',"s’habiller":'get dressed / dress oneself',"se dépêcher":'hurry / hurry up',"s’arrêter":'stop / come to a stop',"s’installer":'settle in / get settled'};
for(const [v,en] of Object.entries(gloss)){if(RecallContent.verbs[v])RecallContent.verbs[v].en=en;for(const c of RecallContent.cards)if(c.mode==='verbs'&&c.verb===v)c.meaning=en}
const add=(c,...aa)=>c.answers=[...new Set([...c.answers,...aa])];
for(const c of RecallContent.cards){if(c.mode!=='grammar')continue;let q=c.q;
// Repair English cues without changing IDs, grammatical targets or scores.
q=q.replace(/addresss/g,'addresses').replace(/boxs/g,'boxes').replace(/watchs/g,'watches').replace(/brushs/g,'brushes').replace(/citys/g,'cities').replace(/baby(s)\b/g,'babies').replace(/family(s)\b/g,'families').replace(/avoid to;/g,'avoid doing;').replace(/finish to;/g,'finish doing;').replace(/dream to;/g,'dream of doing;');
if(c.answers.some(a=>/[’']$/.test(a))&&/___ [aeiouéèêàâîôùh]/i.test(q))q=q.replace(/___ (?=[aeiouéèêàâîôùh])/i,'___');
if(c.group==='Object pronouns'&&q.includes('Je regarde la personne à qui je parle.'))q='Je ___ regarde. (I am looking at you; singular informal.)';
if(c.group==='Object pronouns'&&q.includes('Tu regardes la personne qui parle.'))q='Tu ___ regardes. (You are looking at me.)';
if(c.group==='Object pronouns'&&q.includes('Ils regardent notre groupe.'))q='Ils ___ regardent. (They are looking at us.)';
if(c.group==='Object pronouns'&&q.includes('Je regarde votre groupe.'))q='Je ___ regarde. (I am looking at you; plural.)';
if(c.group==='Object pronouns'&&q.includes('J’aime ce film.'))q='J’aime ce film. → Je ___aime. (Replace ce film.)';
if(c.group==='Articles'&&q.includes('Je bois ___ eau'))q='Je bois ___eau. (some water)';
// Clarify forced-form tasks and permit alternatives only where the cue doesn't select a form.
if(c.group==='Connectors'){
 if(c.form==='parce que'&&q.includes('(because)'))add(c,'car','puisque');
 if(c.form==='bien que'&&q.includes('(although (subjunctive))'))add(c,'quoique');
 if(c.form==='pour que'&&q.includes('(so that (subjunctive))'))add(c,'afin que');
 if(c.form==='alors que'&&q.includes('(whereas)'))add(c,'tandis que');
 if(c.form==='quand'&&q.includes('(when)')){q=q.replace('(when)','(when; use quand)');} // spacing/phonological choice refined below
 
 if(c.form==='à condition que'&&!q.includes('use'))add(c,'pourvu que');
 if(c.form==='afin que'&&q.includes('formal'))q=q.replace('(so that; formal)','(so that; use afin)');
}
if(c.group==='Verb-dependent prepositions'&&c.form==='commencer à'){q=q.replace('required preposition','use the usual à construction');}
if(c.group==='Question formation'&&['inversion','est-ce que'].includes(c.form))add(c,...c.answers.map(a=>a.replace(/\s*\?$/,'')));
if(c.group==='Object pronouns'&&c.form==='lui'&&q.includes('à Marie'))c.explanation='Lui replaces à + singular person, regardless of gender.';
if(q!==c.q){c.q=q;c.clean=q;}
}
// Additional forms are reviewed in the reference sheets, not inferred from ambiguous prompts.
})();
