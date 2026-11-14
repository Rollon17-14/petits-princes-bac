/* Rubrique 7 : l'oral (déroulement, explication linéaire, entretien). */
SITE.push({
  id: "oral", court: "Oral", titre: "L'oral",
  sous: "Le déroulement de l'épreuve, l'explication linéaire en quatre étapes, l'entretien.",
  intro: "Trente minutes de préparation, vingt minutes de passage. Savoir exactement ce qui t'attend, c'est déjà gagner en calme.",
  modules: [
  {
    id: "epreuve", titre: "Le déroulement de l'épreuve", resume: "Le temps, les points, les documents à apporter, l'attitude",
    etapes: [
      { t: "lecon", titre: "Cinquante minutes, minute par minute",
        texte: `<h3>La préparation : 30 minutes</h3>
<p>L'examinateur choisit un texte de ton descriptif et te donne la question de grammaire. Tu prépares au brouillon, sans autre document que tes textes vierges.</p>
<div class="table"><table><tr><th>Temps conseillé</th><th>Tâche</th></tr>
<tr><td>20 à 22 min</td><td>L'explication linéaire du texte</td></tr>
<tr><td>3 à 5 min</td><td>La question de grammaire</td></tr>
<tr><td>5 min au plus</td><td>Le plan de ta présentation de l'œuvre choisie</td></tr></table></div>
<h3>Le passage : 20 minutes</h3>
<div class="table"><table><tr><th>Partie</th><th>Durée</th><th>Points</th></tr>
<tr><td>1. Lecture à voix haute du texte</td><td>2 min</td><td>2</td></tr>
<tr><td>2. Explication linéaire</td><td>8 min</td><td>8</td></tr>
<tr><td>3. Question de grammaire</td><td>2 min</td><td>2</td></tr>
<tr><td>4. Présentation de l'œuvre choisie et entretien</td><td>8 min</td><td>8</td></tr></table></div>
<h3>Le jour J : ce qu'il faut apporter</h3>
<ul><li>Ta convocation et ta pièce d'identité.</li>
<li>Le descriptif des lectures, signé par ton professeur et le chef d'établissement.</li>
<li>Les textes étudiés, en double exemplaire, <strong>vierges</strong> : aucun surlignage, aucune note.</li>
<li>L'œuvre choisie pour l'entretien, en version papier.</li>
<li>Une montre non connectée, des stylos, des surligneurs pour le brouillon, une bouteille d'eau.</li></ul>
<h3>L'attitude compte</h3>
<ul><li><strong>Politesse</strong> : « Bonjour » en entrant, on attend d'être invité à s'asseoir, « Merci, au revoir » en sortant.</li>
<li><strong>Regard</strong> : lève les yeux de tes notes et regarde l'examinateur.</li>
<li><strong>Expression</strong> : vouvoiement, débit posé, pas de tics de langage (« du coup », « genre », « en fait »).</li>
<li><strong>Écoute</strong> : laisse l'examinateur finir sa question. Si tu ne comprends pas, demande poliment de reformuler. Si tu ne sais pas, ne bluffe pas : rattache-toi à ce que tu sais. Si l'on te contredit, ne te braque pas : c'est une discussion.</li></ul>
<aside class="cle"><p>L'examinateur n'est pas là pour te piéger, mais pour vérifier ce que tu as compris.</p></aside>` },
      { t: "quiz", titre: "Es-tu au point sur l'épreuve ?",
        questions: [
          { q: "Combien de temps dure l'explication linéaire proprement dite ?", choix: ["Environ 8 minutes", "Environ 2 minutes", "Environ 20 minutes"], bon: 0, expl: "Lecture 2 min, explication 8 min, grammaire 2 min : 12 minutes sur le texte, puis 8 minutes d'entretien." },
          { q: "Combien de points pour la lecture à voix haute ?", choix: ["2 points", "Aucun", "8 points"], bon: 0, expl: "Deux points faciles à gagner : une lecture fluide, audible, expressive, qui respecte la ponctuation et les vers." },
          { q: "Dans quel état doivent être les textes que tu apportes ?", choix: ["Vierges, sans aucune annotation", "Annotés avec tes analyses au crayon", "Surlignés proprement, sans notes écrites"], bon: 0, expl: "Un texte annoté peut être refusé." },
          { q: "L'examinateur te pose une question que tu ne comprends pas. Que fais-tu ?", choix: ["Je lui demande poliment de la reformuler", "Je réponds au hasard pour ne pas perdre de temps", "Je reste silencieux en attendant la question suivante"], bon: 0, expl: "Demander une reformulation est une marque de sérieux, pas de faiblesse." },
          { q: "Pendant l'entretien, l'examinateur n'est pas d'accord avec ton interprétation. Que fais-tu ?", choix: ["J'écoute, puis j'accepte la remarque ou j'argumente calmement", "Je change aussitôt d'avis pour aller dans son sens, sans discuter", "Je répète mon interprétation avec les mêmes mots pour le convaincre"], bon: 0, expl: "L'entretien évalue ta capacité à dialoguer." }
        ] }
    ]
  },
  {
    id: "lineaire", titre: "L'explication linéaire", resume: "Une méthode en quatre étapes, valable pour tout texte",
    etapes: [
      { t: "lecon", titre: "Le principe et les deux premières étapes",
        texte: `<p>Expliquer un texte linéairement, c'est le suivre <strong>dans l'ordre où il se déroule</strong>, phrase après phrase ou vers après vers, pour montrer comment sa forme construit son sens. Ce n'est ni un résumé ni une paraphrase.</p>
<div class="table"><table><tr><th></th><th>Commentaire (écrit)</th><th>Explication linéaire (oral)</th></tr>
<tr><td>Plan</td><td>Choisi par l'élève, par axes</td><td>Suit l'ordre du texte : les mouvements s'imposent à toi</td></tr>
<tr><td>Ce qu'on prouve</td><td>Une lecture organisée du texte</td><td>Comment le texte se construit, moment par moment</td></tr></table></div>
<aside class="cle"><p><strong>Les quatre étapes</strong> : 1. Je m'approprie le texte. 2. Je dégage ses mouvements. 3. Je construis une problématique. 4. Je la valide par les procédés littéraires.</p></aside>
<h3>Étape 1 : je m'approprie le texte</h3>
<p>D'où vient l'extrait ? Quel genre, quel mouvement, quelle époque ? Puis passe la grille en revue :</p>
<ul><li><strong>Énonciation</strong> : qui parle, à qui, où, quand ?</li>
<li><strong>Registre</strong> : que veut faire ressentir le texte ?</li>
<li><strong>Temps et modes</strong> dominants.</li>
<li><strong>Phrases et rythme</strong> : vitesse, tension, respiration.</li>
<li><strong>Champs lexicaux</strong> : les thèmes réellement à l'œuvre.</li>
<li><strong>Figures et connecteurs</strong> : les effets, la progression.</li></ul>
<h3>Étape 2 : je dégage les mouvements</h3>
<p>Un mouvement est une étape interne du texte : un moment où quelque chose bascule, s'accélère, se retourne. Un texte en compte deux à quatre. Ce n'est pas forcément un paragraphe ou une strophe.</p>
<div class="table"><table><tr><th>Signal</th><th>Ce qu'il faut chercher</th></tr>
<tr><td>Temporel</td><td>Connecteur (alors, puis), changement de temps verbal, accélération</td></tr>
<tr><td>Spatial</td><td>Déplacement, nouveau lieu, franchissement d'un seuil</td></tr>
<tr><td>Énonciatif</td><td>Nouveau personnage qui parle, dialogue qui s'ouvre ou se ferme</td></tr>
<tr><td>Tonal</td><td>Changement de registre</td></tr>
<tr><td>Argumentatif</td><td>Connecteur logique fort (mais, or, c'est pourquoi), objection</td></tr>
<tr><td>Dramatique</td><td>Coup de théâtre, révélation, retournement</td></tr></table></div>
<p>Donne à chaque mouvement des limites précises (lignes ou vers) et un <strong>titre qui dit à la fois ce qui se passe et quel en est l'enjeu</strong>.</p>` },
      { t: "lecon", titre: "La problématique, la preuve, la présentation",
        texte: `<h3>Étape 3 : je construis une problématique</h3>
<p>C'est le fil directeur : ce qui fait que ce texte précis est singulier. Elle naît du croisement de trois éléments : les <strong>titres de tes mouvements</strong>, le <strong>genre</strong> du texte et ce qu'il en fait, le <strong>parcours associé</strong> à l'œuvre.</p>
<p>Trois pièges : la question trop générale (« En quoi ce texte est-il intéressant ? »), le résumé déguisé (« Comment le personnage réagit-il ? »), la question coupée du parcours.</p>
<h3>Étape 4 : je valide par les procédés</h3>
<p>Pour chaque remarque : <strong>je cite → j'identifie le procédé → j'analyse → je relie à ma problématique</strong>.</p>
<ul><li>Donne toujours la référence (ligne ou vers) : l'examinateur doit pouvoir te suivre.</li>
<li>Ne commente pas chaque mot : choisis ce qui sert ta démonstration.</li>
<li>Entre deux mouvements, fais un court bilan : c'est ce qui rend l'explication audible.</li></ul>
<h3>Ta prise de parole</h3>
<div class="table"><table><tr><th>Moment</th><th>Contenu</th><th>Durée</th></tr>
<tr><td>Introduction</td><td>Œuvre et auteur, situation du passage, <strong>lecture expressive</strong>, problématique, annonce des mouvements</td><td>1 min, plus 2 min de lecture</td></tr>
<tr><td>Développement</td><td>Explication mouvement par mouvement, avec bilans partiels</td><td>6 à 7 min</td></tr>
<tr><td>Conclusion</td><td>Bilan en réponse à la problématique, puis ouverture</td><td>1 min au plus</td></tr></table></div>
<aside class="astuce"><p><strong>La lecture</strong> : ne cours pas. Respecte la ponctuation, les liaisons, le compte des syllabes en poésie (voir la rubrique <a href="#versification">Versification</a>), et change de ton quand le texte en change.</p></aside>` },
      { t: "ordre", titre: "L'oral dans l'ordre", q: "Remets dans l'ordre les moments de la première partie de l'oral.",
        lignes: ["Présenter l'œuvre et situer le passage", "Lire le texte à voix haute", "Annoncer la problématique et les mouvements", "Expliquer le premier mouvement", "Faire un bilan, puis expliquer le mouvement suivant", "Conclure : réponse à la problématique et ouverture", "Répondre à la question de grammaire"],
        expl: "La question de grammaire vient toujours après la conclusion de l'explication." },
      { t: "quiz", titre: "Les réflexes de l'explication linéaire",
        questions: [
          { q: "Qu'est-ce qu'un mouvement ?", choix: ["Une étape du texte, délimitée par une rupture visible, et qui a un enjeu", "Un paragraphe du texte, tel qu'il apparaît sur la page avec son alinéa", "Un thème choisi librement par l'élève, quelle que soit sa place dans le texte"], bon: 0, expl: "Il peut occuper une partie d'un paragraphe ou en traverser plusieurs." },
          { q: "Dans « Le Dormeur du val », quel signal justifie un nouveau mouvement au dernier vers ?", choix: ["Un signal dramatique : la révélation de la mort", "Un signal spatial : un changement de lieu", "Un signal énonciatif : un nouveau personnage parle"], bon: 0, expl: "La chute retourne le sens de tout le poème." },
          { q: "Quel titre de mouvement est le meilleur ?", choix: ["« Vers 1 à 4 : un vallon lumineux, écrin trompeur »", "« Vers 1 à 4 : la première strophe, un quatrain »", "« Vers 1 à 4 : description de la nature et du val »"], bon: 0, expl: "Le bon titre dit ce qui se passe et quel en est l'enjeu." },
          { q: "Quelle problématique est la meilleure pour une explication de « Ma Bohème » ?", choix: ["« Comment Rimbaud fait-il du récit d'une fugue le portrait amusé d'un poète en train de naître ? »", "« Que fait Rimbaud pendant sa fugue, et où va-t-il, d'après les quatre strophes du poème ? »", "« En quoi ce poème de Rimbaud est-il intéressant, et pourquoi mérite-t-il d'être étudié ? »"], bon: 0, expl: "Les deux autres sont un résumé déguisé et une question trop générale." },
          { q: "Que faire entre deux mouvements ?", choix: ["Un court bilan de ce qui vient d'être montré", "Une relecture du passage suivant à voix haute", "Rien : on enchaîne directement sur la suite"], bon: 0, expl: "Le bilan partiel aide l'examinateur à suivre ton fil." },
          { q: "Tu relèves une anaphore mais tu ne sais pas quoi en dire. Que fais-tu ?", choix: ["Je ne la mentionne pas, ou je cherche d'abord son effet", "Je la cite quand même pour montrer que je l'ai vue", "J'en invente plusieurs autres"], bon: 0, expl: "Un procédé sans interprétation n'apporte rien. Mieux vaut deux procédés bien expliqués que cinq simplement cités." }
        ] }
    ]
  },
  {
    id: "entretien", titre: "L'entretien sur l'œuvre choisie", resume: "Présenter son œuvre en trois minutes et dialoguer",
    etapes: [
      { t: "lecon", titre: "Présenter, puis échanger",
        texte: `<p>La seconde partie de l'oral dure 8 minutes. Tu présentes l'œuvre que tu as choisie en <strong>2 à 3 minutes</strong> (3 minutes au plus), puis tu échanges avec l'examinateur.</p>
<aside class="piege"><p><strong>Ne raconte pas l'histoire</strong> : l'examinateur la connaît. Ce qu'il veut entendre, c'est ta lecture.</p></aside>
<h3>Le plan de ta présentation</h3>
<ol><li><strong>L'auteur</strong> : quelques éléments rapides.</li>
<li><strong>Le mouvement et le genre</strong> de l'œuvre.</li>
<li><strong>L'œuvre en quelques phrases</strong> : son sujet, pas son résumé détaillé.</li>
<li><strong>Les raisons de ton choix</strong> : c'est la partie la plus importante.</li></ol>
<h3>Cinq angles pour justifier ton choix</h3>
<ul><li><strong>L'émotion</strong> : qu'as-tu ressenti ? Quel passage t'a le plus marqué ?</li>
<li><strong>L'identification</strong> : t'es-tu reconnu dans un personnage, ses choix, ses erreurs ?</li>
<li><strong>Le monde actuel</strong> : en quoi cette œuvre parle-t-elle encore d'aujourd'hui ?</li>
<li><strong>Le style</strong> : qu'as-tu aimé dans l'écriture ?</li>
<li><strong>La réflexion</strong> : l'œuvre a-t-elle changé ton avis sur un sujet ?</li></ul>
<aside class="astuce"><p>Prépare deux ou trois <strong>passages précis</strong> que tu peux citer ou raconter : une opinion appuyée sur un exemple vaut bien plus qu'un « j'ai bien aimé ».</p></aside>` },
      { t: "ouvert", oral: true, chrono: 180, titre: "S'entraîner : trois minutes sur mon œuvre",
        consigne: "<p>Note ci-dessous le plan de ta présentation (quelques mots par partie, pas de phrases rédigées). Puis lance le chrono et présente ton œuvre à voix haute, sans lire tes notes. Enregistre-toi avec ton téléphone si tu peux.</p>",
        corrige: "<p>Il n'y a pas de corrigé unique : réécoute-toi, ou demande à quelqu'un de t'écouter, et vérifie les points ci-dessous. Recommence jusqu'à tenir entre 2 min 30 et 3 minutes sans blanc.</p>",
        criteres: ["J'ai présenté l'auteur, le genre et le mouvement en moins de 45 secondes", "Je n'ai pas raconté toute l'histoire", "J'ai donné au moins deux raisons personnelles de mon choix", "J'ai appuyé chaque raison sur un passage précis de l'œuvre", "J'ai parlé sans lire, en regardant devant moi", "J'ai tenu entre 2 min 30 et 3 minutes"] }
    ]
  }
  ]
});
