/* Procédés littéraires, suite : cinq modules insérés après « Repérer, nommer, interpréter ».
   Champs lexicaux, lexique mélioratif et péjoratif, temps verbaux, ponctuation, composition du texte. */
(function () {
var sec = SITE.filter(function (s) { return s.id === "procedes"; })[0];
var CH = "<span class=\"ref\">Chrétien de Troyes, Le Chevalier de la charrette</span>";
sec.modules.splice(1, 0,
  {
    id: "champs", titre: "Les champs lexicaux", resume: "Repérer les réseaux de mots et dire ce qu'ils révèlent",
    etapes: [
      { t: "lecon", titre: "Un réseau de mots, un thème",
        texte: `<p>Un <strong>champ lexical</strong> est l'ensemble des mots d'un texte qui se rapportent à un même thème. Ces mots peuvent être de natures différentes : noms, verbes, adjectifs, adverbes.</p>
<aside class="piege"><p><strong>Ne confonds pas</strong> : le <em>champ lexical</em> (plusieurs mots, un thème), la <em>famille de mots</em> (même radical : honte, honteux, éhonté) et le <em>champ sémantique</em> (tous les sens d'un même mot).</p></aside>
<h3>La méthode en quatre gestes</h3>
<ol><li><strong>Relever</strong> au moins quatre ou cinq mots : en dessous, ce n'est pas un champ lexical.</li>
<li><strong>Nommer</strong> le champ avec précision : « champ lexical de l'infamie » vaut mieux que « champ lexical du négatif ».</li>
<li><strong>Observer</strong> sa place : est-il présent partout, ou seulement dans une partie du texte ? Apparaît-il là où on ne l'attend pas ?</li>
<li><strong>Interpréter</strong> : que dit-il du thème, du personnage, du regard du narrateur ?</li></ol>
<h3>Trois situations fréquentes</h3>
<div class="table"><table><tr><th>Ce que tu observes</th><th>Exemple</th><th>Ce que tu peux en dire</th></tr>
<tr><td>Un champ lexical dominant</td><td>Dans « La charrette » : meurtre, vol, brigands, repris de justice, déshonoré, mal famées, honte, reproche</td><td>Le thème est imposé avec insistance : la charrette est le véhicule de l'infamie. Le lecteur mesure ce que le chevalier s'apprête à sacrifier.</td></tr>
<tr><td>Un champ lexical déplacé</td><td>Dans « La nuit d'amour » : adoration, s'inclinant, corps saint, croit, martyr, martyre</td><td>Le vocabulaire de la religion sert à parler d'amour. Ce transfert fait de la reine un objet de culte : c'est la religion de l'amour courtois.</td></tr>
<tr><td>Deux champs lexicaux qui s'opposent ou se mêlent</td><td>Dans « Le Mal » : mitraille, bataillons, feu, morts / Dieu, autels, encens, calices, hosannah</td><td>Le poème met face à face la guerre et la religion : leur rapprochement est déjà une accusation.</td></tr></table></div>
<aside class="astuce"><p>Un champ lexical très développé signale un thème important. Mais le plus intéressant est souvent le champ lexical <strong>inattendu</strong> : celui du jeu pour parler d'amour, celui de la musique pour parler de la guerre.</p></aside>` },
      { t: "quiz", titre: "Relever, nommer, interpréter",
        questions: [
          { q: "Quel champ lexical ces mots forment-ils ?", doc: "« entaille », « phalange », « nerfs », « articulation », « sang », « blessure »" + CH, choix: ["Le corps blessé", "L'amour et le désir", "La religion et le sacré"], bon: 0,
            expl: "Le début de « La nuit d'amour » décrit la blessure avec une précision physique, que le héros, lui, ne ressent pas." },
          { q: "Dans « La nuit d'amour », la joie des amants est décrite par « ce jeu des baisers, ce jeu des sens ». Que suggère le mot « jeu », répété trois fois ?", choix: ["Un plaisir partagé, léger et réglé, qui adoucit l'évocation de l'amour physique", "Une rivalité entre les amants, chacun cherchant à l'emporter sur l'autre", "Un manque de sérieux du narrateur, qui se moque de ses personnages"], bon: 0,
            expl: "Le champ lexical du jeu, associé à « doux » et « bon », permet de dire le plaisir sans le décrire." },
          { q: "Lequel de ces noms de champ lexical est le plus précis pour : « meurtre », « vol », « brigands », « voleurs de grand chemin », « repris de justice » ?", choix: ["Le crime", "Le négatif", "Les personnes"], bon: 0,
            expl: "Un bon nom de champ lexical désigne un thème précis. « Négatif » ne dit rien." },
          { q: "Quelle remarque est une véritable analyse ?", choix: ["« Le champ lexical de la religion (\"adoration\", \"corps saint\", \"martyr\") est appliqué à l'amour : Lancelot vénère la reine comme une relique. »", "« On trouve dans le texte un champ lexical de la religion, avec \"adoration\", \"corps saint\", \"martyr\" et \"martyre\", soit quatre mots. »", "« Lancelot aime tellement la reine qu'il s'incline devant elle et pense à elle même après l'avoir quittée. »"], bon: 0,
            expl: "Les mots sont cités, le champ est nommé, et son effet est expliqué." },
          { q: "Dans « Au Cabaret-Vert », on relève : « tartines », « beurre », « jambon », « gousse d'ail », « chope », « mousse ». Que montre ce champ lexical dans un sonnet ?", choix: ["Rimbaud fait entrer la nourriture la plus simple dans une forme poétique noble", "Le poète affamé ne pense plus qu'à manger et oublie d'écrire de la poésie", "Le poème se moque des gens simples qui fréquentent les auberges"], bon: 0,
            expl: "Le champ lexical de la nourriture, inattendu en poésie, dit le plaisir des sensations simples." },
          { q: "« Honte », « honteux », « éhonté » forment :", choix: ["Une famille de mots", "Un champ lexical", "Un champ sémantique"], bon: 0, expl: "Ils partagent le même radical. Un champ lexical réunit des mots de radicaux différents autour d'un thème." }
        ] },
      { t: "ouvert", titre: "À toi : commenter un champ lexical",
        consigne: "<p>Dans l'extrait suivant, relève le champ lexical dominant, nomme-le, puis explique en trois ou quatre phrases ce qu'il apporte au texte.</p>",
        doc: "« tout repris de justice était placé sur la charrette et promené par toutes les rues ; dès lors il était déshonoré, interdit d'audience à la cour, et privé de toute marque d'estime et de sympathie. Parce que les charrettes de ce temps-là étaient ainsi terriblement mal famées, on commença à dire : \"Quand charrette verras et rencontreras, signe-toi et souviens-toi de Dieu, de peur qu'il ne t'arrive malheur.\" »" + CH,
        aide: "<p>Cherche les mots qui disent ce que l'on perd en montant sur la charrette. Pense au public du texte : des chevaliers et des dames de cour, pour qui la réputation est tout.</p>",
        corrige: "<p>Le passage est dominé par le <strong>champ lexical du déshonneur</strong> : « repris de justice », « déshonoré », « interdit d'audience », « privé de toute marque d'estime », « mal famées », « malheur ». Ces termes décrivent une exclusion progressive : le condamné perd sa place à la cour, puis la considération de tous. La charrette est ainsi chargée d'une valeur symbolique très forte, que le proverbe final étend à tous ceux qui la croisent. En insistant sur cette infamie avant même l'arrivée du chevalier, le narrateur prépare le lecteur à mesurer l'ampleur du sacrifice : pour un chevalier, dont toute la valeur repose sur l'honneur, monter sur la charrette revient à tout perdre.</p>",
        criteres: ["J'ai relevé au moins quatre mots du texte, entre guillemets", "J'ai donné un nom précis au champ lexical", "J'ai expliqué ce que ces mots ont en commun", "J'ai dit ce que le champ lexical apporte : la charrette comme symbole d'infamie", "J'ai relié cette remarque à la suite du récit : le choix du chevalier"] }
    ]
  },
  {
    id: "evaluatif", titre: "Lexique mélioratif et péjoratif", resume: "Les mots qui jugent : repérer le point de vue de celui qui parle",
    etapes: [
      { t: "lecon", titre: "Des mots qui prennent parti",
        texte: `<p>Un mot est <strong>mélioratif</strong> quand il présente ce dont il parle de façon favorable, <strong>péjoratif</strong> quand il le présente de façon défavorable. Ce vocabulaire <em>évaluatif</em> trahit la <strong>subjectivité</strong> de celui qui parle : il ne décrit pas seulement, il juge.</p>
<div class="table"><table><tr><th>Où le chercher ?</th><th>Mélioratif</th><th>Péjoratif</th></tr>
<tr><td>Noms</td><td>merveille, joie, bonnes grâces</td><td>engeance, lâcheté, boucherie</td></tr>
<tr><td>Adjectifs</td><td>doux, bon, délicieuse, merveilleuse</td><td>vile, méprisable, sale, misérable</td></tr>
<tr><td>Verbes</td><td>charmer, contenter, faire fête</td><td>railler, infecter, harceler</td></tr>
<tr><td>Adverbes et degrés</td><td>si, tellement, le plus, le meilleur</td><td>terriblement, trop, aussi… que (dans un blâme)</td></tr>
<tr><td>Suffixes</td><td>-et, -ette (parfois affectueux)</td><td>-ard, -âtre, -asse, -aille (chauffard, verdâtre, paperasse)</td></tr></table></div>
<h3>Trois questions à se poser</h3>
<ol><li><strong>Qui juge ?</strong> Le narrateur, un personnage, une foule ? Dans « Le nain – une sale engeance ! –, le misérable », c'est le narrateur lui-même qui intervient pour condamner le nain.</li>
<li><strong>Le jugement est-il sincère ?</strong> Un terme mélioratif peut être ironique. Quand les valets crient « Voyez-moi cette merveille », ils pensent le contraire : c'est une antiphrase.</li>
<li><strong>Le lecteur doit-il le partager ?</strong> Les spectateurs du tournoi trouvent le chevalier « vil » et « méprisable » ; le lecteur sait qu'il obéit par amour. Le lexique péjoratif mesure ici l'aveuglement de la foule.</li></ol>
<aside class="cle"><p>À retenir pour le commentaire : <strong>éloge</strong> = lexique mélioratif, superlatifs, hyperboles ; <strong>blâme</strong> ou <strong>satire</strong> = lexique péjoratif. Dis toujours qui porte le jugement et sur quoi.</p></aside>
<aside class="astuce"><p>Un mot neutre peut devenir péjoratif ou mélioratif par le contexte : c'est sa <strong>connotation</strong>. « Rouge » est neutre ; dans « les crachats rouges de la mitraille », il évoque le sang.</p></aside>` },
      { t: "tri", titre: "Mélioratif, péjoratif ou neutre ?", q: "Comment le mot ou le groupe surligné présente-t-il ce dont il parle ?",
        categories: ["Mélioratif", "Péjoratif", "Neutre"],
        items: [
          { txt: "« Le nain – <mark>une sale engeance</mark> ! – »", cat: "Péjoratif", expl: "« Engeance » désigne une catégorie de personnes méprisables ; « sale » renforce la condamnation." },
          { txt: "« ils ont connu <mark>une joie si merveilleuse</mark> »", cat: "Mélioratif", expl: "Nom et adjectif favorables, renforcés par l'adverbe d'intensité « si »." },
          { txt: "« Il n'y a pas au monde de créature <mark>aussi vile, aussi méprisable</mark> »", cat: "Péjoratif", expl: "Deux adjectifs de blâme, dans la bouche des spectateurs du tournoi." },
          { txt: "« lui réservant <mark>le meilleur accueil</mark> qu'elle puisse jamais lui faire »", cat: "Mélioratif", expl: "Le superlatif « le meilleur » marque l'éloge." },
          { txt: "« Il tenait à la main […] <mark>une longue baguette</mark>. »", cat: "Neutre", expl: "Simple description : aucun jugement n'est porté." },
          { txt: "« les charrettes de ce temps-là étaient ainsi <mark>terriblement mal famées</mark> »", cat: "Péjoratif", expl: "« Mal famé » signifie « de mauvaise réputation » ; l'adverbe l'intensifie." },
          { txt: "« C'est parmi les joies <mark>les plus prisées et la plus délicieuse</mark> »", cat: "Mélioratif", expl: "Deux superlatifs : le narrateur célèbre ce qu'il refuse de décrire." },
          { txt: "« <mark>Elle se met en selle</mark> et va trouver le chevalier »", cat: "Neutre", expl: "Le récit rapporte une action sans la juger." },
          { txt: "« une tête / De femme à cheveux bruns fortement pommadés / […] émerge, <mark>lente et bête</mark> » (Rimbaud, « Vénus anadyomène »)", cat: "Péjoratif", expl: "Rimbaud dégrade la figure de Vénus : c'est un contre-blason." }
        ] },
      { t: "quiz", titre: "Qui juge, et pourquoi ?",
        questions: [
          { q: "Qui porte le jugement péjoratif ?", doc: "« Le nain – une sale engeance ! –, le misérable, refusa de lui en donner des nouvelles. »" + CH, choix: ["Le narrateur, qui interrompt son récit pour condamner le personnage", "Le chevalier, qui insulte le nain parce qu'il refuse de lui répondre", "La reine, dont le narrateur rapporte ici le jugement sur le nain"], bon: 0,
            expl: "Les tirets et l'exclamation signalent une intrusion du narrateur. Il oriente d'emblée le lecteur contre le nain." },
          { q: "Les valets crient : « Voyez-moi cette merveille, celle du chevalier aux armes vermeilles ! » Le mot « merveille » est-il mélioratif ?", choix: ["En apparence seulement : il est employé par antiphrase, pour se moquer", "Oui : les valets admirent sincèrement l'audace et le courage du chevalier", "Non : c'est un mot neutre, qui désigne une simple surprise devant son retour"], bon: 0,
            expl: "Le contexte (les huées) inverse la valeur du mot. C'est le mécanisme de l'ironie." },
          { q: "Les spectateurs du tournoi jugent le chevalier « vil » et « méprisable ». Quel effet ce lexique produit-il sur le lecteur ?", choix: ["Il fait mesurer l'erreur de la foule et l'ampleur du sacrifice de Lancelot", "Il convainc le lecteur que Lancelot est devenu lâche par amour", "Il rend la scène comique en ridiculisant les spectateurs bruyants"], bon: 0,
            expl: "Le lecteur en sait plus que les personnages : le blâme public devient, pour lui, une preuve d'amour." },
          { q: "Dans « La nuit d'amour », le lexique mélioratif (« doux », « bon », « merveilleuse », « délicieuse ») s'accompagne de nombreux « si » et de superlatifs. Quel registre cela sert-il ?", choix: ["L'éloge de l'amour, porté jusqu'à l'hyperbole", "La satire des amours de cour, jugées excessives", "Le registre tragique d'un amour condamné d'avance"], bon: 0,
            expl: "Lexique mélioratif, intensifs et superlatifs sont les marques de l'éloge." },
          { q: "« Rouge » est un mot neutre. Que devient-il dans « les crachats rouges de la mitraille » (Rimbaud) ?", choix: ["Il prend une connotation péjorative : il évoque le sang, et « crachats » rend la guerre répugnante", "Il reste neutre : il décrit simplement la couleur des projectiles qui traversent le ciel d'été", "Il devient mélioratif : le rouge vif sur le bleu du ciel compose un tableau lumineux et coloré"], bon: 0,
            expl: "La connotation dépend du contexte. Ici, le nom « crachats » est lui-même fortement péjoratif." }
        ] }
    ]
  },
  {
    id: "temps", titre: "Les temps verbaux", resume: "Faire d'un changement de temps un argument d'interprétation",
    etapes: [
      { t: "lecon", titre: "Le temps comme procédé",
        texte: `<p>Les valeurs de chaque temps sont détaillées dans la rubrique <a href="#grammaire-temps">Grammaire</a>. Ici, on apprend à s'en servir pour commenter : un temps verbal est un choix d'écriture, au même titre qu'une figure de style.</p>
<h3>Trois observations à faire</h3>
<ol><li><strong>Le temps dominant</strong> : il fixe le régime du texte (récit au passé, tableau au présent, rêve au futur ou au conditionnel).</li>
<li><strong>Les ruptures</strong> : tout changement de temps est un signal. Il marque souvent un nouveau mouvement du texte.</li>
<li><strong>Les temps isolés</strong> : un futur ou un passé composé au milieu d'un récit au passé simple révèle presque toujours la voix du narrateur.</li></ol>
<div class="table"><table><tr><th>Ce que tu observes</th><th>Exemple</th><th>Ce que tu peux en dire</th></tr>
<tr><td>Imparfait puis passé simple</td><td>« le fer <mark>était</mark> si coupant qu'il se <mark>fit</mark> une entaille »</td><td>L'imparfait pose l'arrière-plan (un état), le passé simple fait surgir l'événement.</td></tr>
<tr><td>Passage au présent dans un récit au passé</td><td>« Elle repartit aussitôt. Alors <mark>recommencent</mark> les huées »</td><td>Présent de narration : l'action semble se dérouler sous nos yeux, la scène gagne en vivacité.</td></tr>
<tr><td>Suite de verbes au présent</td><td>« Il <mark>saisit</mark> les barreaux, les <mark>secoue</mark>, les <mark>tire</mark> »</td><td>Actions rapprochées, sans pause : rapidité et énergie du héros.</td></tr>
<tr><td>Imparfait opposé au présent</td><td>« On se <mark>servait</mark> alors des charrettes comme aujourd'hui on se <mark>sert</mark> des piloris »</td><td>Imparfait d'habitude pour le passé, présent d'énonciation pour l'époque du conteur : il explique un usage ancien à son public.</td></tr>
<tr><td>Futur dans un récit au passé</td><td>« il a eu tort […] car il le <mark>regrettera</mark> un jour »</td><td>Le narrateur anticipe (prolepse) : il sait la suite et crée une attente.</td></tr>
<tr><td>Passé composé dans un récit</td><td>« le chevalier <mark>a poursuivi</mark> sa route sans y monter ; il <mark>a eu</mark> tort »</td><td>Le narrateur commente et juge, comme s'il parlait à son auditoire.</td></tr>
<tr><td>Présent de vérité générale</td><td>« Raison, qui <mark>s'oppose</mark> à Amour »</td><td>Une loi permanente : le conflit dépasse le cas du personnage.</td></tr></table></div>
<aside class="cle"><p><strong>La formule du commentaire</strong> : nom précis du temps + valeur + effet. « Le <em>présent de narration</em> ("recommencent") <em>actualise la scène</em> : le lecteur se retrouve au milieu des huées. »</p></aside>` },
      { t: "quiz", titre: "Du temps à l'effet",
        questions: [
          { q: "Quel est le temps des verbes, et quel effet produit-il ?", doc: "« Il saisit les barreaux, les secoue, les tire si bien qu'il les fait plier et les arrache de leur scellement. »" + CH, choix: ["Présent de narration : les gestes s'enchaînent sous nos yeux, avec rapidité", "Présent de vérité générale : la force du héros est présentée comme une loi", "Présent d'habitude : Lancelot répète ces gestes chaque nuit"], bon: 0,
            expl: "Cinq verbes au présent dans une seule phrase : le récit épouse l'élan du héros." },
          { q: "Que signale le passage du présent à l'imparfait et au passé simple ?", doc: "« Il saisit les barreaux, les secoue […]. Mais le fer était si coupant qu'il se fit une entaille »" + CH, choix: ["Un pas de côté du narrateur, qui explique un fait que le héros, lui, ne remarque pas", "Une erreur de concordance des temps, fréquente dans les textes du Moyen Âge", "Un retour en arrière de plusieurs années, vers une blessure plus ancienne"], bon: 0,
            expl: "Le changement de temps, appuyé par « Mais », détache l'épisode de la blessure du flux de l'action." },
          { q: "Quelle est la valeur du futur ?", doc: "« il a eu tort, tort d'avoir honte et de ne pas aussitôt sauter dans la charrette, car il le regrettera un jour. »" + CH, choix: ["Une anticipation du narrateur, qui connaît la suite de l'histoire", "Un ordre donné au chevalier pour qu'il se décide enfin à monter", "Une hypothèse : le narrateur ne sait pas si le héros regrettera"], bon: 0,
            expl: "C'est une prolepse. Elle annonce que l'hésitation du chevalier lui sera reprochée." },
          { q: "Pourquoi le narrateur passe-t-il au présent ?", doc: "« Elle repartit aussitôt. Alors recommencent les huées des valets, sergents et écuyers »" + CH, choix: ["Pour rendre la scène des huées plus vivante, comme si elle éclatait à l'instant", "Parce que les huées ont lieu au moment où le conteur parle à son public", "Pour énoncer une vérité générale sur la cruauté des foules"], bon: 0,
            expl: "Le présent de narration, lancé par « Alors », marque aussi le début d'un nouveau mouvement." },
          { q: "Quelle opposition les temps construisent-ils ?", doc: "« On se servait alors des charrettes comme aujourd'hui on se sert des piloris »" + CH, choix: ["Le passé des personnages (imparfait d'habitude) et le présent du conteur", "Le rêve du chevalier (imparfait) et la réalité de l'aventure (présent)", "Le premier plan du récit (imparfait) et son arrière-plan (présent)"], bon: 0,
            expl: "Les adverbes « alors » et « aujourd'hui » confirment l'opposition. Le conteur joue le rôle d'un guide." },
          { q: "Dans « Au Cabaret-Vert », que marque le passage de l'imparfait au passé simple ?", doc: "« J'entrais à Charleroi.<br>– Au Cabaret-Vert : je demandai des tartines »", choix: ["L'imparfait installe le cadre, le passé simple fait surgir le premier geste du voyageur", "Deux habitudes du voyageur, qui entre souvent dans ce cabaret de Charleroi pour s'y reposer", "Deux actions simultanées : il entre dans la ville et commande au même moment"], bon: 0,
            expl: "C'est le couple classique du récit : second plan, puis premier plan." }
        ] }
    ]
  },
  {
    id: "ponctuation", titre: "La ponctuation", resume: "La respiration du texte : chaque signe a un effet",
    etapes: [
      { t: "lecon", titre: "Lire les signes",
        texte: `<p>La ponctuation règle le rythme, sépare les voix et marque les émotions. Ne la néglige jamais : elle se commente comme un procédé.</p>
<div class="table"><table><tr><th>Signe</th><th>Valeurs possibles</th><th>Exemple et effet</th></tr>
<tr><td>Point d'exclamation</td><td>Émotion forte : joie, colère, admiration, indignation, ordre.</td><td>« Le voilà revenu ! » : la surprise moqueuse de la foule.</td></tr>
<tr><td>Point d'interrogation</td><td>Vraie question, question rhétorique, doute, reproche.</td><td>« Mais que fait-il là ? » : les valets n'attendent pas de réponse, ils s'indignent.</td></tr>
<tr><td>Points de suspension</td><td>Hésitation, sous-entendu, émotion qui coupe la parole, prolongement rêveur.</td><td>« ô toi qui fis ces hommes saintement !… » : la phrase reste en suspens, comme étranglée.</td></tr>
<tr><td>Deux-points</td><td>Explication, conséquence, illustration, annonce d'une parole.</td><td>« il ne désire plus la quitter : le corps s'en va mais le cœur reste » : la seconde partie explique la première, sous forme de maxime.</td></tr>
<tr><td>Point-virgule</td><td>Sépare deux propositions liées par le sens ; équilibre, parallèle, opposition.</td><td>« Amour le veut, alors il y saute ; il n'a plus peur de la honte » : la décision, puis sa conséquence.</td></tr>
<tr><td>Virgules en série</td><td>Juxtaposition, énumération, accélération (on parle d'<em>asyndète</em> quand il n'y a pas de mot de liaison).</td><td>« Il saisit les barreaux, les secoue, les tire » : les gestes s'enchaînent sans pause.</td></tr>
<tr><td>Tirets, parenthèses</td><td>Incise, commentaire, aparté, changement de voix.</td><td>« Le nain – une sale engeance ! –, le misérable » : le narrateur glisse son jugement dans le récit.</td></tr>
<tr><td>Guillemets</td><td>Paroles rapportées, citation, mot mis à distance.</td><td>« se battre "au pire" » : le mot d'ordre de la reine est cité tel quel.</td></tr>
<tr><td>Point</td><td>Phrases courtes : sécheresse, constat, tension. Phrases longues : ampleur, souffle.</td><td>« Tranquille. Il a deux trous rouges au côté droit. » : deux phrases brèves, et la vérité tombe.</td></tr>
<tr><td>Absence de ponctuation</td><td>Flux continu, liberté, sens multiples.</td><td>Fréquente dans la poésie du XX<sup>e</sup> siècle (Apollinaire).</td></tr></table></div>
<aside class="cle"><p>Chez Rimbaud, observe les <strong>tirets</strong> : ils ouvrent une parenthèse d'émotion (« – Pauvres morts ! … – »), marquent un tournant (« – Il est un Dieu »), ou donnent au vers le ton de la conversation (« – Celle-là, ce n'est pas un baiser qui l'épeure ! – »).</p></aside>
<aside class="astuce"><p><strong>À l'oral</strong>, la ponctuation guide ta lecture : une pause au point-virgule, une voix qui monte à la question, un léger décrochage pour ce qui est entre tirets.</p></aside>` },
      { t: "quiz", titre: "Commenter un signe",
        questions: [
          { q: "Que marquent les tirets et le point d'exclamation ?", doc: "« Le nain – une sale engeance ! –, le misérable, refusa de lui en donner des nouvelles. »" + CH, choix: ["Une intrusion du narrateur, qui laisse éclater son mépris au milieu du récit", "Le début d'un dialogue, où le chevalier répond vivement et avec colère au nain", "Une hésitation du nain, qui cherche ses mots avant de refuser de répondre"], bon: 0,
            expl: "L'incise entre tirets suspend la phrase : le narrateur prend parti." },
          { q: "Quel est le rôle des deux-points ?", doc: "« la reine l'a tellement charmé qu'il ne désire plus la quitter : le corps s'en va mais le cœur reste. »" + CH, choix: ["Ils introduisent une explication, condensée en une formule frappante", "Ils annoncent une énumération des souffrances de Lancelot", "Ils introduisent les paroles que Lancelot adresse à la reine"], bon: 0,
            expl: "La formule oppose « le corps » et « le cœur » : elle résume la séparation des amants." },
          { q: "Quel effet les virgules produisent-elles ?", doc: "« Il saisit les barreaux, les secoue, les tire »" + CH, choix: ["Les actions sont juxtaposées sans mot de liaison : le rythme s'accélère", "Elles ralentissent la phrase pour montrer l'effort et la fatigue du héros", "Elles séparent des paroles rapportées, prononcées par Lancelot"], bon: 0,
            expl: "Trois verbes, deux virgules, aucun « et » : c'est une asyndète." },
          { q: "Que traduisent les exclamations ?", doc: "« Voyez-moi cette merveille, celle du chevalier aux armes vermeilles ! Le voilà revenu ! »" + CH, choix: ["L'excitation moqueuse de la foule", "L'admiration sincère des valets", "La tristesse de la reine"], bon: 0,
            expl: "Les phrases exclamatives, courtes, imitent les cris qui fusent des gradins." },
          { q: "Que font les tirets qui encadrent ces deux vers ?", doc: "« – Pauvres morts ! dans l'été, dans l'herbe, dans ta joie,<br>Nature ! ô toi qui fis ces hommes saintement !… – »<span class=\"ref\">Rimbaud, « Le Mal »</span>", choix: ["Ils isolent un cri de pitié, qui interrompt la longue phrase d'accusation", "Ils marquent un dialogue entre deux soldats tombés sur le champ de bataille", "Ils signalent la fin de la phrase et le début d'une nouvelle strophe"], bon: 0,
            expl: "Exclamations, apostrophe, points de suspension : toute la ponctuation de l'émotion est concentrée dans cette parenthèse." },
          { q: "Que produit le point après « Tranquille » ?", doc: "« Il dort dans le soleil, la main sur sa poitrine<br>Tranquille. Il a deux trous rouges au côté droit. »<span class=\"ref\">Rimbaud, « Le Dormeur du val »</span>", choix: ["Un silence, puis une phrase sèche qui révèle la mort comme un constat", "Une simple pause pour respirer, imposée par la longueur du vers", "Un effet comique, qui rompt la tension accumulée dans le sonnet"], bon: 0,
            expl: "La dernière phrase du sonnet est la plus courte et la plus neutre : c'est ce qui la rend terrible." },
          { q: "Pourquoi les guillemets dans « se battre \"au pire\" » ?", choix: ["L'expression est citée telle que la reine l'a prononcée : c'est un mot d'ordre", "Le narrateur doute du sens du mot et le met à distance avec ironie", "C'est le titre d'une chanson de geste que connaît le public du conte"], bon: 0,
            expl: "Les guillemets font entendre la voix de la reine à l'intérieur du récit." }
        ] }
    ]
  },
  {
    id: "composition", titre: "La composition du texte", resume: "Mouvements, connecteurs, progression, échos : comment le texte est construit",
    etapes: [
      { t: "lecon", titre: "Regarder le texte de haut",
        texte: `<p>Avant d'entrer dans le détail, observe l'architecture du texte : comment il commence, comment il avance, comment il se termine. C'est ce qui te donnera tes <strong>mouvements</strong> à l'oral et tes <strong>axes</strong> à l'écrit.</p>
<h3>Ce qu'il faut repérer</h3>
<div class="table"><table><tr><th>Élément</th><th>Questions à se poser</th></tr>
<tr><td>Le découpage visible</td><td>Paragraphes, strophes, répliques : combien ? de quelle longueur ? Le sens suit-il ce découpage, ou le déborde-t-il ?</td></tr>
<tr><td>Les connecteurs</td><td>Temporels (alors, puis, maintenant, aussitôt), logiques (car, donc, puisque), d'opposition (mais, pourtant). Lesquels reviennent ?</td></tr>
<tr><td>Les types de discours</td><td>Récit, description, dialogue, commentaire du narrateur : dans quel ordre alternent-ils ?</td></tr>
<tr><td>La progression</td><td>Chronologique ? Logique (une idée puis sa preuve) ? Par contraste ? Du général au particulier ? En gradation ?</td></tr>
<tr><td>L'ouverture et la clôture</td><td>Le texte finit-il comme il a commencé (construction circulaire) ? Sur une surprise (chute) ? Sur une image ?</td></tr>
<tr><td>Les échos et les symétries</td><td>Un mot, une scène, une construction qui reviennent : parallélisme, reprise, effet de miroir.</td></tr></table></div>
<h3>Trois exemples dans nos textes</h3>
<ul><li><strong>« La charrette »</strong> avance en quatre temps : une explication sur l'usage des charrettes, la rencontre et le dialogue avec le nain, le commentaire du narrateur et le débat entre Raison et Amour, enfin la décision. Le texte passe ainsi du général (la coutume) au particulier (le choix d'un homme).</li>
<li><strong>« La nuit d'amour »</strong> est rythmée par le connecteur « Mais », qui revient sans cesse : chaque étape du bonheur est suivie d'un obstacle ou d'un revers (la blessure, le silence du conte, le jour qui se lève, le sang sur les draps). Le texte s'ouvre sur les doigts blessés et se referme sur leur sang : la fin fait écho au début.</li>
<li><strong>« Le tournoi de Noauz »</strong> est construit en miroir : un ordre (« au pire »), l'obéissance, la réaction ; puis un second ordre (« au mieux »), et de nouveau l'obéissance. La symétrie fait de la scène une démonstration : quoi que la reine demande, Lancelot s'exécute.</li></ul>
<aside class="cle"><p><strong>La formule du commentaire</strong> : ne dis pas « le texte est en trois parties », dis ce que la construction <em>produit</em>. « La répétition de "Mais" fait de la nuit d'amour un bonheur sans cesse menacé. »</p></aside>` },
      { t: "ordre", titre: "Retrouver les mouvements", q: "Remets dans l'ordre les étapes de « La nuit d'amour ».",
        lignes: ["Lancelot arrache les barreaux et se blesse sans s'en apercevoir", "Il entre et se prosterne devant la reine", "La reine l'accueille dans ses bras : la joie des amants", "Le narrateur refuse d'en dire davantage", "Le jour se lève : la séparation, vécue comme un martyre", "Les draps restent tachés du sang de ses doigts"],
        expl: "Le sang ouvre et ferme le texte : inaperçu au début, il devient à la fin une trace, et bientôt une preuve." },
      { t: "quiz", titre: "Interpréter la construction",
        questions: [
          { q: "Dans « La nuit d'amour », le connecteur « Mais » revient sept fois. Que produit cette répétition ?", choix: ["Elle fait avancer le texte par oppositions : chaque bonheur est suivi d'un obstacle", "Elle montre que le narrateur hésite et n'ose pas vraiment raconter la scène d'amour", "Elle n'a pas d'effet particulier : c'est un mot de liaison banal dans tout récit"], bon: 0,
            expl: "Un connecteur répété devient un principe de composition." },
          { q: "« La charrette » commence par un long développement sur l'usage des charrettes, avant même l'arrivée du chevalier. À quoi sert cette ouverture ?", choix: ["À donner au lecteur le code nécessaire pour comprendre la gravité du choix à venir", "À retarder l'action pour faire durer le suspense, sans autre intérêt pour le récit", "À décrire en détail le décor de la ville où se déroule la rencontre avec le nain"], bon: 0,
            expl: "La composition va du général au particulier : la règle, puis le cas." },
          { q: "Dans « Le tournoi de Noauz », la reine donne deux ordres opposés, « au pire » puis « au mieux », et Lancelot obéit deux fois. Comment nommer cette construction ?", choix: ["Une construction symétrique, en miroir", "Une construction circulaire, qui revient au début", "Une gradation, de plus en plus intense"], bon: 0,
            expl: "Deux séquences parallèles, avec inversion de l'ordre donné : la symétrie prouve une obéissance sans condition." },
          { q: "« La nuit d'amour » s'ouvre sur les doigts entaillés et se termine sur « les draps […] tachés et colorés par le sang qui est tombé de ses doigts ». Quel est l'effet de cet écho ?", choix: ["Il encadre la scène de bonheur par la blessure et laisse une trace lourde de conséquences", "Il montre que le narrateur se répète, faute d'avoir d'autres détails intéressants à donner", "Il rend la fin comique en insistant sur la maladresse de Lancelot, qui se blesse bêtement"], bon: 0,
            expl: "Un détail d'abord secondaire revient en clôture : c'est un effet d'annonce, que la suite du roman exploitera." },
          { q: "Dans « La charrette », après le dialogue, le narrateur écrit : « il a eu tort ». Quel changement de discours observes-tu ?", choix: ["On passe du récit au commentaire du narrateur", "On passe du dialogue à la description du nain", "On passe du commentaire du narrateur au dialogue"], bon: 0,
            expl: "Repérer qui parle, et sur quel mode, aide à délimiter les mouvements." },
          { q: "Dans « Le Dormeur du val », le mot « trou » apparaît au premier vers (« un trou de verdure ») et au dernier (« deux trous rouges »). Que crée cette reprise ?", choix: ["Une construction circulaire, qui oblige à relire tout le poème à la lumière de la fin", "Une simple répétition, due à la contrainte de la rime et du nombre de syllabes", "Une gradation, qui montre que le soldat s'enfonce de plus en plus dans la terre"], bon: 0,
            expl: "L'ouverture et la clôture se répondent : le berceau de verdure était une tombe." },
          { q: "Tu veux délimiter les mouvements d'un texte narratif. Quel indice est le plus fiable ?", choix: ["Une rupture visible : connecteur fort, changement de temps, de lieu ou de voix", "Le nombre de lignes : chaque mouvement doit avoir à peu près la même longueur", "Les alinéas : chaque paragraphe correspond toujours à un mouvement"], bon: 0,
            expl: "Un mouvement ne coïncide pas forcément avec un paragraphe : il doit être justifié par le texte." }
        ] }
    ]
  }
);
sec.sous = "Champs lexicaux, lexique qui juge, temps, ponctuation, composition, figures de style, registres.";
})();
