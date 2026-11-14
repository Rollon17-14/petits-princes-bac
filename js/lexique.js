/* Rubrique 6 : le vocabulaire littéraire. m = mot, c = domaine, d = définition, ex = exemple (facultatif).
   Pour ajouter un mot, copiez une ligne et modifiez-la. */
var LEXIQUE = [
  /* Genres et formes */
  { m: "Apologue", c: "Genres et formes", d: "Court récit qui délivre une leçon, une morale.", ex: "Les fables de La Fontaine, les contes de Voltaire." },
  { m: "Autobiographie", c: "Genres et formes", d: "Récit que l'auteur fait de sa propre vie : auteur, narrateur et personnage sont une seule personne." },
  { m: "Conte philosophique", c: "Genres et formes", d: "Récit plaisant et souvent ironique qui défend des idées.", ex: "Candide de Voltaire." },
  { m: "Épistolaire", c: "Genres et formes", d: "Se dit d'un roman composé de lettres.", ex: "Les Liaisons dangereuses de Laclos." },
  { m: "Essai", c: "Genres et formes", d: "Texte en prose où l'auteur développe librement sa réflexion sur un sujet." },
  { m: "Fable", c: "Genres et formes", d: "Court récit, souvent en vers, mettant en scène des animaux et suivi d'une morale." },
  { m: "Incipit", c: "Genres et formes", d: "Les premières lignes d'une œuvre. Il informe, intrigue et fixe un pacte de lecture." },
  { m: "Excipit", c: "Genres et formes", d: "Les dernières lignes d'une œuvre." },
  { m: "Paratexte", c: "Genres et formes", d: "Tout ce qui entoure le texte : titre, nom de l'auteur, date, chapeau, notes." },
  { m: "Pamphlet", c: "Genres et formes", d: "Texte bref et violent qui attaque une personne, une institution ou une idée." },
  { m: "Poème en prose", c: "Genres et formes", d: "Texte poétique sans vers ni rimes, qui joue sur les images, les rythmes et les sonorités.", ex: "Le Spleen de Paris de Baudelaire." },
  { m: "Roman d'apprentissage", c: "Genres et formes", d: "Roman qui suit la formation d'un jeune héros confronté au monde." },
  { m: "Sonnet", c: "Genres et formes", d: "Poème à forme fixe de quatorze vers : deux quatrains et deux tercets.", ex: "« Le Dormeur du val »." },

  /* Récit */
  { m: "Narrateur", c: "Récit", d: "Celui qui raconte l'histoire. À ne pas confondre avec l'auteur, la personne réelle qui écrit." },
  { m: "Point de vue interne", c: "Récit", d: "Le récit passe par le regard et les pensées d'un personnage : on ne sait que ce qu'il sait. On dit aussi focalisation interne." },
  { m: "Point de vue externe", c: "Récit", d: "Le narrateur décrit de l'extérieur, comme une caméra, sans accès aux pensées des personnages." },
  { m: "Point de vue omniscient", c: "Récit", d: "Le narrateur sait tout : pensées, passé et avenir de tous les personnages. On dit aussi focalisation zéro." },
  { m: "Analepse", c: "Récit", d: "Retour en arrière dans le récit." },
  { m: "Prolepse", c: "Récit", d: "Anticipation : le récit annonce un événement à venir." },
  { m: "Ellipse", c: "Récit", d: "Passage sous silence d'une période de l'histoire.", ex: "« Dix ans passèrent. »" },
  { m: "Sommaire", c: "Récit", d: "Résumé rapide d'une longue période en quelques lignes." },
  { m: "Scène", c: "Récit", d: "Passage où le temps du récit semble égal au temps de l'histoire, souvent avec dialogue." },
  { m: "Pause", c: "Récit", d: "L'action s'arrête pour laisser place à une description ou à un commentaire." },
  { m: "Discours direct", c: "Récit", d: "Les paroles sont citées telles quelles, entre guillemets ou après un tiret." },
  { m: "Discours indirect", c: "Récit", d: "Les paroles sont rapportées dans une subordonnée, après un verbe de parole.", ex: "Elle me dit qu'elle allait être malheureuse." },
  { m: "Discours indirect libre", c: "Récit", d: "Les paroles ou pensées d'un personnage sont fondues dans le récit, sans verbe introducteur ni guillemets." },
  { m: "Schéma narratif", c: "Récit", d: "Les cinq étapes d'un récit : situation initiale, élément perturbateur, péripéties, élément de résolution, situation finale." },
  { m: "Portrait", c: "Récit", d: "Description physique et morale d'un personnage." },

  /* Théâtre */
  { m: "Didascalie", c: "Théâtre", d: "Indication de mise en scène donnée par l'auteur : décor, geste, ton." },
  { m: "Tirade", c: "Théâtre", d: "Longue réplique qu'un personnage adresse à un autre." },
  { m: "Monologue", c: "Théâtre", d: "Discours d'un personnage seul en scène, qui se parle à lui-même." },
  { m: "Aparté", c: "Théâtre", d: "Réplique dite à part, que les autres personnages sont censés ne pas entendre, mais que le public entend." },
  { m: "Stichomythie", c: "Théâtre", d: "Échange rapide de répliques très brèves, vers contre vers : signe de tension." },
  { m: "Double énonciation", c: "Théâtre", d: "Au théâtre, toute parole a deux destinataires : les autres personnages et le public." },
  { m: "Scène d'exposition", c: "Théâtre", d: "Première(s) scène(s) : elle présente les personnages, le lieu, l'intrigue." },
  { m: "Nœud", c: "Théâtre", d: "Le cœur de l'intrigue : le conflit et les obstacles." },
  { m: "Dénouement", c: "Théâtre", d: "La fin de la pièce, qui résout l'intrigue." },
  { m: "Quiproquo", c: "Théâtre", d: "Malentendu : un personnage prend une personne ou une chose pour une autre." },
  { m: "Coup de théâtre", c: "Théâtre", d: "Événement inattendu qui bouleverse la situation." },
  { m: "Catharsis", c: "Théâtre", d: "Purification des passions : le spectateur de la tragédie, par la terreur et la pitié, se libère de ses propres passions." },
  { m: "Règle des trois unités", c: "Théâtre", d: "Règle du théâtre classique : une seule action, en un seul lieu, en une seule journée." },
  { m: "Bienséance", c: "Théâtre", d: "Règle classique qui interdit de montrer sur scène ce qui pourrait choquer : violence, mort, intimité." },
  { m: "Dilemme", c: "Théâtre", d: "Choix impossible entre deux solutions également douloureuses.", ex: "Rodrigue, entre son amour et son honneur." },

  /* Poésie */
  { m: "Alexandrin", c: "Poésie", d: "Vers de douze syllabes." },
  { m: "Césure", c: "Poésie", d: "Pause principale du vers ; dans l'alexandrin, après la sixième syllabe." },
  { m: "Hémistiche", c: "Poésie", d: "Moitié d'un vers, de part et d'autre de la césure." },
  { m: "Enjambement", c: "Poésie", d: "La phrase déborde du vers et se poursuit sur le suivant." },
  { m: "Rejet", c: "Poésie", d: "Élément bref de la phrase rejeté au début du vers suivant, et ainsi mis en relief." },
  { m: "Contre-rejet", c: "Poésie", d: "Élément bref placé à la fin d'un vers, alors qu'il appartient par le sens au vers suivant." },
  { m: "Diérèse", c: "Poésie", d: "Prononciation en deux syllabes de deux voyelles qui se suivent.", ex: "bo-hé-mi-en." },
  { m: "Strophe", c: "Poésie", d: "Groupe de vers séparé des autres par un blanc." },
  { m: "Vers libre", c: "Poésie", d: "Vers sans longueur fixe ni rime obligatoire." },
  { m: "Blason", c: "Poésie", d: "Poème qui fait l'éloge d'une partie du corps féminin ; le contre-blason en fait la satire.", ex: "« Vénus anadyomène » de Rimbaud est un contre-blason." },
  { m: "Chute", c: "Poésie", d: "Fin inattendue d'un poème, en particulier le dernier vers d'un sonnet. On dit aussi pointe." },
  { m: "Lyrisme", c: "Poésie", d: "Expression poétique et musicale des sentiments personnels." },

  /* Argumentation */
  { m: "Thèse", c: "Argumentation", d: "L'idée que l'auteur défend." },
  { m: "Argument", c: "Argumentation", d: "Raison avancée pour soutenir la thèse." },
  { m: "Exemple", c: "Argumentation", d: "Cas concret qui illustre un argument." },
  { m: "Convaincre", c: "Argumentation", d: "Faire adhérer en s'adressant à la raison : arguments, preuves, logique." },
  { m: "Persuader", c: "Argumentation", d: "Faire adhérer en s'adressant aux sentiments et à l'imagination." },
  { m: "Concession", c: "Argumentation", d: "On admet une partie de la thèse adverse pour mieux la dépasser.", ex: "Certes…, mais…" },
  { m: "Réfutation", c: "Argumentation", d: "On démontre que la thèse adverse est fausse." },
  { m: "Éloge", c: "Argumentation", d: "Discours qui célèbre les qualités de quelqu'un ou de quelque chose. Son contraire est le blâme." },
  { m: "Satire", c: "Argumentation", d: "Critique par la moquerie des défauts d'une personne ou d'une société." },
  { m: "Ironie", c: "Argumentation", d: "On fait entendre le contraire de ce que l'on dit, pour critiquer ou se moquer.", ex: "« cette boucherie héroïque » (Voltaire)." },
  { m: "Implicite", c: "Argumentation", d: "Ce que le texte laisse entendre sans le dire. Son contraire est l'explicite." },
  { m: "Maxime", c: "Argumentation", d: "Formule brève qui énonce une vérité générale ou une règle de conduite." },

  /* Énonciation */
  { m: "Énonciation", c: "Énonciation", d: "L'acte de produire un énoncé : qui parle, à qui, où et quand." },
  { m: "Locuteur", c: "Énonciation", d: "Celui qui parle ou écrit. Celui à qui il s'adresse est le destinataire." },
  { m: "Modalisateur", c: "Énonciation", d: "Mot qui indique le degré de certitude ou le jugement du locuteur.", ex: "peut-être, sans doute, sembler, hélas." },
  { m: "Apostrophe", c: "Énonciation", d: "Fait d'interpeller directement quelqu'un ou quelque chose.", ex: "« Nature, berce-le chaudement »." },
  { m: "Mélioratif", c: "Énonciation", d: "Qui présente de façon favorable. Son contraire est péjoratif." },
  { m: "Champ lexical", c: "Énonciation", d: "Ensemble des mots d'un texte qui se rapportent à un même thème." },
  { m: "Connotation", c: "Énonciation", d: "Ce qu'un mot évoque en plus de son sens premier (la dénotation).", ex: "« rouge » peut connoter le sang, la colère, l'amour." },
  { m: "Registre de langue", c: "Énonciation", d: "Niveau de langue : familier, courant ou soutenu." },
  { m: "Subjectif", c: "Énonciation", d: "Qui exprime les sentiments ou les opinions de celui qui parle. Son contraire est objectif." },

  /* Mouvements littéraires */
  { m: "Humanisme", c: "Mouvements", d: "XVIe siècle. Confiance en l'homme et dans le savoir, retour aux textes antiques.", ex: "Rabelais, Montaigne." },
  { m: "Baroque", c: "Mouvements", d: "Fin XVIe et début XVIIe siècle. Goût du mouvement, de l'illusion, de l'instabilité, de l'excès." },
  { m: "Classicisme", c: "Mouvements", d: "Seconde moitié du XVIIe siècle. Ordre, mesure, clarté, respect des règles ; plaire et instruire.", ex: "Molière, Racine, La Fontaine." },
  { m: "Lumières", c: "Mouvements", d: "XVIIIe siècle. Combat pour la raison, la liberté et la tolérance, contre les préjugés et le fanatisme.", ex: "Voltaire, Diderot, Montesquieu." },
  { m: "Romantisme", c: "Mouvements", d: "Première moitié du XIXe siècle. Expression du moi et des passions, goût de la nature, engagement.", ex: "Hugo, Lamartine, Musset." },
  { m: "Réalisme", c: "Mouvements", d: "Seconde moitié du XIXe siècle. Représenter la société telle qu'elle est.", ex: "Balzac, Flaubert." },
  { m: "Naturalisme", c: "Mouvements", d: "Fin du XIXe siècle. Prolonge le réalisme en étudiant l'influence du milieu et de l'hérédité.", ex: "Zola." },
  { m: "Parnasse", c: "Mouvements", d: "Milieu du XIXe siècle. Culte de la beauté formelle et de « l'art pour l'art ». Le jeune Rimbaud l'admire, puis s'en moque." },
  { m: "Symbolisme", c: "Mouvements", d: "Fin du XIXe siècle. Suggérer plutôt que décrire, par les symboles et la musicalité.", ex: "Verlaine, Mallarmé." },
  { m: "Surréalisme", c: "Mouvements", d: "À partir de 1924. Libérer l'imagination, le rêve et l'inconscient.", ex: "Breton, Éluard." },
  { m: "Absurde", c: "Mouvements", d: "Milieu du XXe siècle. Un théâtre et des récits qui montrent une existence privée de sens.", ex: "Beckett, Ionesco, Camus." }
];

SITE.push({
  id: "vocabulaire", court: "Vocabulaire", lexique: true, titre: "Le vocabulaire littéraire",
  sous: LEXIQUE.length + " mots pour parler des textes avec précision, et un entraînement.",
  intro: "Les mots de l'analyse : genres, récit, théâtre, poésie, argumentation, énonciation, mouvements littéraires. Les figures de style sont dans la rubrique Procédés, la versification dans la rubrique du même nom."
});
