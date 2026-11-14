/* Rubrique 1 : les procédés littéraires. Ce fichier est chargé en premier : il crée SITE et l'outil poeme(). */
var SITE = [];
/* poeme(["vers 1\nvers 2", "strophe 2…"], "référence") : affiche un poème avec ses vers numérotés. */
function poeme(strophes, ref) {
  return '<div class="texte">' + strophes.map(function (s) {
    return s.split("\n").map(function (v) { return '<span class="v">' + v + "</span>"; }).join("");
  }).join('<span class="str"></span>') + (ref ? '<span class="ref">' + ref + "</span>" : "") + "</div>";
}

SITE.push({
  id: "procedes", court: "Procédés", titre: "Les procédés littéraires",
  sous: "Repérer, nommer, puis interpréter : figures de style, registres, effets.",
  intro: "Un procédé n'a d'intérêt que s'il prouve quelque chose. Chaque module t'apprend à le reconnaître, puis à dire ce qu'il fait au texte.",
  modules: [
  {
    id: "methode", titre: "Repérer, nommer, interpréter", resume: "La règle d'or et les six familles de procédés à passer en revue",
    etapes: [
      { t: "lecon", titre: "La règle d'or",
        texte: `<aside class="cle"><p><strong>Je cite → j'identifie le procédé → j'analyse → j'interprète.</strong></p><p>Une citation sans interprétation ne vaut rien. Une interprétation sans citation n'est pas prouvée.</p></aside>
<p>Le piège le plus fréquent s'appelle le <strong>catalogue</strong> : on relève des figures sans rien en faire.</p>
<div class="table"><table><tr><th>À éviter</th><th>À écrire</th></tr>
<tr><td>« Il y a une métaphore ligne 4. »</td><td>« La métaphore de la ligne 4 associe la femme à une fleur, ce qui souligne sa fragilité et sa beauté éphémère. »</td></tr></table></div>
<p>Il vaut mieux deux procédés bien interprétés que cinq simplement cités.</p>
<h3>Des amorces pour ne jamais rester bloqué</h3>
<ul><li>« On observe [citation], ce qui relève de [procédé] : cet effet vient souligner / nuancer / contredire… »</li>
<li>« Le choix de [tel mot / telle construction] n'est pas anodin : il installe / renforce / déplace… »</li>
<li>« Ce procédé fait écho à [tel autre passage], ce qui confirme que… »</li></ul>` },
      { t: "lecon", titre: "Six familles à passer en revue",
        texte: `<p>Devant un texte, pose-toi toujours les mêmes questions, dans cet ordre. Les figures de style ne viennent qu'à la fin : la grammaire et le lexique rapportent souvent plus.</p>
<div class="table"><table><tr><th>Famille</th><th>Ce qu'il faut repérer</th><th>Ce que cela révèle en général</th></tr>
<tr><td>Lexique</td><td>Champs lexicaux, vocabulaire mélioratif ou péjoratif, registre de langue, dénotation et connotation</td><td>Le thème dominant, l'opinion du narrateur, le niveau social d'un personnage</td></tr>
<tr><td>Grammaire</td><td>Longueur et structure des phrases, types de verbes, négations, déterminants, adverbes</td><td>Le rythme de la pensée, l'activité ou la passivité des personnages, un désaccord</td></tr>
<tr><td>Syntaxe et organisation</td><td>Connecteurs logiques, construction du paragraphe ou de la strophe, rythme</td><td>La progression du texte, la vitesse de l'action ou de l'argumentation</td></tr>
<tr><td>Verbe</td><td>Temps, modes, personnes</td><td>Le rapport au réel, à l'ordre, à l'imaginaire ; le point de vue adopté</td></tr>
<tr><td>Sujet et compléments</td><td>Qui fait l'action, qui la subit, nature des compléments</td><td>Le statut du personnage : acteur ou victime</td></tr>
<tr><td>Figures de style</td><td>Analogie, insistance, atténuation, opposition, sonorités</td><td>Image, emphase, pudeur, contraste, musicalité</td></tr></table></div>
<h3>Quelques réflexes</h3>
<ul><li><strong>Phrases courtes et simples</strong> : idées qui s'enchaînent vite. <strong>Phrases longues et complexes</strong> : le lecteur doit prendre le temps de la réflexion.</li>
<li><strong>Beaucoup de verbes d'action</strong> : l'action s'accélère. <strong>Peu ou pas</strong> : on est sans doute dans une description.</li>
<li><strong>Articles définis</strong> (le, la, les) : la chose est supposée connue. <strong>Indéfinis</strong> (un, une, des) : on la découvre. <strong>Démonstratifs</strong> : on la montre du doigt.</li>
<li><strong>Je</strong> : point de vue personnel. <strong>Tu / vous</strong> : adresse, interpellation. <strong>Nous</strong> : le lecteur est inclus. <strong>On</strong> : généralité ou imprécision.</li>
<li><strong>Indicatif</strong> : le réel. <strong>Impératif</strong> : l'ordre, la prière. <strong>Subjonctif</strong> : l'éventuel. <strong>Conditionnel</strong> : l'imaginaire, l'affirmation atténuée.</li></ul>` },
      { t: "quiz", titre: "Analyse ou catalogue ?",
        questions: [
          { q: "Laquelle de ces remarques est une véritable analyse ?", choix: ["« L'anaphore relevée aux vers 1, 3 et 5 est une figure d'insistance, ce que l'on remarque à la lecture. »", "« L'anaphore de \"Rome\" martèle le nom de la ville et fait entendre l'obsession haineuse de Camille. »", "« Camille répète plusieurs fois le nom de Rome parce qu'elle est très en colère contre son frère. »"], bon: 1,
            expl: "La première est un catalogue (le procédé est nommé, rien n'en est tiré). La troisième est une paraphrase (aucun procédé n'est nommé). Seule la deuxième cite, nomme et interprète." },
          { q: "Un passage enchaîne de nombreux verbes d'action au passé simple. Qu'en déduire le plus probablement ?", choix: ["L'action s'accélère", "Le narrateur décrit un décor", "Le personnage rêve"], bon: 0,
            expl: "Les verbes d'action au passé simple font avancer le récit : ce sont les actions de premier plan." },
          { q: "« Ce garçon, cette rue, ces murs » : que font les démonstratifs ?", choix: ["Ils présentent des choses encore inconnues, que le lecteur découvre", "Ils montrent, comme si le lecteur avait la scène sous les yeux", "Ils expriment un doute du narrateur sur ce qu'il décrit"], bon: 1,
            expl: "Le démonstratif désigne : il donne l'impression d'une scène vue de près." },
          { q: "Dans un texte argumentatif, l'auteur écrit « nous ». Quel est l'effet le plus fréquent ?", choix: ["Il se met à distance du propos, pour paraître plus objectif et plus crédible", "Il inclut le lecteur dans son raisonnement pour emporter son adhésion", "Il marque son hésitation et laisse au lecteur le soin de trancher seul"], bon: 1,
            expl: "Le « nous » associe le lecteur à celui qui parle. Attention : il peut aussi désigner une seule personne (pluriel de majesté)." },
          { q: "Un personnage est presque toujours COD des verbes et jamais sujet. Que peut-on en dire ?", choix: ["Il subit l'action : il est en position de victime", "Il mène l'action : c'est lui le héros du passage", "Il observe la scène : c'est un témoin extérieur"], bon: 0,
            expl: "Observer qui est sujet et qui est objet permet de dire qui agit et qui subit." },
          { q: "Un texte comporte de très nombreux connecteurs logiques (or, donc, cependant, en effet). Que montre ce choix ?", choix: ["Le locuteur guide pas à pas le raisonnement du lecteur", "Le locuteur exprime une émotion de plus en plus vive", "Le texte décrit un lieu en suivant un ordre précis"], bon: 0,
            expl: "Les connecteurs balisent le chemin de la pensée : ils sont la marque d'un texte qui veut démontrer." }
        ] }
    ]
  },
  {
    id: "images", titre: "Les figures d'analogie et de substitution", resume: "Comparaison, métaphore, personnification, allégorie, métonymie, synecdoque, périphrase, prosopopée",
    etapes: [
      { t: "lecon", titre: "Les figures qui créent une image",
        texte: `<p>Ces figures rapprochent deux réalités, ou remplacent un mot par un autre. Elles transforment l'image du réel pour la rendre vivante.</p>
<div class="table"><table><tr><th>Figure</th><th>Définition</th><th>Exemple</th><th>Effet habituel</th></tr>
<tr><td>Comparaison</td><td>Rapproche deux éléments à l'aide d'un outil (comme, tel, pareil à, semblable à).</td><td>« La blanche Ophélia flotte <mark>comme</mark> un grand lys » (Rimbaud)</td><td>Rend l'image concrète, établit un lien explicite.</td></tr>
<tr><td>Métaphore</td><td>Rapprochement sans outil : les deux éléments fusionnent. Elle est <em>filée</em> quand elle se prolonge sur plusieurs lignes.</td><td>« Ma jeunesse ne fut qu'un ténébreux orage » (Baudelaire)</td><td>Plus frappante, elle transforme la réalité.</td></tr>
<tr><td>Personnification</td><td>Prête des traits humains à une chose, un animal, une idée.</td><td>« La rue assourdissante autour de moi hurlait » (Baudelaire)</td><td>Rend la chose vivante, menaçante ou amicale.</td></tr>
<tr><td>Allégorie</td><td>Représente une idée abstraite sous une forme concrète, souvent avec une majuscule.</td><td>« Je vis cette faucheuse. Elle était dans son champ. » (Hugo) : la Mort</td><td>Rend une idée visible et universelle.</td></tr>
<tr><td>Métonymie</td><td>Désigne une chose par une autre qui lui est liée (contenant pour contenu, auteur pour œuvre, organe pour qualité).</td><td>« Rodrigue, as-tu du cœur ? » (Corneille) : le cœur pour le courage</td><td>Raccourci expressif, concentre l'attention sur un détail.</td></tr>
<tr><td>Synecdoque</td><td>Cas particulier de métonymie : la partie pour le tout (ou l'inverse).</td><td>« les voiles au loin descendant vers Harfleur » (Hugo) : les voiles pour les bateaux</td><td>Effet de gros plan.</td></tr>
<tr><td>Périphrase</td><td>Remplace un mot par une expression plus longue qui le décrit.</td><td>« l'astre du jour » pour le soleil</td><td>Évite une répétition, met en valeur une qualité.</td></tr>
<tr><td>Prosopopée</td><td>Fait parler un mort, un absent, un objet ou une idée.</td><td>Rousseau faisant parler le Romain Fabricius, mort depuis des siècles</td><td>Donne de la solennité, frappe l'imagination.</td></tr></table></div>
<aside class="piege"><p><strong>Comparaison ou métaphore ?</strong> Cherche l'outil de comparaison. S'il y en a un, c'est une comparaison. S'il n'y en a pas, c'est une métaphore.</p></aside>` },
      { t: "tri", titre: "Reconnaître la figure", q: "Quelle figure reconnais-tu ?",
        categories: ["Comparaison", "Métaphore", "Personnification", "Allégorie", "Métonymie ou synecdoque", "Périphrase"],
        items: [
          { txt: "« Le Poète est semblable au prince des nuées » (Baudelaire)", cat: "Comparaison", expl: "L'outil est « semblable à » : le poète est comparé à l'albatros." },
          { txt: "« Tu te fondais à lui comme une neige au feu » (Rimbaud, « Ophélie »)", cat: "Comparaison", expl: "Outil « comme ». L'image dit la fragilité d'Ophélie face à la passion qui la détruit." },
          { txt: "« c'est un petit val qui mousse de rayons » (Rimbaud)", cat: "Métaphore", expl: "Pas d'outil : la lumière est assimilée à une mousse, comme si elle était liquide." },
          { txt: "« Nature, berce-le chaudement : il a froid. » (Rimbaud)", cat: "Personnification", expl: "La Nature devient une mère qui berce son enfant. Elle est aussi apostrophée." },
          { txt: "« une rivière / Accrochant follement aux herbes des haillons / D'argent » (Rimbaud)", cat: "Personnification", expl: "La rivière agit comme une personne : elle « accroche », et « follement ». On peut aussi relever la métaphore des « haillons d'argent » pour les reflets de l'eau." },
          { txt: "« Mon beau navire ô ma mémoire » (Apollinaire)", cat: "Métaphore", expl: "La mémoire est un navire : aucun outil de comparaison." },
          { txt: "« Je vis cette faucheuse. Elle était dans son champ. » (Hugo, « Mors »)", cat: "Allégorie", expl: "La Mort, idée abstraite, prend la forme concrète d'une faucheuse." },
          { txt: "« Je ne regarderai ni l'or du soir qui tombe, / Ni les voiles au loin descendant vers Harfleur » (Hugo)", cat: "Métonymie ou synecdoque", expl: "Les voiles désignent les bateaux : la partie pour le tout (synecdoque)." },
          { txt: "« Rodrigue, as-tu du cœur ? » (Corneille, Le Cid)", cat: "Métonymie ou synecdoque", expl: "Le cœur, siège supposé du courage, désigne le courage lui-même." },
          { txt: "« le roi des animaux » pour le lion", cat: "Périphrase", expl: "Une expression remplace le mot et met en avant une qualité : la puissance." }
        ] }
    ]
  },
  {
    id: "insistance", titre: "Insister, amplifier, atténuer", resume: "Anaphore, parallélisme, accumulation, gradation, hyperbole, litote, euphémisme",
    etapes: [
      { t: "lecon", titre: "Dire plus, dire moins",
        texte: `<h3>Les figures d'insistance et d'amplification</h3>
<div class="table"><table><tr><th>Figure</th><th>Définition</th><th>Exemple</th><th>Effet habituel</th></tr>
<tr><td>Anaphore</td><td>Reprise du même mot au début de plusieurs vers ou phrases.</td><td>« <mark>Rome</mark>, l'unique objet de mon ressentiment ! / <mark>Rome</mark>, à qui vient ton bras d'immoler mon amant ! » (Corneille)</td><td>Martèlement, obsession, conviction.</td></tr>
<tr><td>Répétition</td><td>Reprise d'un même mot ou d'une même idée.</td><td>« Waterloo ! Waterloo ! Waterloo ! morne plaine ! » (Hugo)</td><td>Intensité, caractère incantatoire.</td></tr>
<tr><td>Parallélisme</td><td>Reprise d'une même construction syntaxique.</td><td>« J'irai par la forêt, j'irai par la montagne » (Hugo)</td><td>Rythme régulier, détermination.</td></tr>
<tr><td>Accumulation (énumération)</td><td>Liste de mots de même nature.</td><td>« Adieu veau, vache, cochon, couvée » (La Fontaine)</td><td>Abondance, chaos, richesse ou accablement.</td></tr>
<tr><td>Gradation</td><td>Suite de termes d'intensité croissante ou décroissante.</td><td>« C'est un roc ! c'est un pic ! c'est un cap ! Que dis-je, c'est un cap ? C'est une péninsule ! » (Rostand)</td><td>Montée en tension, élargissement.</td></tr>
<tr><td>Hyperbole</td><td>Exagération forte.</td><td>« fait de cent milliers d'hommes un tas fumant » (Rimbaud)</td><td>Dramatisation, registre épique, ou au contraire caricature.</td></tr></table></div>
<h3>Les figures d'atténuation</h3>
<div class="table"><table><tr><th>Figure</th><th>Définition</th><th>Exemple</th><th>Effet habituel</th></tr>
<tr><td>Litote</td><td>Dire moins pour faire entendre plus, souvent avec une négation.</td><td>« Va, je ne te hais point » (Corneille) : je t'aime</td><td>Pudeur, aveu implicite.</td></tr>
<tr><td>Euphémisme</td><td>Adoucir une réalité brutale.</td><td>« Il nous a quittés » pour « il est mort »</td><td>Respect, atténuation de la douleur, parfois hypocrisie.</td></tr></table></div>
<aside class="piege"><p><strong>Litote ou euphémisme ?</strong> La litote <em>renforce</em> l'idée en feignant de l'affaiblir. L'euphémisme l'<em>adoucit</em> vraiment.</p></aside>` },
      { t: "quiz", titre: "Reconnaître et interpréter",
        questions: [
          { q: "Quelle figure structure ces vers ?", doc: "« C'est que les vents tombant des grands monts de Norwège […]<br>C'est qu'un souffle, tordant ta grande chevelure […]<br>C'est que la voix des mers folles, immense râle […] »<span class=\"ref\">Rimbaud, « Ophélie »</span>", choix: ["Une anaphore", "Une gradation", "Un euphémisme"], bon: 0,
            expl: "« C'est que » ouvre chaque strophe. L'anaphore accumule les causes de la folie d'Ophélie : le poète cherche, explication après explication, ce qui l'a perdue." },
          { q: "« Il fait un somme » dit Rimbaud du soldat du « Dormeur du val », qui est mort. Quelle figure ?", choix: ["Une hyperbole", "Un euphémisme", "Une anaphore"], bon: 1,
            expl: "Le sommeil adoucit la réalité de la mort. Tout le sonnet repose sur cet euphémisme, que le dernier vers fait éclater." },
          { q: "Quelle figure reconnais-tu ?", doc: "« Je meurs de soif »", choix: ["Une litote", "Une hyperbole", "Une périphrase"], bon: 1, expl: "L'exagération est évidente : on dit plus que la réalité." },
          { q: "Chimène dit à Rodrigue, qu'elle aime : « Va, je ne te hais point. » Pourquoi parle-t-on de litote ?", choix: ["Elle exagère sa haine pour cacher qu'elle souffre encore de la mort de son père", "Elle dit moins (ne pas haïr) pour faire entendre plus (aimer)", "Elle adoucit une mauvaise nouvelle : elle ne pourra jamais l'épouser"], bon: 1,
            expl: "La négation du contraire permet un aveu pudique : Chimène ne peut pas dire ouvertement qu'elle aime le meurtrier de son père." },
          { q: "Quelle figure domine cette réplique d'Harpagon ?", doc: "« Je suis perdu, je suis assassiné, on m'a coupé la gorge, on m'a dérobé mon argent. »<span class=\"ref\">Molière, L'Avare</span>", choix: ["Une accumulation d'hyperboles", "Une comparaison filée avec un crime", "Un euphémisme qui adoucit le vol"], bon: 0,
            expl: "Harpagon aligne des exagérations de plus en plus fortes pour un simple vol : l'excès rend le personnage comique." },
          { q: "« J'irai par la forêt, j'irai par la montagne » : quel est l'effet du parallélisme ?", choix: ["Il traduit l'hésitation du poète, qui ne sait pas encore quel chemin prendre", "Il rythme la marche et affirme une détermination que rien n'arrête", "Il adoucit la réalité du voyage, présenté comme une simple promenade"], bon: 1,
            expl: "Même construction, même verbe au futur : la répétition donne au vers le pas régulier du marcheur." },
          { q: "Quelle figure ?", doc: "« Va, cours, vole, et nous venge. »<span class=\"ref\">Corneille, Le Cid</span>", choix: ["Une gradation", "Une litote", "Une métonymie"], bon: 0,
            expl: "Aller, courir, voler : l'intensité croît à chaque verbe. Don Diègue pousse son fils à l'action immédiate." }
        ] }
    ]
  },
  {
    id: "opposition", titre: "Opposer, construire, faire sonner", resume: "Antithèse, oxymore, chiasme, paradoxe, antiphrase, zeugme, allitération, assonance",
    etapes: [
      { t: "lecon", titre: "Contrastes, constructions et sonorités",
        texte: `<h3>Les figures d'opposition</h3>
<div class="table"><table><tr><th>Figure</th><th>Définition</th><th>Exemple</th><th>Effet habituel</th></tr>
<tr><td>Antithèse</td><td>Deux mots ou idées contraires rapprochés dans la même phrase.</td><td>« Je vis, je meurs ; je me brûle et me noie » (Louise Labé)</td><td>Déchirement, tension, contraste.</td></tr>
<tr><td>Oxymore</td><td>Deux mots contraires réunis dans un même groupe de mots.</td><td>« Cette obscure clarté qui tombe des étoiles » (Corneille)</td><td>Surprise, mystère, réalité difficile à dire.</td></tr>
<tr><td>Paradoxe</td><td>Idée contraire à l'opinion commune ou à la logique apparente.</td><td>« L'homme est né libre, et partout il est dans les fers. » (Rousseau)</td><td>Fait réfléchir, provoque.</td></tr>
<tr><td>Antiphrase</td><td>Dire le contraire de ce que l'on pense : c'est la base de l'ironie.</td><td>« Rien n'était si beau, si leste, si brillant, si bien ordonné que les deux armées. » (Voltaire)</td><td>Satire, complicité avec le lecteur.</td></tr></table></div>
<h3>Les figures de construction</h3>
<div class="table"><table><tr><th>Figure</th><th>Définition</th><th>Exemple</th><th>Effet habituel</th></tr>
<tr><td>Chiasme</td><td>Construction en miroir : A B / B A.</td><td>« Il faut manger pour vivre et non pas vivre pour manger » (Molière)</td><td>Enfermement, renversement, forte opposition.</td></tr>
<tr><td>Zeugme</td><td>Un même mot gouverne deux compléments de nature différente (souvent un abstrait et un concret).</td><td>« Vêtu de probité candide et de lin blanc » (Hugo)</td><td>Surprise, raccourci, parfois humour.</td></tr></table></div>
<h3>Les figures de sonorité</h3>
<div class="table"><table><tr><th>Figure</th><th>Définition</th><th>Exemple</th><th>Effet habituel</th></tr>
<tr><td>Allitération</td><td>Répétition d'un même son consonne.</td><td>« Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine) : son [s]</td><td>Imite un bruit, durcit ou adoucit le propos.</td></tr>
<tr><td>Assonance</td><td>Répétition d'un même son voyelle.</td><td>« Tout m'afflige et me nuit et conspire à me nuire » (Racine) : son [i]</td><td>Plainte, douceur ou insistance.</td></tr></table></div>
<aside class="piege"><p><strong>Antithèse ou oxymore ?</strong> Dans l'oxymore, les deux contraires sont collés dans le même groupe (« obscure clarté »). Dans l'antithèse, ils sont seulement rapprochés dans la phrase.</p></aside>
<aside class="astuce"><p>Une sonorité ne se commente jamais seule. Écris toujours : « l'allitération en [s] <em>imite le sifflement</em> des serpents », jamais « il y a beaucoup de s ».</p></aside>` },
      { t: "quiz", titre: "Reconnaître et interpréter",
        questions: [
          { q: "Quelle figure ?", doc: "« le soleil noir de la Mélancolie »<span class=\"ref\">Nerval, « El Desdichado »</span>", choix: ["Un oxymore", "Une antithèse", "Un chiasme"], bon: 0, expl: "« Soleil » et « noir » s'excluent, mais sont réunis dans un même groupe nominal." },
          { q: "Quelle figure ?", doc: "« Tandis que les crachats rouges de la mitraille<br>Sifflent tout le jour par l'infini du ciel bleu »<span class=\"ref\">Rimbaud, « Le Mal »</span>", choix: ["Une antithèse entre le rouge de la guerre et le bleu du ciel", "Une litote qui atténue la violence des bombardements", "Un zeugme qui associe un mot concret et un mot abstrait"], bon: 0,
            expl: "Les couleurs s'opposent : la violence humaine (« crachats rouges ») souille l'harmonie de la nature (« ciel bleu »)." },
          { q: "Au début du chapitre 3 de Candide, Voltaire écrit que rien n'était « si beau » que les deux armées, avant de décrire un massacre. Quelle figure ?", choix: ["Une antiphrase", "Une prosopopée", "Une synecdoque"], bon: 0,
            expl: "L'éloge est ironique : Voltaire pense le contraire. L'antiphrase dénonce la guerre en feignant de l'admirer." },
          { q: "Quelle construction reconnais-tu ?", doc: "« Il faut manger pour vivre et non pas vivre pour manger »", choix: ["Un chiasme", "Une anaphore", "Une gradation"], bon: 0, expl: "manger / vivre, puis vivre / manger : les termes sont repris en ordre inverse (A B / B A)." },
          { q: "Quel son est répété, et pour quel effet ?", doc: "« Pour qui sont ces serpents qui sifflent sur vos têtes ? »<span class=\"ref\">Racine, Andromaque</span>", choix: ["Allitération en [s] : on entend le sifflement des serpents", "Assonance en [a] : le vers exprime la joie d'Oreste", "Allitération en [r] : le vers imite un grondement"], bon: 0,
            expl: "Le vers fait entendre ce qu'il décrit : c'est une harmonie imitative. Oreste, pris de folie, croit voir les Furies." },
          { q: "« Vêtu de probité candide et de lin blanc » : pourquoi est-ce un zeugme ?", choix: ["Le participe « vêtu » a deux compléments, l'un abstrait (probité), l'autre concret (lin)", "Deux mots de sens contraire, « probité » et « candide », sont réunis dans le même groupe", "Le même mot est repris en début de vers pour insister sur la pureté de Booz"], bon: 0,
            expl: "Hugo attelle une qualité morale et un vêtement : le blanc du lin devient l'image de la pureté de Booz." },
          { q: "Quelle figure ?", doc: "« Je vis, je meurs ; je me brûle et me noie »<span class=\"ref\">Louise Labé</span>", choix: ["Des antithèses", "Des euphémismes", "Une périphrase"], bon: 0,
            expl: "vivre / mourir, brûler / se noyer : les contraires disent les états opposés que l'amour fait traverser." }
        ] }
    ]
  },
  {
    id: "registres", titre: "Les registres littéraires", resume: "Ce que le texte veut faire ressentir : comique, tragique, lyrique, épique…",
    etapes: [
      { t: "lecon", titre: "Une histoire de cloches",
        texte: `<p>Le mot <em>registre</em> vient du bas latin <i>registrum campanae</i>, « corde de cloche ». Dans un carillon, chaque cloche a sa corde : selon celle que l'on tire, le son est clair ou grave, gai ou triste. En littérature, le registre désigne de la même façon <strong>l'effet que le texte cherche à produire sur son lecteur</strong>.</p>
<aside class="cle"><p>Un registre se reconnaît à trois choses : une <strong>émotion</strong> visée, des <strong>thèmes</strong> qui lui sont propres, des <strong>procédés</strong> qui reviennent. Il traverse toutes les époques : ne le confonds pas avec un mouvement littéraire.</p></aside>
<div class="table"><table><tr><th>Registre</th><th>Émotion visée</th><th>Genre d'origine</th><th>Thèmes et procédés récurrents</th></tr>
<tr><td>Comique</td><td>Le rire</td><td>La farce, la comédie</td><td>Comique de situation, de répétition, de caractère, de mots, de gestes ; quiproquos, exagérations, jeux de mots. <i>Castigat ridendo mores</i> : corriger les mœurs par le rire.</td></tr>
<tr><td>Burlesque</td><td>Le rire</td><td>Le contre-épique</td><td>Traiter un sujet noble de façon familière, ou un sujet vulgaire de façon noble ; caricatures, travestissements.</td></tr>
<tr><td>Épique</td><td>L'admiration, la fascination, l'effroi</td><td>L'épopée</td><td>Exploits d'un héros, dimension surhumaine ; hyperboles, superlatifs, énumérations, pluriels et termes collectifs, vision tranchée du bien et du mal.</td></tr>
<tr><td>Tragique</td><td>La terreur et la pitié</td><td>La tragédie</td><td>L'homme face à des forces qui le dépassent (dieux, destin, passions) ; fatalité, dilemme ; registre soutenu, lexique de la mort, interrogations, exclamations.</td></tr>
<tr><td>Pathétique</td><td>La compassion</td><td>Le théâtre, le roman</td><td>Une souffrance qui émeut (grec <i>pathos</i>), sans idée de fatalité ; lexique des sentiments, hyperboles, exclamations.</td></tr>
<tr><td>Lyrique</td><td>Le partage de sentiments intimes</td><td>La poésie lyrique</td><td>Expression du moi : 1re et 2e personnes, apostrophes, exclamations, lexique de l'émotion, images, musicalité.</td></tr>
<tr><td>Élégiaque</td><td>La mélancolie</td><td>L'élégie (« chant du deuil »)</td><td>Une forme du lyrique : la plainte, le regret de ce qui est perdu.</td></tr>
<tr><td>Fantastique</td><td>La peur, l'angoisse</td><td>Le roman et la nouvelle fantastiques</td><td>Irruption du mystérieux dans la vie ordinaire ; doute entre explication naturelle et surnaturelle ; point de vue interne, lexique de l'étrange.</td></tr></table></div>
<p>On parle aussi couramment de tonalité <strong>satirique</strong> (critiquer en se moquant) et <strong>polémique</strong> (attaquer une idée ou une personne). Un même texte peut mêler plusieurs registres.</p>` },
      { t: "tri", titre: "Quel registre ?", q: "Quel registre domine dans cet extrait ?",
        categories: ["Comique", "Épique", "Tragique", "Pathétique", "Lyrique", "Élégiaque", "Fantastique"],
        items: [
          { txt: "« Au voleur ! au voleur ! à l'assassin ! au meurtrier ! Justice, juste Ciel ! je suis perdu, je suis assassiné, on m'a coupé la gorge, on m'a dérobé mon argent. » (Molière, L'Avare)", cat: "Comique", expl: "L'excès d'Harpagon, qui parle de son argent comme de sa vie, fait rire : comique de caractère et de mots." },
          { txt: "« Waterloo ! Waterloo ! Waterloo ! morne plaine ! / Comme une onde qui bout dans une urne trop pleine » (Hugo, « L'Expiation »)", cat: "Épique", expl: "Une bataille aux dimensions démesurées, des armées comparées à des forces naturelles : c'est le souffle épique." },
          { txt: "« Ce n'est plus une ardeur dans mes veines cachée : / C'est Vénus tout entière à sa proie attachée. » (Racine, Phèdre)", cat: "Tragique", expl: "Phèdre est la proie d'une déesse : la passion est une fatalité contre laquelle elle ne peut rien." },
          { txt: "« Où vont tous ces enfants dont pas un seul ne rit ? / Ces doux êtres pensifs que la fièvre maigrit ? » (Hugo, « Melancholia »)", cat: "Pathétique", expl: "La souffrance d'enfants victimes du travail doit susciter la compassion, et l'indignation." },
          { txt: "« Ô temps ! suspends ton vol, et vous, heures propices ! / Suspendez votre cours » (Lamartine, « Le Lac »)", cat: "Lyrique", expl: "Apostrophes, exclamations, expression d'un sentiment personnel face au temps qui fuit." },
          { txt: "« Un seul être vous manque, et tout est dépeuplé. » (Lamartine, « L'Isolement »)", cat: "Élégiaque", expl: "Plainte mélancolique sur la perte de l'être aimé : le lyrisme prend ici la forme de l'élégie." },
          { txt: "« on y voyait comme en plein jour, et je ne me vis pas dans ma glace ! » (Maupassant, Le Horla)", cat: "Fantastique", expl: "Un fait inexplicable surgit dans un cadre quotidien, raconté par un narrateur qui doute de sa raison." },
          { txt: "« Par les soirs bleus d'été, j'irai dans les sentiers […] Et j'irai loin, bien loin, comme un bohémien, / Par la Nature, heureux comme avec une femme. » (Rimbaud, « Sensation »)", cat: "Lyrique", expl: "Le « je » exprime un bonheur intime, sensuel, au contact de la nature." }
        ] }
    ]
  },
  {
    id: "interpreter", titre: "Du procédé au sens", resume: "S'entraîner à la dernière étape, la plus payante : interpréter",
    etapes: [
      { t: "lecon", titre: "Trois niveaux de remarque",
        texte: `<p>Devant le dernier vers du « Dormeur du val », « Il a deux trous rouges au côté droit », trois élèves écrivent :</p>
<div class="table"><table><tr><th>Niveau</th><th>Ce que l'élève écrit</th><th>Ce qu'en pense le correcteur</th></tr>
<tr><td>Paraphrase</td><td>« Le soldat a deux blessures sur le côté. »</td><td>Tu redis le texte. Aucun point.</td></tr>
<tr><td>Catalogue</td><td>« Il y a un euphémisme et une couleur. »</td><td>Tu nommes sans expliquer. Presque rien.</td></tr>
<tr><td>Interprétation</td><td>« La périphrase "deux trous rouges" désigne les blessures sans nommer la mort. Le mot "trou" reprend le "trou de verdure" du premier vers : le cadre accueillant se referme en tombe, et le lecteur comprend d'un coup que le dormeur est un mort. »</td><td>Tu cites, tu nommes, tu expliques l'effet, tu relies au sens du poème.</td></tr></table></div>
<aside class="cle"><p>Pour passer au troisième niveau, pose-toi toujours la question : <strong>« Et alors ? Qu'est-ce que cela change pour le lecteur ? »</strong></p></aside>` },
      { t: "quiz", titre: "Choisir la meilleure interprétation",
        questions: [
          { q: "Quelle remarque est la meilleure ?", doc: "« Dort ; il est étendu dans l'herbe, sous la nue »<span class=\"ref\">Rimbaud, « Le Dormeur du val », v. 7</span>", choix: ["« Le verbe \"Dort\", rejeté en tête de vers et isolé par le point-virgule, est mis en relief : l'insistance sur le sommeil finit par inquiéter. »", "« Au vers 7, le soldat dort, il est étendu dans l'herbe, sous la nue, c'est-à-dire sous le ciel, comme s'il faisait la sieste en plein été. »", "« On remarque au vers 7 un rejet du verbe \"Dort\", ainsi qu'un point-virgule et la rime \"nue\", qui est une rime féminine. »"], bon: 0,
            expl: "La première remarque décrit le procédé (rejet, ponctuation), puis dit son effet. Les deux autres sont une paraphrase et un catalogue." },
          { q: "Quelle remarque est la meilleure ?", doc: "« Oh ! là ! là ! que d'amours splendides j'ai rêvées ! »<span class=\"ref\">Rimbaud, « Ma Bohème », v. 4</span>", choix: ["« Le poète a beaucoup rêvé d'amour pendant sa fugue, et il le dit avec enthousiasme en s'adressant à sa Muse au vers 4. »", "« L'interjection familière \"Oh ! là ! là !\" tranche avec le vocabulaire noble de \"Muse\" et \"féal\" : Rimbaud se moque gentiment de ses rêves d'adolescent. »", "« Le vers 4 contient trois points d'exclamation, une interjection, une hyperbole avec \"splendides\" et un passé composé, \"j'ai rêvées\". »"], bon: 1,
            expl: "La bonne réponse relie le procédé (rupture de niveau de langue) à une attitude : l'autodérision." },
          { q: "Quelle remarque est la meilleure ?", doc: "« Rien n'était si beau, si leste, si brillant, si bien ordonné que les deux armées. »<span class=\"ref\">Voltaire, Candide, chap. 3</span>", choix: ["« L'accumulation d'adjectifs mélioratifs, renforcée par l'anaphore de \"si\", présente la guerre comme un spectacle : cet éloge excessif est une antiphrase. »", "« L'accumulation d'adjectifs mélioratifs, renforcée par l'anaphore de \"si\", montre que Voltaire admire l'ordre et la beauté des armées de son temps. »", "« La phrase contient une accumulation de quatre adjectifs, une anaphore de l'adverbe \"si\" et un superlatif, \"rien n'était si beau\". »"], bon: 0,
            expl: "Attention au contresens de la deuxième réponse : Voltaire est ironique. Repérer le registre évite ce genre d'erreur." },
          { q: "Quelle remarque est la meilleure ?", doc: "« On n'est pas sérieux, quand on a dix-sept ans. »<span class=\"ref\">Rimbaud, « Roman », v. 1</span>", choix: ["« Rimbaud écrit ce vers parce qu'il a lui-même dix-sept ans et qu'il veut raconter sa propre histoire d'amour de jeunesse. »", "« Le pronom \"on\" et le présent de vérité générale donnent au vers l'allure d'une maxime : le poète fait de son expérience une loi de la jeunesse. »", "« Le vers contient une négation, \"ne… pas\", une subordonnée de temps introduite par \"quand\" et un pronom indéfini, \"on\". »"], bon: 1,
            expl: "Pronom indéfini + présent de vérité générale : la grammaire sert l'interprétation." }
        ] },
      { t: "ouvert", titre: "À toi : une remarque complète",
        consigne: "<p>Rédige une remarque complète (cite, nomme, analyse, interprète) sur les deux vers suivants. Trois ou quatre phrases suffisent.</p>",
        doc: "« Nature, berce-le chaudement : il a froid. »<span class=\"ref\">Rimbaud, « Le Dormeur du val », v. 11</span>",
        aide: "<p>Regarde : à qui le poète s'adresse-t-il ? À quel mode est le verbe ? Quel rôle la Nature joue-t-elle ? Que laisse deviner « il a froid » ?</p>",
        corrige: "<p>Au vers 11, le poète s'adresse directement à la « Nature » par une <strong>apostrophe</strong>, et la <strong>personnifie</strong> : le verbe « berce » en fait une mère penchée sur son enfant. L'<strong>impératif</strong> a ici la valeur d'une prière, qui trahit l'émotion du poète devant ce soldat si jeune. Mais la fin du vers inquiète : « il a froid » <strong>s'oppose</strong> à « chaudement » et au soleil qui baigne la scène. Ce froid anormal est un indice de la mort, que le lecteur ne comprendra pleinement qu'au dernier vers.</p>",
        criteres: ["J'ai cité le texte entre guillemets", "J'ai nommé au moins deux procédés (apostrophe, personnification, impératif, antithèse…)", "J'ai expliqué l'effet de chaque procédé", "J'ai relié ma remarque au sens du poème : la mort que le texte laisse deviner", "Je n'ai pas simplement redit le vers avec d'autres mots"] }
    ]
  }
  ]
});
