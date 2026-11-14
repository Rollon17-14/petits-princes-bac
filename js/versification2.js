/* Versification, suite : ateliers 2 et 3 sur « Le Mal » et « Au Cabaret-Vert ». */
(function () {
var sec = SITE.filter(function (s) { return s.id === "versification"; })[0];
var MAL = poeme([
  "Tandis que les crachats rouges de la mitraille\nSifflent tout le jour par l'infini du ciel bleu ;\nQu'écarlates ou verts, près du Roi qui les raille,\nCroulent les bataillons en masse dans le feu ;",
  "Tandis qu'une folie épouvantable, broie\nEt fait de cent milliers d'hommes un tas fumant ;\n– Pauvres morts ! dans l'été, dans l'herbe, dans ta joie,\nNature ! ô toi qui fis ces hommes saintement !… –",
  "– Il est un Dieu, qui rit aux nappes damassées\nDes autels, à l'encens, aux grands calices d'or ;\nQui dans le bercement des hosannah s'endort,",
  "Et se réveille, quand des mères, ramassées\nDans l'angoisse, et pleurant sous leur vieux bonnet noir,\nLui donnent un gros sou lié dans leur mouchoir !"], "Arthur Rimbaud, « Le Mal », Cahiers de Douai, 1870");
var CABARET = poeme([
  "Depuis huit jours, j'avais déchiré mes bottines\nAux cailloux des chemins. J'entrais à Charleroi.\n– Au Cabaret-Vert : je demandai des tartines\nDe beurre et du jambon qui fût à moitié froid.",
  "Bienheureux, j'allongeai les jambes sous la table\nVerte : je contemplai les sujets très naïfs\nDe la tapisserie. – Et ce fut adorable,\nQuand la fille aux tétons énormes, aux yeux vifs,",
  "– Celle-là, ce n'est pas un baiser qui l'épeure ! –\nRieuse, m'apporta des tartines de beurre,\nDu jambon tiède, dans un plat colorié,",
  "Du jambon rose et blanc parfumé d'une gousse\nD'ail, – et m'emplit la chope immense, avec sa mousse\nQue dorait un rayon de soleil arriéré."], "Arthur Rimbaud, « Au Cabaret-Vert, cinq heures du soir », Cahiers de Douai, octobre 1870");

sec.modules.push(
  {
    id: "atelier-mal", titre: "Atelier 2 : « Le Mal »", resume: "Un sonnet d'une seule phrase : quand la syntaxe et le vers construisent une accusation",
    etapes: [
      { t: "lecon", titre: "Lire le poème",
        texte: "<p>Lis le sonnet à voix haute, deux fois. Repère où la phrase commence, et où elle se termine.</p>" + MAL +
          "<p class=\"muet\">Vocabulaire : <em>mitraille</em>, projectiles tirés par les canons ; <em>écarlates ou verts</em>, couleurs des uniformes français et prussiens ; <em>damassées</em>, tissées de motifs brillants ; <em>calice</em>, coupe de la messe ; <em>hosannah</em>, chant de louange.</p><p>Rimbaud écrit en 1870, pendant la guerre franco-prussienne. « Le Roi » désigne aussi bien Guillaume de Prusse que Napoléon III.</p>" },
      { t: "quiz", titre: "Compter et nommer",
        questions: [
          { q: "Combien de syllabes, en respectant le mètre ?", doc: "« Tandis qu'une folie épouvantable, broie »", r: ["12", "douze"], expl: "Tan/dis/ qu'u/ne/ fo/li(e) é/pou/van/ta/ble,/ broie : le « e » de « folie » s'élide devant « épouvantable », celui de « épouvantable » compte, celui de « broie » est final." },
          { q: "Combien de syllabes ?", doc: "« Nature ! ô toi qui fis ces hommes saintement !… »", r: ["12", "douze"], expl: "Na/tu/r(e) ! ô/ toi/ qui/ fis/ ces/ ho/mmes/ sain/te/ment : le « e » de « Nature » s'élide devant « ô », malgré le point d'exclamation ; celui de « hommes » compte (terminaison en -es)." },
          { q: "Combien de syllabes, en respectant le mètre ?", doc: "« Lui donnent un gros sou lié dans leur mouchoir ! »", r: ["12", "douze"], expl: "Lui/ do/nnent/ un/ gros/ sou/ li/é/ dans/ leur/ mou/choir : « donnent » compte pour deux syllabes (terminaison en -ent) et « lié » se prononce en deux syllabes." },
          { q: "Comment les rimes des quatrains sont-elles disposées ?", choix: ["Croisées (ABAB), avec des rimes différentes dans chaque quatrain", "Embrassées (ABBA), avec les mêmes rimes dans les deux quatrains", "Suivies (AABB), avec des rimes différentes dans chaque quatrain"], bon: 0,
            expl: "mitraille / bleu / raille / feu, puis broie / fumant / joie / saintement : deux écarts par rapport au sonnet régulier." },
          { q: "Quelle est la richesse de la rime « damassées / ramassées » ?", choix: ["Très riche : cinq sons communs", "Suffisante : deux sons communs", "Pauvre"], bon: 0, fixe: true,
            expl: "a-m-a-ss-é : les deux mots ne diffèrent que par leur première consonne." },
          { q: "Que produit ce rapprochement à la rime entre « damassées » et « ramassées » ?", choix: ["Il oppose le luxe des nappes d'autel et la misère des mères : presque le même mot, deux mondes", "Il crée un effet comique en rapprochant deux mots qui ne diffèrent que d'une lettre", "Il imite par ses sonorités le bruit de la mitraille décrite dans les quatrains"], bon: 0,
            expl: "La rime fait entendre l'injustice : l'Église est riche de ce que donnent les pauvres." },
          { q: "La rime « bleu / feu » est pauvre. Que rapproche-t-elle pourtant ?", choix: ["Le ciel paisible et l'incendie de la bataille", "Les couleurs des uniformes des deux armées", "Le matin calme et le soir de la bataille"], bon: 0, expl: "L'« infini du ciel bleu » est traversé par la mitraille : la guerre souille la nature." }
        ] },
      { t: "quiz", titre: "Le rythme et la construction",
        questions: [
          { q: "Combien de phrases le sonnet compte-t-il ?", choix: ["Une seule, qui court sur les quatorze vers", "Deux : une pour les quatrains, une pour les tercets", "Quatre : une par strophe, chacune finie par un point"], bon: 0,
            expl: "Les quatrains sont faits de subordonnées (« Tandis que… ») ; la principale n'arrive qu'au vers 9." },
          { q: "Où se situe la volta, le tournant du sonnet, et qu'est-ce qui la signale ?", choix: ["Au vers 9 : le tiret et la proposition principale « Il est un Dieu »", "Au vers 5 : la reprise de « Tandis que » au début du second quatrain", "Au vers 14 : le point d'exclamation qui clôt la longue phrase"], bon: 0,
            expl: "Rimbaud utilise la frontière entre quatrains et tercets : d'un côté le carnage, de l'autre Dieu." },
          { q: "Quel procédé observes-tu ?", doc: "« – Il est un Dieu, qui rit aux nappes damassées<br><mark>Des autels</mark>, à l'encens, aux grands calices d'or ; »", choix: ["Un rejet", "Un contre-rejet", "Une diérèse"], bon: 0,
            expl: "Le complément du nom « Des autels » est rejeté au vers suivant : on comprend avec un temps de retard que ces nappes luxueuses sont celles de l'église." },
          { q: "Quel procédé, et quel effet ?", doc: "« Et se réveille, quand des mères, ramassées<br><mark>Dans l'angoisse</mark>, et pleurant sous leur vieux bonnet noir »", choix: ["Un rejet : « Dans l'angoisse » est détaché et mis en relief, comme les mères repliées sur leur douleur", "Une césure régulière après la sixième syllabe, qui apaise le vers après toute la violence des quatrains", "Une anaphore de « Dans », reprise au vers suivant, qui crée un effet d'obsession et de martèlement"], bon: 0,
            expl: "L'adjectif « ramassées » reste en suspens à la rime, et son complément tombe au début du vers suivant." },
          { q: "Quels sons dominent dans les deux premiers vers, et pourquoi ?", doc: "« Tandis que les crachats rouges de la mitraille<br>Sifflent tout le jour par l'infini du ciel bleu »", choix: ["Des allitérations en [r] et en [s] : on entend le crépitement et le sifflement des projectiles", "Une assonance en [ou] : le vers prend une douceur inattendue qui contraste avec la guerre", "Une assonance en [i] : le vers fait entendre la plainte aiguë et continue des blessés"], bon: 0,
            expl: "crachats, rouges, mitraille ; sifflent, ciel : c'est une harmonie imitative." },
          { q: "Le sonnet se termine sur « un gros sou lié dans leur mouchoir ». Pourquoi cette chute est-elle forte ?", choix: ["Le vers se resserre sur un objet minuscule et pauvre : c'est lui qui réveille Dieu", "Elle apporte une note d'espoir : la générosité des mères sauvera les soldats", "Elle revient au champ de bataille, où les mères cherchent leurs fils morts"], bon: 0,
            expl: "Le contraste d'échelle fait toute la violence de l'accusation : Dieu dort pendant le massacre et ne s'éveille que pour l'argent." },
          { q: "Les vers 7 et 8 sont encadrés par des tirets. Que marquent-ils ?", choix: ["Une parenthèse émue : le poète interrompt sa phrase pour s'adresser aux morts et à la Nature", "Un dialogue : un soldat mourant prend soudain la parole au milieu de la description du combat", "La fin de la première phrase du sonnet, avant le début d'une seconde phrase consacrée à Dieu"], bon: 0,
            expl: "La longue phrase accusatrice est suspendue un instant par un cri de pitié, puis elle reprend." }
        ] },
      { t: "ouvert", titre: "Rédiger : un vers qui accuse",
        consigne: "<p>En un paragraphe de huit lignes environ, montre que <strong>la construction du sonnet et sa versification font du poème un réquisitoire</strong>. Cite au moins trois faits précis (phrase unique, place de la principale, rejets, rimes, sonorités, chute).</p>",
        aide: "<p>Pistes : les deux quatrains en « Tandis que » et l'attente qu'ils créent ; le tiret du vers 9 ; les rejets « Des autels » et « Dans l'angoisse » ; la rime « damassées / ramassées » ; le dernier vers.</p>",
        corrige: "<p>Dans « Le Mal », Rimbaud met la forme du sonnet au service d'une accusation. Le poème ne compte qu'une seule phrase : les deux quatrains accumulent des subordonnées de temps (« Tandis que… », « Qu'… », « Tandis qu'… ») qui décrivent le carnage et font attendre la proposition principale pendant huit vers. Celle-ci n'arrive qu'au vers 9, à la volta, soulignée par un tiret : « Il est un Dieu ». La simultanéité devient alors un scandale, puisque ce Dieu « rit » et « s'endort » pendant que les hommes meurent. Les <strong>rejets</strong> prolongent cette dénonciation : « Des autels » révèle après coup que le luxe des « nappes damassées » est celui de l'Église, et « Dans l'angoisse » isole la détresse des mères. La <strong>rime</strong> très riche « damassées / ramassées » fait se répondre ces deux mondes que tout oppose. Enfin la <strong>chute</strong>, « un gros sou lié dans leur mouchoir », ramène le poème à un objet dérisoire : c'est l'argent des pauvres, et lui seul, qui réveille Dieu. La versification ne décore donc pas le propos, elle le porte.</p>",
        criteres: ["J'ai annoncé l'idée dès la première phrase", "J'ai commenté la phrase unique et le retard de la principale", "J'ai cité au moins un rejet et dit son effet", "J'ai commenté une rime ou des sonorités", "J'ai commenté la chute du sonnet", "J'ai terminé par une phrase de bilan"] }
    ]
  },
  {
    id: "atelier-cabaret", titre: "Atelier 3 : « Au Cabaret-Vert »", resume: "Un alexandrin qui se détend : la poésie du bonheur simple",
    etapes: [
      { t: "lecon", titre: "Lire le poème",
        texte: "<p>Lis le sonnet à voix haute. Essaie de faire entendre à la fois les vers et le ton de la conversation.</p>" + CABARET +
          "<p class=\"muet\">Vocabulaire : <em>bottines</em>, chaussures montantes ; <em>épeurer</em>, effrayer ; <em>chope</em>, grand verre à bière ; <em>arriéré</em>, attardé, de fin de journée.</p><p>Rimbaud évoque une halte à Charleroi, en Belgique, pendant sa fugue d'octobre 1870. Le sous-titre, « cinq heures du soir », donne au poème l'allure d'une page de carnet.</p>" },
      { t: "quiz", titre: "Compter et nommer",
        questions: [
          { q: "Combien de syllabes ?", doc: "« Bienheureux, j'allongeai les jambes sous la table »", r: ["12", "douze"], expl: "Bien/heu/reux,/ j'a/llon/geai/ les/ jam/bes/ sous/ la/ table : césure régulière après « j'allongeai »." },
          { q: "Combien de syllabes, en respectant le mètre ?", doc: "« Rieuse, m'apporta des tartines de beurre »", r: ["12", "douze"], expl: "Ri/eu/se,/ m'a/ppor/ta/ des/ tar/ti/nes/ de/ beurre : il faut une diérèse sur « Ri-euse », qui étire le rire de la servante." },
          { q: "Combien de syllabes, en respectant le mètre ?", doc: "« Du jambon tiède, dans un plat colorié »", r: ["12", "douze"], expl: "Du/ jam/bon/ tiè/de,/ dans/ un/ plat/ co/lo/ri/é : diérèse sur « colori-é »." },
          { q: "Combien de syllabes ?", doc: "« De la tapisserie. – Et ce fut adorable »", r: ["12", "douze"], expl: "De/ la/ ta/pi/sse/ri(e). – Et/ ce/ fut/ a/do/rable : le « e » de « tapisserie » s'élide devant « Et », malgré le point et le tiret." },
          { q: "Comment les rimes des tercets sont-elles disposées (épeure / beurre / colorié / gousse / mousse / arriéré) ?", choix: ["EEF GGF : deux rimes suivies, puis une rime qui relie les deux tercets", "EFE FEF : des rimes croisées qui alternent d'un tercet à l'autre", "EEF FGG : deux rimes suivies encadrant une rime embrassée"], bon: 0,
            expl: "« colorié » attend sa rime jusqu'au dernier mot du poème, « arriéré »." },
          { q: "Quels mots Rimbaud place-t-il à la rime ?", choix: ["Des mots de tous les jours : bottines, tartines, table, beurre", "Des mots nobles et abstraits : idéal, beauté, gloire, infini", "Des noms propres de lieux : Charleroi, Douai, Belgique, Meuse"], bon: 0,
            expl: "La rime, place d'honneur du vers, est donnée au quotidien le plus simple : c'est tout le projet du poème." }
        ] },
      { t: "quiz", titre: "Le rythme : un vers qui se détend",
        questions: [
          { q: "Quel procédé observes-tu ?", doc: "« Bienheureux, j'allongeai les jambes sous la table<br><mark>Verte</mark> : je contemplai les sujets très naïfs »", choix: ["Un rejet", "Un contre-rejet", "Une anaphore"], bon: 0,
            expl: "L'adjectif de couleur est détaché de son nom et jeté en tête de vers : le regard s'arrête sur ce vert, qui est aussi celui du titre." },
          { q: "Quel procédé observes-tu ?", doc: "« Du jambon rose et blanc parfumé d'une gousse<br><mark>D'ail</mark>, – et m'emplit la chope immense »", choix: ["Un rejet : le mot le plus prosaïque du poème est mis en vedette", "Une diérèse : le mot « ail » se prononce en deux syllabes", "Une rime riche : « ail » répond à « table » et à « adorable »"], bon: 0,
            expl: "Une seule syllabe, en tête de vers : Rimbaud fait une place d'honneur à la gousse d'ail." },
          { q: "Que remarques-tu sur la césure de ce vers ?", doc: "« – Au Cabaret-Vert : je demandai des tartines »", choix: ["La sixième syllabe tombe sur « je » : la césure est effacée, le vers se rapproche de la phrase parlée", "La césure est régulière, après « Cabaret-Vert » : le vers est coupé en deux moitiés égales", "Le vers n'a que dix syllabes : c'est un décasyllabe glissé au milieu des alexandrins"], bon: 0,
            expl: "Au/ Ca/ba/ret/-Vert :/ je // de/man/dai… La vraie pause est après la cinquième syllabe." },
          { q: "La phrase qui commence au vers 7 (« Et ce fut adorable… ») se termine au vers 14. Qu'en déduis-tu ?", choix: ["Elle enjambe les strophes : les tercets ne forment pas une unité séparée", "Elle montre que le sonnet est régulier, puisque la phrase finit avec lui", "Elle prouve que les tercets sont écrits en prose et non en vers"], bon: 0,
            expl: "La frontière traditionnelle entre quatrains et tercets est franchie sans pause, au milieu d'une subordonnée." },
          { q: "Le vers 9 est entre tirets. Quel est son effet ?", doc: "« – Celle-là, ce n'est pas un baiser qui l'épeure ! – »", choix: ["Une parenthèse amusée, sur le ton de la conversation, qui suspend la phrase", "Une réplique de la servante, qui répond en riant aux avances du voyageur", "Un changement de narrateur : un client du cabaret commente la scène"], bon: 0,
            expl: "Le poète commente en aparté, avec un tour familier (« Celle-là ») : le vers imite la parole." },
          { q: "Que produit le dernier vers ?", doc: "« Que dorait un rayon de soleil arriéré. »", choix: ["Un alexandrin fluide, sans coupe forte, qui transfigure la scène : la mousse devient de l'or", "Une chute brutale et tragique, qui révèle au dernier moment que le voyageur est blessé", "Un retour à la fatigue du début : le soleil se couche sur une journée de marche pénible"], bon: 0,
            expl: "Après les vers heurtés du récit, le poème s'achève dans l'apaisement : le verbe « dorait » ennoblit l'instant." },
          { q: "Sonnet, alexandrins, subjonctif imparfait d'un côté ; jambon, tartines, gousse d'ail de l'autre. Comment interpréter ce mélange ?", choix: ["Rimbaud donne à un bonheur simple la dignité de la grande poésie, avec humour", "Rimbaud se moque de la servante et des gens simples qu'il rencontre en route", "Rimbaud ne maîtrise pas encore la forme du sonnet et mélange tous les tons"], bon: 0,
            expl: "La forme noble accueille le quotidien : c'est une petite révolution poétique." }
        ] },
      { t: "ouvert", titre: "Rédiger : le vers et le bonheur",
        consigne: "<p>En un paragraphe de huit lignes environ, montre que <strong>la versification d'« Au Cabaret-Vert » traduit la détente et le plaisir du voyageur</strong>. Cite au moins trois faits précis.</p>",
        aide: "<p>Pistes : la césure effacée du vers 3 ; les rejets « De beurre », « Verte », « D'ail » ; la phrase qui enjambe les strophes ; les mots à la rime ; la diérèse de « Rieuse » ; le dernier vers.</p>",
        corrige: "<p>Dans « Au Cabaret-Vert », Rimbaud assouplit l'alexandrin jusqu'à lui donner le naturel d'un récit de voyage. Dès le vers 3, la césure disparaît : la sixième syllabe tombe sur « je », et le vers se lit comme une phrase parlée. Les <strong>rejets</strong> se multiplient : « De beurre », « Verte », « D'ail » débordent sur le vers suivant, comme si le plaisir de nommer les choses ne tenait pas dans la mesure. La phrase elle-même refuse de s'arrêter : commencée au vers 7, elle franchit la limite des quatrains et ne s'achève qu'au dernier vers, à l'image du voyageur qui s'installe et « allonge les jambes ». À la <strong>rime</strong>, place d'honneur, Rimbaud met des mots simples, « tartines », « beurre », « mousse ». La <strong>diérèse</strong> de « Ri-euse » fait durer le rire de la servante. Mais le dernier vers retrouve une ampleur régulière : « Que dorait un rayon de soleil arriéré » enveloppe la scène de lumière. Le sonnet reste donc un sonnet, mais détendu, heureux, ouvert aux sensations les plus ordinaires.</p>",
        criteres: ["J'ai annoncé l'idée dès la première phrase", "J'ai cité au moins un rejet et dit son effet", "J'ai commenté la césure du vers 3 ou la phrase qui enjambe les strophes", "J'ai commenté les mots à la rime ou une diérèse", "J'ai commenté le dernier vers", "J'ai terminé par une phrase de bilan"] }
    ]
  }
);
sec.sous = "Compter, rimer, rythmer, puis trois ateliers : « Ma Bohème », « Le Mal », « Au Cabaret-Vert ».";
})();
