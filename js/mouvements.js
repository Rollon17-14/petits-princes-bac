/* Rubrique : les mouvements littéraires (topo en trois périodes + bilan), d'après le tableau de J.-E. Gadenne. */
(function () {
function fiche(nom, dates, def, principes, themes, formes, auteurs) {
  return "<h3>" + nom + " <span class=\"muet\">(" + dates + ")</span></h3><p>" + def + "</p><div class=\"table\"><table>" +
    "<tr><td>Principes</td><td>" + principes + "</td></tr><tr><td>Thèmes</td><td>" + themes + "</td></tr>" +
    "<tr><td>Genres, formes, procédés</td><td>" + formes + "</td></tr><tr><td>Auteurs</td><td>" + auteurs + "</td></tr></table></div>";
}
SITE.push({
  id: "mouvements", court: "Mouvements", titre: "Les mouvements littéraires",
  sous: "Douze mouvements, du XVIe au XXe siècle : dates, principes, thèmes, auteurs.",
  intro: "Situer un texte dans son mouvement, c'est savoir à quoi s'attendre en le lisant, et c'est la première phrase de ton introduction. Trois périodes, puis un bilan.",
  modules: [
  {
    id: "classiques", titre: "Du XVIe au XVIIIe siècle", resume: "La Pléiade, le baroque, le classicisme, les Lumières",
    etapes: [
      { t: "lecon", titre: "Quatre mouvements",
        texte: `<aside class="cle"><p>Un <strong>mouvement littéraire</strong> réunit des écrivains d'une même époque autour de principes communs. Ne le confonds pas avec un <strong>registre</strong>, qui traverse toutes les époques. Les dates sont des repères approximatifs.</p></aside>` +
          fiche("La Pléiade", "XVIe siècle, vers 1549-1560", "Groupe de sept poètes, qui emprunte son nom à une constellation de sept étoiles.",
            "Créer une grande poésie en langue française, capable de rivaliser avec la poésie grecque et latine. Admiration pour l'Antiquité et pour l'Italie (Pétrarque). Le poète est le serviteur de la Beauté.",
            "Le lyrisme, la fuite du temps, le sentiment amoureux, la mythologie.",
            "Poésie : sonnet, ode, élégie. Allégories, métaphores, comparaisons ; travail du rythme et de la musicalité.",
            "Du Bellay, Ronsard.") +
          fiche("Le baroque", "fin XVIe et XVIIe siècle, vers 1610-1660", "Conception artistique dont le nom vient du portugais <i>barroco</i>, « perle irrégulière ».",
            "Le monde n'est pas figé : goût pour ce qui change, ce qui est éphémère, ce qui échappe aux règles. Importance de l'illusion, de la métamorphose, du désordre, du bizarre.",
            "L'instabilité, l'apparence, l'illusion ; les motifs de l'eau, de la fumée, du miroir, des bulles ; le mouvement.",
            "Poésie, roman, théâtre. Théâtre dans le théâtre ; figures de style nombreuses (métaphores, allégories, antithèses) : recherche de l'effet et de la complexité.",
            "Saint-Amant, Théophile de Viau, Corneille (dans ses comédies), Cyrano de Bergerac.") +
          fiche("Le classicisme", "XVIIe siècle, vers 1660-1680", "Idéal esthétique et humain des écrivains de la seconde moitié du XVIIe siècle.",
            "Imiter les Anciens sans renoncer à faire œuvre personnelle. Goût de l'analyse ; l'écrivain se fait moraliste. Atteindre l'Homme éternel, le Beau idéal, une vérité universelle. Plaire.",
            "Séparation des genres ; respect des règles (trois unités, vraisemblance, bienséances) ; équilibre, mesure, ordre, simplicité et naturel du style.",
            "Théâtre, poésie, roman. Tragédie classique, comédie, roman psychologique, fable, éloquence religieuse.",
            "Molière, Racine, La Fontaine, Bossuet.") +
          fiche("Les Lumières", "XVIIIe siècle, vers 1751-1772", "Mouvement d'idées né à la fin du XVIIe siècle, qui prend toute son ampleur avec l'entreprise de l'<u>Encyclopédie</u>.",
            "Développer et diffuser les connaissances, émanciper la pensée. Foi dans le progrès. Primauté de la raison (observation, expérience, esprit d'examen), appliquée à tous les domaines.",
            "Critique des préjugés ; lutte contre le fanatisme et la superstition ; refus des dogmes ; tolérance et liberté ; recherche du bonheur.",
            "Roman, essai surtout. Contes philosophiques, articles de dictionnaire, discours, pamphlets. Tonalité souvent ironique.",
            "Voltaire, Montesquieu, Rousseau, Diderot.") +
          `<aside class="astuce"><p><strong>Et Le Chevalier de la charrette ?</strong> Chrétien de Troyes écrit vers 1180, bien avant ces mouvements : son roman appartient à la <strong>littérature courtoise</strong> du Moyen Âge.</p></aside>` },
      { t: "tri", titre: "À quel mouvement appartient-il ?", q: "À quel mouvement rattaches-tu cet auteur ou cette caractéristique ?",
        categories: ["La Pléiade", "Le baroque", "Le classicisme", "Les Lumières"],
        items: [
          { txt: "Ronsard", cat: "La Pléiade" }, { txt: "Du Bellay", cat: "La Pléiade" },
          { txt: "Racine", cat: "Le classicisme" }, { txt: "La Fontaine", cat: "Le classicisme" }, { txt: "Molière", cat: "Le classicisme" },
          { txt: "Voltaire", cat: "Les Lumières" }, { txt: "Diderot", cat: "Les Lumières" }, { txt: "Montesquieu", cat: "Les Lumières" },
          { txt: "Théophile de Viau", cat: "Le baroque" },
          { txt: "Le goût de l'illusion, de la métamorphose, du miroir et de l'eau", cat: "Le baroque", expl: "Le monde baroque est instable et trompeur." },
          { txt: "La règle des trois unités, la vraisemblance, les bienséances", cat: "Le classicisme", expl: "L'ordre et la mesure sont l'idéal classique." },
          { txt: "L'Encyclopédie et la lutte contre le fanatisme", cat: "Les Lumières", expl: "La raison contre les préjugés." },
          { txt: "Faire du français une grande langue poétique, à l'égal du grec et du latin", cat: "La Pléiade", expl: "C'est le projet défendu par Du Bellay." }
        ] },
      { t: "quiz", titre: "Reconnaître le mouvement",
        questions: [
          { q: "D'où vient le mot « baroque » ?", choix: ["D'un mot portugais qui désigne une perle irrégulière", "Du nom d'un poète italien qui a inventé ce style", "D'un mot latin qui désigne une église richement décorée"], bon: 0, expl: "L'irrégularité est au cœur de cette esthétique." },
          { q: "Candide, conte ironique qui dénonce la guerre et le fanatisme, appartient à quel mouvement ?", choix: ["Les Lumières", "Le classicisme", "Le baroque"], bon: 0, expl: "Conte philosophique, ironie, combat contre les préjugés : tout y est." },
          { q: "« Plaire et instruire », peindre l'Homme éternel dans un style simple et naturel : de quel mouvement est-ce l'idéal ?", choix: ["Le classicisme", "La Pléiade, au XVIe siècle", "Les Lumières, au XVIIIe siècle"], bon: 0, expl: "Molière, La Fontaine, Racine se veulent moralistes." },
          { q: "À quel mouvement rattacher ce vers ?", doc: "« Mignonne, allons voir si la rose<br>Qui ce matin avait déclose<br>Sa robe de pourpre au Soleil »<span class=\"ref\">Ronsard</span>", choix: ["La Pléiade : lyrisme amoureux et fuite du temps", "Les Lumières : critique des préjugés et éloge de la raison", "Le classicisme : ordre, mesure et respect des règles"], bon: 0, expl: "La rose qui se fane dit la brièveté de la jeunesse." },
          { q: "Quel est le genre favori des Lumières pour diffuser leurs idées ?", choix: ["L'essai, le conte philosophique, l'article de dictionnaire", "Le sonnet, l'ode et l'élégie, pour toucher les lecteurs", "La tragédie en cinq actes et en alexandrins, très prisée"], bon: 0, expl: "Des formes faites pour argumenter et toucher un large public." },
          { q: "Le Chevalier de la charrette appartient-il à l'un de ces quatre mouvements ?", choix: ["Non : c'est un roman courtois du Moyen Âge, écrit au XIIe siècle", "Oui : au baroque, par son goût de l'illusion et du merveilleux", "Oui : à la Pléiade, par son admiration pour l'Antiquité"], bon: 0, expl: "Il est antérieur de près de quatre siècles à la Pléiade." }
        ] }
    ]
  },
  {
    id: "dixneuvieme", titre: "Le XIXe siècle", resume: "Le romantisme, le Parnasse, le réalisme, le naturalisme, le symbolisme",
    etapes: [
      { t: "lecon", titre: "Cinq mouvements",
        texte: `<p>Au XIXe siècle, les mouvements se succèdent vite, et chacun se définit <strong>en réaction</strong> contre le précédent.</p>` +
          fiche("Le romantisme", "vers 1820-1850", "Mouvement littéraire et artistique en rupture avec les règles, le goût et le Beau classiques.",
            "Importance de la sensibilité ; aspiration vers l'infini, sentiment religieux ; désir d'évasion (goût du passé, de l'exotisme) ; mélancolie, mal de vivre, passions ; valorisation du Moi et de l'individu.",
            "Le sentiment amoureux, le moi souffrant, la nature, le mal de vivre. Tonalités lyrique et pathétique ; première personne.",
            "Poésie, roman, théâtre. Poésie ou prose lyrique, élégie, tonalité épique ; métaphores, allégories ; mélange des genres (au théâtre : le drame romantique).",
            "Chateaubriand, Lamartine, Musset, Hugo.") +
          fiche("Le Parnasse", "vers 1850-1860", "Courant poétique en réaction contre le romantisme, attaché à « l'art pour l'art ».",
            "Refus des épanchements romantiques, jugés excessifs. Goût d'une poésie descriptive, aux lignes pures, à la forme parfaite. La seule raison d'être de l'œuvre est la beauté.",
            "La nature traitée comme une peinture ; harmonies de couleurs, effets de chatoiement (bijoux) ; inspiration puisée dans l'archéologie et l'Antiquité.",
            "Poésie. Sonnets, ballades, rondeaux ; recherche du mot juste.",
            "Leconte de Lisle, Théophile Gautier, Heredia.") +
          fiche("Le réalisme", "vers 1830-1870", "Courant artistique en réaction contre l'idéalisme et le lyrisme du romantisme.",
            "Reproduire la réalité le plus fidèlement possible. Le romancier, comparable au savant, applique les méthodes de l'observation.",
            "Les mœurs d'une époque et d'un milieu ; l'influence du milieu sur l'individu ; la ville, la province, les misères sociales, l'ascension sociale.",
            "Roman. Souci d'objectivité, troisième personne ; intrigues tirées de faits divers ; descriptions, documentation, recherche du fait vrai.",
            "Stendhal, Balzac, Flaubert.") +
          fiche("Le naturalisme", "vers 1870-1890", "Mouvement né de l'influence des sciences, de la médecine expérimentale et des débuts de la psychiatrie. Il renforce le réalisme.",
            "Le romancier vérifie dans ses romans, comme par une expérience, le rôle des déterminismes sociaux et biologiques sur l'individu et le groupe.",
            "Le corps, les tares physiques et psychiques ; l'hérédité et le milieu ; le monde du travail ; les paysages urbains, la machine, la révolution industrielle.",
            "Roman surtout. Cycle romanesque sur plusieurs générations ; vocabulaire technique, langage parlé ou populaire ; grossissement épique.",
            "Zola, Maupassant, les Goncourt.") +
          fiche("Le symbolisme", "vers 1869-1896", "École poétique née dans le prolongement de la poésie de Baudelaire, en réaction contre le naturalisme.",
            "Suggérer plutôt que nommer, décrire ou raconter. Importance des sensations et des correspondances.",
            "Mythologie, légendes médiévales ; correspondances entre le monde sensible et ce qu'il cache : la poésie donne accès à ce monde caché.",
            "Poésie surtout. Poème en prose, vers libre, vers impair ; symboles, métaphores, recherche de la musicalité.",
            "Verlaine, Rimbaud, Mallarmé.") +
          `<aside class="astuce"><p><strong>Et les Cahiers de Douai ?</strong> En 1870, Rimbaud a seize ans. Il a lu les romantiques (Hugo) et admire les parnassiens, qu'il imite et dont il se moque déjà. Ses poèmes de jeunesse annoncent la liberté qui fera de lui, peu après, l'un des grands noms rattachés au symbolisme.</p></aside>` },
      { t: "tri", titre: "À quel mouvement appartient-il ?", q: "À quel mouvement rattaches-tu cet auteur ou cette caractéristique ?",
        categories: ["Le romantisme", "Le Parnasse", "Le réalisme", "Le naturalisme", "Le symbolisme"],
        items: [
          { txt: "Lamartine", cat: "Le romantisme" }, { txt: "Musset", cat: "Le romantisme" }, { txt: "Chateaubriand", cat: "Le romantisme" },
          { txt: "Leconte de Lisle", cat: "Le Parnasse" }, { txt: "Théophile Gautier", cat: "Le Parnasse" },
          { txt: "Balzac", cat: "Le réalisme" }, { txt: "Flaubert", cat: "Le réalisme" }, { txt: "Stendhal", cat: "Le réalisme" },
          { txt: "Zola", cat: "Le naturalisme" },
          { txt: "Verlaine", cat: "Le symbolisme" }, { txt: "Mallarmé", cat: "Le symbolisme" },
          { txt: "« L'art pour l'art » : la beauté de la forme avant tout", cat: "Le Parnasse", expl: "Les parnassiens refusent l'épanchement des sentiments." },
          { txt: "L'expression du Moi, la mélancolie, le mal de vivre", cat: "Le romantisme", expl: "La sensibilité individuelle est au centre." },
          { txt: "L'hérédité et le milieu déterminent les personnages, étudiés comme dans une expérience", cat: "Le naturalisme", expl: "C'est le projet de Zola." },
          { txt: "Suggérer plutôt que nommer ; les correspondances ; la musicalité", cat: "Le symbolisme", expl: "La poésie doit laisser deviner." },
          { txt: "Peindre fidèlement les mœurs d'une époque, à partir de l'observation et de la documentation", cat: "Le réalisme", expl: "Le romancier se veut observateur." }
        ] },
      { t: "quiz", titre: "Reconnaître le mouvement",
        questions: [
          { q: "À quel mouvement rattacher ces vers ?", doc: "« Ô temps ! suspends ton vol, et vous, heures propices !<br>Suspendez votre cours »<span class=\"ref\">Lamartine, « Le Lac », 1820</span>", choix: ["Le romantisme : lyrisme, nature, fuite du temps", "Le Parnasse : beauté de la forme, art pour l'art", "Le naturalisme : hérédité, milieu, observation"], bon: 0, expl: "Le poète confie sa douleur à la nature." },
          { q: "Contre quoi le Parnasse réagit-il ?", choix: ["Contre les épanchements du romantisme", "Contre les règles strictes du classicisme", "Contre l'écriture automatique du surréalisme"], bon: 0, expl: "Les parnassiens veulent une poésie impersonnelle et parfaite dans sa forme." },
          { q: "Quelle différence entre réalisme et naturalisme ?", choix: ["Le naturalisme prolonge le réalisme en y ajoutant une ambition scientifique : l'hérédité et le milieu", "Le naturalisme s'oppose au réalisme en peignant la nature et les paysages plutôt que la société", "Le réalisme prolonge le naturalisme en y ajoutant l'observation des mœurs de la bourgeoisie"], bon: 0, expl: "Le romancier naturaliste se veut expérimentateur." },
          { q: "Quel est le genre privilégié du réalisme et du naturalisme ?", choix: ["Le roman", "La poésie", "La tragédie"], bon: 0, expl: "Le roman permet de décrire une société entière." },
          { q: "« De la musique avant toute chose, / Et pour cela préfère l'Impair » (Verlaine). Quel mouvement ce programme annonce-t-il ?", choix: ["Le symbolisme", "Le réalisme", "Le classicisme"], bon: 0, expl: "Musicalité, vers impair, suggestion." },
          { q: "Hugo, auteur de « Melancholia » et des Misérables, chef de file du drame où se mêlent les genres, appartient à quel mouvement ?", choix: ["Le romantisme", "Le Parnasse", "Le symbolisme"], bon: 0, expl: "Rupture avec les règles classiques, lyrisme, engagement." },
          { q: "Où situer le Rimbaud des Cahiers de Douai (1870) ?", choix: ["Entre l'héritage romantique et parnassien, qu'il imite et bouscule, et le symbolisme, auquel on le rattache ensuite", "Dans le réalisme, puisqu'il décrit avec précision des scènes de la vie quotidienne et de la guerre", "Dans le Parnasse seulement, dont il respecte toutes les règles sans jamais s'en écarter"], bon: 0, expl: "C'est un poète en formation, qui essaie les formes de son temps pour mieux s'en libérer." }
        ] }
    ]
  },
  {
    id: "vingtieme", titre: "Le XXe siècle", resume: "Le surréalisme, l'absurde, le Nouveau Roman",
    etapes: [
      { t: "lecon", titre: "Trois mouvements",
        texte: fiche("Le surréalisme", "vers 1924-1969", "Mouvement artistique né au lendemain de la Première Guerre mondiale, dans le prolongement d'Apollinaire et de Dada.",
            "Explorer l'inconscient ; faire place au hasard et aux associations fortuites dans la création ; refuser les catégories esthétiques traditionnelles ; rejeter le rationalisme. L'art est un instrument de libération et de révolution.",
            "L'amour fou et la femme ; la révolte ; la magie des villes et les rencontres insolites ; l'inconscient, le rêve, l'imagination.",
            "Tous les genres. Poèmes, écriture automatique, jeux surréalistes, collages, calligrammes ; associations d'idées et d'images, métaphores-chocs.",
            "Breton, Éluard, Aragon, Desnos.") +
          fiche("L'absurde", "vers 1938-1960", "Au départ, une notion philosophique issue de l'existentialisme, qui s'illustre dans des œuvres diverses.",
            "Exprimer l'absurdité de la condition humaine, l'étrangeté de l'homme au monde. Au théâtre : rupture avec le théâtre traditionnel, réaliste et psychologique ; mise en question de l'intrigue.",
            "La solitude de l'homme, le silence du monde, l'attente ; l'insignifiance ou la prolifération du langage.",
            "Roman, théâtre. Refus des structures traditionnelles (actes, scènes) ; monologues, non-sens, répétitions, incohérences ; didascalies importantes ; invasion des objets.",
            "Sartre, Camus, Ionesco, Beckett.") +
          fiche("Le Nouveau Roman", "vers 1950-1980", "Ensemble d'œuvres romanesques marquées par la déconstruction du roman traditionnel, publiées pour beaucoup aux Éditions de Minuit.",
            "Refus du roman psychologique ; remise en question, voire abandon, du personnage ; refus du déroulement chronologique.",
            "Le sujet du roman devient « l'aventure d'une écriture » ; absence d'intrigue, discontinuité du récit.",
            "Roman. Descriptions minutieuses, monologue intérieur, rôle important des lieux et des objets.",
            "Robbe-Grillet, Butor, Sarraute, Claude Simon.") },
      { t: "tri", titre: "À quel mouvement appartient-il ?", q: "À quel mouvement rattaches-tu cet auteur ou cette caractéristique ?",
        categories: ["Le surréalisme", "L'absurde", "Le Nouveau Roman"],
        items: [
          { txt: "André Breton", cat: "Le surréalisme" }, { txt: "Paul Éluard", cat: "Le surréalisme" }, { txt: "Robert Desnos", cat: "Le surréalisme" },
          { txt: "Samuel Beckett", cat: "L'absurde" }, { txt: "Eugène Ionesco", cat: "L'absurde" }, { txt: "Albert Camus", cat: "L'absurde" },
          { txt: "Alain Robbe-Grillet", cat: "Le Nouveau Roman" }, { txt: "Nathalie Sarraute", cat: "Le Nouveau Roman" },
          { txt: "L'écriture automatique et l'exploration du rêve", cat: "Le surréalisme", expl: "Il s'agit de laisser parler l'inconscient." },
          { txt: "Des personnages qui attendent, dans un monde silencieux, et un langage qui tourne à vide", cat: "L'absurde", expl: "Le théâtre de Beckett et de Ionesco." },
          { txt: "Un roman sans intrigue ni vrai personnage, fait de descriptions minutieuses d'objets", cat: "Le Nouveau Roman", expl: "Le roman traditionnel est déconstruit." }
        ] },
      { t: "quiz", titre: "Reconnaître le mouvement",
        questions: [
          { q: "De quel événement historique le surréalisme est-il issu ?", choix: ["La Première Guerre mondiale", "La Révolution française de 1789", "La guerre franco-prussienne de 1870"], bon: 0, expl: "Le mouvement naît d'une révolte contre la société et la raison qui ont conduit à la guerre." },
          { q: "Que cherche l'écriture automatique ?", choix: ["Laisser s'exprimer l'inconscient, sans contrôle de la raison", "Écrire très vite, pour produire le plus de poèmes possible", "Respecter des règles fixes, comme celles du sonnet classique"], bon: 0, expl: "C'est l'une des pratiques inventées par les surréalistes." },
          { q: "Au théâtre, que refuse l'absurde ?", choix: ["L'intrigue traditionnelle, le réalisme et la psychologie des personnages", "Les didascalies, jugées inutiles parce qu'elles limitent le metteur en scène", "Les objets sur scène, qui détourneraient l'attention du spectateur"], bon: 0, expl: "Les objets et les didascalies prennent au contraire une grande place." },
          { q: "Que remet en cause le Nouveau Roman ?", choix: ["Le personnage, l'intrigue et la chronologie", "La description des lieux et des objets", "L'usage de la prose, remplacée par des vers"], bon: 0, expl: "La description, elle, devient centrale." },
          { q: "Quel mouvement ne concerne que le roman ?", choix: ["Le Nouveau Roman", "Le surréalisme", "L'absurde"], bon: 0, expl: "Le surréalisme touche tous les arts ; l'absurde, le roman et le théâtre." }
        ] }
    ]
  },
  {
    id: "bilan", titre: "Bilan : de la Pléiade au Nouveau Roman", resume: "La chronologie d'ensemble et un quiz final",
    etapes: [
      { t: "ordre", titre: "La frise chronologique", q: "Range ces mouvements du plus ancien au plus récent.",
        lignes: ["La Pléiade", "Le baroque", "Le classicisme", "Les Lumières", "Le romantisme", "Le réalisme", "Le naturalisme", "Le surréalisme", "Le Nouveau Roman"],
        expl: "XVIe siècle : la Pléiade. XVIIe : baroque puis classicisme. XVIIIe : les Lumières. XIXe : romantisme, réalisme, naturalisme (et, en poésie, Parnasse puis symbolisme). XXe : surréalisme, absurde, Nouveau Roman." },
      { t: "quiz", titre: "Quiz final",
        questions: [
          { q: "À quel siècle appartient le classicisme ?", choix: ["XVIIe siècle", "XVIe siècle", "XVIIIe siècle"], bon: 0, expl: "Seconde moitié du XVIIe siècle, sous Louis XIV." },
          { q: "Quel mouvement privilégie la raison, l'esprit critique et la tolérance ?", choix: ["Les Lumières", "Le romantisme", "Le surréalisme"], bon: 0, expl: "À l'inverse, le surréalisme rejette le rationalisme." },
          { q: "Quel mouvement privilégie le sentiment, le Moi et la nature ?", choix: ["Le romantisme", "Le classicisme", "Le réalisme"], bon: 0, expl: "Il réagit contre la mesure et les règles classiques." },
          { q: "Lequel de ces couples associe correctement un auteur et son mouvement ?", choix: ["Zola : naturalisme", "Racine : baroque", "Balzac : symbolisme"], bon: 0, expl: "Racine est classique, Balzac réaliste." },
          { q: "Lequel de ces couples associe correctement un auteur et son mouvement ?", choix: ["Du Bellay : la Pléiade", "Voltaire : classicisme", "Breton : absurde"], bon: 0, expl: "Voltaire appartient aux Lumières, Breton au surréalisme." },
          { q: "Quels mouvements sont avant tout des mouvements poétiques ?", choix: ["La Pléiade, le Parnasse, le symbolisme", "Le réalisme, le naturalisme, le Nouveau Roman", "Les Lumières, l'absurde"], bon: 0, expl: "Réalisme, naturalisme et Nouveau Roman sont des mouvements du roman." },
          { q: "Un texte daté de 1885 décrit avec un vocabulaire technique le travail des mineurs et le poids de l'hérédité. Quel mouvement ?", choix: ["Le naturalisme", "Le romantisme", "Le Parnasse"], bon: 0, expl: "C'est Germinal, de Zola." },
          { q: "Un texte de 1640 met en scène une pièce de théâtre à l'intérieur de la pièce et joue sur l'illusion. Quelle esthétique ?", choix: ["Le baroque", "Le classicisme", "Les Lumières"], bon: 0, expl: "Le théâtre dans le théâtre est un procédé baroque typique." },
          { q: "Quelle différence entre un mouvement et un registre ?", choix: ["Le mouvement est lié à une époque ; le registre traverse toutes les époques", "Le registre est lié à une époque ; le mouvement traverse toutes les époques", "Le mouvement concerne la poésie ; le registre concerne le roman et le théâtre"], bon: 0, expl: "On trouve du lyrique chez Ronsard comme chez Éluard." },
          { q: "À quoi sert de connaître le mouvement d'un texte, dans un commentaire ou une explication ?", choix: ["À rédiger l'amorce de l'introduction et à repérer ce que le texte suit ou bouscule", "À remplacer l'analyse du texte, puisque le mouvement en explique tous les procédés", "À rien de précis : seul compte ce que le texte dit, indépendamment de son époque"], bon: 0, expl: "Le mouvement donne des attentes ; le texte les confirme ou les déjoue, et c'est cela qu'il faut commenter." }
        ] }
    ]
  }
  ]
});
})();
