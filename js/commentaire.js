/* Rubrique 4 : le commentaire de texte (méthode + deux ateliers guidés). */
var DORMEUR = poeme([
  "C'est un trou de verdure où chante une rivière\nAccrochant follement aux herbes des haillons\nD'argent ; où le soleil, de la montagne fière,\nLuit : c'est un petit val qui mousse de rayons.",
  "Un soldat jeune, bouche ouverte, tête nue,\nEt la nuque baignant dans le frais cresson bleu,\nDort ; il est étendu dans l'herbe, sous la nue,\nPâle dans son lit vert où la lumière pleut.",
  "Les pieds dans les glaïeuls, il dort. Souriant comme\nSourirait un enfant malade, il fait un somme :\nNature, berce-le chaudement : il a froid.",
  "Les parfums ne font pas frissonner sa narine ;\nIl dort dans le soleil, la main sur sa poitrine\nTranquille. Il a deux trous rouges au côté droit."], "Arthur Rimbaud, « Le Dormeur du val », Cahiers de Douai, octobre 1870");
var CANDIDE = '<div class="texte" style="font-size:1.02rem">Rien n\'était si beau, si leste, si brillant, si bien ordonné que les deux armées. Les trompettes, les fifres, les hautbois, les tambours, les canons, formaient une harmonie telle qu\'il n\'y en eut jamais en enfer. Les canons renversèrent d\'abord à peu près six mille hommes de chaque côté ; ensuite la mousqueterie ôta du meilleur des mondes environ neuf à dix mille coquins qui en infectaient la surface. La baïonnette fut aussi la raison suffisante de la mort de quelques milliers d\'hommes. Le tout pouvait bien se monter à une trentaine de mille âmes. Candide, qui tremblait comme un philosophe, se cacha du mieux qu\'il put pendant cette boucherie héroïque.<span class="ref">Voltaire, Candide ou l\'Optimisme, chapitre 3, 1759</span></div>';

