/* Rubrique 3 : la versification, avec les Cahiers de Douai de Rimbaud (1870). */
SITE.push({
  id: "versification", court: "Versification", titre: "La versification",
  sous: "Compter, rimer, rythmer : les Cahiers de Douai comme terrain d'exercice.",
  intro: "Tous les exercices portent sur des vers de Rimbaud, tirés des Cahiers de Douai. Lis-les à voix haute : la versification s'entend avant de se calculer.",
  modules: [
  {
    id: "syllabes", titre: "Compter les syllabes", resume: "Le « e » muet, l'élision, la diérèse et la synérèse",
    etapes: [
      { t: "lecon", titre: "Les règles du décompte",
        texte: `<p>En poésie, on compte les syllabes <strong>prononcées</strong>. Tout se joue sur la lettre <strong>e</strong>.</p>
<div class="table"><table><tr><th>Situation du « e »</th><th>Règle</th><th>Exemple</th></tr>
<tr><td>Devant une consonne</td><td>Il <strong>compte</strong>.</td><td>« fou/ler/ l'her/<mark>be</mark>/ me/nue » : her-be = 2 syllabes</td></tr>
<tr><td>Devant une voyelle ou un h muet</td><td>Il <strong>s'élide</strong> : il ne compte pas.</td><td>« ver/du/r<mark>(e)</mark> où/ chan/t<mark>(e)</mark> u/ne/ ri/vière »</td></tr>
<tr><td>À la fin du vers</td><td>Il ne compte <strong>jamais</strong> (même suivi de -s ou -nt).</td><td>« … ri/viè<mark>re</mark> » : la dernière syllabe est « vière »</td></tr>
<tr><td>Suivi de -s ou -nt à l'intérieur du vers</td><td>Il <strong>compte</strong>, même devant une voyelle.</td><td>« trous/ rou/<mark>ges</mark>/ au/ cô/té/ droit »</td></tr></table></div>
<h3>Diérèse et synérèse</h3>
<p>Quand deux voyelles se suivent (<em>ion, ieu, ien, ia, ui…</em>), le poète peut les prononcer :</p>
<ul><li>en <strong>une</strong> syllabe : c'est la <strong>synérèse</strong>, la prononciation courante (« ciel », « pieds », « rien ») ;</li>
<li>en <strong>deux</strong> syllabes : c'est la <strong>diérèse</strong>, qui étire le mot et le met en valeur : « bo/hé/mi/en », « sé/ri/eux », « O/phé/li/a ».</li></ul>
<aside class="astuce"><p><strong>La méthode</strong> : compte d'abord normalement. S'il te manque une syllabe pour retrouver le mètre des vers voisins, cherche une diérèse. S'il y en a une de trop, cherche un « e » que tu as compté à tort.</p></aside>
<h3>Un exemple entièrement découpé</h3>
<blockquote class="doc">C'est/ un/ trou/ de/ ver/du/r(e) où/ chan/t(e) u/ne/ ri/vière<span class="ref">12 syllabes : un alexandrin. Deux « e » élidés, un « e » compté (u-ne), un « e » final muet.</span></blockquote>` },
      { t: "quiz", titre: "Compte les syllabes",
        intro: "<p>Écris le nombre de syllabes de chaque vers, en chiffres.</p>",
        questions: [
          { q: "Combien de syllabes ?", doc: "« Par les soirs bleus d'été, j'irai dans les sentiers »<span class=\"ref\">« Sensation »</span>", r: ["12", "douze"], expl: "Par/ les/ soirs/ bleus/ d'é/té,/ j'i/rai/ dans/ les/ sen/tiers : un alexandrin sans piège." },
          { q: "Combien de syllabes ?", doc: "« – Elle était fort déshabillée »<span class=\"ref\">« Première soirée »</span>", r: ["8", "huit"], expl: "E/ll(e) é/tait/ fort/ dé/sha/bi/llée : le « e » de « Elle » s'élide devant « était », le « e » final ne compte pas. Un octosyllabe." },
          { q: "Combien de syllabes ?", doc: "« Avec des coussins bleus »<span class=\"ref\">« Rêvé pour l'hiver »</span>", r: ["6", "six"], expl: "A/vec/ des/ cou/ssins/ bleus : un hexasyllabe." },
          { q: "Combien de syllabes ?", doc: "« Picoté par les blés, fouler l'herbe menue »<span class=\"ref\">« Sensation »</span>", r: ["12", "douze"], expl: "Pi/co/té/ par/ les/ blés,/ fou/ler/ l'her/be/ me/nue : le « e » de « herbe » compte (devant consonne), celui de « menue » ne compte pas (fin de vers)." },
          { q: "Combien de syllabes, en respectant le mètre du poème ?", doc: "« Et j'irai loin, bien loin, comme un bohémien »<span class=\"ref\">« Sensation »</span>", r: ["12", "douze"], expl: "Et/ j'i/rai/ loin,/ bien/ loin,/ co/mm(e) un/ bo/hé/mi/en : il faut une diérèse sur « bohémi-en » pour obtenir douze syllabes. Le mot s'allonge, comme la route." },
          { q: "Combien de syllabes, en respectant le mètre du poème ?", doc: "« On n'est pas sérieux, quand on a dix-sept ans. »<span class=\"ref\">« Roman »</span>", r: ["12", "douze"], expl: "On/ n'est/ pas/ sé/ri/eux,/ quand/ on/ a/ dix/-sept/ ans : diérèse sur « sé-ri-eux ». Le poète s'amuse à faire traîner justement le mot « sérieux »." },
          { q: "Combien de syllabes ?", doc: "« La blanche Ophélia flotte comme un grand lys »<span class=\"ref\">« Ophélie »</span>", r: ["12", "douze"], expl: "La/ blan/ch(e) O/phé/li/a/ flo/tte/ co/mm(e) un/ grand/ lys : deux élisions, une diérèse sur « Ophéli-a », et le « e » de « flotte » qui compte." },
          { q: "Combien de syllabes ?", doc: "« Un soldat jeune, bouche ouverte, tête nue »<span class=\"ref\">« Le Dormeur du val »</span>", r: ["12", "douze"], expl: "Un/ sol/dat/ jeu/ne,/ bou/ch(e) ou/ver/te,/ tê/te/ nue : le « e » de « jeune », « ouverte » et « tête » compte ; celui de « bouche » s'élide." },
          { q: "Combien de syllabes ?", doc: "« Tranquille. Il a deux trous rouges au côté droit. »<span class=\"ref\">« Le Dormeur du val »</span>", r: ["12", "douze"], expl: "Tran/qui/ll(e). Il/ a/ deux/ trous/ rou/ges/ au/ cô/té/ droit : « rouges » se termine par -es, son « e » compte même devant « au »." }
        ] },
      { t: "quiz", titre: "Le « e » compte-t-il ?",
        questions: [
          { q: "Le « e » surligné compte-t-il ?", doc: "« Mon uniqu<mark>e</mark> culotte avait un large trou. »", choix: ["Oui : il est devant une consonne", "Non : il s'élide devant une voyelle"], bon: 0, expl: "u/ni/que/ cu/lo/tt(e) a/vait : « unique » devant « culotte » garde son « e »." },
          { q: "Le « e » surligné compte-t-il ?", doc: "« Mon unique culott<mark>e</mark> avait un large trou. »", choix: ["Oui : il est devant une consonne", "Non : il s'élide devant une voyelle"], bon: 1, expl: "« culotte avait » : le « e » disparaît devant le « a »." },
          { q: "Le « e » surligné compte-t-il ?", doc: "« Tandis que les crachats rouges de la mitraill<mark>e</mark> »", choix: ["Oui : il est prononcé, comme tout « e »", "Non : il est à la fin du vers"], bon: 1, expl: "Le « e » final d'un vers ne se compte jamais : il signale une rime féminine." },
          { q: "Comment s'appelle la prononciation de « bohémien » en quatre syllabes (bo-hé-mi-en) ?", choix: ["Une diérèse", "Une synérèse", "Une élision"], bon: 0, expl: "La diérèse sépare deux voyelles d'ordinaire prononcées ensemble." },
          { q: "Dans « Sifflent tout le jour par l'infini du ciel bleu », « ciel » compte pour une syllabe. Comment s'appelle cette prononciation ?", choix: ["Une synérèse", "Une diérèse", "Un hiatus"], bon: 0, expl: "Les deux voyelles sont prononcées en une seule émission de voix : c'est l'usage courant." }
        ] }
    ]
  },
  {
    id: "metres", titre: "Les mètres, les strophes, le sonnet", resume: "Nommer le vers et la forme du poème",
    etapes: [
      { t: "lecon", titre: "Nommer ce que l'on voit",
        texte: `<h3>Les vers</h3>
<div class="table"><table><tr><th>Nom</th><th>Syllabes</th><th>Caractère</th></tr>
<tr><td>Alexandrin</td><td>12</td><td>Le grand vers français : ample, solennel. C'est celui de la tragédie et de la plupart des sonnets.</td></tr>
<tr><td>Décasyllabe</td><td>10</td><td>Plus vif ; le vers de la poésie lyrique du XVI<sup>e</sup> siècle.</td></tr>
<tr><td>Octosyllabe</td><td>8</td><td>Léger, proche de la chanson.</td></tr>
<tr><td>Hexasyllabe</td><td>6</td><td>Bref, souvent associé à un vers plus long.</td></tr>
<tr><td>Vers libre</td><td>variable</td><td>Ni mètre fixe ni rime obligatoire : la modernité.</td></tr></table></div>
<p>Les vers <strong>pairs</strong> donnent une impression d'équilibre ; les vers <strong>impairs</strong> (7, 9, 11 syllabes), plus rares, une impression de fluidité ou de déséquilibre. Un poème <strong>isométrique</strong> n'emploie qu'un seul mètre ; un poème <strong>hétérométrique</strong> en mêle plusieurs.</p>
<h3>Les strophes</h3>
<p>Distique (2 vers), tercet (3), quatrain (4), quintil (5), sizain (6), huitain (8), dizain (10).</p>
<h3>Le sonnet</h3>
<p>Forme fixe de <strong>quatorze vers</strong> venue d'Italie : deux quatrains, puis deux tercets. Le passage des quatrains aux tercets, appelé <strong>volta</strong>, marque souvent un changement de ton ou d'idée. Le dernier vers, la <strong>chute</strong> (ou pointe), crée un effet de surprise.</p>
<p>Dans le sonnet régulier, les deux quatrains reprennent les mêmes rimes embrassées (ABBA ABBA). Rimbaud prend des libertés : ses quatrains changent de rimes, ou les croisent. On parle de <strong>sonnet irrégulier</strong> (ou « libertin »).</p>
<aside class="cle"><p>Sur les vingt-deux poèmes des Cahiers de Douai, une douzaine sont des sonnets : « Le Dormeur du val », « Ma Bohème », « Le Mal », « Au Cabaret-Vert », « Vénus anadyomène », « Rêvé pour l'hiver »… Rimbaud a seize ans : il maîtrise la forme et commence déjà à la bousculer.</p></aside>` },
      { t: "quiz", titre: "Nommer le vers et la forme",
        questions: [
          { q: "Quel est le mètre de ce vers ?", doc: "« Mais l'amour infini me montera dans l'âme »", choix: ["Alexandrin", "Décasyllabe", "Octosyllabe"], bon: 0, expl: "Mais/ l'a/mour/ in/fi/ni/ me/ mon/te/ra/ dans/ l'âme : 12 syllabes." },
          { q: "Quel est le mètre de ces vers ?", doc: "« – Elle était fort déshabillée<br>Et de grands arbres indiscrets »<span class=\"ref\">« Première soirée »</span>", choix: ["Octosyllabe", "Alexandrin", "Hexasyllabe"], bon: 0, expl: "Huit syllabes : un vers léger pour une scène de séduction légère." },
          { q: "Que peux-tu dire de la forme de cette strophe ?", doc: "« L'hiver, nous irons dans un petit wagon rose<br>Avec des coussins bleus.<br>Nous serons bien. Un nid de baisers fous repose<br>Dans chaque coin moelleux. »<span class=\"ref\">« Rêvé pour l'hiver »</span>", choix: ["Un quatrain hétérométrique : alexandrins et hexasyllabes alternent", "Un quatrain isométrique : quatre alexandrins de douze syllabes", "Un quatrain d'octosyllabes, interrompu par deux vers courts"], bon: 0,
            expl: "12 / 6 / 12 / 6. Le vers court, deux fois plus bref, donne à la rêverie un balancement, comme celui du train." },
          { q: "« Sensation » compte deux quatrains d'alexandrins. Le poème est donc :", choix: ["Isométrique", "Hétérométrique", "En vers libres"], bon: 0, expl: "Un seul mètre du début à la fin." },
          { q: "Comment se compose un sonnet ?", choix: ["Deux quatrains puis deux tercets", "Trois quatrains et un distique", "Quatre tercets et un distique"], bon: 0, expl: "Quatorze vers : 4 + 4 + 3 + 3." },
          { q: "Dans un sonnet, comment appelle-t-on le dernier vers lorsqu'il crée un effet de surprise ?", choix: ["La chute", "La césure", "Le rejet"], bon: 0, expl: "« Il a deux trous rouges au côté droit » : la chute du « Dormeur du val » oblige à relire tout le poème." },
          { q: "Comment s'appelle une strophe de trois vers ?", choix: ["Un tercet", "Un distique", "Un quintil"], bon: 0, expl: "Distique : 2 ; tercet : 3 ; quatrain : 4." }
        ] }
    ]
  },
  {
    id: "rimes", titre: "Les rimes", resume: "Disposition, genre et richesse",
    etapes: [
      { t: "lecon", titre: "Trois choses à dire d'une rime",
        texte: `<h3>1. La disposition</h3>
<div class="table"><table><tr><th>Nom</th><th>Schéma</th><th>Exemple</th></tr>
<tr><td>Suivies (ou plates)</td><td>AABB</td><td>comme / somme (« Le Dormeur du val », v. 9-10)</td></tr>
<tr><td>Croisées</td><td>ABAB</td><td>sentiers / menue / pieds / nue (« Sensation »)</td></tr>
<tr><td>Embrassées</td><td>ABBA</td><td>crevées / idéal / féal / rêvées (« Ma Bohème »)</td></tr></table></div>
<h3>2. Le genre</h3>
<p>Une rime est <strong>féminine</strong> quand le vers se termine par un « e » muet (menu<mark>e</mark>, rêvé<mark>es</mark>, raill<mark>e</mark>), <strong>masculine</strong> dans tous les autres cas (sentiers, idéal, froid). La règle classique veut qu'elles <strong>alternent</strong>. Cela n'a rien à voir avec le genre grammatical des mots.</p>
<h3>3. La richesse</h3>
<p>On compte les <strong>sons</strong> communs (pas les lettres), en partant de la dernière voyelle prononcée.</p>
<div class="table"><table><tr><th>Qualité</th><th>Sons communs</th><th>Exemple</th></tr>
<tr><td>Pauvre</td><td>1 (la voyelle seule)</td><td>bl<mark>eu</mark> / f<mark>eu</mark></td></tr>
<tr><td>Suffisante</td><td>2</td><td>t<mark>rou</mark> / frou-f<mark>rou</mark> ; <mark>âme</mark> / f<mark>emme</mark></td></tr>
<tr><td>Riche</td><td>3 ou plus</td><td>id<mark>éal</mark> / f<mark>éal</mark> ; riv<mark>ière</mark> / f<mark>ière</mark></td></tr></table></div>
<aside class="astuce"><p><strong>Le plus important : le sens.</strong> La rime rapproche deux mots. Demande-toi toujours ce que ce rapprochement produit : « idéal » et « féal » (serviteur fidèle) associent le rêve et la dévotion à la Muse ; « froid » et « droit » lient la mort et la blessure.</p></aside>` },
      { t: "quiz", titre: "Analyser les rimes",
        questions: [
          { q: "Comment les rimes sont-elles disposées ?", doc: "« C'est un trou de verdure où chante une rivière<br>Accrochant follement aux herbes des haillons<br>D'argent ; où le soleil, de la montagne fière,<br>Luit : c'est un petit val qui mousse de rayons. »", choix: ["Croisées (ABAB)", "Embrassées (ABBA)", "Suivies (AABB)"], bon: 0, fixe: true,
            expl: "rivière / haillons / fière / rayons. Dans un sonnet régulier, on attendrait des rimes embrassées : Rimbaud s'en écarte." },
          { q: "Comment les rimes sont-elles disposées ?", doc: "« Je m'en allais, les poings dans mes poches crevées ;<br>Mon paletot aussi devenait idéal ;<br>J'allais sous le ciel, Muse ! et j'étais ton féal ;<br>Oh ! là ! là ! que d'amours splendides j'ai rêvées ! »", choix: ["Croisées (ABAB)", "Embrassées (ABBA)", "Suivies (AABB)"], bon: 1, fixe: true,
            expl: "crevées / idéal / féal / rêvées : la rime A « embrasse » la rime B." },
          { q: "La rime « crevées / rêvées » est :", choix: ["Féminine : les vers se terminent par un « e » muet", "Masculine : « crevées » est un participe au masculin"], bon: 0, expl: "Le genre de la rime ne dépend que de la terminaison en « e » muet (ici -ées)." },
          { q: "Quelle est la richesse de la rime « idéal / féal » ?", choix: ["Riche : trois sons communs", "Suffisante : deux sons communs", "Pauvre : un seul son commun"], bon: 0, fixe: true, expl: "é-a-l : trois sons." },
          { q: "Quelle est la richesse de la rime « bleu / feu » (« Le Mal ») ?", choix: ["Riche : trois sons communs", "Suffisante : deux sons communs", "Pauvre : un seul son commun"], bon: 2, fixe: true, expl: "Les consonnes qui précèdent (l, f) sont différentes : un seul son en commun." },
          { q: "Quelle est la richesse de la rime « narine / poitrine » ?", choix: ["Riche : trois sons communs", "Suffisante : deux sons communs", "Pauvre : un seul son commun"], bon: 0, fixe: true, expl: "r-i-n : trois sons communs (le « e » final est muet)." },
          { q: "Dans le dernier tercet du « Dormeur du val », « froid » (v. 11) rime avec « droit » (v. 14). Que produit ce rapprochement ?", choix: ["Il relie le froid du corps à la blessure : les deux indices de la mort se répondent", "Il crée un effet comique en rapprochant deux mots que tout oppose", "Il n'a aucun effet particulier : c'est une contrainte imposée par la forme"], bon: 0,
            expl: "La rime n'est jamais un simple ornement : elle fait dialoguer les mots à distance." },
          { q: "Dans « Sensation », les rimes « sentiers / menue / pieds / nue » respectent-elles l'alternance classique ?", choix: ["Oui : masculine, féminine, masculine, féminine", "Non : les quatre rimes sont masculines, sans « e » muet"], bon: 0, expl: "« menue » et « nue » se terminent par un « e » muet : rimes féminines." }
        ] }
    ]
  },
  {
    id: "rythme", titre: "Le rythme du vers", resume: "Césure, hémistiches, coupes, enjambement, rejet et contre-rejet",
    etapes: [
      { t: "lecon", titre: "Quand la phrase et le vers s'accordent, ou se disputent",
        texte: `<h3>À l'intérieur du vers</h3>
<ul><li>La <strong>césure</strong> est la pause principale de l'alexandrin, après la sixième syllabe. Elle le partage en deux <strong>hémistiches</strong> (6 // 6).</li>
<li>Les <strong>coupes</strong> sont les pauses secondaires, après chaque syllabe accentuée. Un alexandrin classique a souvent quatre accents (tétramètre) : « Par les soirs bleus / d'été, // j'irai / dans les sentiers » (4 / 2 // 2 / 4).</li>
<li>Le <strong>trimètre</strong>, cher aux romantiques, divise l'alexandrin en trois mesures (4 / 4 / 4) et efface la césure.</li></ul>
<h3>D'un vers à l'autre</h3>
<p>Dans le vers classique, la phrase s'arrête avec le vers. Quand elle déborde, il y a discordance.</p>
<div class="table"><table><tr><th>Procédé</th><th>Définition</th><th>Exemple</th><th>Effet</th></tr>
<tr><td>Enjambement</td><td>La phrase se poursuit sur le vers suivant, sans pause à la rime.</td><td>« je tirais les élastiques / De mes souliers blessés »</td><td>Fluidité, élan, impression de prose.</td></tr>
<tr><td>Rejet</td><td>Un élément bref, lié par le sens au vers précédent, est rejeté au <strong>début</strong> du vers suivant.</td><td>« … la nuque baignant dans le frais cresson bleu, / <mark>Dort</mark> ; »</td><td>Très forte mise en relief du mot rejeté.</td></tr>
<tr><td>Contre-rejet</td><td>Un élément bref, lié par le sens au vers suivant, est placé à la <strong>fin</strong> du vers.</td><td>« <mark>Souriant comme</mark> / Sourirait un enfant malade »</td><td>Attente, suspension, mise en valeur.</td></tr></table></div>
<aside class="cle"><p>Rimbaud multiplie rejets et enjambements : il fait craquer l'alexandrin. Dans « Le Dormeur du val », les rejets isolent « D'argent », « Luit », « Dort », « Tranquille » : chacun de ces mots mérite un commentaire.</p></aside>
<aside class="astuce"><p><strong>À l'oral</strong>, ta lecture doit faire entendre ces effets : marque une légère suspension à la fin du vers même s'il y a enjambement, et détache le mot rejeté.</p></aside>` },
      { t: "quiz", titre: "Repérer et interpréter",
        questions: [
          { q: "Où se trouve la césure dans cet alexandrin ?", doc: "« Mon paletot aussi devenait idéal »", choix: ["Après « aussi » (6 // 6)", "Après « paletot » (4 // 8)", "Après « devenait » (9 // 3)"], bon: 0, expl: "Mon/ pa/le/tot/ au/ssi // de/ve/nait/ i/dé/al." },
          { q: "Quel procédé observes-tu entre ces deux vers ?", doc: "« – Petit-Poucet rêveur, j'égrenais dans ma course<br><mark>Des rimes.</mark> Mon auberge était à la Grande-Ourse. »<span class=\"ref\">« Ma Bohème »</span>", choix: ["Un rejet", "Un contre-rejet", "Une césure"], bon: 0,
            expl: "Le COD « Des rimes », attendu à la fin du vers précédent, est rejeté au début du suivant." },
          { q: "Quel est l'effet de ce rejet de « Des rimes » ?", choix: ["Il crée la surprise : là où le Petit Poucet semait des cailloux, le poète sème des vers", "Il ralentit le vers pour faire sentir la fatigue du marcheur après des jours de route", "Il souligne la tristesse du poète, qui a perdu son chemin comme le Petit Poucet"], bon: 0,
            expl: "On attendait « des cailloux » : le rejet révèle que cette fugue est aussi une naissance à la poésie." },
          { q: "Quel procédé ?", doc: "« Les pieds dans les glaïeuls, il dort. <mark>Souriant comme</mark><br>Sourirait un enfant malade, il fait un somme »", choix: ["Un contre-rejet", "Un rejet simple", "Un trimètre romantique"], bon: 0,
            expl: "« Souriant comme » commence une phrase qui se développe au vers suivant : l'élément bref est en fin de vers." },
          { q: "Quel procédé, et quel effet ?", doc: "« Il dort dans le soleil, la main sur sa poitrine<br><mark>Tranquille.</mark> Il a deux trous rouges au côté droit. »", choix: ["Un rejet : l'adjectif isolé insiste une dernière fois sur le calme, avant la révélation brutale", "Un contre-rejet : l'adjectif, placé en fin de phrase, annonce la blessure qui va suivre", "Un enjambement : la phrase coule d'un vers à l'autre et prolonge le sommeil du soldat"], bon: 0,
            expl: "Le point après « Tranquille » marque un silence. La phrase suivante, sèche et factuelle, tombe comme un constat." },
          { q: "Que remarques-tu sur le rythme de ce vers ?", doc: "« – Au Cabaret-Vert : je demandai des tartines »", choix: ["La sixième syllabe tombe sur « je » : l'alexandrin est disloqué et se rapproche de la prose", "La césure est régulière, après « Cabaret-Vert », et partage le vers en deux moitiés égales", "C'est un octosyllabe, plus léger, qui rompt avec les alexandrins du reste du sonnet"], bon: 0,
            expl: "Au/ Ca/ba/ret/-Vert :/ je // de/man/dai… La pause réelle est après la cinquième syllabe. Rimbaud raconte un moment simple avec un vers volontairement familier." },
          { q: "Quel procédé entre ces deux vers ?", doc: "« je demandai des tartines<br>De beurre et du jambon qui fût à moitié froid. »", choix: ["Un enjambement", "Une diérèse sur « tartines »", "Une anaphore de « De »"], bon: 0, expl: "Le groupe nominal « des tartines de beurre » est à cheval sur les deux vers : la phrase coule comme un récit." }
        ] }
    ]
  },
  {
    id: "atelier", titre: "Atelier 1 : « Ma Bohème »", resume: "Mettre la versification au service de l'interprétation d'un sonnet entier",
    etapes: [
      { t: "lecon", titre: "Lire le poème",
        texte: `<p>Lis le sonnet à voix haute, deux fois. Sous-titré « Fantaisie », il a été écrit à l'automne 1870, après les fugues qui ont mené Rimbaud, seize ans, de Charleville jusqu'en Belgique.</p>` +
          poeme(["Je m'en allais, les poings dans mes poches crevées ;\nMon paletot aussi devenait idéal ;\nJ'allais sous le ciel, Muse ! et j'étais ton féal ;\nOh ! là ! là ! que d'amours splendides j'ai rêvées !",
            "Mon unique culotte avait un large trou.\n– Petit-Poucet rêveur, j'égrenais dans ma course\nDes rimes. Mon auberge était à la Grande-Ourse.\n– Mes étoiles au ciel avaient un doux frou-frou",
            "Et je les écoutais, assis au bord des routes,\nCes bons soirs de septembre où je sentais des gouttes\nDe rosée à mon front, comme un vin de vigueur ;",
            "Où, rimant au milieu des ombres fantastiques,\nComme des lyres, je tirais les élastiques\nDe mes souliers blessés, un pied près de mon cœur !"], "Arthur Rimbaud, « Ma Bohème (Fantaisie) », Cahiers de Douai, 1870") +
          `<p class="muet">Vocabulaire : <em>paletot</em>, manteau court ; <em>féal</em>, serviteur fidèle (mot médiéval) ; <em>Grande-Ourse</em>, constellation.</p>` },
      { t: "quiz", titre: "Observer la forme",
        questions: [
          { q: "Quelle est la forme de ce poème ?", choix: ["Un sonnet en alexandrins", "Un sonnet en décasyllabes", "Trois quatrains et un distique"], bon: 0, expl: "Deux quatrains, deux tercets, des vers de douze syllabes." },
          { q: "Les rimes du second quatrain (trou / course / Ourse / frou-frou) sont :", choix: ["Embrassées, mais différentes de celles du premier quatrain : le sonnet est irrégulier", "Croisées, comme celles du premier quatrain : le sonnet respecte la règle", "Embrassées et identiques à celles du premier quatrain, comme le veut la règle"], bon: 0,
            expl: "ABBA puis CDDC : un sonnet régulier garderait les mêmes rimes dans les deux quatrains. Le vagabond prend aussi des libertés avec la forme." },
          { q: "La phrase commencée au vers 8 (« Mes étoiles au ciel… ») se poursuit au vers 9 (« Et je les écoutais… »). Qu'a de remarquable cet enjambement ?", choix: ["Il franchit la frontière entre les quatrains et les tercets : la phrase ignore la forme", "Il isole un mot en tête du vers 9 pour le mettre fortement en relief et marquer une pause", "Il crée une rime riche entre la fin du vers 8 et la fin du vers 9, qui relie les strophes"], bon: 0,
            expl: "L'enjambement de strophe à strophe donne au poème l'allure de la marche : rien n'arrête le promeneur." },
          { q: "« Comme des lyres, je tirais les élastiques / De mes souliers blessés » : que fait la comparaison ?", choix: ["Elle rapproche l'instrument noble du poète antique et un objet banal, avec humour", "Elle exprime la tristesse du poète, qui joue une musique mélancolique sur la route", "Elle décrit précisément les chaussures du marcheur, usées par des jours de route"], bon: 0,
            expl: "La lyre est l'emblème de la poésie lyrique. Rimbaud la remplace par des lacets : c'est une « fantaisie », tendre et moqueuse." },
          { q: "« un pied près de mon cœur » : sur quel double sens le dernier vers joue-t-il ?", choix: ["Le pied du marcheur et le pied du vers, c'est-à-dire la syllabe", "Le pied blessé et le cœur blessé par un chagrin d'amour", "Le pied qui marche et le cœur qui bat de plus en plus vite"], bon: 0,
            expl: "Le poème se termine sur l'image d'un corps replié sur lui-même, où la marche et la poésie se rejoignent." }
        ] },
      { t: "ouvert", titre: "Rédiger : la liberté du vers",
        consigne: "<p>En un paragraphe de six à huit lignes, montre que <strong>la versification de « Ma Bohème » traduit la liberté du jeune poète</strong>. Appuie-toi sur au moins trois faits de versification précis (rimes, rejet, enjambement, rythme, niveau de langue à la rime…), en les citant.</p>",
        aide: "<p>Pistes : la forme du sonnet et ses irrégularités ; le rejet « Des rimes » ; l'enjambement entre le vers 8 et le vers 9 ; l'interjection « Oh ! là ! là ! » dans un alexandrin ; la rime « fantastiques / élastiques ».</p>",
        corrige: "<p>Rimbaud choisit la forme contraignante du sonnet, mais il la traite avec la même désinvolture que ses vêtements troués. Les deux quatrains n'ont pas les mêmes rimes (« crevées / idéal » puis « trou / course »), contrairement à la règle. Surtout, la phrase déborde sans cesse du vers : le <strong>rejet</strong> de « Des rimes » au vers 7 surprend le lecteur, qui attendait les cailloux du Petit Poucet, et fait de l'errance une semaille poétique. L'<strong>enjambement</strong> du vers 8 au vers 9 (« un doux frou-frou / Et je les écoutais ») franchit même la frontière entre quatrains et tercets, comme si rien ne devait arrêter le marcheur. Le rythme de l'alexandrin est bousculé par l'interjection familière « Oh ! là ! là ! », qui brise la solennité du mètre. Enfin, la <strong>rime</strong> « fantastiques / élastiques » marie le merveilleux et le prosaïque. Le vers classique est donc bien là, mais assoupli, moqué de l'intérieur : la bohème est aussi une liberté d'écriture.</p>",
        criteres: ["J'ai annoncé l'idée dès la première phrase", "J'ai cité au moins trois faits de versification précis", "J'ai nommé chaque procédé avec le bon terme (rejet, enjambement, rime…)", "J'ai expliqué l'effet de chacun, sans me contenter de le relever", "J'ai terminé par une phrase de bilan qui revient à l'idée de liberté"] }
    ]
  }
  ]
});
