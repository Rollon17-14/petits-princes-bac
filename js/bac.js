/* Rubrique 5 : la question de grammaire de l'oral (méthode + sujets chronométrés). */
SITE.push({
  id: "question", court: "Question de grammaire", titre: "La question de grammaire du bac",
  sous: "Deux minutes, deux points : la méthode et des sujets pour s'entraîner à voix haute.",
  intro: "À l'oral, la question de grammaire suit l'explication linéaire. Elle porte sur une phrase ou un court passage du texte. Tous les sujets sont tirés de nos trois lectures linéaires du Chevalier de la charrette. Entraîne-toi comme le jour de l'épreuve : prépare au brouillon, lance le chrono, réponds à voix haute, puis compare avec le corrigé.",
  modules: [
  {
    id: "methode", titre: "La méthode", resume: "Ce qu'on attend de toi, et comment tenir deux minutes",
    etapes: [
      { t: "lecon", titre: "Le cadre de la question",
        texte: `<ul><li>Elle vaut <strong>2 points</strong> et dure environ <strong>2 minutes</strong>.</li>
<li>L'examinateur la donne en même temps que le texte : tu la prépares pendant les 30 minutes. Réserve-lui <strong>3 à 5 minutes</strong>, sur une feuille de brouillon à part.</li>
<li>Elle porte sur un point du programme : <strong>la négation</strong>, <strong>l'interrogation</strong>, <strong>les subordonnées circonstancielles</strong>, <strong>les relatives</strong> et les relations dans la phrase complexe, plus rarement les accords ou les temps.</li></ul>
<aside class="piege"><p><strong>On ne refuse jamais la question.</strong> Si tu n'as pas eu le temps de la préparer, improvise à partir de la méthode : il y a toujours quelque chose à dire.</p></aside>
<h3>Deux types de questions</h3>
<div class="table"><table><tr><th>Type</th><th>Exemple</th><th>Ce que tu fais</th></tr>
<tr><td>Question précise</td><td>« Analysez la négation dans cette phrase. »</td><td>Tu repères la structure de la phrase, puis tu ne traites que le fait demandé.</td></tr>
<tr><td>Question générale</td><td>« Faites l'analyse grammaticale de cette phrase. »</td><td>Tu analyses la structure de la phrase, puis l'intérieur de chaque proposition.</td></tr></table></div>
<h3>La démarche d'analyse</h3>
<ol><li><strong>Macrostructure</strong> : repère les verbes conjugués, compte et délimite les propositions, nomme-les (indépendante, principale, subordonnée) et dis comment elles sont reliées.</li>
<li><strong>Microstructure</strong> : analyse l'intérieur des propositions, en donnant pour chaque élément utile sa <strong>nature</strong> et sa <strong>fonction</strong>. Si la question est précise, ne traite ici que le fait demandé.</li></ol>
<h3>Ta réponse en trois temps</h3>
<ol><li><strong>Je présente</strong> : je rappelle la question et je relis le passage.</li>
<li><strong>Je réponds</strong> : je relève, je nomme avec les mots du cours, j'analyse. Je peux manipuler la phrase (supprimer, déplacer, transformer) pour prouver ce que j'avance.</li>
<li><strong>Je conclus</strong> : je dis en une phrase ce que ce fait de langue apporte au sens du texte.</li></ol>` },
      { t: "lecon", titre: "Un exemple entièrement traité",
        texte: `<blockquote class="doc">« Le peuple misérable et qu'on pressure encor<br>A sué quatre cent trente millions d'or ! »<span class="ref">Victor Hugo, Ruy Blas, III, 2. Question : faites l'analyse grammaticale de cette phrase.</span></blockquote>
<h3>1. Macrostructure</h3>
<p>Deux verbes conjugués, « pressure » et « a sué » : la phrase est complexe et compte deux propositions.</p>
<ul><li>Une proposition principale : « Le peuple misérable […] a sué quatre cent trente millions d'or ».</li>
<li>Une proposition subordonnée relative : « qu'on pressure encor ».</li></ul>
<h3>2. Microstructure</h3>
<p><strong>La principale</strong></p>
<ul><li>« Le peuple misérable » : groupe nominal (déterminant défini, nom commun, adjectif épithète), <strong>sujet</strong> du verbe « a sué ». On donne toujours le verbe pour indiquer la fonction.</li>
<li>« a sué » : verbe <em>suer</em>, passé composé de l'indicatif, voix active, 3<sup>e</sup> personne du singulier.</li>
<li>« quatre cent trente millions d'or » : groupe nominal, <strong>COD</strong> de « a sué ».</li></ul>
<p><strong>La subordonnée</strong></p>
<ul><li>Subordonnée relative adjective : elle complète l'antécédent « le peuple ». Elle est coordonnée par « et » à l'adjectif « misérable », ce qui montre bien qu'elle joue le rôle d'un adjectif.</li>
<li>« qu' » : pronom relatif <em>que</em>, élidé devant « on » ; <strong>COD</strong> de « pressure ».</li>
<li>« on » : pronom indéfini, <strong>sujet</strong> de « pressure ».</li>
<li>« pressure » : présent de l'indicatif, voix active, 3<sup>e</sup> personne du singulier.</li>
<li>« encor » : adverbe, complément circonstanciel de temps. L'absence de <em>e</em> final est une licence poétique.</li></ul>
<h3>3. Conclusion</h3>
<p>Le peuple est sujet de « a sué » mais objet de « pressure » : la syntaxe elle-même le montre à la fois producteur de la richesse et victime de ceux, désignés par un « on » anonyme, qui l'exploitent. Le présent de la relative, face au passé composé de la principale, souligne que l'oppression continue.</p>` },
      { t: "quiz", titre: "As-tu retenu la méthode ?",
        questions: [
          { q: "Combien de temps de préparation consacrer à la question de grammaire ?", choix: ["3 à 5 minutes sur les 30", "15 minutes, la moitié du temps", "Aucune : on improvise devant le jury"], bon: 0, expl: "L'explication linéaire et l'entretien occupent le reste." },
          { q: "Par quoi commence toute analyse ?", choix: ["Repérer les verbes conjugués pour délimiter les propositions", "Chercher les figures de style présentes dans la phrase", "Donner la nature et la fonction de chaque mot, dans l'ordre"], bon: 0, expl: "La macrostructure d'abord : un verbe conjugué, une proposition." },
          { q: "La question porte seulement sur la négation. Que traites-tu dans la microstructure ?", choix: ["Uniquement les négations", "Tous les mots de la phrase", "Uniquement les verbes"], bon: 0, expl: "On reste sur le fait demandé : deux minutes passent vite." },
          { q: "Comment formuler une fonction ?", choix: ["« sujet du verbe a sué »", "« sujet »", "« c'est celui qui fait l'action »"], bon: 0, expl: "Une fonction se donne toujours par rapport à un autre mot." },
          { q: "Par quoi termines-tu ta réponse ?", choix: ["Une phrase qui relie le fait de langue au sens du texte", "Un résumé du passage dont la phrase est extraite", "Le rappel des définitions apprises en cours"], bon: 0, expl: "C'est ce qui montre que la grammaire t'aide à lire." },
          { q: "Tu n'as pas eu le temps de préparer la question. Que fais-tu ?", choix: ["J'applique la méthode à voix haute : verbes, propositions, puis le fait demandé", "Je dis honnêtement que je ne sais pas, pour ne pas perdre de temps devant le jury", "Je demande à l'examinateur de passer directement à l'entretien sur l'œuvre choisie"], bon: 0, expl: "On ne refuse jamais : une analyse partielle rapporte des points." }
        ] }
    ]
  },
  ]
});
