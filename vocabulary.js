/* Recall 1.2 starter curriculum. Original curated translations; levels are approximate. */
const RecallVocabulary=(()=>{
const rows=`
1|bonjour|hello; good morning; good afternoon
1|salut|hi; hello; bye; goodbye
1|merci|thank you; thanks
1|oui|yes
1|non|no
1|pardon|sorry; excuse me; pardon
1|s’il vous plaît|please
1|au revoir|goodbye; bye; see you later
1|bienvenue|welcome
1|aujourd’hui|today
1|demain|tomorrow
1|hier|yesterday
1|maintenant|now; right now
1|ici|here
1|là|there; here
1|très|very; really
1|aussi|also; too; as well
1|avec|with
1|sans|without
1|pour|for; in order to
1|et|and
1|ou|or
1|mais|but
1|parce que|because
1|qui|who; whom
1|où|where
1|quand|when
1|comment|how
1|pourquoi|why
1|combien|how much; how many
1|le jour|day; daylight
1|la nuit|night
1|le matin|morning
1|le soir|evening
1|la semaine|week
1|le mois|month
1|l’année|year
1|la maison|house; home
1|l’école|school
1|la ville|city; town
1|le pays|country
1|la rue|street
1|la porte|door; gate
1|la fenêtre|window
1|la table|table
1|la chaise|chair
1|le lit|bed
1|le livre|book
1|le chien|dog
1|le chat|cat
1|l’eau|water
1|le pain|bread
1|le lait|milk
1|le café|coffee; café; cafe
1|le thé|tea
1|la pomme|apple
1|le fromage|cheese
1|le riz|rice
1|le poisson|fish
1|la viande|meat
1|la mère|mother; mom; mum
1|le père|father; dad
1|la sœur|sister
1|le frère|brother
1|la famille|family
1|l’ami|friend; male friend
1|l’amie|friend; female friend
1|l’enfant|child; kid
1|la femme|woman; wife
1|l’homme|man; human being
1|petit|small; little; short
1|grand|big; large; tall; great
1|bon|good; tasty
1|mauvais|bad; poor
1|nouveau|new
1|vieux|old
1|chaud|hot; warm
1|froid|cold
1|facile|easy; simple
1|difficile|difficult; hard
1|rouge|red
1|bleu|blue
1|vert|green
1|blanc|white
1|noir|black
1|un|one; a; an
1|deux|two
1|trois|three
1|quatre|four
1|cinq|five
1|six|six
1|sept|seven
1|huit|eight
1|neuf|nine; new
1|dix|ten
2|souvent|often; frequently
2|toujours|always; still
2|jamais|never; ever
2|parfois|sometimes; at times
2|déjà|already; before
2|encore|again; still; more; yet
2|bientôt|soon; shortly
2|ensemble|together
2|seul|alone; only; single
2|près|near; close
2|loin|far; far away
2|devant|in front of; before
2|derrière|behind
2|dessus|on top; above; on it
2|dessous|underneath; below; under it
2|entre|between; among
2|chez|at the home of; at someone's place; at the premises of
2|le travail|work; job; labor; labour
2|le bureau|office; desk
2|le magasin|shop; store
2|la gare|station; train station; railway station
2|le train|train
2|la voiture|car; automobile
2|le vélo|bicycle; bike
2|le bus|bus
2|le billet|ticket; banknote; bill; note
2|le voyage|trip; journey; travel
2|la plage|beach
2|la mer|sea
2|la montagne|mountain
2|le jardin|garden; yard
2|le parc|park
2|la cuisine|kitchen; cooking; cuisine
2|la chambre|room; bedroom; chamber
2|le repas|meal
2|le déjeuner|lunch; breakfast (Canada)
2|le dîner|dinner; lunch (Canada)
2|le fruit|fruit
2|le légume|vegetable
2|la bouteille|bottle
2|le verre|glass; drinking glass
2|la tasse|cup; mug
2|le vêtement|clothing; garment; item of clothing
2|la chemise|shirt
2|le pantalon|pants; trousers
2|la chaussure|shoe
2|le manteau|coat
2|l’argent|money; silver
2|le prix|price; prize; award
2|la question|question; issue
2|la réponse|answer; reply; response
2|le problème|problem; issue
2|la chose|thing
2|le temps|time; weather
2|la voix|voice
2|le bruit|noise; sound
2|la musique|music
2|la fête|party; celebration; holiday
2|le cadeau|gift; present
2|le médecin|doctor; physician
2|la santé|health
2|la main|hand
2|la tête|head
2|le pied|foot
2|l’œil|eye
2|la bouche|mouth
2|heureux|happy; glad; fortunate
2|triste|sad; unhappy
2|fatigué|tired; weary
2|rapide|fast; quick; rapid
2|lent|slow
2|propre|clean; own
2|sale|dirty; filthy
2|cher|expensive; dear
2|gratuit|free; free of charge
2|possible|possible
2|important|important; significant
2|gentil|kind; nice; sweet
2|joli|pretty; nice; lovely
3|pourtant|however; yet; nevertheless; nonetheless; still
3|ailleurs|elsewhere; somewhere else
3|presque|almost; nearly
3|surtout|especially; above all; mainly
3|enfin|finally; at last; lastly
3|donc|so; therefore; thus; then
3|puis|then; next; afterwards
3|avant|before; previously; ahead
3|après|after; afterwards; afterward
3|depuis|since; for; from
3|pendant|during; for; while
3|malgré|despite; in spite of
3|grâce à|thanks to; owing to
3|à cause de|because of; due to; owing to
3|au lieu de|instead of; in place of
3|le voisin|neighbor; neighbour; male neighbor; male neighbour
3|le rendez-vous|appointment; meeting; date
3|le logement|housing; accommodation; dwelling
3|le quartier|neighborhood; neighbourhood; district; quarter
3|le trajet|journey; trip; route; commute
3|le chemin|path; way; road; route
3|le carrefour|intersection; crossroads; junction
3|le coin|corner; area; wedge
3|la clé|key
3|le sac|bag; sack
3|la valise|suitcase
3|le portefeuille|wallet; portfolio
3|le colis|package; parcel
3|le courrier|mail; post; correspondence
3|le journal|newspaper; journal; diary
3|le message|message
3|le métier|job; profession; trade; occupation
3|le salaire|salary; pay; wage
3|le loyer|rent
3|la facture|bill; invoice
3|la dépense|expense; expenditure
3|la panne|breakdown; outage; failure
3|la blessure|injury; wound
3|la douleur|pain; ache; sorrow
3|la peur|fear; fright
3|la colère|anger; rage
3|la joie|joy; happiness
3|l’espoir|hope
3|le rêve|dream
3|l’avis|opinion; view; notice
3|le conseil|advice; tip; council
3|la chance|luck; chance; opportunity
3|le choix|choice; selection
3|le besoin|need; requirement
3|le souvenir|memory; recollection; souvenir; keepsake
3|la faute|fault; mistake; error
3|l’erreur|error; mistake
3|la différence|difference
3|le résultat|result; outcome
3|l’exemple|example
3|la raison|reason; cause; rationality
3|le goût|taste; flavor; flavour; liking
3|la taille|size; height; waist
3|le poids|weight
3|la forme|shape; form; fitness
3|prêt|ready; prepared
3|fâché|angry; upset; annoyed
3|inquiet|worried; anxious; concerned
3|fier|proud
3|surpris|surprised; astonished
3|sûr|sure; certain; safe; secure
3|utile|useful; helpful
3|bizarre|strange; weird; odd
3|pareil|same; similar; alike
3|différent|different; distinct
4|davantage|more; further; to a greater extent
4|désormais|from now on; henceforth; hereafter
4|auparavant|previously; before; formerly
4|environ|approximately; about; around
4|plutôt|rather; instead; fairly; quite
4|notamment|notably; particularly; especially; in particular
4|également|also; equally; as well
4|heureusement|fortunately; luckily
4|malheureusement|unfortunately; sadly
4|volontiers|gladly; willingly; readily
4|la plupart|most; the majority
4|le reste|rest; remainder
4|la moitié|half
4|la quantité|quantity; amount
4|le nombre|number
4|la foule|crowd; multitude
4|le public|public; audience
4|la réunion|meeting; gathering; reunion
4|le lien|link; bond; connection; tie
4|le rapport|report; relationship; ratio; connection
4|le sujet|subject; topic
4|le débat|debate; discussion
4|le projet|project; plan
4|le but|goal; aim; purpose
4|la méthode|method; approach
4|la règle|rule; ruler
4|le niveau|level; standard
4|le progrès|progress; advancement
4|l’effort|effort; exertion
4|la réussite|success; achievement
4|l’échec|failure; setback
4|le risque|risk; danger
4|le danger|danger; hazard; threat
4|la sécurité|safety; security
4|la liberté|freedom; liberty
4|la paix|peace
4|la guerre|war
4|la loi|law; act
4|le droit|right; law
4|la justice|justice; fairness
4|la preuve|proof; evidence
4|la vérité|truth
4|le mensonge|lie; falsehood
4|la confiance|trust; confidence
4|le respect|respect
4|le soutien|support; backing
4|l’aide|help; aid; assistance
4|la qualité|quality
4|la valeur|value; worth
4|le défaut|fault; flaw; defect; shortcoming
4|l’avantage|advantage; benefit
4|l’inconvénient|disadvantage; drawback; inconvenience
4|la difficulté|difficulty; hardship
4|l’habitude|habit; custom
4|l’expérience|experience; experiment
4|le changement|change; alteration
4|la croissance|growth
4|la baisse|decrease; decline; drop; fall
4|la hausse|increase; rise
4|l’avenir|future
4|le passé|past
4|le présent|present; present tense
4|le comportement|behavior; behaviour; conduct
4|le caractère|character; personality; trait
4|l’attitude|attitude; posture
4|sérieux|serious; earnest
4|curieux|curious; strange; odd
4|capable|capable; able
4|responsable|responsible; accountable
4|nécessaire|necessary; essential
4|suffisant|sufficient; enough; adequate
4|disponible|available; free
4|précis|precise; accurate; specific
4|commun|common; shared; ordinary
4|rare|rare; uncommon; scarce
5|cependant|however; nevertheless; nonetheless
5|néanmoins|nevertheless; nonetheless; however; even so
5|toutefois|however; nevertheless; nonetheless
5|en revanche|on the other hand; by contrast; conversely
5|par contre|on the other hand; however; by contrast
5|en effet|indeed; in fact; actually
5|ainsi|thus; so; in this way
5|d’ailleurs|besides; moreover; incidentally; by the way
5|du moins|at least; at any rate
5|à peine|barely; hardly; scarcely
5|voire|even; or even
5|le moyen|means; method; way
5|la mesure|measure; measurement; extent
5|l’étape|stage; step; leg
5|la démarche|approach; procedure; step; gait
5|le domaine|field; domain; area; estate
5|l’enjeu|issue at stake; stakes; challenge
5|le défi|challenge; dare
5|la tâche|task; duty
5|le délai|time limit; deadline; period; delay
5|l’échéance|deadline; due date; maturity date
5|la demande|request; demand; application
5|l’offre|offer; supply
5|le devis|quote; quotation; estimate
5|le contrat|contract; agreement
5|l’accord|agreement; accord; chord
5|la dette|debt
5|le prêt|loan
5|l’épargne|savings
5|le revenu|income; revenue
5|le coût|cost; expense
5|le bénéfice|benefit; profit; gain
5|la perte|loss
5|la charge|load; burden; charge; responsibility
5|la ressource|resource
5|la source|source; spring
5|l’origine|origin; source; beginning
5|la cause|cause; reason; case
5|la conséquence|consequence; result; outcome
5|l’effet|effect; impact
5|le facteur|factor; postman; mail carrier
5|la donnée|data item; datum; given fact
5|l’indice|clue; hint; index; indicator
5|le doute|doubt; uncertainty
5|la certitude|certainty; assurance
5|la connaissance|knowledge; acquaintance
5|la compétence|skill; competence; competency; expertise
5|la maîtrise|mastery; command; control
5|la faiblesse|weakness; frailty
5|la force|strength; force; power
5|la volonté|will; willingness; determination
5|l’intention|intention; intent; aim
5|le souhait|wish; desire
5|le refus|refusal; rejection
5|la permission|permission; leave
5|la contrainte|constraint; restriction; compulsion
5|l’obligation|obligation; duty; bond
5|la limite|limit; boundary
5|le seuil|threshold; doorstep
5|l’accès|access; entry
5|le recours|recourse; appeal; remedy
5|l’issue|outcome; exit; way out
5|le secours|help; aid; rescue; relief
5|l’urgence|urgency; emergency
5|le manque|lack; shortage; absence
5|l’absence|absence; lack
5|la présence|presence; attendance
5|la menace|threat; menace
5|la tension|tension; strain; voltage
5|la tendance|trend; tendency; inclination
6|aussitôt|immediately; at once; straight away
6|dorénavant|from now on; henceforth
6|ultérieurement|later; subsequently; at a later date
6|préalablement|beforehand; previously; in advance
6|progressivement|gradually; progressively
6|essentiellement|essentially; mainly; primarily
6|éventuellement|possibly; potentially; if necessary
6|forcément|necessarily; inevitably
6|apparemment|apparently; seemingly
6|vraisemblablement|probably; presumably; in all likelihood
6|le dispositif|device; mechanism; arrangement; system
6|le cadre|frame; framework; setting; executive
6|le contexte|context; background
6|le milieu|middle; environment; surroundings; circle
6|le secteur|sector; area; district
6|le réseau|network; grid
6|l’ensemble|whole; set; ensemble
6|l’échelle|scale; ladder
6|le phénomène|phenomenon
6|la notion|notion; concept; idea
6|le principe|principle; rule
6|la définition|definition
6|l’hypothèse|hypothesis; assumption
6|l’argument|argument; reasoning; point
6|la thèse|thesis; proposition
6|le raisonnement|reasoning; argumentation
6|la conclusion|conclusion; ending
6|la cohérence|coherence; consistency
6|la pertinence|relevance; appropriateness
6|la nuance|nuance; shade; subtle distinction
6|le propos|remark; statement; subject; point
6|la remarque|remark; comment; observation
6|le constat|finding; observation; statement
6|l’aperçu|overview; glimpse; preview
6|l’aspect|aspect; appearance; feature
6|la portée|scope; reach; range; significance
6|l’ampleur|extent; magnitude; scale
6|le rendement|yield; output; return; efficiency
6|l’efficacité|effectiveness; efficiency; efficacy
6|la fiabilité|reliability; dependability
6|la précision|precision; accuracy; detail
6|la cohésion|cohesion; unity
6|la répartition|distribution; allocation; breakdown
6|l’écart|gap; difference; deviation
6|le taux|rate; ratio; percentage
6|la proportion|proportion; ratio
6|la moyenne|average; mean
6|la marge|margin; leeway
6|la pénurie|shortage; scarcity
6|la richesse|wealth; richness
6|la pauvreté|poverty
6|la hausse|rise; increase
6|l’inégalité|inequality; disparity
6|l’équilibre|balance; equilibrium
6|le désaccord|disagreement; discord
6|le conflit|conflict; dispute
6|la prise de conscience|awareness; realization; realisation
6|le préjugé|prejudice; bias; preconception
6|le jugement|judgment; judgement; ruling
6|la démarche|approach; procedure; gait
7|certes|admittedly; certainly; granted
7|en outre|furthermore; moreover; in addition
7|de surcroît|moreover; furthermore; on top of that
7|à cet égard|in this respect; in this regard
7|à l’égard de|towards; with regard to; in relation to
7|à titre de|as; by way of; in the capacity of
7|faute de|for lack of; in the absence of
7|en dépit de|despite; in spite of
7|à l’issue de|at the end of; following
7|au sein de|within; inside; among
7|la lacune|gap; shortcoming; omission
7|le fardeau|burden; load
7|l’essor|growth; rise; expansion; takeoff
7|le déclin|decline; downturn; decay
7|le recul|retreat; decline; setback; hindsight
7|la percée|breakthrough; advance
7|l’obstacle|obstacle; hindrance; barrier
7|l’atout|asset; advantage; trump card
7|la pénalité|penalty
7|la sanction|sanction; penalty; punishment
7|la dérogation|exemption; derogation; exception
7|la procédure|procedure; proceedings
7|la disposition|provision; arrangement; disposition
7|la revendication|claim; demand; assertion
7|la réforme|reform
7|la résolution|resolution; determination; solution
7|le compromis|compromise
7|la concession|concession
7|la réticence|reluctance; reservation; hesitation
7|la réprobation|disapproval; condemnation
7|la méfiance|distrust; mistrust; suspicion
7|le mépris|contempt; disdain; scorn
7|la rancune|grudge; resentment
7|le regret|regret
7|le remords|remorse; regret
7|le soulagement|relief; alleviation
7|l’enthousiasme|enthusiasm; excitement
7|la gratitude|gratitude; thankfulness
7|la dignité|dignity
7|la loyauté|loyalty; faithfulness
7|la franchise|frankness; honesty; franchise; deductible
7|le discernement|discernment; judgment; judgement
7|la bienveillance|kindness; benevolence; goodwill
7|le dévouement|devotion; dedication; selflessness
7|la réciprocité|reciprocity; mutuality
7|la mise en œuvre|implementation; execution
7|la prise en charge|care; management; coverage; handling
7|l’atteinte|harm; infringement; impairment
7|la portée|scope; range; reach
7|le bouleversement|upheaval; disruption; major change
8|le cas échéant|if applicable; where appropriate; if necessary
8|dans la mesure où|insofar as; to the extent that
8|en l’occurrence|in this case; in this instance
8|à plus forte raison|all the more so; with even greater reason
8|à maintes reprises|repeatedly; on numerous occasions
8|de prime abord|at first sight; at first glance
8|à tort|wrongly; mistakenly
8|à juste titre|rightly; justifiably; with good reason
8|à contre-cœur|reluctantly; unwillingly
8|à bon escient|judiciously; wisely; appropriately
8|l’entrave|obstacle; impediment; hindrance; restraint
8|le préjudice|harm; damage; injury; detriment
8|la contrepartie|counterpart; consideration; compensation
8|la pérennité|durability; permanence; sustainability; longevity
8|la péremption|expiry; expiration; lapse
8|la précarité|precariousness; insecurity; instability
8|la vétusté|dilapidation; obsolescence; age-related deterioration
8|la défaillance|failure; malfunction; default
8|la résilience|resilience
8|la rigueur|rigor; rigour; strictness; severity; precision
8|la concision|concision; brevity
8|l’exhaustivité|completeness; comprehensiveness; exhaustiveness
8|la vraisemblance|plausibility; likelihood; verisimilitude
8|l’ambiguïté|ambiguity; equivocalness
8|le paradoxe|paradox
8|le corollaire|corollary; consequence
8|la prémisse|premise
8|le postulat|postulate; assumption
8|le biais|bias; angle; slant
8|le clivage|divide; division; cleavage
8|la disparité|disparity; difference
8|la dichotomie|dichotomy
8|la convergence|convergence
8|la divergence|divergence; difference
8|l’adhésion|adherence; membership; support; endorsement
8|la contestation|challenge; dispute; protest
8|la délibération|deliberation; discussion; resolution
8|l’arbitrage|arbitration; trade-off; arbitrage; refereeing
8|le litige|dispute; litigation
8|le contentieux|litigation; dispute; legal dispute
8|la jurisprudence|case law; jurisprudence
8|le dédommagement|compensation; reimbursement; damages
8|la réparation|repair; reparation; compensation
8|la restitution|return; restitution; restoration
8|le remboursement|refund; reimbursement; repayment
8|la répercussion|repercussion; impact; consequence
8|la retombée|fallout; consequence; benefit
9|nonobstant|notwithstanding; despite
9|partant|therefore; consequently
9|ipso facto|ipso facto; by that very fact
9|à l’instar de|like; following the example of; in the manner of
9|au demeurant|besides; moreover; otherwise; as it happens
9|pour autant|for all that; nevertheless; by that token
9|en amont|upstream; beforehand; earlier in the process
9|en aval|downstream; afterward; later in the process
9|à l’aune de|in light of; by the measure of; against the yardstick of
9|le bien-fondé|validity; soundness; justification; merits
9|la gageure|challenge; daring undertaking; feat
9|la teneur|content; substance; tenor; concentration
9|la carence|deficiency; lack; shortcoming
9|l’insuffisance|insufficiency; inadequacy; deficiency
9|la déchéance|forfeiture; downfall; loss of rights
9|la désuétude|disuse; obsolescence
9|l’obsolescence|obsolescence
9|la caducité|lapse; expiry; expiration; invalidity
9|l’acuité|acuity; sharpness; keenness; severity
9|la lucidité|lucidity; clarity; clear-sightedness
9|la sagacité|sagacity; shrewdness; discernment
9|la perspicacité|perceptiveness; insight; perspicacity
9|la clairvoyance|clear-sightedness; foresight; clairvoyance
9|l’exaction|abuse; extortion; atrocity
9|la probité|probity; integrity; honesty
9|la partialité|partiality; bias
9|l’impartialité|impartiality; neutrality; fairness
9|la duplicité|duplicity; deceitfulness
9|la perfidie|perfidy; treachery; betrayal
9|la complaisance|indulgence; willingness to please; obligingness
9|l’intransigeance|intransigence; uncompromising attitude
9|la mansuétude|leniency; clemency; gentleness
9|la circonspection|circumspection; caution; prudence
9|la parcimonie|parsimony; sparingness; frugality
9|l’avidité|greed; avidity; eagerness
9|la convoitise|covetousness; greed; desire
9|l’opprobre|opprobrium; disgrace; shame
9|le désarroi|dismay; confusion; distress
9|la lassitude|weariness; fatigue; tiredness
9|la quiétude|tranquility; tranquillity; calm; peace
10|l’aporie|aporia; impasse; insoluble contradiction
10|l’antinomie|antinomy; contradiction; incompatibility
10|l’anachronisme|anachronism
10|l’avatar|avatar; incarnation; mishap; vicissitude
10|la vicissitude|vicissitude; change of fortune
10|la contingence|contingency; contingent circumstance
10|la concomitance|concurrence; concomitance; simultaneity
10|la corrélation|correlation
10|la prépondérance|predominance; preponderance
10|l’hégémonie|hegemony; dominance
10|la prérogative|prerogative; privilege
10|l’apanage|prerogative; exclusive privilege; appanage
10|la dénégation|denial; disavowal
10|la réfutation|refutation; rebuttal
10|la rétractation|retraction; withdrawal; recantation
10|l’abrogation|repeal; abrogation
10|la promulgation|promulgation; enactment
10|la prescription|prescription; limitation; statute of limitations
10|la stipulation|stipulation; provision
10|le réquisitoire|indictment; prosecution speech; denunciation
10|le plaidoyer|plea; advocacy; argument in defense; argument in defence
10|l’injonction|injunction; order; command
10|le grief|grievance; complaint
10|l’atermoiement|procrastination; delaying tactic; prevarication
10|la tergiversation|equivocation; prevarication; indecision
10|l’ostracisme|ostracism; exclusion
10|la vilenie|villainy; baseness; wickedness
10|la flagornerie|flattery; sycophancy
10|la désinvolture|casualness; nonchalance; offhandedness
10|la pusillanimité|pusillanimity; timidity; cowardice
10|la magnanimité|magnanimity; generosity
10|la longanimité|forbearance; long-suffering; patience
10|la déférence|deference; respect
10|l’obédience|obedience; allegiance; affiliation
10|l’inanité|futility; emptiness; inanity
10|la vacuité|emptiness; vacuity
10|la plénitude|fullness; plenitude; completeness
10|l’ineffable|the ineffable; the inexpressible
10|la loquacité|talkativeness; loquacity
10|la prolixité|prolixity; verbosity
10|la véhémence|vehemence; intensity
10|l’emphase|emphasis; pomposity; grandiloquence
10|la rémanence|persistence; remanence; aftereffect
10|l’ubiquité|ubiquity; omnipresence
10|la dilection|fondness; affection; predilection
1|onze|eleven
1|douze|twelve
1|treize|thirteen
1|quatorze|fourteen
1|quinze|fifteen
1|seize|sixteen
1|dix-sept|seventeen
1|dix-huit|eighteen
1|dix-neuf|nineteen
1|vingt|twenty
1|trente|thirty
1|quarante|forty
1|cinquante|fifty
1|soixante|sixty
1|soixante-dix|seventy
1|quatre-vingts|eighty
1|quatre-vingt-dix|ninety
1|cent|hundred; one hundred
1|mille|thousand; one thousand
1|lundi|Monday
1|mardi|Tuesday
1|mercredi|Wednesday
1|jeudi|Thursday
1|vendredi|Friday
1|samedi|Saturday
1|dimanche|Sunday
1|janvier|January
1|février|February
1|mars|March
1|avril|April
1|mai|May
1|juin|June
1|juillet|July
1|août|August
1|septembre|September
1|octobre|October
1|novembre|November
1|décembre|December
1|le soleil|sun
1|la lune|moon
1|le ciel|sky; heaven
1|la pluie|rain
1|la neige|snow
1|le vent|wind
1|l’été|summer
1|l’hiver|winter
1|le printemps|spring
1|l’automne|autumn; fall
1|l’orange|orange
1|la banane|banana
1|l’œuf|egg
1|le poulet|chicken
1|la soupe|soup
1|le sel|salt
1|le sucre|sugar
1|le beurre|butter
1|le jus|juice
1|la fleur|flower
1|l’arbre|tree
1|l’oiseau|bird
1|le cheval|horse
1|la vache|cow
1|la souris|mouse
1|le bébé|baby
1|la fille|girl; daughter
1|le garçon|boy
1|le fils|son
1|je|I
1|tu|you (singular informal); you
1|il|he; it
1|elle|she; it
1|nous|we; us
1|vous|you; you (formal or plural)
1|ils|they (masculine or mixed); they
1|elles|they (feminine); they
2|la piscine|swimming pool; pool
2|le sport|sport; sports
2|le jeu|game; play
2|le ballon|ball; balloon
2|le match|match; game
2|le cinéma|cinema; movie theater; movie theatre
2|le film|film; movie
2|la chanson|song
2|le dessin|drawing; sketch
2|la photo|photo; photograph; picture
2|l’appareil|device; appliance; apparatus
2|le téléphone|telephone; phone
2|l’ordinateur|computer
2|l’écran|screen; display
2|le clavier|keyboard
2|la lettre|letter
2|le papier|paper
2|le crayon|pencil
2|le stylo|pen
2|le cahier|notebook; exercise book
2|le cours|course; class; lesson
2|le professeur|teacher; professor
2|l’étudiant|student; male student
2|l’étudiante|student; female student
2|l’examen|exam; examination; test
2|le devoir|homework; assignment; duty
2|la note|grade; mark; note
2|le mot|word
2|la phrase|sentence; phrase
2|la langue|language; tongue
2|le dictionnaire|dictionary
2|le manteau|coat
2|la robe|dress
2|la jupe|skirt
2|la ceinture|belt
2|la chaussette|sock
2|le chapeau|hat
2|la montre|watch
2|les lunettes|glasses; spectacles; eyeglasses
2|la salle|room; hall
2|le mur|wall
2|le sol|floor; ground; soil
2|le plafond|ceiling
2|le toit|roof
2|l’escalier|staircase; stairs; stairway
2|l’ascenseur|elevator; lift
2|le pont|bridge
2|le bâtiment|building
2|l’hôpital|hospital
2|la pharmacie|pharmacy; drugstore; chemist's
2|la banque|bank
2|la boulangerie|bakery
2|le marché|market
2|le restaurant|restaurant
2|la forêt|forest; woods
2|la rivière|river
2|le lac|lake
2|l’île|island
2|la campagne|countryside; campaign
2|la région|region; area
2|le nord|north
2|le sud|south
2|l’est|east
2|l’ouest|west
2|la droite|right; right-hand side
2|la gauche|left; left-hand side
3|le bruit|noise; sound
3|le silence|silence; quiet
3|le réveil|alarm clock; awakening
3|le sommeil|sleep; slumber
3|la fatigue|fatigue; tiredness
3|la faim|hunger
3|la soif|thirst
3|la gorge|throat; gorge
3|le nez|nose
3|l’oreille|ear
3|le bras|arm
3|la jambe|leg
3|le genou|knee
3|le dos|back
3|le cœur|heart; core
3|le sang|blood
3|la peau|skin
3|la dent|tooth
3|les cheveux|hair
3|la maladie|illness; disease; sickness
3|le médicament|medicine; medication; drug
3|la fièvre|fever
3|la toux|cough
3|le rhume|cold; common cold
3|la grippe|flu; influenza
3|le billet|ticket; banknote; bill; note
3|la monnaie|currency; change; coinage
3|la caisse|cash register; checkout; crate; box
3|la réduction|reduction; discount; decrease
3|le reçu|receipt
3|le remboursement|refund; reimbursement; repayment
3|le retard|delay; lateness
3|l’heure|hour; time
3|la minute|minute
3|la seconde|second
3|la durée|duration; length of time
3|la vitesse|speed; velocity
3|la distance|distance
3|le départ|departure; start
3|l’arrivée|arrival
3|la destination|destination
3|l’adresse|address
3|le passage|passage; crossing; passing
3|la sortie|exit; outing
3|l’entrée|entrance; entry; starter; appetizer
3|le retour|return; comeback
3|le séjour|stay; sojourn
4|améliorer|improve; enhance; make better
4|prévenir|warn; inform in advance; prevent
4|soutenir|support; maintain; uphold; sustain
4|empêcher|prevent; stop; keep from
4|atteindre|reach; attain; achieve
4|obtenir|obtain; get; acquire
4|acquérir|acquire; gain
4|maintenir|maintain; keep; sustain
4|conserver|keep; preserve; retain
4|développer|develop; expand
4|augmenter|increase; raise
4|diminuer|decrease; diminish; reduce
4|réduire|reduce; decrease; lessen
4|produire|produce; generate
4|construire|build; construct
4|détruire|destroy
4|conduire|drive; lead; conduct
4|traduire|translate
4|reconnaître|recognize; recognise; acknowledge
4|disparaître|disappear; vanish
4|apparaître|appear; emerge
4|découvrir|discover; uncover
4|souffrir|suffer; be in pain
4|suivre|follow; attend
4|éteindre|turn off; extinguish; put out
4|allumer|turn on; light; switch on
4|remettre|put back; hand over; postpone
4|reprendre|resume; take back; take up again
4|comprendre|understand; comprehend; include
4|apprendre|learn; teach
4|surprendre|surprise; catch unawares
4|permettre|allow; permit; enable
4|promettre|promise
4|admettre|admit; accept
4|proposer|propose; suggest; offer
4|conseiller|advise; recommend
4|soumettre|submit; subject
5|considérer|consider; regard
5|constater|note; observe; establish; ascertain
5|évaluer|evaluate; assess; appraise
5|estimer|estimate; consider; deem; esteem
5|supposer|suppose; assume; presume
5|déduire|deduce; infer; deduct
5|distinguer|distinguish; differentiate; discern
5|préciser|specify; clarify; make precise
5|conclure|conclude; infer; close
5|résoudre|solve; resolve
5|prévoir|foresee; predict; plan
5|entreprendre|undertake; embark on
5|intervenir|intervene; take action; speak
5|appartenir|belong
5|contenir|contain; hold
5|retenir|retain; hold back; remember
5|survenir|occur; arise; happen
5|parvenir|manage; succeed; reach
5|convenir|suit; be suitable; agree
5|constituer|constitute; form; establish
6|évoquer|evoke; mention; bring up
6|souligner|underline; emphasize; emphasise; highlight
6|démontrer|demonstrate; prove
6|justifier|justify; substantiate
6|témoigner|testify; bear witness; show
6|contester|challenge; dispute; contest
6|revendiquer|claim; demand; assert
6|négocier|negotiate; bargain
6|contribuer|contribute; help
6|engendrer|generate; give rise to; engender
6|aboutir|lead to; result in; succeed
6|découler|stem from; result from; follow from
6|surmonter|overcome; surmount
6|accroître|increase; augment; enlarge
6|restreindre|restrict; limit
6|étendre|extend; expand; spread
6|dissimuler|conceal; hide; disguise
6|négliger|neglect; overlook
7|approfondir|deepen; explore in greater depth
7|bouleverser|upset; disrupt; overturn; profoundly affect
7|écarter|move aside; set aside; rule out; exclude
7|réticent|reluctant; hesitant; reticent
7|pertinent|relevant; appropriate; pertinent
7|cohérent|coherent; consistent
7|susceptible|likely; liable; sensitive; touchy
7|contraignant|restrictive; binding; burdensome
7|ambigu|ambiguous; equivocal
7|voire|even; or even
7|détourner|divert; turn away; embezzle; hijack
7|renoncer|give up; renounce; relinquish
7|répartir|distribute; allocate; divide up
7|relever|raise; pick up; note; identify
7|accorder|grant; give; accord; tune
8|entraver|hinder; impede; obstruct
8|préconiser|advocate; recommend; prescribe
8|s’avérer|prove to be; turn out to be
8|pallier|mitigate; remedy; compensate for; alleviate
8|pérenniser|make lasting; sustain; perpetuate; ensure continuity
8|envisager|consider; contemplate; envisage; envision
8|relativiser|put into perspective; relativize; relativise
8|nuancer|qualify; nuance; shade
8|réitérer|reiterate; repeat
8|étayer|support; substantiate; buttress
8|corroborer|corroborate; substantiate; confirm
8|infirmer|invalidate; disprove; overturn
8|réfuter|refute; rebut; disprove
8|promulguer|promulgate; enact
9|déroger|derogate; depart from; deviate from
9|abroger|repeal; abrogate
9|entériner|ratify; endorse; approve
9|stipuler|stipulate; specify
9|s’abstenir|abstain; refrain
9|s’immiscer|meddle; interfere; intrude
9|se prévaloir|invoke; avail oneself of; claim the benefit of
9|récuser|challenge; reject; recuse
9|fustiger|denounce; castigate; severely criticize; severely criticise
9|vilipender|vilify; revile; denounce
9|éluder|evade; dodge; elude
9|circonscrire|circumscribe; delimit; contain
9|endiguer|stem; contain; curb
9|exacerber|exacerbate; intensify; aggravate
10|obtempérer|comply; obey
10|atermoyer|stall; delay; temporize; temporise
10|tergiverser|prevaricate; equivocate; hedge; stall
10|obvier|obviate; remedy; counter
10|surseoir|defer; postpone; stay
10|déchoir|fall; lose status; forfeit rights
10|absoudre|absolve; pardon
10|abscons|obscure; abstruse; recondite
10|sibyllin|enigmatic; cryptic; sibylline
10|péremptoire|peremptory; categorical; dogmatic
10|irréfragable|irrefutable; incontrovertible
10|inéluctable|inevitable; inescapable
10|protéiforme|protean; multiform
10|ubuesque|grotesque; absurd
10|dithyrambique|dithyrambic; effusively laudatory
`;
const hash=RecallContent.hash, seen=new Set(), cards=[];
function add(level,q,answers){const k=q.normalize('NFC').toLowerCase().replace(/’/g,"'");if(seen.has(k)||!q||!answers.length)return;seen.add(k);cards.push({id:'r12-vocab-'+hash(k),mode:'curriculum',level,q,answers:[...new Set(answers)],reverse:true,verbEntry:!!RecallContent.verbs[q]||/^(?:s[’']|se )/.test(q)||(!/\s/.test(q)&&/(?:er|ir|re|oir)$/.test(q)&&answers.some(x=>/^(?:improve|warn|support|prevent|reach|obtain|acquire|maintain|keep|develop|increase|decrease|reduce|produce|build|destroy|drive|translate|recognize|disappear|appear|discover|suffer|follow|turn|put|resume|understand|learn|surprise|allow|promise|admit|propose|advise|submit|consider|note|evaluate|estimate|suppose|deduce|distinguish|specify|conclude|solve|foresee|undertake|intervene|belong|contain|retain|occur|manage|suit|constitute|evoke|underline|demonstrate|justify|testify|challenge|claim|negotiate|contribute|generate|lead|stem|overcome|restrict|extend|conceal|neglect|deepen|upset|move|divert|give|distribute|raise|grant|hinder|advocate|mitigate|make|qualify|reiterate|corroborate|invalidate|refute|promulgate|derogate|repeal|ratify|stipulate|denounce|vilify|evade|circumscribe|exacerbate|comply|stall|prevaricate|obviate|defer|fall|absolve|prove|contemplate|relativize|substantiate)/.test(x))),type:'Vocabulary · Level '+level,example:'',notes:'',introduced:12})}
for(const l of rows.trim().split('\n')){const [level,q,a]=l.split('|');if(a)add(+level,q,a.split(';').map(x=>x.trim()))}
const essential='être avoir aller faire pouvoir vouloir devoir savoir venir prendre voir dire mettre partir lire écrire boire manger parler aimer'.split(' ');
const common='habiter travailler chercher trouver donner demander écouter regarder jouer marcher rester arriver entrer retourner tomber passer monter rentrer porter acheter chanter danser penser aider préparer cuisiner visiter voyager étudier oublier continuer terminer commencer expliquer accepter refuser inviter rencontrer quitter fermer utiliser garder laisser montrer raconter finir choisir réussir dormir sortir ouvrir courir vivre croire recevoir connaître appeler attendre répondre vendre perdre'.split(' ');
// Existing verb glosses are included without adding any new conjugation paradigms.
for(const [v,d] of Object.entries(RecallContent.verbs)){if(!d.en||!v||v==='falloir'||v==='pleuvoir')continue;const a=d.en.split(/\s*\/\s*|;\s*/).filter(Boolean).map(x=>x.trim());add(essential.includes(v)?1:common.includes(v)?2:d.family==='Reflexive'?4:5,v,a)}
return {cards};})();
RecallContent.cards.push(...RecallVocabulary.cards);
