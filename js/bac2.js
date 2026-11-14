/* Question de grammaire, suite : les sujets, tous tirés des trois lectures linéaires
   du Chevalier de la charrette (LL1 « La charrette », LL2 « La nuit d'amour », LL3 « Le tournoi de Noauz »). */
(function () {
var sec = SITE.filter(function (s) { return s.id === "question"; })[0];
var REF = { 1: "Chrétien de Troyes, Le Chevalier de la charrette, « La charrette » (lecture linéaire 1)",
            2: "Chrétien de Troyes, Le Chevalier de la charrette, « La nuit d'amour » (lecture linéaire 2)",
            3: "Chrétien de Troyes, Le Chevalier de la charrette, « Le tournoi de Noauz » (lecture linéaire 3)" };
/* sujet(titre, n° de la lecture, consigne, passage, coup de pouce, corrigé, critères) */
function sujet(titre, ll, consigne, doc, aide, corrige, criteres) {
  return { t: "ouvert", oral: true, chrono: 120, titre: titre,
    consigne: "<p><strong>" + consigne + "</strong> Prépare ta réponse en trois minutes, puis lance le chrono et réponds à voix haute.</p>",
    doc: doc + '<span class="ref">' + REF[ll] + "</span>", aide: "<p>" + aide + "</p>", corrige: corrige, criteres: criteres };
}

sec.modules.push(
  {
    id: "negation", titre: "Sujets : la négation", resume: "Quatre passages du Chevalier de la charrette, chrono en main",
    etapes: [
      sujet("La nuit d'amour : la blessure ignorée", 2, "Analysez l'expression de la négation dans cette phrase.",
        "« Mais ni des gouttes de sang qui en tombent, ni d'aucune blessure il n'a conscience, car il a une tout autre préoccupation. »",
        "Où est le « ne » ? Pourquoi n'y a-t-il pas de « pas » ? Que coordonne « ni… ni » ? Quelle est la nature de « aucune » ? Observe aussi la place des compléments.",
        `<p><strong>Présentation.</strong> La phrase compte trois propositions : une indépendante négative (« ni… il n'a conscience »), dans laquelle s'insère une relative (« qui en tombent »), puis une indépendante coordonnée par « car ». La négation se trouve dans la première.</p>
<ul><li>La négation est <strong>syntaxique</strong>. L'adverbe « ne » (élidé : « n' ») précède le verbe « a ». Il est employé sans « pas », parce qu'il est associé à la conjonction de coordination <strong>« ni », répétée</strong>.</li>
<li>« ni… ni » coordonne les deux compléments de la locution « avoir conscience » : « des gouttes de sang » et « d'aucune blessure ». Tous deux sont niés.</li>
<li>« aucune » est un <strong>déterminant indéfini négatif</strong> : il renforce la négation devant le nom « blessure ».</li>
<li>Les deux compléments sont placés en tête, avant le sujet et le verbe : cet ordre inhabituel les met en relief.</li></ul>
<p><strong>Conclusion.</strong> Le narrateur vient de décrire les blessures avec précision ; il les rappelle ici pour mieux les nier dans la conscience de Lancelot. La négation dit l'insensibilité du héros à la douleur : l'amour l'occupe tout entier, comme l'explique la proposition introduite par « car ».</p>`,
        ["J'ai situé la négation dans la première proposition", "J'ai expliqué l'emploi de « ne » sans « pas », lié à « ni »", "J'ai dit ce que coordonne « ni… ni »", "J'ai donné la nature de « aucune »", "J'ai remarqué la place des compléments en tête de phrase", "J'ai conclu sur l'insensibilité de Lancelot, absorbé par l'amour"]),
      sujet("La nuit d'amour : le silence du conte", 2, "Analysez l'expression de la négation dans cette phrase.",
        "« Mais quant à moi je n'en dirai pas davantage, car il est interdit à un conte d'en parler. »",
        "Il y a une négation grammaticale, et un mot dont le sens est négatif. Que change l'adverbe « davantage » ? Qui dit « je » ?",
        `<p><strong>Présentation.</strong> Deux propositions indépendantes coordonnées par « car ». Chacune contient une forme de négation, mais de nature différente.</p>
<ul><li><strong>« je n'en dirai pas davantage »</strong> : négation <strong>syntaxique</strong>, formée des adverbes « ne » (élidé) et « pas », qui encadrent le verbe au futur « dirai ». Elle est <strong>totale</strong> : elle nie la phrase « j'en dirai davantage ».</li>
<li>L'adverbe « davantage » précise ce qui est nié : non pas le fait de parler, mais le fait d'en dire <em>plus</em>.</li>
<li><strong>« il est interdit »</strong> : la phrase est affirmative, mais le participe « interdit » a un sens négatif. C'est une négation <strong>lexicale</strong>, portée par le vocabulaire.</li></ul>
<p><strong>Conclusion.</strong> Le narrateur intervient à la première personne (« quant à moi je ») pour refuser de décrire la nuit d'amour. Ce refus est une marque de pudeur, conforme à l'idéal courtois du secret. Mais annoncer qu'on ne dira rien, c'est aussi piquer la curiosité du lecteur et suggérer que cette joie dépasse les mots.</p>`,
        ["J'ai analysé « ne… pas » : deux adverbes, négation syntaxique et totale", "J'ai commenté le rôle de « davantage »", "J'ai repéré la négation lexicale « interdit »", "J'ai remarqué que c'est le narrateur qui parle", "J'ai relié la négation à la pudeur et au secret de l'amour courtois"]),
      sujet("La charrette : la décision", 1, "Analysez la négation dans cette phrase et montrez son intérêt.",
        "« Amour le veut, alors il y saute ; il n'a plus peur de la honte, puisque c'est l'ordre et la volonté d'Amour. »",
        "« Plus » s'oppose à quel adverbe ? Qu'est-ce que cette négation laisse entendre sur ce qui précède ?",
        `<p><strong>Présentation.</strong> La phrase compte quatre propositions : trois indépendantes (« Amour le veut », « alors il y saute », « il n'a plus peur de la honte ») et une subordonnée circonstancielle de cause (« puisque c'est l'ordre et la volonté d'Amour »). La négation se trouve dans la troisième.</p>
<ul><li>La négation est <strong>syntaxique</strong> : les adverbes « ne » (élidé) et « plus » encadrent le verbe « a ».</li>
<li>Elle est <strong>partielle</strong> : elle porte sur le temps. « Ne… plus » est la négation de « encore ».</li>
<li>Elle contient un <strong>présupposé</strong> : dire qu'il n'a plus peur, c'est rappeler qu'il avait peur auparavant.</li></ul>
<p><strong>Conclusion.</strong> Cette négation marque un avant et un après. Avant, la honte retenait le chevalier, et Raison lui parlait ; maintenant, Amour a tranché. En deux mots, « ne… plus » résume la victoire d'Amour sur Raison et clôt le débat intérieur. La subordonnée en « puisque » donne la cause comme une évidence : pour l'amant courtois, la volonté d'Amour ne se discute pas.</p>`,
        ["J'ai nommé les deux adverbes et leur place", "J'ai dit que la négation est partielle et porte sur le temps", "J'ai opposé « ne… plus » à « encore »", "J'ai montré qu'elle suppose une peur antérieure", "J'ai relié la négation à la victoire d'Amour sur Raison"]),
      sujet("Le tournoi de Noauz : les huées", 3, "Analysez l'expression de la négation dans ce passage.",
        "« Il n'y a pas au monde de créature aussi vile, aussi méprisable ni tombée aussi bas. Lâcheté a tellement d'emprise sur lui qu'il ne peut rien faire contre elle. »",
        "Trois éléments à relever : « ne… pas », « ni », « ne… rien ». Pourquoi « de créature » et non « une créature » ? Les spectateurs ont-ils raison ?",
        `<p><strong>Présentation.</strong> Le passage contient deux négations syntaxiques, de portées différentes.</p>
<ul><li><strong>« Il n'y a pas au monde de créature »</strong> : les adverbes « ne » et « pas » encadrent le verbe du présentatif « il y a ». La négation est <strong>totale</strong>. Sous l'effet de la négation, le déterminant « une » est remplacé par « de ».</li>
<li><strong>« ni tombée aussi bas »</strong> : la conjonction de coordination « ni » ajoute un troisième terme à la série des adjectifs, et prolonge la négation.</li>
<li><strong>« il ne peut rien faire »</strong> : l'adverbe « ne » est associé au pronom indéfini « rien », COD de « faire ». La négation est <strong>partielle</strong> : elle porte sur le COD (« rien » s'oppose à « quelque chose »). Elle se trouve dans une subordonnée de conséquence (« tellement… que »).</li></ul>
<p><strong>Conclusion.</strong> Associée aux comparatifs « aussi… aussi… », la première négation équivaut à un superlatif : « c'est la créature la plus vile du monde ». Elle sert l'hyperbole des huées. La seconde fait du chevalier un être impuissant, dominé par « Lâcheté », personnifiée. Mais le lecteur sait que Lancelot obéit à la reine : les spectateurs se trompent, et la véritable puissance qui le gouverne est Amour. C'est de l'ironie dramatique.</p>`,
        ["J'ai analysé « ne… pas » comme une négation totale", "J'ai expliqué le rôle de « ni »", "J'ai analysé « ne… rien » : pronom indéfini, négation partielle", "J'ai remarqué « de » à la place de « une » ou la valeur de superlatif", "J'ai montré que les spectateurs se trompent sur le chevalier"])
    ]
  },
  {
    id: "interrogation", titre: "Sujets : l'interrogation", resume: "Trois passages du Chevalier de la charrette, chrono en main",
    etapes: [
      sujet("La charrette : la demande du chevalier", 1, "Analysez l'interrogation dans cette phrase.",
        "« Nain, pour Dieu, dis-moi donc si tu as vu passer par ici ma dame la reine. »",
        "La phrase est-elle interrogative ? À quel mode est « dis » ? Retrouve la question que le chevalier poserait au discours direct.",
        `<p><strong>Présentation.</strong> La phrase n'est pas de type interrogatif : elle est <strong>injonctive</strong> (verbe « dis » à l'impératif) et se termine par un point. Elle contient pourtant une question, sous la forme d'une <strong>interrogation indirecte</strong>.</p>
<ul><li>Le verbe introducteur est « dis ». La subordonnée <strong>interrogative indirecte</strong> « si tu as vu passer par ici ma dame la reine » est son <strong>COD</strong>.</li>
<li>Elle est introduite par « si » : l'interrogation est <strong>totale</strong>. Au discours direct : « As-tu vu passer par ici ma dame la reine ? » On répondrait par oui ou par non.</li>
<li>Marques de l'interrogation indirecte : pas d'inversion du sujet, pas de point d'interrogation.</li>
<li>À l'intérieur, après le verbe de perception « as vu », on trouve une proposition infinitive : « passer par ici ma dame la reine », dont le sujet, « ma dame la reine », est placé après l'infinitif.</li></ul>
<p><strong>Conclusion.</strong> Le chevalier ne questionne pas, il ordonne : l'apostrophe « Nain », le tutoiement, l'impératif et l'adverbe « donc » marquent sa supériorité et son impatience, tandis que « pour Dieu » trahit son angoisse. Mais c'est le nain qui détient le savoir, et donc le pouvoir : il ne répondra pas.</p>`,
        ["J'ai dit que la phrase est injonctive, et non interrogative", "J'ai identifié la subordonnée interrogative indirecte et sa fonction COD", "J'ai dit qu'elle est totale, introduite par « si »", "J'ai rétabli la question au discours direct", "J'ai cité les marques de l'interrogation indirecte", "J'ai commenté le rapport de force entre le chevalier et le nain"]),
      sujet("La charrette : le marché du nain", 1, "Analysez l'interrogation dans cette phrase. Attention au premier mot.",
        "« Si tu veux, dit-il, monter sur la charrette que je conduis, tu pourras savoir d'ici demain ce qu'est devenue la reine. »",
        "Le « si » du début introduit-il une question ? Cherche plutôt après le verbe « savoir ». Quelle question directe se cache là ?",
        `<p><strong>Présentation.</strong> La phrase est déclarative. Elle compte quatre verbes conjugués hors incise (« veux », « conduis », « pourras », « est devenue ») et contient une interrogation indirecte.</p>
<ul><li><strong>Le piège</strong> : « Si tu veux monter sur la charrette » n'est pas une interrogation. C'est une subordonnée circonstancielle de <strong>condition</strong> : « si » y exprime l'hypothèse.</li>
<li><strong>L'interrogation</strong> se trouve à la fin : « ce qu'est devenue la reine » est une subordonnée <strong>interrogative indirecte</strong>, <strong>COD</strong> du verbe « savoir ».</li>
<li>Elle est <strong>partielle</strong>, introduite par « ce que » (élidé). Au discours direct : « Qu'est devenue la reine ? »</li>
<li>« ce que » est attribut du sujet « la reine », qui est inversé, placé après le verbe « est devenue ».</li></ul>
<p><strong>Conclusion.</strong> Le chevalier demandait une information immédiate ; le nain ne la donne pas. Il la repousse dans le futur (« tu pourras savoir d'ici demain ») et la soumet à une condition infamante : monter sur la charrette. La syntaxe dessine un marché : l'honneur contre le savoir.</p>`,
        ["J'ai dit que le « si » initial exprime la condition, et non l'interrogation", "J'ai identifié l'interrogative indirecte après « savoir » et sa fonction COD", "J'ai dit qu'elle est partielle, introduite par « ce que »", "J'ai rétabli la question au discours direct", "J'ai commenté le marché que propose le nain"]),
      sujet("Le tournoi de Noauz : la moquerie", 3, "Analysez l'interrogation dans ce passage et précisez sa valeur.",
        "« Voyez-moi cette merveille, celle du chevalier aux armes vermeilles ! Le voilà revenu ! Mais que fait-il là ? »",
        "Sur quoi porte la question ? Quelle est la nature de « que » ? Les valets attendent-ils une réponse ? Regarde les phrases qui l'entourent.",
        `<p><strong>Présentation.</strong> Le passage compte deux phrases exclamatives, puis une phrase interrogative : « Mais que fait-il là ? »</p>
<ul><li>L'interrogation est <strong>directe</strong> : elle se termine par un point d'interrogation.</li>
<li>Elle est <strong>partielle</strong> : elle porte sur un seul élément, et l'on ne peut pas répondre par oui ou par non.</li>
<li>Elle est introduite par le <strong>pronom interrogatif « que »</strong>, COD du verbe « fait ».</li>
<li>Le pronom sujet « il » est <strong>inversé</strong> (inversion simple), ce qui relève de la langue soutenue.</li></ul>
<p><strong>Conclusion.</strong> Les valets ne demandent aucune information : placée après deux exclamations ironiques (« cette merveille » est une antiphrase), la question exprime la moquerie et l'indignation. Elle équivaut à « il n'a rien à faire ici ». C'est une question <strong>rhétorique</strong>, qui porte la voix collective des huées. Le lecteur, lui, connaît la réponse : Lancelot obéit à la reine.</p>`,
        ["J'ai dit : interrogation directe et partielle", "J'ai donné la nature et la fonction de « que »", "J'ai repéré l'inversion du pronom sujet", "J'ai identifié la valeur rhétorique : moquerie, indignation", "J'ai relié la question aux exclamations ironiques qui la précèdent"])
    ]
  },
  {
    id: "complexe", titre: "Sujets : les subordonnées circonstancielles", resume: "Quatre passages du Chevalier de la charrette, chrono en main",
    etapes: [
      sujet("La charrette : le proverbe", 1, "Analysez les propositions subordonnées circonstancielles de cette phrase.",
        "« Quand charrette verras et rencontreras, signe-toi et souviens-toi de Dieu, de peur qu'il ne t'arrive malheur. »",
        "Deux subordonnées : l'une au début, l'autre à la fin. À quels modes sont leurs verbes ? Le « ne » est-il négatif ?",
        `<p><strong>Macrostructure.</strong> Cinq verbes conjugués : « verras », « rencontreras », « signe », « souviens », « arrive ». Au centre, deux propositions principales à l'impératif, coordonnées par « et ». Elles sont encadrées par deux subordonnées circonstancielles.</p>
<ul><li><strong>« Quand charrette verras et rencontreras »</strong> : subordonnée conjonctive circonstancielle de <strong>temps</strong>, introduite par la conjonction « quand ». Elle contient deux verbes coordonnés, au futur de l'indicatif. Placée en tête, elle signifie « chaque fois que tu verras ».</li>
<li><strong>« de peur qu'il ne t'arrive malheur »</strong> : subordonnée conjonctive circonstancielle de <strong>but</strong> (un but que l'on veut éviter), introduite par la locution conjonctive « de peur que ». Le verbe est au <strong>subjonctif</strong>. Le « ne » est <strong>explétif</strong> : il n'a pas de sens négatif. Le pronom « il » est impersonnel.</li></ul>
<p><strong>Conclusion.</strong> La phrase a la forme d'un proverbe : absence d'article (« charrette », « malheur »), COD placé avant le verbe, tutoiement à valeur générale. Les circonstancielles fixent une règle de conduite : quand on voit une charrette, on se protège. Le lecteur mesure ainsi l'infamie attachée à la charrette, et donc le prix de ce que Lancelot va accepter par amour.</p>`,
        ["J'ai relevé les deux subordonnées circonstancielles", "J'ai analysé la première : temps, conjonction « quand », futur", "J'ai analysé la seconde : but, locution « de peur que », subjonctif", "J'ai identifié le « ne » explétif", "J'ai commenté la forme de proverbe ou le rôle de la phrase dans le récit"]),
      sujet("La nuit d'amour : la blessure", 2, "Analysez les propositions subordonnées de cette phrase.",
        "« Mais le fer était si coupant qu'il se fit une entaille à la première phalange du petit doigt jusqu'aux nerfs, et qu'il se trancha complètement la première articulation du doigt voisin. »",
        "Trois verbes conjugués. À quel adverbe de la principale le « que » est-il lié ? Peut-on déplacer ces subordonnées ?",
        `<p><strong>Macrostructure.</strong> Trois verbes conjugués : « était », « se fit », « se trancha ». Une proposition principale (« le fer était si coupant ») et deux subordonnées, coordonnées entre elles par « et ».</p>
<ul><li>Ce sont deux subordonnées conjonctives circonstancielles de <strong>conséquence</strong>.</li>
<li>Elles sont introduites par la conjonction « que », en <strong>corrélation</strong> avec l'adverbe d'intensité « si », placé dans la principale devant l'adjectif « coupant » (système « si… que »).</li>
<li>Leurs verbes sont à l'<strong>indicatif</strong> (passé simple) : la conséquence est présentée comme un fait réel.</li>
<li>Contrairement à la plupart des circonstancielles, on ne peut pas les déplacer : la conséquence suit nécessairement sa cause.</li>
<li>Les temps : l'imparfait de la principale décrit un état (« était »), les passés simples des subordonnées rapportent des événements brefs.</li></ul>
<p><strong>Conclusion.</strong> La phrase enchaîne la cause et ses effets avec une précision presque anatomique : la gravité des blessures est établie comme un fait. Elle rend d'autant plus frappante la phrase suivante, où Lancelot ne s'aperçoit de rien, et elle prépare la fin du texte, quand le sang tachera les draps.</p>`,
        ["J'ai relevé les trois verbes conjugués et délimité la principale", "J'ai identifié deux subordonnées de conséquence coordonnées par « et »", "J'ai expliqué la corrélation « si… que »", "J'ai donné le mode et le temps des subordonnées", "J'ai relié la phrase à la suite du texte : l'insensibilité de Lancelot ou le sang sur les draps"]),
      sujet("La nuit d'amour : deux amours comparés", 2, "Analysez la proposition subordonnée et précisez sa valeur.",
        "« Mais si elle éprouve pour lui un grand amour, lui éprouve pour elle un amour cent mille fois plus grand »",
        "« Si » exprime-t-il ici une hypothèse ? L'amour de la reine est-il incertain ? Essaie de remplacer « si » par une autre conjonction.",
        `<p><strong>Macrostructure.</strong> Deux verbes conjugués (deux fois « éprouve ») : une subordonnée, « si elle éprouve pour lui un grand amour », puis sa principale.</p>
<ul><li>La subordonnée est une conjonctive <strong>circonstancielle</strong>, introduite par la conjonction « si », au présent de l'indicatif.</li>
<li><strong>Sa valeur n'est pas l'hypothèse</strong> : l'amour de la reine n'est pas incertain, il vient d'être montré. « Si » signifie ici « s'il est vrai que » : la subordonnée a une valeur d'<strong>opposition</strong> (ou de concession).</li>
<li>La preuve : on peut remplacer « si » par « alors que », ou reformuler par « certes elle l'aime, mais lui l'aime plus encore ».</li>
<li>Subordonnée et principale sont construites en <strong>parallèle</strong>, avec les pronoms croisés : « elle… pour lui » / « lui… pour elle ».</li></ul>
<p><strong>Conclusion.</strong> La subordonnée accorde d'abord à la reine un « grand amour », pour mieux faire éclater la supériorité de celui de Lancelot, soulignée par l'hyperbole « cent mille fois plus grand ». La syntaxe organise une surenchère : Lancelot est l'amant parfait, celui qui aime plus qu'il n'est aimé.</p>`,
        ["J'ai délimité la subordonnée et la principale", "J'ai dit que « si » n'exprime pas ici l'hypothèse", "J'ai donné sa valeur : opposition ou concession", "J'ai prouvé cette valeur par une reformulation", "J'ai remarqué le parallélisme ou l'hyperbole", "J'ai conclu sur la supériorité de l'amour de Lancelot"]),
      sujet("Le tournoi de Noauz : les ordres de la reine", 3, "Analysez les propositions subordonnées circonstancielles de ce passage.",
        "« Je vous envoie au chevalier d'hier, et cherchez-le jusqu'à ce que vous l'ayez trouvé. […] Et quand vous lui aurez communiqué cet ordre, faites bien attention à sa réponse ! »",
        "Deux subordonnées de même sens, mais de modes différents. Pourquoi ? Observe aussi leur place par rapport à la principale.",
        `<p><strong>Présentation.</strong> Le passage contient deux subordonnées conjonctives circonstancielles de <strong>temps</strong>, qui dépendent chacune d'un verbe à l'impératif.</p>
<ul><li><strong>« jusqu'à ce que vous l'ayez trouvé »</strong> : introduite par la locution conjonctive « jusqu'à ce que », elle est au <strong>subjonctif passé</strong>. Elle fixe la limite de l'action de chercher : ce terme est visé, pas encore atteint, d'où le subjonctif. Elle est placée après sa principale.</li>
<li><strong>« quand vous lui aurez communiqué cet ordre »</strong> : introduite par la conjonction « quand », elle est à l'<strong>indicatif futur antérieur</strong>. Elle exprime l'<strong>antériorité</strong> : la demoiselle devra d'abord transmettre l'ordre, puis observer la réponse. Elle est placée avant sa principale.</li></ul>
<p><strong>Conclusion.</strong> Ces deux subordonnées découpent la mission en étapes : chercher, trouver, transmettre, observer. La reine règle tout à l'avance, comme une expérience : c'est une épreuve qu'elle impose au chevalier pour s'assurer de son identité et de son obéissance. Les impératifs et la précision des repères temporels disent sa maîtrise.</p>`,
        ["J'ai relevé les deux subordonnées de temps", "J'ai nommé leurs mots subordonnants (locution, conjonction)", "J'ai donné le mode et le temps de chacune", "J'ai expliqué le subjonctif après « jusqu'à ce que » ou l'antériorité du futur antérieur", "J'ai montré que la reine organise une épreuve"])
    ]
  },
  {
    id: "relatives", titre: "Sujets : la subordonnée relative", resume: "Quatre passages du Chevalier de la charrette, chrono en main",
    etapes: [
      sujet("La charrette : l'entrée du chevalier", 1, "Analysez les propositions subordonnées relatives.",
        "« Le chevalier qui s'avançait à pied et sans lance rejoignit la charrette où il aperçut un nain assis sur le brancard. »",
        "Trois verbes conjugués, donc deux relatives. Pour chacune : pronom, antécédent, fonction du pronom. La première est-elle entre virgules ?",
        `<p><strong>Macrostructure.</strong> Trois verbes conjugués : « s'avançait », « rejoignit », « aperçut ». Une principale (« Le chevalier […] rejoignit la charrette ») et deux subordonnées relatives.</p>
<ul><li><strong>« qui s'avançait à pied et sans lance »</strong> : introduite par le pronom relatif « qui », antécédent « chevalier ». « Qui » est <strong>sujet</strong> de « s'avançait ». Sans virgules, la relative est <strong>déterminative</strong> : elle identifie le chevalier dont on parle. Verbe à l'imparfait (action en cours).</li>
<li><strong>« où il aperçut un nain assis sur le brancard »</strong> : introduite par le pronom relatif « où », antécédent « charrette ». « Où » est <strong>complément circonstanciel de lieu</strong> de « aperçut ». Verbe au passé simple (événement).</li></ul>
<p><strong>Conclusion.</strong> Le héros n'a pas de nom : il n'est identifié que par la relative, c'est-à-dire par ce qui lui manque. Un chevalier « à pied et sans lance » est déjà un chevalier diminué, avant même la honte de la charrette. La seconde relative fait surgir le nain : la phrase conduit le regard du héros vers l'épreuve qui l'attend.</p>`,
        ["J'ai relevé les deux relatives", "J'ai donné pour chacune le pronom relatif et son antécédent", "J'ai donné la fonction de « qui » (sujet) et de « où » (complément de lieu)", "J'ai dit que la première est déterminative", "J'ai montré que le chevalier est défini par ce qui lui manque"]),
      sujet("La charrette : la voix de Raison", 1, "Analysez les propositions subordonnées relatives, en particulier le mode de leur verbe.",
        "« Mais Raison, qui s'oppose à Amour, lui dit de ne pas monter, le retenant et lui enseignant de ne rien faire ni entreprendre qui puisse lui apporter honte ou reproche. »",
        "Trois verbes conjugués : « s'oppose », « dit », « puisse ». Quel est l'antécédent du second « qui » ? Pourquoi le subjonctif ?",
        `<p><strong>Macrostructure.</strong> Trois verbes conjugués : une principale (« Raison […] lui dit de ne pas monter… ») et deux subordonnées relatives. « Retenant » et « enseignant » sont des participes présents.</p>
<ul><li><strong>« qui s'oppose à Amour »</strong> : pronom relatif « qui », <strong>sujet</strong> de « s'oppose » ; antécédent « Raison ». Placée entre virgules, la relative est <strong>explicative</strong> (apposée) : on pourrait la supprimer. Son verbe est au présent de l'indicatif, à valeur de vérité générale.</li>
<li><strong>« qui puisse lui apporter honte ou reproche »</strong> : pronom relatif « qui », <strong>sujet</strong> de « puisse » ; son antécédent est le pronom indéfini « rien ». La relative est <strong>déterminative</strong>. Son verbe est au <strong>subjonctif présent</strong> : après un antécédent nié, la relative n'exprime pas un fait mais une simple éventualité.</li></ul>
<p><strong>Conclusion.</strong> La première relative pose le conflit comme une loi permanente : Raison et Amour sont deux allégories ennemies. La seconde traduit la prudence de Raison, qui veut écarter jusqu'à la possibilité de la honte. Tout le débat intérieur du chevalier tient dans ces deux propositions.</p>`,
        ["J'ai relevé les deux relatives et écarté les participes présents", "J'ai donné l'antécédent et la fonction de chaque « qui »", "J'ai distingué la relative explicative et la relative déterminative", "J'ai identifié le subjonctif et l'ai expliqué", "J'ai relié l'analyse au débat entre Raison et Amour"]),
      sujet("La nuit d'amour : l'adoration", 2, "Analysez la proposition subordonnée relative.",
        "« Il reste en adoration en s'inclinant devant elle, car c'est le corps saint auquel il croit le plus. »",
        "De quoi « auquel » est-il formé ? Avec quoi s'accorde-t-il ? Quelle est la construction du verbe « croire » ici ?",
        `<p><strong>Macrostructure.</strong> Trois verbes conjugués : « reste », « est », « croit ». Deux indépendantes coordonnées par « car », la seconde contenant une subordonnée relative.</p>
<ul><li>La relative est <strong>« auquel il croit le plus »</strong>.</li>
<li>Elle est introduite par le <strong>pronom relatif composé</strong> « auquel », forme contractée de la préposition « à » et de « lequel ». Il s'accorde au masculin singulier avec son antécédent, le groupe nominal « le corps saint ».</li>
<li>Dans la relative, « auquel » est <strong>COI</strong> du verbe « croit » (croire <em>à</em> quelque chose).</li>
<li>La relative est <strong>déterminative</strong> : elle précise de quel corps saint il s'agit. Elle contient le superlatif « le plus ».</li></ul>
<p><strong>Conclusion.</strong> « Corps saint » désigne d'ordinaire une relique. Avec « adoration », « s'inclinant » et « croit », la relative achève de transposer le vocabulaire de la religion dans le domaine de l'amour : Lancelot vénère la reine comme un fidèle. Le superlatif va jusqu'à placer cet amour au-dessus de toute autre croyance : c'est la religion de l'amour courtois.</p>`,
        ["J'ai délimité la relative", "J'ai expliqué la formation de « auquel » (à + lequel) et son accord", "J'ai nommé l'antécédent", "J'ai donné la fonction de « auquel » : COI de « croit »", "J'ai relié la relative au vocabulaire religieux et à l'amour courtois"]),
      sujet("Le tournoi de Noauz : la certitude de la reine", 3, "Analysez les propositions de cette phrase, en particulier la subordonnée relative.",
        "« elle savait désormais en toute certitude que c'était celui à qui elle appartenait tout entière, comme il lui appartenait sans l'ombre d'un doute. »",
        "Quatre verbes conjugués. Les deux « que » / « qui » n'ont pas la même nature. Quel est l'antécédent de « à qui » ?",
        `<p><strong>Macrostructure.</strong> Quatre verbes conjugués : « savait », « était », et deux fois « appartenait ». Une principale et trois subordonnées, emboîtées.</p>
<ul><li><strong>Principale</strong> : « elle savait désormais en toute certitude ».</li>
<li><strong>« que c'était celui… »</strong> : subordonnée <strong>complétive</strong>, introduite par la conjonction « que », COD de « savait ».</li>
<li><strong>« à qui elle appartenait tout entière »</strong> : subordonnée <strong>relative</strong>. Le pronom relatif « qui », précédé de la préposition « à », est <strong>COI</strong> de « appartenait ». Son antécédent est le pronom démonstratif « celui ». L'ensemble « celui à qui… » forme une périphrase qui désigne Lancelot.</li>
<li><strong>« comme il lui appartenait sans l'ombre d'un doute »</strong> : subordonnée circonstancielle de <strong>comparaison</strong>, introduite par la conjonction « comme ».</li></ul>
<p><strong>Conclusion.</strong> Lancelot n'est pas nommé : il est désigné par une relative, c'est-à-dire défini par le lien d'amour lui-même. La reprise du verbe « appartenait », avec les pronoms inversés (« elle… à qui » / « il lui »), et la comparaison en « comme » disent la réciprocité parfaite des deux amants. « En toute certitude » et « sans l'ombre d'un doute » se répondent : l'épreuve du tournoi a servi de preuve.</p>`,
        ["J'ai relevé les quatre verbes conjugués", "J'ai distingué la complétive (conjonction « que ») et la relative (pronom « qui »)", "J'ai donné l'antécédent de « à qui » et sa fonction (COI)", "J'ai identifié la subordonnée de comparaison", "J'ai montré que la phrase exprime la réciprocité de l'amour"])
    ]
  }
);
sec.sous = "Deux minutes, deux points : la méthode, puis quinze sujets sur Le Chevalier de la charrette.";
})();
