/* Rubrique Oral, sous-partie « Les textes de l'oral » : 4 séquences, une fiche de révision par texte.
   Pour ajouter un texte : pousser un objet dans TEXTES (seq = numéro de séquence, num = numéro du texte sur 16).
   Le temps d'étude de l'oral blanc se calcule seul, au prorata du nombre de vers (ou de lignes) de chaque mouvement.
   Champ facultatif d'un mouvement : bornes ("v. 7-14") remplace l'affichage calculé quand un mouvement commence au milieu d'un vers. */
var SEQUENCES = [
  { n: 1, titre: "Chrétien de Troyes, <i>Le Chevalier de la charrette</i>" },
  { n: 2, titre: "Arthur Rimbaud, <i>Cahier de Douai</i>" },
  { n: 3, titre: "Séquence 3" },
  { n: 4, titre: "Séquence 4" }
];
var TEXTES = [
  {
    id: "texte-1", seq: 1, num: 1, titre: "« La charrette »", auteur: "Chrétien de Troyes", prose: true,
    source: "<i>Le Chevalier de la charrette</i> (XII<sup>e</sup> siècle) · roman courtois, texte en traduction",
    essentiel: [
      ["Projet de lecture", "En quoi ce passage met-il en scène la naissance d'un amour absolu, qui s'impose contre toute raison et renverse toutes les valeurs du monde chevaleresque ?"],
      ["Situation", "Tout début du roman : le chevalier inconnu (Lancelot), qui a perdu sa monture, rejoint à pied une charrette conduite par un nain. C'est le premier épisode de la légende de Lancelot."],
      ["Fil rouge", "La charrette = une mort sociale → le marché du nain → l'hésitation fautive → Amour l'emporte sur Raison : tout l'honneur construit au début s'efface en une phrase."],
      ["Conclusion", "Un amour absolu qui triomphe de l'honneur et de la raison, geste fondateur de l'identité du chevalier. Ouverture : Gauvain refusera de monter dans la charrette ; faut-il, pour aimer, perdre toute mesure ?"]
    ],
    mouvements: [
      { de: 1, a: 10, debut: "« On se servait alors des charrettes »", fin: "« de peur qu'il ne t'arrive malheur. »", titre: "L'infamie de la charrette", parties: [
        ["a) La digression du narrateur", [["imparfait de description + présent d'énonciation", "« On se servait alors des charrettes comme aujourd'hui on se sert des piloris »", [1]], ["comparaison + hyperbole numérique", "« trois mille », « il n'y en avait qu'une »", [2]]]],
        ["b) Les condamnés à la charrette", [["accumulation, gradation de la faute", "« les gens convaincus de meurtre ou de vol […] les brigands et voleurs de grand chemin »", [3, 4, 5]], ["champ lexical de l'exclusion + gradation : une mort sociale", "« déshonoré, interdit d'audience à la cour, et privé de toute marque d'estime »", [6, 7]]]],
        ["c) Le dicton populaire", [["dicton à l'impératif, discours direct, geste sacré", "« signe-toi et souviens-toi de Dieu »", [8, 9, 10]]]]] },
      { de: 11, a: 18, debut: "« Le chevalier qui s'avançait »", fin: "« ce qu'est devenue la reine. »", titre: "La rencontre avec le nain", parties: [
        ["a) La reprise du récit", [["passé simple, verbes d'action", "« rejoignit », « aperçut », « dit »", [11, 12, 13]], ["complément de manière : un chevalier diminué", "« à pied et sans lance »", [11]]]],
        ["b) Le dialogue avec le nain", [["supplique, invocation religieuse", "« Nain, pour Dieu, dis-moi »", [14]], ["terme péjoratif, antithèse avec sa position dominante", "« une sale engeance »", [15]], ["discours direct, structure conditionnelle : un marché", "« Si tu veux […] monter sur la charrette […], tu pourras savoir »", [17, 18]]]]] },
      { de: 19, a: 20, debut: "« Sur le moment »", fin: "« il le regrettera un jour. »", titre: "L'hésitation et le jugement du narrateur", parties: [
        ["", [["passé composé : le narrateur commente", "« a poursuivi », « a eu tort »", [19]], ["répétition, insistance presque orale", "« il a eu tort, tort d'avoir honte »", [19, 20]], ["prolepse au futur, connivence avec le lecteur", "« il le regrettera un jour »", [20]]]]] },
      { de: 21, a: 26, debut: "« Mais Raison »", fin: "« la volonté d'Amour. »", titre: "Le débat allégorique entre Raison et Amour", parties: [
        ["a) Un débat intérieur", [["présent de narration", "« dit », « exhorte », « saute »", [21, 24, 25]], ["personnification, psychomachie", "« Raison, qui s'oppose à Amour »", [21]]]],
        ["b) L'opposition Raison / Amour", [["antithèse de lieu", "« pas du cœur mais de la bouche » / « enfermé dans le cœur »", [23, 24]], ["antithèse des verbes : contrainte / incitation", "« enseignant de ne rien faire » / « l'exhorte et l'invite »", [22, 24]], ["le verbe « ose » annonce la défaite de Raison", "« ce discours que Raison ose lui tenir »", [23]]]],
        ["c) La victoire d'Amour", [["chute syntaxique brève, verbe d'action", "« Amour le veut, alors il y saute »", [25]], ["lexique de la souveraineté féodale", "« l'ordre et la volonté d'Amour »", [26]]]]] }
    ],
    numeros: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
    alineas: [11, 14, 15, 17, 19],
    vers: ["« On se servait alors des charrettes comme aujourd'hui on se sert des piloris, et dans", "chaque bonne ville où l'on en compte maintenant trois mille, il n'y en avait qu'une en ce", "temps-là, et elle était utilisée également, comme aujourd'hui le pilori, pour les gens", "convaincus de meurtre ou de vol, pour ceux qui avaient perdu un combat judiciaire,", "pour les brigands et voleurs de grand chemin : tout repris de justice était placé sur la", "charrette et promené par toutes les rues ; dès lors il était déshonoré, interdit d'audience", "à la cour, et privé de toute marque d'estime et de sympathie. Parce que les charrettes", "de ce temps-là étaient ainsi terriblement mal famées, on commença à dire : « Quand", "charrette verras et rencontreras, signe-toi et souviens-toi de Dieu, de peur qu'il ne", "t'arrive malheur. »", "Le chevalier qui s'avançait à pied et sans lance rejoignit la charrette", "où il aperçut un nain assis sur le brancard. Il tenait à la main, en bon charretier, une", "longue baguette. Alors le chevalier dit au nain :", "« Nain, pour Dieu, dis-moi donc si tu as vu passer par ici ma dame la reine. »", "Le nain – une sale engeance ! –, le misérable, refusa de lui en donner des", "nouvelles.", "« Si tu veux, dit-il, monter sur la charrette que je conduis, tu pourras savoir d'ici", "demain ce qu'est devenue la reine. »", "Sur le moment, le chevalier a poursuivi sa route sans y monter ; il a eu tort, tort", "d'avoir honte et de ne pas aussitôt sauter dans la charrette, car il le regrettera un jour.", "Mais Raison, qui s'oppose à Amour, lui dit de ne pas monter, le retenant et lui", "enseignant de ne rien faire ni entreprendre qui puisse lui apporter honte ou reproche.", "Ce n'est pas du cœur mais de la bouche que vient ce discours que Raison ose lui tenir.", "Mais Amour, enfermé dans le cœur, l'exhorte et l'invite à monter tout de suite dans la", "charrette. Amour le veut, alors il y saute ; il n'a plus peur de la honte, puisque c'est", "l'ordre et la volonté d'Amour. »"]
  },
  {
    id: "texte-2", seq: 1, num: 2, titre: "« La nuit d'amour »", auteur: "Chrétien de Troyes", prose: true,
    source: "<i>Le Chevalier de la charrette</i> (XII<sup>e</sup> siècle) · roman courtois, texte en traduction",
    essentiel: [
      ["Projet de lecture", "En quoi ce récit de la nuit d'amour fait-il de l'union charnelle des amants une expérience à la fois sacrée et douloureuse, où l'amour se révèle une force absolue qui dépasse le corps lui-même ?"],
      ["Situation", "Guenièvre, délivrée, a donné rendez-vous à Lancelot la nuit, à la fenêtre de sa chambre. Il arrache les barreaux pour la rejoindre : l'union des amants, puis leur séparation à l'aube."],
      ["Fil rouge", "Le sang encadre le texte : la blessure ignorée → l'adoration et l'union sacrée, que le conte tait → le martyre de l'aube et les draps tachés : le corps avoue ce que le conte refuse de dire."],
      ["Conclusion", "Un amour à la fois charnel et sacré, comblé et douloureux, absolu et contraint au secret. Ouverture : Méléagant découvrira les draps tachés et accusera Keu d'adultère."]
    ],
    mouvements: [
      { de: 1, a: 8, debut: "« Alors la reine s'éloigne »", fin: "« il arrive au lit de la reine. »", titre: "L'épreuve du franchissement", parties: [
        ["a) L'effort physique de Lancelot", [["accumulation et gradation de verbes d'action", "« Il saisit les barreaux, les secoue, les tire […] les arrache »", [2, 3]], ["pronom « les » répété : un véritable combat, au service de l'amour", "« les secoue, les tire […] les fait plier et les arrache »", [2]]]],
        ["b) La blessure ignorée", [["vocabulaire anatomique, verbes pronominaux", "« il se fit une entaille à la première phalange », « il se trancha »", [3, 4, 5]], ["double négation + antithèse corps / esprit", "« ni des gouttes de sang […], ni d'aucune blessure il n'a conscience »", [5, 6]]]],
        ["c) La légèreté paradoxale du franchissement", [["litote, « et pourtant », deux adverbes accolés", "« loin d'être basse, et pourtant […] très rapidement et lestement »", [6, 7]], ["répétition de « lit » : l'espace se resserre vers l'intime", "« Keu endormi dans son lit […] au lit de la reine »", [7, 8]]]]] },
      { de: 9, a: 23, debut: "« Il reste en adoration »", fin: "« garde le silence et le secret. »", titre: "L'union sacrée des amants", parties: [
        ["a) La sacralisation de la reine", [["champ lexical religieux, gérondif, superlatif", "« en adoration en s'inclinant », « le corps saint auquel il croit le plus »", [9, 10]]]],
        ["b) L'accueil réciproque des amants", [["gradation de trois verbes : la reine prend l'initiative", "« lui tend les bras, les passe autour de lui, et puis le serre »", [10, 11]], ["parallélisme, chiasme des pronoms : la fusion", "« il la tient entre ses bras comme elle le tient entre les siens »", [18, 19]]]],
        ["c) Amour, puissance souveraine et disproportionnée", [["allégorie (majuscule), personnification, anaphore", "« c'est Amour et son cœur qui lui dictent sa conduite »", [12, 13]], ["hyperbole chiffrée, asymétrie de la fin'amor", "« un amour cent mille fois plus grand »", [14]], ["antithèse", "« Amour a repris force » / « une pauvre image »", [15, 16, 17]], ["adverbe « Maintenant », formule de plénitude", "« Maintenant Lancelot a tout ce qu'il veut »", [17]]]],
        ["d) Le jeu des amants et l'ineffable", [["euphémisme, anaphore de « ce jeu », assonance en [i]", "« Ce jeu lui est si doux et si bon, ce jeu des baisers, ce jeu des sens »", [19]], ["consécutive hyperbolique, répétition de « jamais »", "« une joie si merveilleuse qu'on n'en a jamais entendu décrire, jamais connu de semblable »", [20]]]],
        ["e) Le silence du conte", [["irruption du « moi », prétérition", "« Mais quant à moi je n'en dirai pas davantage »", [21]], ["hendiadyn : le secret, valeur courtoise", "« le conte garde le silence et le secret »", [22, 23]]]]] },
      { de: 24, a: 30, debut: "« Lancelot eut beaucoup de joie »", fin: "« le sang qui est tombé de ses doigts. »", titre: "Le martyre de la séparation", parties: [
        ["a) La rupture de l'aube", [["« Mais », jour personnifié : le topos de l'aube", "« Mais le jour arriva à son grand regret »", [25]]]],
        ["b) Le martyre amoureux", [["paronomase martyr / martyre, champ lexical religieux", "« un vrai martyr […] un dur martyre »", [26]]]],
        ["c) La scission du corps et du cœur", [["cœur personnifié", "« Son cœur continue d'être attiré »", [26, 27]], ["parallélisme, antithèse", "« le corps s'en va mais le cœur reste »", [28]]]],
        ["d) La trace du sang", [["euphémisme, image finale, prolepse de l'accusation", "« il reste quelque chose, car les draps sont tachés et colorés par le sang »", [29, 30]]]]] }
    ],
    numeros: [1, 2, 3, 4, 5, 6, 7, 8, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 22, 23, 24, 25, 26, 27, 28],
    alineas: [1],
    vers: ["Alors la reine s'éloigne et lui se prépare, prenant ses dispositions pour venir à bout de", "la fenêtre. Il saisit les barreaux, les secoue, les tire si bien qu'il les fait plier et les arrache de", "leur scellement. Mais le fer était si coupant qu'il se fit une entaille à la première phalange du", "petit doigt jusqu'aux nerfs, et qu'il se trancha complètement la première articulation du doigt", "voisin. Mais ni des gouttes de sang qui en tombent, ni d'aucune blessure il n'a conscience,", "car il a une tout autre préoccupation. La fenêtre est loin d'être basse, et pourtant Lancelot y", "passe très rapidement et lestement. Il trouve Keu endormi dans son lit et puis il arrive au lit", "de la reine.", "Il reste en adoration en s'inclinant devant elle, car c'est le corps saint auquel il", "croit le plus. Alors la reine lui tend les bras, les passe autour de lui, et puis le serre", "étroitement sur sa poitrine. Ainsi elle l'a attiré dans son lit, lui réservant le meilleur accueil", "qu'elle puisse jamais lui faire, car c'est Amour et son cœur qui lui dictent sa conduite, c'est", "inspirée par Amour qu'elle lui fait fête. Mais si elle éprouve pour lui un grand amour, lui", "éprouve pour elle un amour cent mille fois plus grand, car Amour n'a rien fait avec tous les", "autres cœurs en comparaison de ce qu'il a fait avec le sien. Dans son cœur Amour a repris", "force, si exclusivement que dans les autres cœurs on n'en voit qu'une pauvre", "image. Maintenant Lancelot a tout ce qu'il veut puisque la reine accueille avec faveur sa", "compagnie et ses caresses, puisqu'il la tient entre ses bras comme elle le tient entre les", "siens. Ce jeu lui est si doux et si bon, ce jeu des baisers, ce jeu des sens, qu'ils ont connu", "une joie si merveilleuse qu'on n'en a jamais entendu décrire, jamais connu de semblable.", "Mais quant à moi je n'en dirai pas davantage, car il est interdit à un conte d'en parler. C'est", "parmi les joies les plus prisées et la plus délicieuse, celle précisément pour laquelle le conte", "garde le silence et le secret.", "Lancelot eut beaucoup de joie et de plaisir toute cette nuit-là.", "Mais le jour arriva à son grand regret, et il dut se lever d'auprès de son amie. Ce lever fit de", "lui un vrai martyr, tant fut douloureuse la séparation ; il souffrit là un dur martyre. Son cœur", "continue d'être attiré du côté où est restée la reine. Il n'a pas la force de l'emmener car la", "reine l'a tellement charmé qu'il ne désire plus la quitter : le corps s'en va mais le cœur reste.", "Lancelot retourne droit à la fenêtre. Mais de son corps il reste quelque chose, car les draps", "sont tachés et colorés par le sang qui est tombé de ses doigts."]
  },
  {
    id: "texte-3", seq: 1, num: 3, titre: "« Le tournoi de Noauz »", auteur: "Chrétien de Troyes", prose: true,
    source: "<i>Le Chevalier de la charrette</i> (XII<sup>e</sup> siècle) · roman courtois, texte en traduction",
    essentiel: [
      ["Projet de lecture", "Comment ce jeu des ordres contradictoires met-il en scène la toute-puissance de la dame et l'obéissance absolue du chevalier amoureux ?"],
      ["Situation", "Lancelot, prisonnier, assiste incognito au tournoi de Noauz sous des armes vermeilles. Guenièvre le devine et lui a déjà fait ordonner, la veille, de combattre « au pire » : l'extrait renouvelle cet ordre, puis le retourne en « au mieux »."],
      ["Fil rouge", "« Au pire » → la foule le traite de lâche → la reine, certaine que c'est lui, ordonne « au mieux » → « tout ce qui lui plaît contente mon désir » : seule compte l'obéissance."],
      ["Conclusion", "L'obéissance de Lancelot devient un absolu : il n'a plus de volonté propre, c'est l'homme lige de l'amour courtois. Ouverture : libéré de l'ordre, il humilie ceux qui l'avaient raillé ; Chrétien pousse le modèle féodal jusqu'à la caricature."]
    ],
    mouvements: [
      { de: 1, a: 10, debut: "« Allez donc, mademoiselle »", fin: "« C'est très bien ainsi ! »", titre: "La reconduction de l'ordre « au pire »", parties: [
        ["a) L'ordre de la reine : la rhétorique de l'autorité", [["discours direct, apostrophe, accumulation d'impératifs", "« Allez donc, mademoiselle […] cherchez-le […] dites-lui »", [1, 2]], ["adverbe « encore » : une épreuve reconduite", "« qu'il doit encore jouter “Au pire” »", [3]], ["la reine guette la réponse, preuve de l'identité", "« faites bien attention à sa réponse ! »", [4]]]],
        ["b) L'empressement de la messagère", [["reprise lexicale de l'ordre reçu", "« Elle ne perdit pas de temps »", [5]], ["possessif complice : connivence narrative", "« notre chevalier »", [7]], ["proposition conditionnelle + « car » : la récompense de l'obéissance", "« s'il voulait garder l'amour et les bonnes grâces de la reine, car c'était son mot d'ordre »", [8]]]],
        ["c) La réponse laconique de Lancelot", [["brièveté : une obéissance immédiate et sans réserve", "« C'est très bien ainsi ! »", [10]]]]] },
      { de: 11, a: 15, debut: "« Elle repartit aussitôt »", fin: "« il ne peut rien faire contre elle. »", titre: "La risée de la foule : l'humiliation publique consentie", parties: [
        ["a) La reprise du rituel moqueur", [["verbe « recommencent », énumération sociale : les plus humbles jugent", "« recommencent les huées des valets, sergents et écuyers »", [11]]]],
        ["b) Le discours collectif du mépris", [["apostrophe ironique, antiphrase", "« Voyez-moi cette merveille »", [13]], ["exclamatives, question rhétorique", "« Le voilà revenu ! Mais que fait-il là ? »", [13, 14]], ["négation hyperbolique, gradation ternaire", "« aussi vile, aussi méprisable ni tombée aussi bas »", [14, 15]], ["personnification, malentendu dramatique", "« Lâcheté a tellement d'emprise sur lui »", [15]]]]] },
      { de: 16, a: 23, debut: "« La demoiselle est revenue »", fin: "« auquel elle dit aussitôt : »", titre: "La certitude de la reine et le retournement vers « au mieux »", parties: [
        ["a) La joie et la certitude retrouvées", [["doublet synonymique : l'impatience de la reine", "« pressée et harcelée »", [16]], ["expressions de la certitude", "« désormais en toute certitude », « sans l'ombre d'un doute »", [18, 19]]]],
        ["b) L'appartenance réciproque", [["comparaison « comme » + parallélisme : une réciprocité dissymétrique", "« celui à qui elle appartenait tout entière, comme il lui appartenait »", [18, 19]]]],
        ["c) Du commandement à la prière", [["juxtaposition des verbes : glissement de registre", "« qu'elle lui donne l'ordre, maintenant, qu'elle le prie »", [20]]]],
        ["d) La répétition rituelle du second trajet", [["propositions brèves : le trajet mime le rituel d'obéissance", "« Elle se met en selle et va trouver le chevalier »", [21, 22, 23]]]]] },
      { de: 24, a: 26, debut: "« Maintenant ma dame vous demande »", fin: "« contente mon désir. »", titre: "La transmission du nouvel ordre et la soumission absolue", parties: [
        ["a) L'antithèse « au pire » / « au mieux »", [["antithèse exacte, construction symétrique", "« de faire au mieux que vous pourrez »", [24]]]],
        ["b) La réponse de Lancelot : l'homme lige de l'amour", [["négation hyperbolique", "« il n'est rien qui me semble pénible à faire »", [25]], ["subordonnée de condition : seule compte la volonté de la reine", "« du moment que cela lui convient »", [25, 26]], ["syntaxe de la soumission, « tout » répond à « rien »", "« tout ce qui lui plaît contente mon désir »", [26]]]]] }
    ],
    alineas: [5, 10, 11, 13, 16, 24, 25],
    vers: ["« Allez donc, mademoiselle, prendre votre palefroi ! Je vous envoie au chevalier", "d'hier, et cherchez-le jusqu'à ce que vous l'ayez trouvé. Ne perdez pas de temps et dites-lui", "simplement qu'il doit encore jouter “Au pire”. Et quand vous lui aurez communiqué cet ordre,", "faites bien attention à sa réponse ! »", "Elle ne perdit pas de temps, car elle avait bien remarqué la veille au soir la direction", "qu'il prenait, ne doutant pas qu'on la renverrait le trouver. Elle parcourut donc les rangs et", "finit par trouver notre chevalier. Aussitôt elle alla discrètement lui dire de se battre « au pire »", "s'il voulait garder l'amour et les bonnes grâces de la reine, car c'était son mot d'ordre. Et lui,", "puisqu'elle l'ordonnait, répondit :", "« C'est très bien ainsi ! »", "Elle repartit aussitôt. Alors recommencent les huées des valets, sergents et écuyers", "qui disent en chœur :", "« Voyez-moi cette merveille, celle du chevalier aux armes vermeilles ! Le voilà revenu", "! Mais que fait-il là ? Il n'y a pas au monde de créature aussi vile, aussi méprisable ni tombée", "aussi bas. Lâcheté a tellement d'emprise sur lui qu'il ne peut rien faire contre elle. »", "La demoiselle est revenue trouver la reine qui l'a pressée et harcelée jusqu'à ce", "qu'elle ait eu confirmation de la réponse ; elle en éprouva une grande joie, car elle savait", "désormais en toute certitude que c'était celui à qui elle appartenait tout entière, comme il lui", "appartenait sans l'ombre d'un doute. Elle demanda à la jeune fille de repartir bien vite d'où", "elle venait pour lui dire qu'elle lui donne l'ordre, maintenant, qu'elle le prie, de faire au mieux", "qu'il pourrait. Celle-ci lui répondit qu'elle irait aussitôt, sans demander aucun répit. Elle est", "descendue de la tribune jusqu'en bas, à l'emplacement où l'attendait le garçon d'écurie qui", "lui gardait son palefroi. Elle se met en selle et va trouver le chevalier auquel elle dit aussitôt :", "« Maintenant ma dame vous demande, seigneur, de faire au mieux que vous pourrez.", "— Vous lui direz qu'il n'est rien qui me semble pénible à faire du moment que cela lui", "convient ; car tout ce qui lui plaît contente mon désir. »"]
  },
  {
    id: "texte-4", seq: 1, num: 4, titre: "« Le rêve de Jeanne »", auteur: "Guy de Maupassant", prose: true,
    source: "<i>Une vie</i> (1883), chapitre 1 · roman réaliste",
    essentiel: [
      ["Projet de lecture", "Comment cet extrait met-il en scène la naissance d'une rêverie amoureuse toute faite d'illusions romantiques, qui expose par avance la naïveté de Jeanne au seuil de sa vie de femme ?"],
      ["Situation", "1819, en Normandie, au tout début du roman : Jeanne, dix-sept ans, sort du couvent et passe sa première nuit de liberté au château des Peuples. Accoudée à sa fenêtre, elle rêve."],
      ["Fil rouge", "Des sensations à l'amour, de l'amour à un « lui » sans visage, puis au baiser du printemps : Jeanne n'aime pas un homme mais l'idée qu'elle s'en fait ; le rêve ne rencontre que lui-même."],
      ["Conclusion", "Registre lyrique et point de vue interne au service d'une ironie tragique : le lecteur devine que la réalité sera cruelle. Ouverture : Emma Bovary (Flaubert), qui cherche le drame quand Jeanne rêve d'un bonheur « suave »."]
    ],
    mouvements: [
      { de: 1, a: 6, debut: "« Il semblait à Jeanne »", fin: "« un souffle de bonheur. »", titre: "L'éveil des sens et la communion avec la nature", parties: [
        ["a) Une sensation intérieure qui déborde", [["construction impersonnelle : une émotion subie", "« il semblait à Jeanne »", [1]], ["métaphore hyperbolique de l'expansion", "« son cœur s'élargissait »", [1]], ["comparaison + synesthésie : Jeanne et le soir se confondent", "« plein de murmures comme cette soirée claire »", [1, 2]]]],
        ["b) Une nature animée et inquiétante", [["participe présent : un mouvement continu", "« fourmillant »", [2]], ["personnification + pluriel hyperbolique", "« mille désirs rôdeurs »", [2]], ["comparaison animalière : la pulsion instinctive", "« pareils à ces bêtes nocturnes »", [2, 3]], ["substantif sensoriel (toucher, ouïe)", "« frémissement »", [3]]]],
        ["c) La fusion avec une nature poétique et surnaturelle", [["vocabulaire abstrait et mélioratif, registre romantique", "« affinité », « poésie vivante »", [3, 4]], ["hypallage, oxymore implicite (nuit blanche)", "« la molle blancheur de la nuit »", [4]], ["parallélisme, rythme binaire + hyperbole", "« courir des frissons surhumains, palpiter des espoirs insaisissables »", [4, 5]], ["vocabulaire de l'ineffable", "« insaisissables », « quelque chose comme »", [5, 6]]]]] },
      { de: 7, a: 26, debut: "« Et elle se mit à rêver d'amour. »", fin: "« un baiser d'amour. »", titre: "Le rêve de l'amour idéal et la construction d'un bonheur fictif", parties: [
        ["a) L'irruption de l'amour", [["phrase simple et brève, « Et » de conséquence", "« Et elle se mit à rêver d'amour. »", [7]], ["phrase nominale exclamative + personnification", "« L'amour ! Il l'emplissait »", [8]], ["discours indirect libre, ponctuation expressive", "« elle n'avait plus qu'à le rencontrer, lui ! »", [9, 10]], ["interrogation rhétorique + double négation : l'aveuglement", "« Comment serait-il ? Elle ne le savait pas au juste et ne se le demandait même pas »", [11, 12]], ["reprise pronominale, locution affirmative : une identité vide", "« Il serait lui, voilà tout »", [12]]]],
        ["b) La vie rêvée à deux", [["conditionnel + parallélisme : une réciprocité artificielle", "« elle l'adorerait », « il la chérirait »", [13]], ["compléments d'intensité, registre religieux", "« de toute son âme », « de toute sa force »", [13, 14]], ["oxymore poétique", "« la cendre lumineuse qui tombait des étoiles »", [14, 15]], ["synecdoques + accumulation de participes présents", "« mains », « cœurs », « épaules » ; « entendant », « sentant », « mêlant »", [15, 16, 17]], ["allitération en [s]", "« la simplicité suave des nuits d'été »", [17]], ["métaphore de la transparence + adverbe : l'utopie", "« ils pénètreraient aisément […] jusqu'à leurs plus secrètes pensées »", [18, 19]]]],
        ["c) Le désir amoureux", [["hyperbole temporelle, l'indicible", "« indéfiniment », « une affection indescriptible »", [20, 21]], ["euphémisme + expression de la totalité", "« un vague frisson de sensualité », « des pieds à la tête »", [23]], ["réification de l'abstrait : embrasser le vide", "« comme pour étreindre son rêve »", [24]], ["personnification de la nature + subjonctif plus-que-parfait (irréel)", "« l'haleine du printemps lui eût donné un baiser d'amour »", [26]]]]] }
    ],
    alineas: [1, 7, 8, 11, 13, 20, 22],
    vers: ["« Il semblait à Jeanne que son cœur s'élargissait, plein de murmures", "comme cette soirée claire, fourmillant soudain de mille désirs rôdeurs, pareils à", "ces bêtes nocturnes dont le frémissement l'entourait. Une affinité l'unissait à", "cette poésie vivante ; et dans la molle blancheur de la nuit, elle sentait courir", "des frissons surhumains, palpiter des espoirs insaisissables, quelque chose", "comme un souffle de bonheur.", "Et elle se mit à rêver d'amour.", "L'amour ! Il l'emplissait depuis deux années de l'anxiété croissante de son", "approche. Maintenant elle était libre d'aimer ; elle n'avait plus qu'à le rencontrer,", "lui !", "Comment serait-il ? Elle ne le savait pas au juste et ne se le demandait", "même pas. Il serait lui, voilà tout.", "Elle savait seulement qu'elle l'adorerait de toute son âme et qu'il la chérirait", "de toute sa force. Ils se promèneraient par les soirs pareils à celui-ci, sous", "la cendre lumineuse qui tombait des étoiles. Ils iraient, les mains dans les mains,", "serrés l'un contre l'autre, entendant battre leurs cœurs, sentant la chaleur de leurs", "épaules, mêlant leur amour à la simplicité suave des nuits d'été, tellement unis", "qu'ils pénètreraient aisément, par la seule puissance de leur tendresse, jusqu'à", "leurs plus secrètes pensées.", "Et cela continuerait indéfiniment, dans la sérénité d'une affection", "indescriptible.", "Et il lui sembla soudain qu'elle le sentait là, contre elle ; et brusquement", "un vague frisson de sensualité lui courut des pieds à la tête. Elle serra ses bras", "contre sa poitrine, d'un mouvement inconscient, comme pour étreindre son rêve ;", "et sur sa lèvre tendue vers l'inconnu quelque chose passa qui la fit presque", "défaillir, comme si l'haleine du printemps lui eût donné un baiser d'amour. »"]
  },
  {
    id: "texte-5", seq: 2, num: 5, titre: "« Le Mal »", auteur: "Arthur Rimbaud",
    source: "<i>Cahier de Douai</i> (1870) · sonnet en alexandrins",
    essentiel: [
      ["Projet de lecture", "Comment le poète dénonce-t-il différentes formes du « mal » ?"],
      ["Structure", "Une seule phrase. Quatrains = subordonnées « Tandis que » (l'horreur de la guerre) ; v. 7-8 = incise entre tirets (la Nature) ; tercets = principale (l'indifférence de Dieu)."],
      ["Fil rouge", "Le Roi → la Nature → Dieu : deux puissances qui rient du malheur encadrent la seule figure du bien."],
      ["Conclusion", "« Le Mal » = la guerre ET la religion, institution cupide digne de Tartuffe. Ouverture : « Le Châtiment de Tartufe »."]
    ],
    mouvements: [
      { de: 1, a: 6, debut: "« Tandis que les crachats »", fin: "« un tas fumant ; »", titre: "Un tableau épique qui dénonce la guerre", parties: [
        ["a) Le temps de la guerre", [["subordonnée temporelle + hyperbole", "« Tandis que… Sifflent tout le jour par l'infini du ciel bleu »", [1, 2]]]],
        ["b) Un tableau sensoriel", [["synesthésie (vue, ouïe, odorat, toucher)", "« crachats rouges », « sifflent », « tas fumant »", [1, 2, 6]]]],
        ["c) La violence de la guerre", [["métaphore + allitérations [kr]/[r]", "« les crachats rouges de la mitraille »", [1]], ["relative choquante", "« près du Roi qui les raille »", [3]], ["pluriel + nombre après la césure", "« Croulent les bataillons en masse dans le feu »", [4]]]],
        ["d) La dévastation des hommes", [["hyperbole du nombre + verbe à la rime", "« cent milliers d'hommes », « broie »", [5, 6]]]]] },
      { de: 7, a: 8, debut: "« – Pauvres morts ! »", fin: "« saintement !... – »", titre: "L'apostrophe à la Nature", parties: [
        ["", [["pause entre tirets, registre pathétique", "« Pauvres morts ! »", [7]], ["rythme ternaire croissant (prière)", "« dans l'été, dans l'herbe, dans ta joie »", [7]], ["apostrophe, Nature créatrice", "« ô toi qui fis ces hommes saintement »", [8]]]]] },
      { de: 9, a: 14, debut: "« – Il est un Dieu »", fin: "« dans leur mouchoir ! »", titre: "Dieu exploite la douleur des mères", parties: [
        ["a) v. 9-11 : un Dieu égoïste", [["rire choquant (rappelle le Roi)", "« Il est un Dieu, qui rit »", [9]], ["lexique du faste + rime or / s'endort", "« grands calices d'or », « s'endort »", [10, 11]]]],
        ["b) v. 12-14 : un Dieu corrompu", [["subordonnée temporelle : seul l'argent le réveille", "« Et se réveille, quand des mères »", [12]], ["pathétique, mater dolorosa", "« pleurant sous leur vieux bonnet noir »", [13]], ["générosité des pauvres, diérèse", "« un gros sou lié dans leur mouchoir »", [14]]]]] }
    ],
    strophes: [4, 8, 11],
    vers: ["Tandis que les crachats rouges de la mitraille", "Sifflent tout le jour par l'infini du ciel bleu ;", "Qu'écarlates ou verts, près du Roi qui les raille,", "Croulent les bataillons en masse dans le feu ;", "Tandis qu'une folie épouvantable broie", "Et fait de cent milliers d'hommes un tas fumant ;", "– Pauvres morts ! dans l'été, dans l'herbe, dans ta joie,", "Nature ! ô toi qui fis ces hommes saintement !... –", "– Il est un Dieu, qui rit aux nappes damassées", "Des autels, à l'encens, aux grands calices d'or ;", "Qui dans le bercement des hosannah s'endort,", "Et se réveille, quand des mères, ramassées", "Dans l'angoisse, et pleurant sous leur vieux bonnet noir,", "Lui donnent un gros sou lié dans leur mouchoir !"]
  },
  {
    id: "texte-6", seq: 2, num: 6, titre: "« Au Cabaret-Vert, cinq heures du soir »", auteur: "Arthur Rimbaud",
    source: "<i>Cahier de Douai</i> (1870) · sonnet en alexandrins",
    essentiel: [
      ["Projet de lecture", "Comment le poète décrit-il sa soirée au Cabaret-Vert en s'émancipant des codes littéraires traditionnels ?"],
      ["Situation", "Octobre 1870 : Rimbaud, 16 ans, fugue en Belgique jusqu'à Charleroi. Troisième poème du deuxième cahier, avec « La Maline » et « Rêvé pour l'hiver »."],
      ["Fil rouge", "Un sonnet prosaïque : césures et rejets non classiques, vocabulaire commun (tartines, jambon, chope), plaisirs de la chère et de la chair, jusqu'au rayon de soleil dans la bière : on peut faire de la poésie avec tout."],
      ["Conclusion", "Forme traditionnelle du sonnet renouvelée, émancipation formelle ; un moment de liberté où l'adolescent goûte aux joies de la vie d'adulte. Ouverture : « Ma Bohème » ; « La Maline », suite de la soirée."]
    ],
    mouvements: [
      { de: 1, a: 7, bornes: "v. 1-7", debut: "« Depuis huit jours »", fin: "« De la tapisserie. »", titre: "L'arrivée au cabaret et l'installation", parties: [
        ["a) v. 1-2 : la fin d'une errance", [["notation temporelle du titre : une soirée de liberté", "« cinq heures du soir »", [1]], ["complément de temps + plus-que-parfait : la durée de la fugue", "« Depuis huit jours, j'avais déchiré »", [1]], ["césure au milieu du verbe : l'émancipation poétique", "« j'avais dé//chiré »", [1]], ["les chemins de la fugue, l'inconfort", "« Aux cailloux des chemins »", [2]], ["hémistiche bref, formule triomphale", "« J'entrais à Charleroi »", [2]], ["reprise du titre : un lieu de liberté", "« Au Cabaret-Vert »", [3]]]],
        ["b) v. 3-7 : l'installation bienheureuse", [["passé simple : l'entrée dans l'action", "« je demandai »", [3]], ["vocabulaire commun, réalisme prosaïque (cf. Hugo)", "« des tartines / Du beurre et du jambon »", [3, 4]], ["imparfait du subjonctif : un souhait", "« qui fût à moitié froid »", [4]], ["adjectif en tête de quatrain + hyperbole", "« Bienheureux »", [5]], ["rejet : la posture de détente mimée", "« sous la table / Verte »", [5, 6]], ["simplicité du lieu", "« les sujets très naïfs »", [6]], ["clin d'œil aux <i>Contemplations</i> : une contemplation détendue", "« je contemplai »", [6]]]]] },
      { de: 8, a: 14, bornes: "v. 7-14", debut: "« Et ce fut adorable »", fin: "« un rayon de soleil arriéré. »", titre: "Les plaisirs de la chair et de la chère", parties: [
        ["a) v. 7-10 : l'arrivée de la serveuse", [["tirets, démonstratifs : une conversation avec le lecteur", "« ce fut », « Celle-là »", [7, 9]], ["présentatifs, exclamation : un style oral", "« ce fut adorable », « ce n'est pas un baiser qui l'épeure ! »", [7, 9]], ["description appétissante, césure non classique", "« aux tétons // énormes, aux yeux vifs », « Rieuse »", [8, 10]], ["commentaire entre tirets : une serveuse peu farouche", "« – Celle-là, ce n'est pas un baiser qui l'épeure ! – »", [9]]]],
        ["b) v. 10-14 : les plaisirs de la chère", [["passé simple + détail du plat", "« m'apporta », « dans un plat colorié »", [10, 11]], ["synesthésie (vue, odorat, toucher)", "« tiède », « rose et blanc parfumé d'une gousse »", [11, 12]], ["rejet : le parfum de l'ail", "« D'ail »", [13]], ["césure non classique : une quantité généreuse", "« la chope // immense »", [13]], ["métonymie familière", "« sa mousse »", [13]], ["inversion du sujet, image poétique moderne", "« Que dorait un rayon de soleil arriéré »", [14]]]]] }
    ],
    strophes: [4, 8, 11],
    vers: ["Depuis huit jours, j'avais déchiré mes bottines", "Aux cailloux des chemins. J'entrais à Charleroi.", "– Au Cabaret-Vert : je demandai des tartines", "Du beurre et du jambon qui fût à moitié froid,", "Bienheureux, j'allongeai les jambes sous la table", "Verte : je contemplai les sujets très naïfs", "De la tapisserie. – Et ce fut adorable,", "Quand la fille aux tétons énormes, aux yeux vifs,", "– Celle-là, ce n'est pas un baiser qui l'épeure ! –", "Rieuse, m'apporta des tartines de beurre,", "Du jambon tiède, dans un plat colorié,", "Du jambon rose et blanc parfumé d'une gousse", "D'ail, – et m'emplit la chope immense, avec sa mousse", "Que dorait un rayon de soleil arriéré."]
  },
  {
    id: "texte-7", seq: 2, num: 7, titre: "« Les Effarés »", auteur: "Arthur Rimbaud",
    source: "<i>Cahier de Douai</i> (1870) · 12 tercets (six sizains aabccb), deux octosyllabes et un tétrasyllabe",
    essentiel: [
      ["Projet de lecture", "Comment le poète met-il la poésie au service de la dénonciation de l'injustice sociale ?"],
      ["Structure", "V. 1-15 : les enfants observent le boulanger ; v. 16-21 : minuit et la sortie du pain du four ; v. 22-36 : les enfants exclus. Une phrase de sept tercets (« Et quand… Quand… Quand ») prépare la chute triviale."],
      ["Fil rouge", "Un tableau de la misère peint à hauteur d'enfant : le soupirail devient un « ciel », le pain une eucharistie, mais la prière reste sans réponse ; monde à l'envers, cercle du froid (« neige » → « vent d'hiver »)."],
      ["Conclusion", "Contrastes, clair-obscur, registre pathétique, influence de Hugo : l'enfant abandonné par la société et la religion. Ouvertures : Cosette et Gavroche (<i>Les Misérables</i>) ; « Melancholia » ; « À la musique », « Le Forgeron »."]
    ],
    mouvements: [
      { de: 1, a: 15, debut: "« Noirs dans la neige »", fin: "« Chaud comme un sein. »", titre: "Les enfants observent le boulanger", parties: [
        ["a) v. 1-6 : le décor et les enfants", [["adjectif substantivé (titre) : effroi et stupeur", "« Les Effarés »", [1]], ["antithèses, clair-obscur", "« Noirs » / « neige », « Noirs » / « s'allume »", [1, 2]], ["champ lexical du froid", "« dans la neige et dans la brume »", [1]], ["inversion du rôle du soupirail : monde à l'envers", "« Au grand soupirail qui s'allume »", [2]], ["hypotypose, registre trivial", "« Leurs culs en rond »", [3]], ["posture de prière + antithèse petits / grand", "« À genoux, cinq petits »", [4]], ["exclamation pathétique entre tirets", "« — misère ! — »", [4]], ["verbe de perception : à hauteur d'enfant", "« Regardent »", [5]], ["antithèse implicite, symbolique du pain", "« Le lourd pain blond… »", [6]]]],
        ["b) v. 7-12 : le boulanger", [["antéposition de l'adjectif : la puissance", "« le fort bras blanc »", [7]], ["verbes de perception, étapes du geste", "« Ils voient », « qui tourne », « qui l'enfourne »", [7, 8]], ["regard enfantin sur la matière", "« La pâte grise »", [8]], ["connotations menaçantes (Hansel)", "« qui l'enfourne / Dans un trou »", [8, 9]], ["oxymore, 1re occurrence de « trou »", "« trou clair »", [9]], ["verbe de perception : tous les sens en éveil", "« Ils écoutent »", [10]], ["le boulanger en ogre", "« Le boulanger au gras sourire »", [11]], ["chant indifférent d'un faux père", "« Chante un vieil air »", [12]]]],
        ["c) v. 13-15 : chaleur et froid", [["corps serrés, immobilité", "« Ils sont blottis, pas un ne bouge »", [13]], ["progression des couleurs, connotation infernale", "« soupirail rouge »", [14]], ["comparaison : manque de la mère, rime sein / pain", "« Chaud comme un sein »", [15]]]]] },
      { de: 16, a: 21, debut: "« Et quand, pendant que minuit sonne »", fin: "« Et les grillons ; »", titre: "Minuit et la sortie du pain du four", parties: [
        ["", [["anaphore de « quand », phrase longue : attente", "« Et quand », « Quand », « Quand »", [16, 19, 22]]]],
        ["a) v. 16-18 : le miracle du pain", [["indication temporelle : des enfants sans parents", "« pendant que minuit sonne »", [16]], ["accumulation d'adjectifs de lumière", "« Façonné, pétillant et jaune »", [17]], ["pronom indéfini : le boulanger effacé", "« On sort le pain »", [18]]]],
        ["b) v. 19-21 : un regard qui s'élargit", [["élargissement du champ de vision, noir infernal", "« sous les poutres enfumées »", [19]], ["singulier → pluriel : l'abondance hors de portée", "« les croûtes parfumées »", [20]], ["comparaison implicite : même les grillons ont chaud", "« Et les grillons »", [21]]]]] },
      { de: 22, a: 36, debut: "« Quand ce trou chaud »", fin: "« Au vent d'hiver… »", titre: "Les enfants exclus", parties: [
        ["a) v. 22-27 : l'extase des enfants, illusion et réalité", [["oxymore, lexique spirituel, 2e « trou »", "« ce trou chaud souffle la vie »", [22]], ["lexique de l'extase", "« Ils ont leur âme si ravie »", [23]], ["vers long / vers court : sacré et trivial", "« si ravie / Sous leurs haillons »", [23, 24]], ["préfixe « re- » : l'illusion d'une renaissance", "« Ils se ressentent si bien vivre »", [25]], ["qualificatif affectif, exclamation", "« Les pauvres petits pleins de givre ! »", [26]]]],
        ["b) v. 28-36 : des enfants exclus", [["métaphore animale, seul gros plan", "« leurs petits museaux roses »", [28]], ["symbole du grillage : enfermés dehors", "« Au grillage »", [29]], ["3e occurrence de « trou » : l'abîme", "« Entre les trous »", [30]], ["comparaison + points de suspension : prière sans réponse", "« bien bas, — comme une prière… »", [31]], ["métaphore militaire", "« Repliés vers cette lumière »", [32]], ["métaphore : le soupirail devient le ciel", "« Du ciel rouvert »", [33]], ["opposition + alliance du sacré et du trivial : la chute", "« bien bas » / « Si fort, qu'ils crèvent leur culotte »", [31, 34]], ["vocabulaire de la petite enfance, blanc", "« leur lange blanc »", [35]], ["structure circulaire, points de suspension", "« culotte » / « culs », « Au vent d'hiver… » / « neige »", [34, 36]]]]] }
    ],
    strophes: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33],
    vers: ["Noirs dans la neige et dans la brume,", "Au grand soupirail qui s'allume,", "Leurs culs en rond,", "À genoux, cinq petits, — misère ! —", "Regardent le boulanger faire", "Le lourd pain blond…", "Ils voient le fort bras blanc qui tourne", "La pâte grise, et qui l'enfourne", "Dans un trou clair.", "Ils écoutent le bon pain cuire.", "Le boulanger au gras sourire", "Chante un vieil air.", "Ils sont blottis, pas un ne bouge,", "Au souffle du soupirail rouge,", "Chaud comme un sein.", "Et quand, pendant que minuit sonne,", "Façonné, pétillant et jaune,", "On sort le pain ;", "Quand, sous les poutres enfumées,", "Chantent les croûtes parfumées,", "Et les grillons ;", "Quand ce trou chaud souffle la vie ;", "Ils ont leur âme si ravie", "Sous leurs haillons,", "Ils se ressentent si bien vivre,", "Les pauvres petits pleins de givre !", "— Qu'ils sont là, tous,", "Collant leurs petits museaux roses", "Au grillage, chantant des choses,", "Entre les trous,", "Mais bien bas, — comme une prière…", "Repliés vers cette lumière", "Du ciel rouvert,", "— Si fort, qu'ils crèvent leur culotte,", "— Et que leur lange blanc tremblotte", "Au vent d'hiver…"]
  },
  {
    id: "texte-8", seq: 2, num: 8, titre: "« Strophes pour se souvenir »", auteur: "Louis Aragon",
    source: "<i>Le Roman inachevé</i> (1956) · texte du parcours · sept quintils d'alexandrins sans ponctuation",
    essentiel: [
      ["Projet de lecture", "Comment le poète transforme-t-il l'horreur d'une exécution en hymne à l'amour et à la fraternité ?"],
      ["Structure", "V. 1-18 : le rappel de l'histoire du groupe Manouchian (« Vous ») ; v. 19-30 : la lettre à Mélinée, en italique (« je ») ; v. 31-35 : l'hommage aux vingt-trois (« Ils »)."],
      ["Fil rouge", "De l'Affiche rouge, qui fait des résistants des criminels étrangers, à l'inscription « MORTS POUR LA FRANCE », puis à « nos frères » : la propagande est renversée."],
      ["Conclusion", "Du rappel des faits à la voix intime du condamné, puis à l'hommage collectif : ces étrangers sont devenus « nos frères ». Ouverture : « Morts de Quatre-vingt-douze… » de Rimbaud."]
    ],
    mouvements: [
      { de: 1, a: 18, debut: "« Vous n'avez réclamé »", fin: "« dit calmement »", titre: "Le rappel de l'histoire du groupe Manouchian", parties: [
        ["a) v. 1-5 : des partisans, il y a onze ans", [["2e personne du pluriel : les morts convoqués", "« Vous »", [1]], ["négations + anaphore, vocabulaire de l'héroïsme", "« ni la gloire ni les larmes »", [1, 2]], ["isotopie de la mort et des funérailles", "« larmes », « orgue », « prière aux agonisants »", [1, 2]], ["répétition + oralité : se souvenir", "« onze ans », « que cela passe vite »", [3]], ["adverbe à la césure : résister allait de soi", "« simplement »", [4]], ["métaphore + rime (Chant des partisans)", "« La mort n'éblouit pas les yeux », « Partisans »", [5]]]],
        ["b) v. 6-10 : l'Affiche rouge, une présentation pour faire peur", [["possessifs : morts et vivants associés", "« vos portraits sur les murs de nos villes »", [6]], ["accumulation d'adjectifs péjoratifs (propagande)", "« Noirs de barbe et de nuit hirsutes menaçants »", [7]], ["comparaison à la rime : le rouge, l'exécution", "« une tache de sang »", [8]], ["conjonction de cause + euphémisme à la rime", "« Parce qu'à prononcer », « difficiles »", [9]], ["césure qui crée l'attente : le but de l'affiche", "« effet » / « de peur »", [10]]]],
        ["c) v. 11-15 : le sacrifice pour une patrie choisie", [["antithèse implicite + rime avec « France »", "« Français de préférence »", [11, 14]], ["lexique de l'aveuglement : l'indifférence", "« Nul ne semblait vous voir », « sans yeux »", [12, 13]], ["antithèse jour / nuit renforcée par « Mais »", "« le jour durant », « à l'heure du couvre-feu »", [12, 13]], ["métonymie : des anonymes clandestins", "« des doigts errants »", [13]], ["majuscules des monuments aux morts", "« MORTS POUR LA FRANCE »", [14]], ["adjectif à la rime : l'espoir revient", "« différents », « mornes matins »", [15]]]],
        ["d) v. 16-18 : le matin de l'exécution", [["paysage de deuil", "« la couleur uniforme du givre »", [16]], ["complément de temps réaliste + euphémisme", "« À la fin février », « vos derniers moments »", [17]], ["une voix isolée, présent + adverbe", "« c'est alors », « l'un de vous », « calmement »", [18]]]]] },
      { de: 19, a: 30, debut: "« Bonheur à tous »", fin: "« d'avoir un enfant »", titre: "La lettre à Mélinée", parties: [
        ["a) v. 19-22 : l'adieu au monde", [["italique : les dernières paroles adaptées", "vers 19 à 30 en italique", [19]], ["répétition + majuscule + gradation, envolée lyrique", "« Bonheur à tous Bonheur »", [19]], ["hémistiche de monosyllabes, refus de la haine", "« Je meurs sans haine en moi », « allemand »", [20]], ["anaphore + rythme 8/4 puis 4/8 : l'attachement à la vie", "« Adieu », « les roses », « la lumière », « le vent »", [21, 22]]]],
        ["b) v. 23-25 : l'adieu à Mélinée", [["impératifs : un amour altruiste", "« Marie-toi sois heureuse et pense à moi »", [23]], ["pronom tonique + futur proche, isotopie du bonheur", "« Toi », « vas demeurer », « la beauté des choses »", [24]], ["un avenir après la guerre, l'Arménie", "« Quand tout sera fini », « Erivan »", [25]]]],
        ["c) v. 26-30 : l'espoir de justice et d'une vie pour Mélinée", [["contraste avec le givre, registre pathétique", "« Un grand soleil d'hiver », « le cœur me fend »", [26, 27]], ["personnification / allégorie + futur de certitude", "« La justice viendra », « nos pas triomphants »", [28]], ["apostrophe lyrique + possessifs hypocoristiques", "« ô mon amour mon orpheline »", [29]], ["gradation : une injonction à vivre", "« de vivre et d'avoir un enfant »", [30]]]]] },
      { de: 31, a: 35, debut: "« Ils étaient vingt et trois »", fin: "« en s'abattant »", titre: "L'hommage aux vingt-trois", parties: [
        ["", [["3e personne + imparfait : l'entrée dans l'Histoire", "« Ils étaient »", [31]], ["métaphore euphémistique : le sacrifice, une promesse", "« les fusils fleurirent »", [31]], ["anaphore, forme ancienne : chacun compte, un chant", "« Vingt et trois »", [32, 33, 34, 35]], ["le don de soi d'hommes morts trop tôt", "« qui donnaient leur cœur avant le temps »", [32]], ["antithèse + « pourtant » à la rime : la propagande renversée", "« étrangers » / « nos frères »", [33]], ["paradoxe", "« amoureux de vivre à en mourir »", [34]], ["construction inattendue + gérondif : les corps qui tombent", "« criaient la France », « en s'abattant »", [35]]]]] }
    ],
    strophes: [5, 10, 15, 20, 25, 30],
    vers: ["Vous n'avez réclamé la gloire ni les larmes", "Ni l'orgue ni la prière aux agonisants", "Onze ans déjà que cela passe vite onze ans", "Vous vous étiez servis simplement de vos armes", "La mort n'éblouit pas les yeux des Partisans", "Vous aviez vos portraits sur les murs de nos villes", "Noirs de barbe et de nuit hirsutes menaçants", "L'affiche qui semblait une tache de sang", "Parce qu'à prononcer vos noms sont difficiles", "Y cherchait un effet de peur sur les passants", "Nul ne semblait vous voir Français de préférence", "Les gens allaient sans yeux pour vous le jour durant", "Mais à l'heure du couvre-feu des doigts errants", "Avaient écrit sous vos photos MORTS POUR LA FRANCE", "Et les mornes matins en étaient différents", "Tout avait la couleur uniforme du givre", "À la fin février pour vos derniers moments", "Et c'est alors que l'un de vous dit calmement", "<i>Bonheur à tous Bonheur à ceux qui vont survivre</i>", "<i>Je meurs sans haine en moi pour le peuple allemand</i>", "<i>Adieu la peine et le plaisir Adieu les roses</i>", "<i>Adieu la vie adieu la lumière et le vent</i>", "<i>Marie-toi sois heureuse et pense à moi souvent</i>", "<i>Toi qui vas demeurer dans la beauté des choses</i>", "<i>Quand tout sera fini plus tard en Erivan</i>", "<i>Un grand soleil d'hiver éclaire la colline</i>", "<i>Que la nature est belle et que le cœur me fend</i>", "<i>La justice viendra sur nos pas triomphants</i>", "<i>Ma Mélinée ô mon amour mon orpheline</i>", "<i>Et je te dis de vivre et d'avoir un enfant</i>", "Ils étaient vingt et trois quand les fusils fleurirent", "Vingt et trois qui donnaient leur cœur avant le temps", "Vingt et trois étrangers et nos frères pourtant", "Vingt et trois amoureux de vivre à en mourir", "Vingt et trois qui criaient la France en s'abattant"]
  }
];
var TEXTE_PAR_ID = {};
TEXTES.forEach(function (t) { TEXTE_PAR_ID[t.id] = t; });