SITE.push({
  id: "commentaire", court: "Commentaire", titre: "Le commentaire de texte",
  sous: "La méthode pas à pas, puis deux ateliers guidés pour s'entraîner seul.",
  intro: "Le commentaire est une interprétation organisée : tu ne dis pas tout, tu expliques ce qui fait la force du texte. Les trois premiers modules donnent la méthode, les deux ateliers te font écrire.",
  modules: [
  {
    id: "methode", titre: "Quatre heures, cinq phases", resume: "Organiser son temps le jour de l'épreuve",
    etapes: [
      { t: "lecon", titre: "Le plan de vol de l'épreuve",
        texte: `<div class="table"><table><tr><th>Chronomètre</th><th>Phase</th><th>Ce que tu fais</th></tr>
<tr><td>0 h 00 → 0 h 15</td><td>1. Lecture</td><td>Découverte, repérages, compréhension littérale.</td></tr>
<tr><td>0 h 15 → 1 h 10</td><td>2. Analyse</td><td>Le brouillon actif : Quoi ? Comment ? Pourquoi ?</td></tr>
<tr><td>1 h 10 → 1 h 50</td><td>3. Plan</td><td>Choix de la démarche (progressive ou thématique) et problématique.</td></tr>
<tr><td>1 h 50 → 3 h 45</td><td>4. Rédaction</td><td>Introduction, développement, conclusion.</td></tr>
<tr><td>3 h 45 → 4 h 00</td><td>5. Relecture</td><td>Orthographe, ponctuation, titres soulignés.</td></tr></table></div>
<h3>Phase 1 : lire avant d'analyser</h3>
<p>Ne te précipite pas sur les figures de style. Il faut d'abord comprendre.</p>
<ol><li><strong>Le paratexte</strong>, carte d'identité du texte : auteur, siècle, titre, date. Qu'est-ce que cela évoque (romantisme, Lumières, théâtre classique…) ?</li>
<li><strong>Une lecture pour le sens</strong> : de quoi parle le texte, concrètement ? Quel est le ton ?</li>
<li><strong>Une lecture stylo en main</strong> : encadre les connecteurs logiques, souligne les mots inconnus (devine-les grâce au contexte), délimite les paragraphes ou les strophes.</li></ol>
<h3>Phase 5 : la relecture qui sauve des points</h3>
<ul><li>Accords sujet-verbe, accords des participes.</li><li>Titres d'œuvres soulignés.</li><li>Citations entre guillemets.</li><li>Écriture lisible.</li></ul>` },
      { t: "ordre", titre: "Dans quel ordre ?", q: "Remets les phases de l'épreuve dans l'ordre. Clique sur la première, puis la suivante…",
        lignes: ["Lire le paratexte et le texte", "Interroger le texte au brouillon : quoi, comment, pourquoi", "Choisir un plan et formuler la problématique", "Rédiger l'introduction", "Rédiger le développement", "Rédiger la conclusion", "Relire"],
        expl: "L'introduction et la conclusion peuvent être préparées au brouillon. Le développement se rédige directement au propre." },
      { t: "quiz", titre: "Les bons réflexes",
        questions: [
          { q: "Combien de temps faut-il consacrer au travail au brouillon (lecture, analyse, plan) avant de rédiger ?", choix: ["Environ 1 h 50", "Environ 30 minutes", "Environ 3 heures"], bon: 0, expl: "Près de la moitié de l'épreuve : un bon brouillon rend la rédaction rapide." },
          { q: "Tu rencontres un mot inconnu dans le texte. Que fais-tu ?", choix: ["Je le souligne et j'essaie d'en deviner le sens grâce au contexte", "Je l'ignore et je commente seulement les passages que je comprends", "Je bâtis toute mon analyse sur ce mot, puisqu'il est forcément important"], bon: 0, expl: "Le contexte, la formation du mot, une note de bas de page : cherche des indices." },
          { q: "Pourquoi lire le paratexte en premier ?", choix: ["Il situe le texte (époque, genre, mouvement) et évite les contresens", "Il donne le plan du commentaire, qu'il suffit ensuite de suivre", "Il n'est utile que pour rédiger la première phrase de l'introduction"], bon: 0, expl: "Savoir que Candide est un conte philosophique des Lumières, c'est déjà attendre de l'ironie." },
          { q: "Que fais-tu des titres d'œuvres dans ta copie ?", choix: ["Je les souligne", "Je les mets entre guillemets", "Je les écris en majuscules"], bon: 0, expl: "À la main, on souligne les titres d'œuvres. Les guillemets servent aux citations et aux titres de poèmes." }
        ] }
    ]
  },
  {
    id: "brouillon", titre: "Interroger le texte", resume: "Le brouillon en trois colonnes : Quoi ? Comment ? Pourquoi ?",
    etapes: [
      { t: "lecon", titre: "Trois questions pour chaque observation",
        texte: `<p>C'est la phase où tu produis des idées. Au brouillon, trace trois colonnes.</p>
<div class="table"><table><tr><th>Quoi ?</th><th>Comment ?</th><th>Pourquoi ?</th></tr>
<tr><td>Le fond, le sens. De quoi parle-t-on ici ? Quelles idées, quels sentiments ?</td><td>La forme, les procédés : lexique, grammaire, syntaxe, figures de style, rythme, ponctuation.</td><td>L'effet, l'interprétation. Pourquoi l'auteur a-t-il écrit ainsi ? Pour émouvoir, choquer, persuader, faire sourire ?</td></tr></table></div>
<aside class="cle"><p>La colonne <strong>Pourquoi ?</strong> est la plus importante : c'est elle qui rapporte les points. Une ligne dont la troisième colonne est vide n'est pas encore une idée.</p></aside>
<p><strong>Exemple :</strong> « Il utilise l'imparfait (<em>comment</em>) pour décrire le décor (<em>quoi</em>) afin de créer une atmosphère d'attente interminable (<em>pourquoi</em>). »</p>
<h3>Ce qu'il faut regarder dans la colonne « Comment ? »</h3>
<ul><li><strong>Lexique</strong> : champs lexicaux, niveau de langue, mots mélioratifs ou péjoratifs.</li>
<li><strong>Grammaire</strong> : pronoms (je, tu, nous, on), temps verbaux, types de phrases, négations.</li>
<li><strong>Syntaxe</strong> : phrases longues ou hachées, ponctuation expressive.</li>
<li><strong>Figures de style</strong> : images, insistance, opposition, atténuation.</li>
<li><strong>Rythme et sonorités</strong>, surtout en poésie et au théâtre.</li>
<li><strong>Ponctuation</strong> : points de suspension (hésitation, sous-entendu), exclamations (émotion), tirets, absence de ponctuation.</li></ul>
<p>Tu trouveras le détail dans les rubriques <a href="#procedes">Procédés</a> et <a href="#versification">Versification</a>.</p>` },
      { t: "quiz", titre: "Quoi, comment ou pourquoi ?",
        questions: [
          { q: "« Le poète emploie une métaphore filée de l'eau. » Dans quelle colonne ranger cette note ?", choix: ["Quoi ?", "Comment ?", "Pourquoi ?"], bon: 1, fixe: true, expl: "C'est un procédé : la forme." },
          { q: "« Le texte parle d'un soldat allongé dans la nature. » Quelle colonne ?", choix: ["Quoi ?", "Comment ?", "Pourquoi ?"], bon: 0, fixe: true, expl: "C'est le sens littéral : le fond." },
          { q: "« Le lecteur croit à une scène paisible, ce qui rend la révélation finale plus choquante. » Quelle colonne ?", choix: ["Quoi ?", "Comment ?", "Pourquoi ?"], bon: 2, fixe: true, expl: "C'est l'effet produit : l'interprétation." },
          { q: "Ton brouillon contient vingt procédés relevés mais la colonne « Pourquoi ? » est presque vide. Que risques-tu ?", choix: ["Un commentaire en forme de catalogue, sans interprétation", "Un commentaire trop court, faute d'avoir assez de procédés", "Aucun risque : relever beaucoup de procédés suffit à réussir"], bon: 0, expl: "Mieux vaut dix observations complètes que vingt relevés secs." },
          { q: "Que peut-on dire des points de suspension à la fin de ce vers ?", doc: "« Flotte très lentement, couchée en ses longs voiles… »<span class=\"ref\">Rimbaud, « Ophélie »</span>", choix: ["Ils prolongent le mouvement lent du corps sur l'eau et laissent le vers en suspens", "Ils indiquent qu'un passage du poème a été coupé par l'éditeur du texte", "Ils marquent une hésitation du poète, qui ne sait pas comment finir sa phrase"], bon: 0, expl: "La ponctuation est la respiration du texte : ne la néglige jamais." }
        ] }
    ]
  },
  {
    id: "plan", titre: "Le plan et la problématique", resume: "Plan progressif ou thématique, axes, sous-parties, question directrice",
    etapes: [
      { t: "lecon", titre: "Organiser ses trouvailles",
        texte: `<h3>Étape A : choisir son type de plan</h3>
<div class="table"><table><tr><th>Plan</th><th>Quand l'utiliser ?</th><th>Principe</th></tr>
<tr><td>Progressif (par mouvements)</td><td>Quand le texte évolue : il raconte, change de ton, ménage une surprise. Fréquent pour le roman, le théâtre, les fables.</td><td>Les grandes parties suivent le déroulement du texte. Attention : ce n'est pas du ligne à ligne. Chaque partie porte un titre qui dit l'enjeu de l'étape.</td></tr>
<tr><td>Thématique (composé)</td><td>Quand le texte tourne autour d'une même idée : portrait, description, argumentation constante.</td><td>Tu regroupes tes remarques par centres d'intérêt, quelle que soit leur place dans le texte.</td></tr></table></div>
<h3>Étape B : construire l'architecture</h3>
<ul><li><strong>Deux ou trois axes</strong> (grandes parties).</li>
<li><strong>Deux ou trois sous-parties</strong> par axe : chacune défend une idée précise, appuyée sur le texte.</li>
<li>Va du plus évident au plus subtil : le dernier axe est le plus interprétatif.</li></ul>
<h3>Étape C : la problématique</h3>
<p>C'est la question centrale à laquelle ton plan répond. Elle doit <strong>lier le fond et la forme</strong> :</p>
<aside class="cle"><p>« Comment l'auteur utilise-t-il <em>[tel choix d'écriture]</em> pour <em>[produire tel effet / défendre telle idée]</em> ? »</p></aside>
<div class="table"><table><tr><th>Piège</th><th>Exemple à ne pas suivre</th><th>Pourquoi cela ne va pas</th></tr>
<tr><td>Trop générale</td><td>« En quoi ce texte est-il intéressant ? »</td><td>Elle vaudrait pour n'importe quel texte.</td></tr>
<tr><td>Résumé déguisé</td><td>« Que fait le personnage dans cette scène ? »</td><td>Elle ne pose aucun enjeu d'écriture.</td></tr>
<tr><td>Hors texte</td><td>« Pourquoi la guerre est-elle une mauvaise chose ? »</td><td>Elle parle du thème, pas du texte.</td></tr></table></div>` },
      { t: "quiz", titre: "Juger un plan, juger une problématique",
        questions: [
          { q: "Un extrait de roman raconte une rencontre amoureuse qui tourne mal à la fin. Quel plan est le plus naturel ?", choix: ["Un plan progressif, qui suit le retournement", "Un plan thématique en trois thèmes", "Un plan chronologique sur la vie de l'auteur"], bon: 0, expl: "Le texte « bouge » : le plan progressif met ce mouvement en valeur." },
          { q: "Un portrait satirique décrit un personnage sans qu'il se passe rien. Quel plan ?", choix: ["Un plan thématique", "Un plan progressif en cinq parties", "Pas de plan"], bon: 0, expl: "Par exemple : I. Un portrait vivant ; II. Une charge satirique." },
          { q: "Laquelle de ces problématiques est la meilleure pour « Le Dormeur du val » ?", choix: ["« Comment Rimbaud fait-il d'un tableau de nature apaisé une dénonciation de la guerre ? »", "« De quoi parle ce poème de Rimbaud, et que s'y passe-t-il du début à la fin ? »", "« Pourquoi Rimbaud, à seize ans, est-il opposé à la guerre de 1870 ? »"], bon: 0,
            expl: "Elle relie un choix d'écriture (le tableau trompeur) et une visée (dénoncer). Les deux autres sont un résumé et une question hors texte." },
          { q: "Quel titre de partie est le meilleur ?", choix: ["« I. Une nature personnifiée, berceau protecteur du soldat »", "« I. Les figures de style : métaphores et personnifications »", "« I. Première strophe : la description du vallon (v. 1-4) »"], bon: 0, expl: "Un titre annonce une idée d'interprétation, pas un outil ni un découpage." },
          { q: "Dans un plan progressif, tes parties :", choix: ["suivent les mouvements du texte, chacune avec un titre qui en dit l'enjeu", "commentent le texte ligne après ligne, sans rien laisser de côté", "regroupent les procédés par famille : lexique, grammaire, figures"], bon: 0, expl: "Progressif ne veut pas dire linéaire : tu regroupes et tu organises à l'intérieur de chaque mouvement." }
        ] }
    ]
  },
  {
    id: "rediger", titre: "Rédiger", resume: "L'introduction en entonnoir, le paragraphe A.C.E., les transitions, la conclusion",
    etapes: [
      { t: "lecon", titre: "Les trois temps de la copie",
        texte: `<h3>1. L'introduction : l'entonnoir</h3>
<ol><li><strong>Amorce</strong> : le contexte (siècle, mouvement littéraire, thème).</li>
<li><strong>Présentation du texte</strong> : auteur, titre, date, situation du passage, résumé très bref.</li>
<li><strong>Problématique</strong> : ta question centrale.</li>
<li><strong>Annonce du plan</strong> : « Nous verrons d'abord…, puis nous analyserons… »</li></ol>
<h3>2. Le développement</h3>
<p><strong>Mise en page</strong> : saute une ligne après l'introduction et entre les grandes parties ; fais un alinéa à chaque sous-partie. Les titres n'apparaissent pas : ils sont rédigés sous forme de phrases.</p>
<aside class="cle"><p><strong>Le paragraphe A.C.E.</strong></p>
<ul><li><strong>A</strong>ffirmer : donne l'idée de ta sous-partie.</li>
<li><strong>C</strong>iter : intègre une citation courte, entre guillemets.</li>
<li><strong>E</strong>xpliquer : analyse le procédé présent dans la citation et l'effet produit.</li></ul>
<p>On répète « citer, expliquer » deux ou trois fois par paragraphe, puis on conclut d'une phrase.</p></aside>
<p><strong>Transition</strong> : à la fin de chaque grande partie, une phrase fait le bilan et annonce la suivante.</p>
<h3>3. La conclusion</h3>
<ul><li><strong>Synthèse</strong> : réponds clairement à la problématique en reprenant tes axes, sans tout répéter.</li>
<li><strong>Ouverture</strong> : un autre texte du même auteur, une œuvre sur le même thème, un autre art (peinture, cinéma).</li></ul>
<h3>Insérer une citation</h3>
<ul><li>Courte, exacte, entre guillemets, avec la référence du vers ou de la ligne.</li>
<li>Intégrée à ta phrase : <em>Le soldat est « pâle dans son lit vert » (v. 8).</em></li>
<li>Jamais seule : toute citation est suivie d'une analyse.</li></ul>` },
      { t: "ordre", titre: "L'introduction dans l'ordre", q: "Remets les éléments de l'introduction dans l'ordre.",
        lignes: ["Amorce : le contexte historique et littéraire", "Présentation de l'auteur et de l'œuvre", "Situation et bref résumé du passage", "Problématique", "Annonce du plan"],
        expl: "Du plus large au plus précis : c'est le principe de l'entonnoir." },
      { t: "quiz", titre: "Repérer A, C et E",
        intro: "<p>Voici un paragraphe. Les questions portent sur ses phrases.</p><blockquote class=\"doc\" style=\"font-family:var(--texte);font-size:1rem\">(1) Rimbaud installe d'abord un cadre naturel accueillant. (2) Le vallon est un « trou de verdure où chante une rivière » (v. 1). (3) La personnification de la rivière, qui « chante », donne au lieu une gaieté presque humaine, et le nom « verdure » ouvre le champ lexical d'une nature fraîche et vivante. (4) Dès le premier vers, le lecteur est donc invité à voir ce val comme un refuge.</blockquote>",
        questions: [
          { q: "Quel est le rôle de la phrase (1) ?", choix: ["Affirmer l'idée du paragraphe", "Citer le texte pour prouver", "Expliquer l'effet d'un procédé"], bon: 0, fixe: true, expl: "Elle annonce ce que le paragraphe va prouver." },
          { q: "Quel est le rôle de la phrase (3) ?", choix: ["Affirmer l'idée du paragraphe", "Citer le texte pour prouver", "Expliquer : nommer les procédés et dire leur effet"], bon: 2, fixe: true, expl: "Personnification, champ lexical : les procédés sont nommés et interprétés." },
          { q: "À quoi sert la phrase (4) ?", choix: ["Elle conclut le paragraphe en revenant à l'idée", "Elle ajoute une nouvelle citation à commenter", "Elle annonce le thème de la partie suivante"], bon: 0, expl: "Une phrase de bilan ferme le paragraphe et prépare le suivant." },
          { q: "Quelle citation est correctement insérée ?", choix: ["Le soldat est « pâle dans son lit vert » (v. 8), ce qui suggère déjà un malade.", "Le soldat est pâle dans son lit vert.", "« Pâle dans son lit vert où la lumière pleut. » Cette citation montre que le soldat est pâle."], bon: 0,
            expl: "La citation est courte, entre guillemets, référencée, fondue dans la phrase et aussitôt commentée." }
        ] }
    ]
  },
  {
    id: "atelier-dormeur", titre: "Atelier 1 : « Le Dormeur du val »", resume: "Un commentaire construit de bout en bout sur un sonnet de Rimbaud",
    etapes: [
      { t: "lecon", titre: "Phase 1 : lire",
        texte: `<p>Prends une feuille de brouillon : cet atelier te fait parcourir toutes les phases du commentaire. Commence par lire le poème deux fois, dont une à voix haute.</p>` + DORMEUR +
          `<p class="muet">Vocabulaire : <em>val</em>, petite vallée ; <em>haillons</em>, vêtements en lambeaux ; <em>la nue</em>, le ciel, les nuages ; <em>glaïeuls</em>, fleurs des lieux humides.</p>
<h3>Le paratexte</h3>
<p>Rimbaud a seize ans. Il écrit ce sonnet en octobre 1870, en pleine guerre franco-prussienne : la France vient d'être battue à Sedan, à quelques kilomètres de chez lui. Le poème appartient au recueil appelé Cahiers de Douai.</p>` },
      { t: "quiz", titre: "Vérifier sa compréhension",
        questions: [
          { q: "Que décrit le poème, littéralement ?", choix: ["Un jeune soldat allongé dans un vallon ensoleillé", "Une bataille sanglante dans une vallée de montagne", "Un enfant malade qui se repose dans son lit"], bon: 0, expl: "L'enfant malade n'est qu'une comparaison (v. 10)." },
          { q: "À quel moment le lecteur comprend-il avec certitude que le soldat est mort ?", choix: ["Au dernier vers", "Dès le vers 5", "Dès le titre"], bon: 0, expl: "« Il a deux trous rouges au côté droit » : c'est la chute du sonnet. Jamais le mot « mort » n'est écrit." },
          { q: "Quel verbe est répété trois fois à propos du soldat ?", choix: ["dort", "luit", "chante"], bon: 0, expl: "Vers 7, 9 et 13 : une insistance qui finit par devenir suspecte." },
          { q: "Le texte « bouge »-t-il ?", choix: ["Oui : il passe d'un tableau paisible à une révélation tragique", "Non : il décrit le même tableau paisible du début à la fin"], bon: 0, expl: "Un plan progressif sera donc possible. On peut aussi organiser le commentaire autour de l'opposition entre l'apparence et la réalité." }
        ] },
      { t: "ouvert", titre: "Phase 2 : le brouillon",
        consigne: "<p>Relis le poème (il est dans l'étape 1, que tu peux rouvrir grâce aux pastilles). Relève <strong>au moins six observations</strong> en suivant le modèle : <em>citation (vers) → procédé → effet</em>.</p><p>Cherche dans trois directions : la nature, le soldat, les indices de la mort.</p>",
        aide: "<p>Regarde notamment : les verbes dont la nature est sujet ; les couleurs ; les rejets en début de vers ; les mots « trou », « pâle », « malade », « froid » ; la négation du vers 12 ; l'apostrophe du vers 11.</p>",
        corrige: `<div class="table"><table><tr><th>Citation</th><th>Procédé (comment ?)</th><th>Effet (pourquoi ?)</th></tr>
<tr><td>« chante une rivière », « la montagne fière » (v. 1, 3)</td><td>Personnifications</td><td>Une nature vivante, joyeuse, presque humaine.</td></tr>
<tr><td>« haillons / D'argent », « mousse de rayons », « la lumière pleut » (v. 2-4, 8)</td><td>Métaphores mêlant l'eau et la lumière ; rejets de « D'argent » et de « Luit »</td><td>Un lieu ruisselant de clarté : la lumière est mise en relief en tête de vers.</td></tr>
<tr><td>« verdure », « bleu », « vert », « argent »</td><td>Champ lexical des couleurs</td><td>Un véritable tableau, aux teintes fraîches, que le rouge final viendra déchirer.</td></tr>
<tr><td>« Dort » (v. 7), « il dort » (v. 9, 13), « il fait un somme » (v. 10)</td><td>Répétition ; rejet du verbe au vers 7 ; euphémisme</td><td>Le sommeil est affirmé avec trop d'insistance : il masque la mort.</td></tr>
<tr><td>« bouche ouverte », « pâle », « enfant malade », « il a froid »</td><td>Indices disséminés, comparaison au conditionnel</td><td>Chaque détail peut se lire deux fois : innocemment, puis comme signe de mort.</td></tr>
<tr><td>« Nature, berce-le chaudement » (v. 11)</td><td>Apostrophe, impératif de prière, personnification maternelle</td><td>Émotion du poète ; le soldat redevient un enfant.</td></tr>
<tr><td>« Les parfums ne font pas frissonner sa narine » (v. 12)</td><td>Négation totale</td><td>Le corps ne réagit plus : l'indice est presque décisif.</td></tr>
<tr><td>« Tranquille. Il a deux trous rouges au côté droit. » (v. 14)</td><td>Rejet, phrase brève et factuelle, couleur rouge, reprise du mot « trou » du vers 1</td><td>Chute brutale : le berceau de verdure était une tombe. La guerre est condamnée sans un mot de commentaire.</td></tr></table></div>`,
        criteres: ["J'ai relevé au moins six citations exactes, avec le numéro du vers", "J'ai nommé un procédé pour chacune", "J'ai rempli la colonne « effet » pour chacune", "J'ai repéré au moins un rejet", "J'ai vu que certains détails prennent un double sens à la relecture", "J'ai rapproché le « trou » du vers 1 et les « trous » du vers 14"] },
      { t: "tri", titre: "Phase 3 : construire le plan", q: "Dans quel axe ranger cette idée ?",
        intro: "<p>On retient la problématique : <strong>comment Rimbaud fait-il d'un tableau de nature apaisé une dénonciation de la guerre ?</strong> Et un plan en trois axes. Range chaque idée dans le bon axe.</p>",
        categories: ["I. Un tableau de nature idyllique", "II. Un dormeur de plus en plus inquiétant", "III. Une chute qui dénonce la guerre"],
        items: [
          { txt: "La rivière qui « chante », la montagne « fière » : une nature personnifiée et joyeuse", cat: "I. Un tableau de nature idyllique" },
          { txt: "Le jeu des couleurs et de la lumière : « haillons d'argent », « mousse de rayons »", cat: "I. Un tableau de nature idyllique" },
          { txt: "La répétition insistante du verbe « dormir »", cat: "II. Un dormeur de plus en plus inquiétant" },
          { txt: "Les détails à double sens : « pâle », « bouche ouverte », « enfant malade »", cat: "II. Un dormeur de plus en plus inquiétant" },
          { txt: "L'opposition entre « chaudement » et « il a froid »", cat: "II. Un dormeur de plus en plus inquiétant" },
          { txt: "La négation « ne font pas frissonner sa narine » : un corps sans réaction", cat: "II. Un dormeur de plus en plus inquiétant" },
          { txt: "Le dernier vers, bref et factuel, et le rouge qui tranche sur le vert", cat: "III. Une chute qui dénonce la guerre" },
          { txt: "L'écho entre le « trou de verdure » et les « deux trous rouges » : le poème se relit entièrement", cat: "III. Une chute qui dénonce la guerre" },
          { txt: "La jeunesse du soldat, comparé à un enfant : la guerre tue des innocents", cat: "III. Une chute qui dénonce la guerre" }
        ] },
      { t: "ouvert", titre: "Phase 4 : rédiger l'introduction",
        consigne: "<p>Rédige l'introduction du commentaire (huit à dix lignes) : amorce, présentation du texte, problématique, annonce du plan en trois axes.</p>",
        aide: "<p>Rappels : octobre 1870, guerre franco-prussienne, Rimbaud a seize ans, sonnet des Cahiers de Douai. Les trois axes : le tableau idyllique ; le dormeur inquiétant ; la chute qui dénonce.</p>",
        corrige: "<p>En 1870, la guerre franco-prussienne ravage le nord-est de la France. Arthur Rimbaud, adolescent de seize ans en fugue loin de Charleville, compose alors les poèmes que l'on réunira sous le titre de <u>Cahiers de Douai</u>. « Le Dormeur du val », sonnet daté d'octobre 1870, décrit un jeune soldat étendu dans un vallon baigné de lumière ; le lecteur ne découvre qu'au dernier vers que ce dormeur est un mort. <strong>Comment Rimbaud fait-il d'un tableau de nature apaisé une dénonciation de la guerre ?</strong> Nous étudierons d'abord la peinture d'une nature idyllique, puis le portrait de plus en plus inquiétant du dormeur, avant de montrer que la chute du sonnet transforme le poème en réquisitoire silencieux.</p>",
        criteres: ["Mon amorce situe le contexte historique (la guerre de 1870)", "J'ai présenté l'auteur, le recueil, le titre du poème et sa forme", "J'ai résumé le texte en une phrase, sans le raconter en détail", "Ma problématique est une question qui lie l'écriture et la visée du poème", "J'ai annoncé clairement les axes de mon plan"] },
      { t: "ouvert", titre: "Phase 4 : rédiger un paragraphe",
        consigne: "<p>Rédige la sous-partie qui montre que <strong>le portrait du soldat multiplie les indices inquiétants</strong> (axe II). Suis la méthode A.C.E. : une phrase qui affirme, puis deux ou trois citations expliquées, puis une phrase de bilan.</p>",
        aide: "<p>Citations possibles : « Pâle dans son lit vert » (v. 8) ; « Souriant comme / Sourirait un enfant malade » (v. 9-10) ; « il a froid » (v. 11) ; « Les parfums ne font pas frissonner sa narine » (v. 12).</p>",
        corrige: "<p>Pourtant, à mesure que le regard se rapproche du soldat, des indices troublants s'accumulent. Dès le second quatrain, il apparaît « pâle dans son lit vert » (v. 8) : l'adjectif, placé en tête de vers, contraste avec les couleurs vives du décor, et la métaphore du « lit » peut désigner aussi bien le repos que le lit de mort. Le premier tercet le montre « souriant comme / Sourirait un enfant malade » (v. 9-10) : la comparaison, mise en valeur par le contre-rejet, introduit l'idée de maladie, tandis que le conditionnel rend ce sourire irréel. La prière adressée à la Nature se termine sur un constat sec, « il a froid » (v. 11), qui contredit l'adverbe « chaudement » et le soleil omniprésent. Enfin, la négation « ne font pas frissonner sa narine » (v. 12) décrit un corps devenu insensible. Chaque détail, pris seul, reste compatible avec le sommeil ; leur accumulation prépare le lecteur, presque malgré lui, à la révélation finale.</p>",
        criteres: ["Ma première phrase annonce l'idée du paragraphe", "J'ai intégré au moins deux citations courtes, entre guillemets, avec le numéro du vers", "Chaque citation est suivie du nom d'un procédé", "J'ai expliqué l'effet de chaque procédé", "J'ai terminé par une phrase de bilan", "Je n'ai pas raconté le poème"] },
      { t: "ouvert", titre: "Phase 4 : rédiger la conclusion",
        consigne: "<p>Rédige la conclusion (cinq à six lignes) : une synthèse qui répond à la problématique, puis une ouverture.</p>",
        aide: "<p>Pour l'ouverture, pense à un autre poème de Rimbaud sur la guerre (« Le Mal »), ou au chapitre 3 de Candide de Voltaire.</p>",
        corrige: "<p>« Le Dormeur du val » repose ainsi sur un piège de lecture : Rimbaud peint d'abord une nature lumineuse et maternelle, y installe un soldat dont le sommeil devient peu à peu suspect, puis fait éclater la vérité dans un dernier vers d'une sécheresse terrible. C'est parce que le poème ne proteste jamais, et laisse le lecteur découvrir seul le cadavre, que la dénonciation de la guerre est si forte. On retrouve cette indignation, exprimée cette fois ouvertement, dans « Le Mal », autre sonnet des <u>Cahiers de Douai</u>, où Rimbaud s'en prend aux rois et au Dieu indifférent qui laissent mourir les soldats.</p>",
        criteres: ["J'ai répondu clairement à la problématique", "J'ai repris les étapes de mon plan sans recopier l'annonce de l'introduction", "Je n'ai pas ajouté d'analyse nouvelle", "J'ai proposé une ouverture précise (une œuvre nommée), reliée au texte"] }
    ]
  },
  {
    id: "atelier-candide", titre: "Atelier 2 : Voltaire, Candide", resume: "Un texte en prose et un registre à ne pas manquer : l'ironie",
    etapes: [
      { t: "lecon", titre: "Phase 1 : lire",
        texte: `<p>Candide, jeune homme naïf, a appris de son maître Pangloss que « tout est au mieux dans le meilleur des mondes ». Chassé du château où il vivait, il est enrôlé de force dans l'armée bulgare. Voici le début du chapitre 3.</p>` + CANDIDE +
          `<p class="muet">Vocabulaire : <em>leste</em>, élégant, agile ; <em>fifre</em>, petite flûte militaire ; <em>mousqueterie</em>, tirs de fusils ; <em>raison suffisante</em>, expression de la philosophie de Leibniz, que Voltaire parodie.</p>
<h3>Le paratexte</h3>
<p>Candide (1759) est un conte philosophique des Lumières. Voltaire y combat l'optimisme philosophique et toutes les formes de violence : on doit s'attendre à de l'ironie.</p>` },
      { t: "quiz", titre: "Ne pas faire de contresens",
        questions: [
          { q: "Voltaire admire-t-il le spectacle des deux armées ?", choix: ["Non : l'éloge est ironique, il pense le contraire de ce qu'il écrit", "Oui : il trouve le spectacle des armées beau et bien ordonné"], bon: 0, expl: "C'est une antiphrase. La suite, avec ses milliers de morts, le prouve." },
          { q: "Quel mot fait dérailler l'énumération des instruments de musique ?", doc: "« Les trompettes, les fifres, les hautbois, les tambours, les canons, formaient une harmonie… »", choix: ["les canons", "les hautbois", "les fifres"], bon: 0, expl: "Le dernier terme n'est pas un instrument : l'« harmonie » est celle de la tuerie." },
          { q: "Que désigne la périphrase « coquins qui en infectaient la surface » ?", choix: ["Les soldats tués, présentés comme une vermine dont on débarrasse le monde", "Les officiers, accusés d'avoir mal préparé la bataille et perdu leurs hommes", "Les philosophes, qui justifient la guerre au nom du meilleur des mondes"], bon: 0, expl: "Le narrateur fait semblant d'adopter le point de vue de ceux qui justifient la guerre." },
          { q: "Quelle figure dans « cette boucherie héroïque » ?", choix: ["Un oxymore", "Une comparaison", "Une litote"], bon: 0, expl: "Le nom dit l'horreur, l'adjectif reprend le langage officiel de la gloire : les deux mots se détruisent l'un l'autre." },
          { q: "Que fait Candide pendant la bataille ?", choix: ["Il tremble et se cache", "Il combat héroïquement", "Il soigne les blessés"], bon: 0, expl: "Le héros du conte n'a rien d'un héros de guerre : « il tremblait comme un philosophe »." }
        ] },
      { t: "ouvert", titre: "Phase 2 : le brouillon",
        consigne: "<p>Relève <strong>cinq procédés</strong> par lesquels Voltaire dénonce la guerre en feignant de l'admirer. Pour chacun : citation → procédé → effet.</p>",
        aide: "<p>Pistes : les adjectifs de la première phrase ; l'énumération des instruments ; la comparaison avec l'enfer ; les chiffres ; le vocabulaire philosophique (« meilleur des mondes », « raison suffisante ») ; « boucherie héroïque ».</p>",
        corrige: `<div class="table"><table><tr><th>Citation</th><th>Procédé</th><th>Effet</th></tr>
<tr><td>« si beau, si leste, si brillant, si bien ordonné »</td><td>Accumulation d'adjectifs mélioratifs, anaphore de « si », antiphrase</td><td>La guerre est présentée comme une parade : l'éloge excessif signale l'ironie.</td></tr>
<tr><td>« les trompettes, les fifres, les hautbois, les tambours, les canons »</td><td>Énumération dont le dernier terme crée une rupture</td><td>Le canon glissé parmi les instruments révèle ce que cache la musique militaire.</td></tr>
<tr><td>« une harmonie telle qu'il n'y en eut jamais en enfer »</td><td>Subordonnée de conséquence, hyperbole, alliance de mots contraires (harmonie / enfer)</td><td>Le compliment se retourne : ce concert est infernal.</td></tr>
<tr><td>« à peu près six mille hommes », « environ neuf à dix mille », « quelques milliers », « une trentaine de mille âmes »</td><td>Chiffres approximatifs, ton de comptable</td><td>Les morts sont comptés en gros, avec indifférence : la vie humaine ne pèse rien.</td></tr>
<tr><td>« ôta du meilleur des mondes », « la raison suffisante de la mort »</td><td>Parodie du vocabulaire philosophique, euphémisme (« ôta »)</td><td>La philosophie optimiste est ridiculisée : elle prétend justifier un massacre.</td></tr>
<tr><td>« cette boucherie héroïque »</td><td>Oxymore</td><td>Le masque tombe : l'héroïsme n'est qu'un mot posé sur une tuerie.</td></tr></table></div>`,
        criteres: ["J'ai relevé au moins cinq citations exactes", "J'ai identifié l'ironie (antiphrase) dès la première phrase", "J'ai nommé un procédé pour chaque citation", "J'ai expliqué l'effet de chaque procédé", "J'ai repéré la parodie du langage philosophique"] },
      { t: "quiz", titre: "Phase 3 : choisir problématique et plan",
        questions: [
          { q: "Quelle problématique retenir ?", choix: ["« Comment Voltaire, par un éloge ironique de la bataille, dénonce-t-il la guerre et la philosophie qui la justifie ? »", "« Comment la bataille se déroule-t-elle, étape par étape, depuis les canons jusqu'à la fuite de Candide ? »", "« Voltaire a-t-il raison de critiquer la guerre, et la guerre peut-elle être parfois justifiée ? »"], bon: 0,
            expl: "La première lie le choix d'écriture (l'éloge ironique) et la double cible du texte." },
          { q: "Quel plan convient le mieux ?", choix: ["I. Un spectacle en apparence admirable ; II. Une ironie qui dévoile l'horreur ; III. Une double cible : la guerre et l'optimisme", "I. Les adjectifs mélioratifs ; II. Les chiffres et les nombres ; III. Les figures de style : antiphrase, oxymore, hyperbole", "I. Le résumé de la bataille ; II. Le comportement de Candide ; III. Mon avis personnel sur la guerre et ses horreurs"], bon: 0,
            expl: "Chaque axe est une idée d'interprétation, et l'ensemble progresse de l'apparence vers la visée." },
          { q: "Dans quel axe placer la remarque sur « la raison suffisante de la mort » ?", choix: ["Axe III : la philosophie optimiste est prise pour cible", "Axe I : le spectacle de la guerre, en apparence admirable", "Axe II : l'ironie qui dévoile peu à peu l'horreur du massacre"], bon: 0, expl: "L'expression parodie Leibniz : c'est la satire de l'optimisme." }
        ] },
      { t: "ouvert", titre: "Phase 4 : rédiger un paragraphe",
        consigne: "<p>Rédige la sous-partie qui montre que <strong>la bataille est d'abord présentée comme un spectacle admirable</strong> (axe I), en laissant déjà percer l'ironie. Méthode A.C.E., huit lignes environ.</p>",
        aide: "<p>Appuie-toi sur la première phrase (adjectifs, « si ») et sur l'énumération des instruments.</p>",
        corrige: "<p>Voltaire commence par présenter la bataille comme un spectacle fait pour le plaisir des yeux et des oreilles. La première phrase accumule quatre adjectifs mélioratifs, « si beau, si leste, si brillant, si bien ordonné », que l'anaphore de l'adverbe d'intensité « si » enchaîne sur un rythme allègre : les armées sont décrites comme une troupe à la parade, jamais comme des hommes qui vont mourir. La deuxième phrase prolonge l'illusion par le lexique de la musique : « les trompettes, les fifres, les hautbois, les tambours » composent un orchestre. Mais l'énumération se termine sur « les canons », et l'« harmonie » obtenue est telle « qu'il n'y en eut jamais en enfer » : l'hyperbole fait basculer le concert dans le vacarme infernal. L'admiration affichée par le narrateur est donc trop appuyée pour être sincère, et prépare le lecteur à entendre le reste du passage comme une antiphrase.</p>",
        criteres: ["Ma première phrase annonce l'idée du paragraphe", "J'ai cité la première phrase du texte et nommé l'accumulation ou l'anaphore", "J'ai commenté l'énumération des instruments et la place des « canons »", "J'ai montré que l'éloge est ironique", "J'ai terminé par une phrase de bilan"] }
    ]
  }
  ]
});
