/* New targeted exercises. Stable IDs, no replacement of previous exercises. */
(function(){
 const C=RecallContent.cards, rows=[
 ['Contractions','à la','A1','Je téléphone ___ directrice. (à + la)','à la','La stays separate after à.','I am calling the director.'],
 ['Contractions','à l’','A1','Nous nous retrouvons ___ entrée du musée. (à + l’)','à l’','L’ stays separate after à; no space before the vowel.','We are meeting at the museum entrance.'],
 ['Contractions','au','A1','Elle donne le dossier ___ directeur. (à + le)','au','À + le becomes au.','She gives the file to the director.'],
 ['Contractions','aux','A1','Le guide répond ___ touristes. (à + les)','aux','À + les becomes aux.','The guide answers the tourists.'],
 ['Contractions','de la','A1','La porte ___ mairie est ouverte. (de + la)','de la','De + la remains de la.','The door of the town hall is open.'],
 ['Contractions','de l’','A1','Le directeur sort ___ immeuble. (de + l’)','de l’','De + l’ remains de l’; do not insert a space after the apostrophe.','The director comes out of the building.'],
 ['Contractions','du','A1','Le clavier ___ bureau est cassé. (de + le)','du','De + le becomes du.','The office keyboard is broken.'],
 ['Contractions','des','A1','Le bruit ___ travaux nous dérange. (de + les)','des','De + les becomes des.','The noise from the construction work bothers us.'],
 ['Prepositions','depuis','A2','Elle habite ici ___ trois ans et y habite toujours. (for, still ongoing)','depuis','Depuis marks a duration or starting point that continues to the reference time.','She has lived here for three years and still lives here.'],
 ['Prepositions','pendant','A2','Il a travaillé ___ deux heures, puis il est parti. (for, completed duration)','pendant','Pendant expresses a bounded duration; here the activity has finished.','He worked for two hours and then left.'],
 ['Prepositions','il y a','A2','Il est parti ___ trois jours. (three days ago)','il y a','Il y a + duration places an event that far in the past.','He left three days ago.'],
 ['Prepositions','dans','A2','Le train part ___ dix minutes. (ten minutes from now)','dans','Dans + duration expresses how far in the future an event occurs.','The train leaves in ten minutes.'],
 ['Possessives','mon','A1','___ amie arrive. (my female friend)','mon','Use mon before a feminine singular noun beginning with a vowel or silent h.','My friend is arriving.'],
 ['Possessives','son','A1','Elle cherche ___ écharpe. (her scarf)','son','Use son rather than sa before a feminine noun beginning with a vowel.','She is looking for her scarf.'],
 ['Demonstratives','cet','A1','___ immeuble est neuf. (this building)','cet','Cet is the masculine singular demonstrative before a vowel or silent h.','This building is new.'],
 ['Demonstratives','cette','A1','___ affiche est jolie. (this poster)','cette','Cette is feminine singular even before a vowel.','This poster is pretty.']
 ];
 const keys=new Set(C.filter(c=>c.mode==='grammar').map(c=>c.q));
 for(const [group,form,level,raw,answer,explanation,hint] of rows){let q=raw;if(answer.endsWith('’'))q=q.replace('___ ','___');if(keys.has(q))continue;const previous=C.find(c=>c.mode==='grammar'&&c.group===group&&c.form.replace(/'/g,'’')===form);const actualForm=previous?.form||form;const concept=previous?.concept||`${group} / ${form}`;C.push({id:'r13-grammar-'+RecallContent.hash(group+'|'+q),mode:'grammar',group,form:actualForm,level,q,clean:q,answers:form==='pendant'?[answer,'durant']:[answer],reverse:false,verb:'',type:group,example:'',notes:'',hint,explanation,concept,introduced:13});keys.add(q)}
})();