/* Bloc affiché sous les modules de la rubrique Oral */
function blocTextesOral() {
  var h = '<section class="textes-oral"><h2>Les textes de l\'oral</h2><p class="muet">Pour chaque texte : la fiche à trous, le découpage sur le texte nu et l\'oral blanc chronométré.</p><div class="sequences">';
  SEQUENCES.forEach(function (s) {
    var ts = TEXTES.filter(function (t) { return t.seq === s.n; }).sort(function (a, b) { return a.num - b.num; });
    h += '<div class="sequence"><h3>' + s.titre + '</h3>' + (ts.length ? '<ul>' + ts.map(function (t) {
      return '<li><a href="#' + t.id + '"><span class="tnum">' + t.num + '</span><span><b>' + t.titre + '</b>' + t.auteur + '</span></a></li>';
    }).join("") + '</ul>' : '<p class="muet">Textes à venir.</p>') + '</div>';
  });
  return h + '</div></section>';
}

/* Page de révision d'un texte */
var vueTexte = (function () {
  var CLE = "pilote-textes-v1", mem = {}, tick = null;
  try { mem = JSON.parse(localStorage.getItem(CLE) || "{}"); } catch (e) {}
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(mem)); } catch (e) {} }
  window.addEventListener("hashchange", function () { clearInterval(tick); tick = null; });
  var mmss = function (s) { return Math.floor(s / 60) + ":" + ("0" + Math.round(s % 60)).slice(-2); };

  return function (app, t, onglet) {
    clearInterval(tick); tick = null;
    var id = 0, m0 = mem[t.id] || (mem[t.id] = {});
    function cache(inner) { var k = "c" + (id++); return '<span class="carte"><button type="button" class="cache masque" data-k="' + k + '">' + inner + '</button><span class="note-r"><button type="button" class="oui">Je savais</button><button type="button" class="non">À revoir</button></span></span>'; }
    function proc(p) { return '<span class="lab">' + p[0] + ' : </span><span class="cit">' + p[1] + '</span>'; }
    var nbv = t.vers.length, P = !!t.prose, U = P ? "l. " : "v. ", UN = P ? "ligne" : "vers";
    var numero = function (i) { return t.numeros ? t.numeros[i - 1] : i; };
    var bornes = function (m) { if (m.bornes) return m.bornes; var a = numero(m.de), b = numero(m.a); return U + a + (a === b ? "" : "-" + b); };
    var mots = function (i) { return t.vers[i - 1].split(/\s+/).filter(function (w) { return /[\wÀ-ÿœ]/.test(w); }).length; };
    var taille = function (m) { var n = 0; for (var i = m.de; i <= m.a; i++) n += P ? mots(i) : 1; return n; };
    var total = 0; for (var i = 1; i <= nbv; i++) total += P ? mots(i) : 1;
    app.innerHTML = '<p class="fil"><a href="#oral">← L\'oral</a></p>' +
      '<p class="surtitre">Séquence ' + t.seq + ' · texte ' + t.num + ' sur 16</p><h1 tabindex="-1">' + t.titre + ', ' + t.auteur + '</h1><p class="muet">' + t.source + '</p>' +
      '<div class="pastilles onglets" role="tablist"><button type="button" data-o="fiche">Fiche à trous</button><button type="button" data-o="nu">Texte nu</button><button type="button" data-o="oral">Oral blanc 23 min</button></div>' +
      '<section class="etape" id="o-fiche"><div class="actions" style="margin-top:0"><button class="btn second" type="button" id="tc">Tout cacher</button><button class="btn second" type="button" id="tr">Tout révéler</button><button class="btn second" type="button" id="tm">Cacher seulement « à revoir »</button></div><p class="muet" id="score" style="margin:.8rem 0 0"></p>' +
        '<p>Récite à voix haute, puis touche une case pour vérifier et dis si tu savais.</p><h3>L\'essentiel</h3><div class="ess">' +
        t.essentiel.map(function (x) { return '<p><span class="lab">' + x[0] + ' : </span>' + cache(x[1]) + '</p>'; }).join("") + '</div><h3>Le plan</h3><div class="mvts">' +
        t.mouvements.map(function (m, i) {
          return '<div class="mvt"><div class="mvt-tete"><b>Mouvement ' + (i + 1) + '</b><span>' + bornes(m) + '</span></div><div class="mvt-corps"><p><span class="k">début</span>' + cache('<span class="cit">' + m.debut + '</span>') + ' <span class="k">fin</span>' + cache('<span class="cit">' + m.fin + '</span>') + '</p><p class="mvt-titre">' + cache(m.titre) + '</p>' +
            m.parties.map(function (pa) { return (pa[0] ? '<p class="sp">' + cache(pa[0]) + '</p>' : '') + pa[1].map(function (p) { return '<p class="pr">' + cache(proc(p)) + '</p>'; }).join(""); }).join("") + '</div></div>';
        }).join("") + '</div></section>' +
      '<section class="etape" id="o-nu" hidden><div class="nu-grille"><div class="texte nu' + (P ? '' : ' vers') + '" id="poeme"></div><div class="nu-aides"><aside class="cle"><p><strong>1. Découpe le texte.</strong> Touche l\'espace entre deux ' + (P ? 'lignes' : 'vers') + ' pour y placer une coupure de mouvement, puis vérifie.</p><div class="actions" style="margin-top:.6rem"><button class="btn" type="button" id="verif">Vérifier</button><button class="btn second" type="button" id="eff">Effacer</button></div><p id="res" style="margin-top:.6rem;font-weight:700"></p></aside><aside class="astuce"><p><strong>2. Retrouve les procédés.</strong> Touche ' + (P ? 'une ligne' : 'un vers') + ', nomme d\'abord le procédé à voix haute, puis touche la case pour vérifier.</p></aside></div></div></section>' +
      '<section class="etape" id="o-oral" hidden><p class="genre">Préparation du brouillon · 23 minutes</p><div class="chrono-oral"><output id="clock">23:00</output><div><b id="nowLab">Prêt ? Le texte nu et une feuille de brouillon seulement.</b><span class="muet" id="nowLeft"></span></div></div><div class="seg" id="seg"></div><div class="actions"><button class="btn" type="button" id="go">Démarrer</button><button class="btn second" type="button" id="stop">Remettre à zéro</button></div><ol class="etapes-oral" id="steps"></ol><p class="muet" id="prorata"></p></section>';
    var $ = function (s) { return app.querySelector(s); };

    /* Fiche à trous */
    var cartes = function () { return [].slice.call(app.querySelectorAll("#o-fiche .cache")); };
    function peindre() {
      var c = cartes(); c.forEach(function (b) { b.classList.toggle("arevoir", m0[b.dataset.k] === 0); });
      var y = c.filter(function (b) { return m0[b.dataset.k] === 1; }).length, n = c.filter(function (b) { return m0[b.dataset.k] === 0; }).length;
      $("#score").innerHTML = "<b>" + y + "</b> sues · <b>" + n + "</b> à revoir · " + c.length + " cases";
    }
    $("#o-fiche").addEventListener("click", function (e) {
      var b = e.target.closest(".cache");
      if (b) { b.classList.toggle("masque"); b.nextElementSibling.classList.toggle("on", !b.classList.contains("masque")); return; }
      var r = e.target.closest(".note-r button");
      if (r) { var b2 = r.parentNode.previousElementSibling; m0[b2.dataset.k] = r.classList.contains("oui") ? 1 : 0; sauver(); r.parentNode.classList.remove("on"); peindre(); }
    });
    $("#tc").onclick = function () { cartes().forEach(function (b) { b.classList.add("masque"); b.nextElementSibling.classList.remove("on"); }); };
    $("#tr").onclick = function () { cartes().forEach(function (b) { b.classList.remove("masque"); b.nextElementSibling.classList.remove("on"); }); };
    $("#tm").onclick = function () { cartes().forEach(function (b) { b.classList.toggle("masque", m0[b.dataset.k] === 0); b.nextElementSibling.classList.remove("on"); }); };
    peindre();

    /* Texte nu */
    var CUTS = t.mouvements.slice(0, -1).map(function (m) { return m.a; }), cuts = {}, verifie = false;
    var PROCS = []; t.mouvements.forEach(function (m) { m.parties.forEach(function (pa) { pa[1].forEach(function (p) { PROCS.push(p); }); }); });
    function poeme() {
      var h = verifie ? '<div class="gap coupe bon"><span>Mvt 1 : ' + t.mouvements[0].titre + '</span></div>' : '';
      t.vers.forEach(function (l, i) {
        var v = i + 1;
        if (v > 1) {
          var c = !!cuts[v - 1], cls = "gap" + (c ? " coupe" : ""), tag = c ? "coupure" : "";
          if (verifie) { var k = CUTS.indexOf(v - 1); if (k >= 0) { cls = "gap coupe " + (c ? "bon" : "manque"); tag = "Mvt " + (k + 2) + " : " + t.mouvements[k + 1].titre; } else if (c) { cls += " faux"; tag = "coupure en trop"; } }
          h += '<div class="' + cls + '" data-g="' + (v - 1) + '"><span>' + tag + '</span></div>';
        }
        var nn = numero(v), dup = v > 1 && numero(v - 1) === nn;
        h += '<span class="v ligne' + (t.alineas && t.alineas.indexOf(v) >= 0 ? ' alinea' : '') + '" data-v="' + v + '" data-n="' + (dup ? '' : nn) + '">' + l + '</span>';
        if ((t.strophes || []).indexOf(v) >= 0) h += '<span class="str"></span>';
      });
      $("#poeme").innerHTML = h;
      ajuster();
    }
    /* Une ligne du texte = une ligne à l'écran : police réduite si besoin (poésie : 11 px au minimum, puis défilement ; prose : 13 px, puis retour à la ligne) */
    function ajuster() {
      var pm = $("#poeme"); if (!pm || pm.offsetParent === null) return;
      pm.style.fontSize = ""; if (P) pm.classList.add("une-ligne");
      var fs = parseFloat(getComputedStyle(pm).fontSize), min = P ? 13 : 11;
      while (pm.scrollWidth > pm.clientWidth && fs > min) { fs -= 0.25; pm.style.fontSize = fs + "px"; }
      /* Prose : si les lignes du recueil ne tiennent pas (téléphone), on les laisse se replier */
      if (P && pm.scrollWidth > pm.clientWidth) { pm.classList.remove("une-ligne"); pm.style.fontSize = ""; }
    }
    window.addEventListener("resize", ajuster);
    $("#poeme").addEventListener("click", function (e) {
      var g = e.target.closest(".gap[data-g]");
      if (g) { var n = +g.dataset.g; if (cuts[n]) delete cuts[n]; else cuts[n] = 1; verifie = false; $("#res").textContent = ""; poeme(); return; }
      var hb = e.target.closest(".inl .cache"); if (hb) { hb.classList.toggle("masque"); return; }
      var ln = e.target.closest(".ligne");
      if (ln) {
        var v = +ln.dataset.v;
        [].forEach.call(app.querySelectorAll(".ligne"), function (x) { x.classList.toggle("sel", x === ln); });
        [].forEach.call(app.querySelectorAll(".inl"), function (x) { x.remove(); });
        var list = PROCS.filter(function (p) { return p[2].indexOf(v) >= 0; });
        var box = document.createElement("div"); box.className = "inl";
        box.innerHTML = list.length ? '<p class="muet">' + list.length + ' procédé' + (list.length > 1 ? 's' : '') + ' à retrouver sur ' + (P ? 'cette ligne' : 'ce vers') + ' :</p>' + list.map(function (p) { return '<p><button type="button" class="cache masque">' + proc(p) + '</button></p>'; }).join("") : '<p class="muet">Pas de procédé clé de la fiche sur ' + (P ? 'cette ligne' : 'ce vers') + '.</p>';
        ln.after(box);
      }
    });
    $("#verif").onclick = function () {
      verifie = true; var ok = CUTS.filter(function (c) { return cuts[c]; }).length, trop = Object.keys(cuts).filter(function (c) { return CUTS.indexOf(+c) < 0; }).length;
      $("#res").textContent = ok === CUTS.length && !trop ? "Bravo : les " + t.mouvements.length + " mouvements sont bien délimités." : ok + " coupure" + (ok > 1 ? "s" : "") + " juste" + (ok > 1 ? "s" : "") + " sur " + CUTS.length + (trop ? ", " + trop + " en trop" : "") + ". Les bonnes limites sont en vert.";
      poeme();
    };
    $("#eff").onclick = function () { cuts = {}; verifie = false; $("#res").textContent = ""; poeme(); };
    poeme();

    /* Oral blanc : 23 min, étude (12 min) au prorata de la longueur (vers, ou mots pour la prose) */
    var TOTAL = 1380, S0 = 300, ST = 720, acc = S0;
    var etudes = t.mouvements.map(function (m, i) {
      var len = taille(m), d = Math.round(ST * len / total / 10) * 10, e = { a: acc, b: i === t.mouvements.length - 1 ? S0 + ST : acc + d, sub: true, c: "#3d6d9e", court: "M" + (i + 1), len: len,
        l: "Mouvement " + (i + 1) + " (" + bornes(m) + ", " + (P ? Math.round(100 * len / total) + " % du texte" : len + " vers sur " + total) + ")",
        d: "Retrouver les procédés et les citations, noter les sous-parties" + (m.parties.filter(function (p) { return p[0]; }).length ? " : " + m.parties.map(function (p) { return p[0]; }).filter(Boolean).join(" ; ") : "") + "." };
      acc = e.b; return e;
    });
    var ETAPES = [{ a: 0, b: 180, c: "#9A6B00", court: "Lecture", l: "Lire et chercher la problématique", d: "Lire le texte pour préparer la lecture expressive, " + (P ? "repérer la ponctuation et les paragraphes" : "poser des repères de versification") + ", retrouver le projet de lecture." },
      { a: 180, b: 300, c: "#6b4c0c", court: "Mvts", l: "Tracer les mouvements", d: "Délimiter les mouvements sur le texte, avec leurs premiers et derniers mots." },
      { a: 300, b: 1020, tete: true, l: "Étude du texte (12 min)", d: "Temps réparti entre les mouvements selon leur longueur." }]
      .concat(etudes, [{ a: 1020, b: 1200, c: "#555E78", court: "Intro / concl.", l: "Introduction et conclusion", d: "Ne pas rédiger : noter des idées (contexte, situation du texte, projet de lecture, plan ; bilan, ouverture)." },
      { a: 1200, b: 1380, c: "#1B7059", court: "Relecture", l: "Relecture", d: "Relire le brouillon, vérifier le plan et les citations." }]);
    $("#prorata").textContent = (P ? "Calcul : 12 min × nombre de mots du mouvement ÷ " + total + " mots (en prose, on compte les mots, car les lignes n'ont pas toutes la même longueur). " : "Calcul : 12 min × nombre de vers du mouvement ÷ " + total + " vers. ") + etudes.map(function (x, i) { return "Mouvement " + (i + 1) + " : 12 × " + x.len + " ÷ " + total + " ≈ " + mmss(x.b - x.a); }).join(" · ") + ".";
    var segs = ETAPES.filter(function (x) { return !x.tete; });
    $("#seg").innerHTML = segs.map(function (x) { return '<div style="width:' + ((x.b - x.a) / TOTAL * 100) + '%;background:' + x.c + '" title="' + x.l + '">' + x.court + '</div>'; }).join("") + '<i id="cur"></i>';
    var reste = TOTAL;
    function horloge() {
      var el = TOTAL - reste; $("#clock").textContent = ("0" + mmss(reste)).slice(-5);
      $("#cur").style.left = "calc(" + (el / TOTAL * 100) + "% - 1px)";
      var cur = segs.filter(function (x) { return el >= x.a && el < x.b; })[0];
      if (el > 0 && cur) { $("#nowLab").textContent = cur.l; $("#nowLeft").textContent = "Reste " + mmss(cur.b - el) + " pour cette étape"; }
      else if (reste === 0) { $("#nowLab").textContent = "Temps écoulé : place à l'oral !"; $("#nowLeft").textContent = ""; }
      $("#steps").innerHTML = ETAPES.map(function (x) { var on = el > 0 && el >= x.a && el < x.b, fait = el >= x.b; return '<li class="' + (x.sub ? "sub " : "") + (on ? "now " : "") + (fait ? "fait" : "") + '"><b>' + mmss(x.a) + " – " + mmss(x.b) + "</b><span>" + x.l + "<small>" + x.d + "</small></span></li>"; }).join("");
    }
    $("#go").onclick = function () {
      if (reste === 0) return;
      if (tick) { clearInterval(tick); tick = null; this.textContent = "Reprendre"; return; }
      var b = this; b.textContent = "Pause";
      tick = setInterval(function () { reste--; if (reste <= 0) { reste = 0; clearInterval(tick); tick = null; b.textContent = "Terminé"; } horloge(); }, 1000); horloge();
    };
    $("#stop").onclick = function () { clearInterval(tick); tick = null; reste = TOTAL; $("#go").textContent = "Démarrer"; $("#nowLab").textContent = "Prêt ? Le texte nu et une feuille de brouillon seulement."; $("#nowLeft").textContent = ""; horloge(); };
    horloge();

    /* Onglets */
    function montrer(o) {
      [].forEach.call(app.querySelectorAll(".onglets button"), function (b) { if (b.dataset.o === o) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      ["fiche", "nu", "oral"].forEach(function (x) { $("#o-" + x).hidden = x !== o; }); if (o === "nu") ajuster();
    }
    [].forEach.call(app.querySelectorAll(".onglets button"), function (b) { b.addEventListener("click", function () { montrer(b.dataset.o); }); });
    montrer(onglet || "fiche");
  };
})();
