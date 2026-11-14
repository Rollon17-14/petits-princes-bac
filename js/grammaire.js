/* Rubrique 2 : la grammaire (les leçons). Les sujets d'oral sont dans bac.js. */
SITE.push({
  id: "grammaire", court: "Grammaire", titre: "La grammaire",
  sous: "Phrase complexe, fonctions, subordonnées, négation, interrogation, temps.",
  intro: "Les leçons à connaître avant de s'entraîner à la question de grammaire de l'oral. Chaque module se termine par une série corrigée.",
  modules: [
  {
    id: "phrase", titre: "La phrase et ses propositions", resume: "Compter les verbes, délimiter les propositions, nommer leur lien",
    etapes: [
      { t: "lecon", titre: "Un verbe conjugué, une proposition",
        texte: `<aside class="cle"><p><strong>La règle d'or : 1 verbe conjugué = 1 proposition.</strong> Une phrase <em>simple</em> en contient une seule, une phrase <em>complexe</em> en contient plusieurs.</p></aside>
<h3>La méthode</h3>
<ol><li>Repère tous les verbes conjugués à un mode personnel (les infinitifs et les participes seuls ne comptent pas).</li>
<li>Compte-les : trois verbes conjugués, trois propositions.</li>
<li>Délimite le « territoire » de chaque verbe.</li></ol>
<h3>Trois façons de relier des propositions</h3>
<div class="table"><table><tr><th>Lien</th><th>Indices</th><th>Exemple</th></tr>
<tr><td>Juxtaposition</td><td>Un simple signe de ponctuation : virgule, point-virgule, deux-points.</td><td>« Il pleut<mark>,</mark> je prends mon parapluie. »</td></tr>
<tr><td>Coordination</td><td>Une conjonction de coordination (mais, ou, et, or, ni, car) ou un adverbe de liaison (donc, puis, pourtant…). Les propositions restent indépendantes.</td><td>« Il pleut <mark>donc</mark> je prends mon parapluie. »</td></tr>
<tr><td>Subordination</td><td>Un mot subordonnant : que, qui, quand, si, lorsque, parce que… La <em>subordonnée</em> dépend d'une <em>principale</em> et ne peut pas exister seule.</td><td>« Je prends mon parapluie <mark>parce qu'</mark>il pleut. »</td></tr></table></div>
<h3>Les subordonnées</h3>
<div class="table"><table><tr><th>Subordonnée</th><th>Introduite par</th><th>Fonction</th><th>Supprimer ? Déplacer ?</th></tr>
<tr><td>Relative</td><td>Un pronom relatif (qui, que, dont, où, lequel…)</td><td>Complète un nom : l'antécédent</td><td>Supprimable, non déplaçable</td></tr>
<tr><td>Complétive</td><td>La conjonction <em>que</em>, un mot interrogatif (interrogative indirecte), ou rien (infinitive)</td><td>Le plus souvent COD du verbe principal</td><td>Ni l'un ni l'autre</td></tr>
<tr><td>Circonstancielle</td><td>Une conjonction de subordination (quand, parce que, bien que, si, pour que…)</td><td>Complément circonstanciel</td><td>Supprimable, souvent déplaçable</td></tr></table></div>` },
      { t: "quiz", titre: "Compter et relier",
        questions: [
          { q: "Combien de propositions dans ce vers ?", doc: "« Je m'en allais, les poings dans mes poches crevées »", choix: ["Une seule", "Deux", "Trois"], bon: 0, fixe: true,
            expl: "Un seul verbe conjugué, « allais ». « Crevées » est un participe passé employé comme adjectif : il ne compte pas." },
          { q: "Comment ces deux propositions sont-elles reliées ?", doc: "« Il pleut, je prends mon parapluie. »", choix: ["Juxtaposition", "Coordination", "Subordination"], bon: 0, fixe: true, expl: "Seule une virgule les sépare." },
          { q: "Comment ces propositions sont-elles reliées ?", doc: "« il se raidissait contre les difficultés, et ses régents se louaient toujours à moi de son assiduité »<span class=\"ref\">Molière, Le Malade imaginaire, II, 5</span>", choix: ["Juxtaposition", "Coordination", "Subordination"], bon: 1, fixe: true,
            expl: "La conjonction de coordination « et » relie deux propositions indépendantes." },
          { q: "Analyse cette phrase.", doc: "« On n'est pas sérieux, quand on a dix-sept ans. »", choix: ["Une principale et une subordonnée circonstancielle", "Deux propositions indépendantes, simplement juxtaposées", "Une principale et une subordonnée relative introduite par « quand »"], bon: 0,
            expl: "Deux verbes conjugués (« est », « a »). « Quand » est une conjonction de subordination : la subordonnée exprime le temps." },
          { q: "Combien de propositions dans cette phrase ?", doc: "« Lorsque je l'envoyai au collège, il trouva de la peine ; mais il se raidissait contre les difficultés, et ses régents se louaient toujours à moi de son assiduité, et de son travail. »", choix: ["Deux", "Trois", "Quatre"], bon: 2, fixe: true,
            expl: "Quatre verbes conjugués : envoyai, trouva, se raidissait, se louaient. Une subordonnée de temps, sa principale, puis deux indépendantes coordonnées par « mais » et « et »." },
          { q: "Quelle est la nature de la proposition entre crochets ?", doc: "« Je pense [que tu réussiras]. »", choix: ["Subordonnée complétive", "Subordonnée relative", "Subordonnée circonstancielle"], bon: 0,
            expl: "Elle complète le verbe « pense » (je pense quoi ?) : elle est COD. « Que » ne remplace aucun nom : c'est une conjonction." },
          { q: "« Il dort dans le soleil, la main sur sa poitrine / Tranquille. » Phrase simple ou complexe ?", choix: ["Simple : un seul verbe conjugué", "Complexe : deux propositions juxtaposées"], bon: 0,
            expl: "« La main sur sa poitrine » ne contient pas de verbe : ce n'est pas une proposition." }
        ] }
    ]
  },
  {
    id: "fonctions", titre: "Nature et fonction", resume: "Ne plus confondre ce qu'est un mot et le rôle qu'il joue",
    etapes: [
      { t: "lecon", titre: "Deux questions différentes",
        texte: `<aside class="cle"><p>La <strong>nature</strong> (ou classe grammaticale) dit ce qu'est le mot : elle ne change pas. La <strong>fonction</strong> dit le rôle qu'il joue dans <em>cette</em> phrase : elle se donne toujours par rapport à un autre mot (« sujet <em>du verbe a sué</em> »).</p></aside>
<h3>Les principales natures</h3>
<p>Nom, déterminant, adjectif, pronom, verbe, adverbe, préposition, conjonction (de coordination ou de subordination), interjection. Plusieurs mots forment un <strong>groupe</strong> : groupe nominal, groupe prépositionnel…</p>
<h3>Les principales fonctions</h3>
<div class="table"><table><tr><th>Fonction</th><th>Comment la trouver</th><th>Exemple</th></tr>
<tr><td>Sujet</td><td>Il commande l'accord du verbe. Encadre-le par « c'est… qui ».</td><td><mark>Le peuple</mark> a sué.</td></tr>
<tr><td>COD</td><td>Complète directement le verbe ; devient sujet au passif ; se remplace par le, la, les.</td><td>Je demandai <mark>des tartines</mark>.</td></tr>
<tr><td>COI</td><td>Complète le verbe par une préposition (à, de) ; se remplace par lui, leur, en, y.</td><td>Elle <mark>me</mark> dit la vérité.</td></tr>
<tr><td>Attribut du sujet</td><td>Après un verbe d'état (être, sembler, devenir, paraître, rester…), il caractérise le sujet.</td><td>Mon paletot devenait <mark>idéal</mark>.</td></tr>
<tr><td>Attribut du COD</td><td>Caractérise le COD par l'intermédiaire du verbe (croire, juger, nommer, voir…).</td><td>On le voyait <mark>doux</mark>.</td></tr>
<tr><td>Complément circonstanciel</td><td>Précise le temps, le lieu, la manière, la cause, le but… Il est souvent supprimable et déplaçable.</td><td><mark>Depuis huit jours</mark>, j'avais déchiré mes bottines.</td></tr>
<tr><td>Complément d'agent</td><td>Dans une phrase passive, il désigne celui qui fait l'action (par, de).</td><td>Les soldats sont raillés <mark>par le Roi</mark>.</td></tr>
<tr><td>Épithète</td><td>Adjectif directement lié au nom.</td><td>mes poches <mark>crevées</mark></td></tr>
<tr><td>Complément du nom</td><td>Groupe (souvent prépositionnel) qui précise un nom.</td><td>un trou <mark>de verdure</mark></td></tr>
<tr><td>Apposition</td><td>Groupe détaché par des virgules qui apporte une précision sur un nom.</td><td>Ophélia, <mark>fantôme blanc</mark>, passe.</td></tr></table></div>
<aside class="astuce"><p>À l'oral, annonce toujours les deux : « <em>le peuple</em> : groupe nominal (nature), sujet du verbe <em>a sué</em> (fonction) ».</p></aside>` },
      { t: "quiz", titre: "Trouver la fonction",
        questions: [
          { q: "Quelle est la fonction de « idéal » ?", doc: "« Mon paletot aussi devenait <mark>idéal</mark> »", choix: ["Attribut du sujet « paletot »", "COD du verbe « devenait »", "Épithète du nom « paletot »"], bon: 0, expl: "« Devenir » est un verbe d'état : l'adjectif qui suit caractérise le sujet." },
          { q: "Quelle est la fonction de « des tartines » ?", doc: "« je demandai <mark>des tartines</mark> »", choix: ["COD de « demandai »", "Sujet de « demandai »", "Complément circonstanciel"], bon: 0, expl: "Je demandai quoi ? Des tartines. On peut dire : je les demandai." },
          { q: "Quelle est la fonction de « doux » ?", doc: "« On le voyait toujours <mark>doux</mark>, paisible, et taciturne »<span class=\"ref\">Molière, Le Malade imaginaire, II, 5</span>", choix: ["Attribut du COD « le »", "Attribut du sujet « on »", "Complément circonstanciel de manière"], bon: 0,
            expl: "L'adjectif caractérise « le » (Thomas Diafoirus), qui est COD de « voyait »." },
          { q: "Quelle est la fonction de « Depuis huit jours » ?", doc: "« <mark>Depuis huit jours</mark>, j'avais déchiré mes bottines »", choix: ["Complément circonstanciel de temps", "COI du verbe « avais déchiré »", "Complément du nom « bottines »"], bon: 0, expl: "Le groupe est déplaçable et supprimable, et il répond à la question « depuis quand ? »." },
          { q: "Quelle est la nature de « on » ?", doc: "« qu'<mark>on</mark> pressure encor »", choix: ["Pronom indéfini", "Déterminant indéfini", "Conjonction de subordination"], bon: 0, expl: "« On » est un pronom indéfini, toujours sujet." },
          { q: "Quelle est la fonction de « par le Roi » ?", doc: "« Les soldats sont raillés <mark>par le Roi</mark>. »", choix: ["Complément d'agent", "Complément circonstanciel de lieu", "COI"], bon: 0, expl: "Phrase passive : à l'actif, « le Roi » redevient sujet (le Roi raille les soldats)." },
          { q: "Quelle est la fonction de « de verdure » ?", doc: "« C'est un trou <mark>de verdure</mark> »", choix: ["Complément du nom « trou »", "COI du verbe « est »", "Attribut du sujet « c' »"], bon: 0, expl: "Le groupe prépositionnel précise le nom « trou »." }
        ] }
    ]
  },
  {
    id: "relatives", titre: "La subordonnée relative", resume: "Antécédent, fonction du pronom relatif, relatives adjectives et substantives",
    etapes: [
      { t: "lecon", titre: "L'essentiel sur les relatives",
        texte: `<p>La subordonnée relative est introduite par un <strong>pronom relatif</strong> : <em>qui, que, quoi, dont, où, lequel</em> (et ses formes : auquel, duquel, à laquelle…). Ce pronom a toujours <strong>une fonction dans la relative</strong>.</p>
<h3>1. La relative adjective : elle a un antécédent</h3>
<p>Elle complète un nom ou un pronom, appelé <strong>antécédent</strong>, comme le ferait un adjectif.</p>
<ul><li>Épithète : « J'aime les lilas <mark>qui sont blancs</mark>. »</li>
<li>Apposée : « Les lilas, <mark>qui sont blancs</mark>, embaument le jardin. »</li></ul>
<div class="table"><table><tr><th>Sens</th><th>Test</th><th>Exemple</th></tr>
<tr><td>Déterminative</td><td>Nécessaire pour identifier l'antécédent : si on la supprime, le sens change.</td><td>« J'entends les slogans des manifestants <mark>qui défilent sous ma fenêtre</mark>. » (seulement ceux-là)</td></tr>
<tr><td>Explicative</td><td>Simple commentaire, souvent entre virgules : on peut la supprimer.</td><td>« Il visite Marseille, <mark>où le MuCEM attire beaucoup de touristes</mark>. »</td></tr></table></div>
<p>Certaines relatives ne peuvent pas être supprimées : elles sont <strong>attributs du COD</strong> (relatives prédicatives), après un verbe de perception ou un présentatif : « Je l'ai vu <mark>qui souriait</mark>. » « Il y a le rôti <mark>qui brûle</mark>. »</p>
<p><strong>Le mode</strong> : l'indicatif en général. Le subjonctif apparaît dans certaines déterminatives, pour exprimer une qualité recherchée ou après un superlatif : « Je cherche un appartement <mark>qui soit lumineux</mark>. »</p>
<h3>2. La relative substantive : pas d'antécédent</h3>
<p>Elle joue le rôle d'un groupe nominal et en prend les fonctions.</p>
<ul><li>« <mark>Qui veut voyager loin</mark> ménage sa monture. » : sujet de « ménage ».</li>
<li>« Va <mark>où le vent te mène</mark>. » : complément circonstanciel de lieu.</li>
<li>Périphrastique : « <mark>Ceux qui sont vieux</mark> se lèvent tôt. »</li></ul>
<h3>3. La fonction du pronom relatif</h3>
<div class="table"><table><tr><th>Pronom</th><th>Fonction dans la relative</th><th>Exemple</th></tr>
<tr><td>qui</td><td>Sujet</td><td>les lilas <mark>qui</mark> sont blancs</td></tr>
<tr><td>que</td><td>COD</td><td>une femme <mark>qu'</mark>il adorait</td></tr>
<tr><td>à qui, auquel</td><td>COI</td><td>ce garçon <mark>à qui</mark> j'ai parlé</td></tr>
<tr><td>dont</td><td>Complément du nom, COI…</td><td>l'homme <mark>dont</mark> je parle</td></tr>
<tr><td>où</td><td>Complément circonstanciel de lieu ou de temps</td><td>l'onde <mark>où</mark> dorment les étoiles</td></tr></table></div>
<aside class="piege"><p><strong>Ne confonds pas</strong> la fonction de la relative (elle complète l'antécédent) et la fonction du pronom relatif (sujet, COD… <em>dans</em> la relative).</p>
<p><strong>« Que » n'est pas toujours relatif.</strong> « L'espoir <mark>qu'elle guérira</mark> me soutient » : ici « que » ne remplace aucun nom, c'est une conjonction, et la subordonnée est une complétive (= j'espère qu'elle guérira).</p></aside>` },
      { t: "quiz", titre: "Analyser une relative",
        questions: [
          { q: "Quel est l'antécédent du pronom relatif « où » ?", doc: "« Sur l'onde calme et noire où dorment les étoiles »<span class=\"ref\">Rimbaud, « Ophélie »</span>", choix: ["l'onde", "les étoiles", "noire"], bon: 0, expl: "« Où » reprend « l'onde » : les étoiles dorment sur l'onde." },
          { q: "Dans le même vers, quelle est la fonction de « où » dans la relative ?", doc: "« Sur l'onde calme et noire où dorment les étoiles »", choix: ["Complément circonstanciel de lieu de « dorment »", "Sujet inversé du verbe « dorment », placé avant lui", "COD du verbe « dorment », repris par le relatif"], bon: 0,
            expl: "Le sujet est « les étoiles », inversé. « Où » indique le lieu." },
          { q: "Quelle est la fonction du pronom relatif « que » ?", doc: "« les fleurs que tu cueillis »", choix: ["COD de « cueillis »", "Sujet de « cueillis »", "Complément du nom « fleurs »"], bon: 0, expl: "Tu cueillis quoi ? Les fleurs, reprises par « que »." },
          { q: "Analyse la proposition entre crochets.", doc: "« [Qui veut voyager loin] ménage sa monture. »", choix: ["Relative substantive, sujet de « ménage »", "Relative adjective, épithète de « monture »", "Subordonnée complétive, sujet de « ménage »"], bon: 0, expl: "Il n'y a pas d'antécédent : la relative occupe à elle seule la fonction sujet." },
          { q: "Relative ou complétive ?", doc: "« L'espoir qu'elle guérira me soutient. »", choix: ["Complétive : « que » est une conjonction", "Relative : « que » est un pronom relatif COD"], bon: 0,
            expl: "« Que » n'a aucune fonction dans la subordonnée et ne reprend pas « espoir ». On peut dire : j'espère qu'elle guérira." },
          { q: "Cette relative est-elle déterminative ou explicative ?", doc: "« Les lilas, qui sont blancs, embaument le jardin. »", choix: ["Explicative", "Déterminative"], bon: 0, expl: "Entre virgules, elle ajoute un commentaire : on peut la supprimer sans changer le sens de l'antécédent." },
          { q: "Pourquoi le verbe de la relative est-il au subjonctif ?", doc: "« je demandai des tartines / De beurre et du jambon qui fût à moitié froid. »<span class=\"ref\">Rimbaud, « Au Cabaret-Vert »</span>", choix: ["La relative exprime une qualité souhaitée, pas encore constatée", "Le verbe principal est au passé simple, qui impose le subjonctif", "C'est une relative substantive, toujours construite au subjonctif"], bon: 0,
            expl: "Le poète demande un jambon tel qu'il le veut : le subjonctif (ici imparfait, « fût ») marque cette exigence." },
          { q: "Quelle est la fonction de la relative ?", doc: "« Je l'ai vu qui souriait. »", choix: ["Attribut du COD « l' »", "Épithète du pronom « l' »", "Sujet du verbe « ai vu »"], bon: 0, expl: "Après un verbe de perception, la relative est prédicative : on ne peut pas la supprimer." }
        ] }
    ]
  },
  {
    id: "completives", titre: "Les subordonnées complétives", resume: "Conjonctive en « que », interrogative indirecte, infinitive",
    etapes: [
      { t: "lecon", titre: "Trois complétives",
        texte: `<p>La complétive <strong>complète le verbe</strong> de la principale : elle est le plus souvent <strong>COD</strong>. On ne peut ni la supprimer ni la déplacer.</p>
<div class="table"><table><tr><th>Type</th><th>Introduite par</th><th>Exemple</th></tr>
<tr><td>Conjonctive</td><td>La conjonction de subordination <em>que</em></td><td>« Il s'aperçoit <mark>qu'il est en bonnet de nuit</mark>. »</td></tr>
<tr><td>Interrogative indirecte</td><td><em>si</em> (interrogation totale) ou un mot interrogatif : qui, où, quand, comment, quel… (interrogation partielle)</td><td>« Je me demande <mark>si Thomas viendra</mark>. » « Il demande <mark>quelle heure il est</mark>. »</td></tr>
<tr><td>Infinitive</td><td>Aucun mot subordonnant ; un verbe à l'infinitif avec son sujet propre</td><td>« On croit entendre <mark>les hydres parler</mark>. » (Hugo)</td></tr></table></div>
<aside class="piege"><p><strong>Le test du « que »</strong></p>
<ul><li>« Le livre <mark>que</mark> je lis » : « que » reprend « livre » et il est COD de « lis ». C'est un <strong>pronom relatif</strong>.</li>
<li>« Je crois <mark>que</mark> je lis trop » : « que » ne reprend rien et n'a pas de fonction. C'est une <strong>conjonction</strong>.</li></ul></aside>
<p><strong>Le mode</strong> : indicatif après les verbes de déclaration, d'opinion, de perception (dire, penser, voir) ; subjonctif après les verbes de volonté, de sentiment, de doute (vouloir, craindre, douter).</p>` },
      { t: "quiz", titre: "Reconnaître une complétive",
        questions: [
          { q: "Analyse la proposition entre crochets.", doc: "« Je me demande [si Thomas viendra demain]. »", choix: ["Interrogative indirecte totale, COD de « demande »", "Circonstancielle de condition, complément de « demande »", "Relative adjective, complément du pronom « me »"], bon: 0,
            expl: "La question directe serait « Thomas viendra-t-il demain ? ». Après un verbe comme « se demander », « si » introduit une interrogation, pas une condition." },
          { q: "Analyse la proposition entre crochets.", doc: "« J'entends [les oiseaux chanter]. »", choix: ["Proposition infinitive, COD de « entends »", "Relative, complément de l'antécédent « oiseaux »", "Conjonctive, complément circonstanciel de « entends »"], bon: 0, expl: "L'infinitif « chanter » a son sujet propre, « les oiseaux », différent du sujet de « entends »." },
          { q: "« Que » est-il pronom relatif ou conjonction ?", doc: "« Elle me dit […] qu'elle ne prévoyait que trop qu'elle allait être malheureuse »<span class=\"ref\">Prévost, Manon Lescaut</span><br>(le premier « qu' »)", choix: ["Conjonction : il introduit une complétive COD de « dit »", "Pronom relatif : il reprend l'antécédent « elle »"], bon: 0,
            expl: "Elle me dit quoi ? Qu'elle prévoyait… La seconde complétive, « qu'elle allait être malheureuse », est COD de « prévoyait »." },
          { q: "Quel mode attend-on dans la complétive ?", doc: "« Je crains qu'il ne … (venir). »", choix: ["Le subjonctif : qu'il ne vienne", "L'indicatif : qu'il ne viendra"], bon: 0, expl: "Verbe de crainte : subjonctif. Le « ne » est explétif : il n'a pas de sens négatif." },
          { q: "Analyse la proposition entre crochets.", doc: "« J'ignore [quel livre il a acheté]. »", choix: ["Interrogative indirecte partielle", "Interrogative indirecte totale", "Relative adjective"], bon: 0, expl: "Elle est introduite par le déterminant interrogatif « quel » : on ne peut pas répondre par oui ou non." }
        ] }
    ]
  },
  {
    id: "circonstancielles", titre: "Les subordonnées circonstancielles", resume: "Temps, cause, conséquence, but, concession, condition, comparaison",
    etapes: [
      { t: "lecon", titre: "Une subordonnée complément circonstanciel",
        texte: `<p>La subordonnée conjonctive circonstancielle est introduite par une <strong>conjonction de subordination</strong> (ou une locution conjonctive). Elle éclaire une circonstance de l'action principale, exactement comme un complément circonstanciel : elle est <strong>supprimable</strong> et, le plus souvent, <strong>déplaçable</strong>.</p>
<div class="table"><table><tr><th>Circonstance</th><th>Conjonctions</th><th>Mode</th><th>Exemple</th></tr>
<tr><td>Temps</td><td>quand, lorsque, pendant que, tandis que, dès que, après que ; avant que, jusqu'à ce que</td><td>Indicatif ; subjonctif après <em>avant que, jusqu'à ce que</em></td><td>« <mark>Lorsque je l'envoyai au collège</mark>, il trouva de la peine. »</td></tr>
<tr><td>Cause</td><td>parce que, puisque, comme, vu que, étant donné que</td><td>Indicatif</td><td>« <mark>puisqu'il ne lui laissait nul moyen de l'éviter</mark> »</td></tr>
<tr><td>Conséquence</td><td>si… que, tellement… que, tant… que, si bien que, de sorte que</td><td>Indicatif</td><td>« Elle a tellement aimé ce jeu <mark>qu'elle l'a acheté</mark>. »</td></tr>
<tr><td>But</td><td>pour que, afin que, de peur que</td><td>Subjonctif</td><td>« J'ai caché un cadeau <mark>pour qu'il le trouve</mark>. »</td></tr>
<tr><td>Concession, opposition</td><td>bien que, quoique ; alors que, tandis que, même si</td><td>Subjonctif après <em>bien que, quoique</em> ; indicatif sinon</td><td>« <mark>Bien qu'il soit tard</mark>, il travaille encore. »</td></tr>
<tr><td>Condition</td><td>si, à condition que, pourvu que, à moins que</td><td>Indicatif après <em>si</em> ; subjonctif après les locutions en <em>que</em></td><td>« <mark>Si vous travaillez régulièrement</mark>, vous réussirez. »</td></tr>
<tr><td>Comparaison</td><td>comme, de même que, ainsi que, plus… que</td><td>Indicatif ; le verbe est souvent sous-entendu</td><td>« Tu te fondais à lui <mark>comme une neige au feu</mark>. »</td></tr></table></div>
<aside class="piege"><p>Une même conjonction peut avoir plusieurs sens : <strong>comme</strong> (temps, cause, comparaison), <strong>si</strong> (condition, mais aussi interrogation indirecte ou conséquence avec « si… que »), <strong>tandis que</strong> (temps ou opposition). C'est le sens de la phrase qui tranche.</p></aside>
<aside class="astuce"><p>Pour le commentaire : une circonstancielle placée <strong>avant</strong> la principale crée une attente. Rimbaud ouvre « Le Mal » par deux longues subordonnées en « Tandis que » : la principale n'arrive qu'au vers 9.</p></aside>` },
      { t: "tri", titre: "Quelle circonstance ?", q: "Quelle circonstance la subordonnée surlignée exprime-t-elle ?",
        categories: ["Temps", "Cause", "Conséquence", "But", "Concession", "Condition", "Comparaison"],
        items: [
          { txt: "« <mark>Tandis que les crachats rouges de la mitraille / Sifflent tout le jour par l'infini du ciel bleu</mark> » (Rimbaud, « Le Mal »)", cat: "Temps", expl: "La subordonnée exprime la simultanéité : pendant que la guerre fait rage, Dieu rit. On peut y entendre aussi une nuance d'opposition." },
          { txt: "c'était apparemment la volonté du ciel, <mark>puisqu'il ne lui laissait nul moyen de l'éviter</mark> (Prévost)", cat: "Cause", expl: "« Puisque » présente la cause comme évidente, connue de l'interlocuteur." },
          { txt: "<mark>Bien qu'il soit tard</mark>, il travaille encore.", cat: "Concession", expl: "La cause attendue (il est tard, donc il s'arrête) ne produit pas son effet. Subjonctif après « bien que »." },
          { txt: "<mark>Si vous travaillez régulièrement</mark>, vous réussirez.", cat: "Condition", expl: "« Si » + présent de l'indicatif, principale au futur : l'hypothèse est probable." },
          { txt: "Elle a tellement aimé ce jeu <mark>qu'elle l'a acheté</mark>.", cat: "Conséquence", expl: "Le système corrélatif « tellement… que » exprime la conséquence." },
          { txt: "J'ai caché un cadeau <mark>pour qu'il le trouve en rentrant</mark>.", cat: "But", expl: "« Pour que » + subjonctif : le résultat est seulement visé." },
          { txt: "« <mark>Comme je descendais des Fleuves impassibles</mark>, / Je ne me sentis plus guidé par les haleurs » (Rimbaud, « Le Bateau ivre »)", cat: "Temps", expl: "« Comme » + imparfait : au moment où je descendais." },
          { txt: "« Tu te fondais à lui <mark>comme une neige au feu</mark> » (Rimbaud, « Ophélie »)", cat: "Comparaison", expl: "Le verbe est sous-entendu : comme une neige (fond) au feu." },
          { txt: "Présente-lui ta sœur <mark>avant qu'il ne parte</mark>.", cat: "Temps", expl: "« Avant que » + subjonctif. Le « ne » est explétif : la phrase n'est pas négative." },
          { txt: "Il est en forme <mark>même s'il dort peu</mark>.", cat: "Concession", expl: "« Même si » : le fait de peu dormir devrait le fatiguer, et pourtant." }
        ] }
    ]
  },
  {
    id: "negation", titre: "La négation", resume: "Syntaxique ou lexicale, totale, partielle ou restrictive, et le « ne » explétif",
    etapes: [
      { t: "lecon", titre: "L'expression de la négation",
        texte: `<h3>1. Négation syntaxique ou lexicale ?</h3>
<div class="table"><table><tr><th>Type</th><th>Comment elle s'exprime</th><th>Exemples</th></tr>
<tr><td>Syntaxique</td><td>Par des mots grammaticaux, le plus souvent en deux parties (système corrélatif) : l'adverbe <em>ne</em> + un adverbe (pas, point, plus, jamais, guère), un pronom (rien, personne, nul, aucun) ou un déterminant (nul, aucun). La conjonction <em>ni</em> coordonne des éléments niés.</td><td>« Je n'aime pas ce film. » « Personne ne sort. » « Aucun livre ne m'attire. » « Il ne veut ni fromage ni dessert. »</td></tr>
<tr><td>Lexicale</td><td>Par le vocabulaire : préfixes privatifs (a-, in-, mé-, dé-, mal-, non-), mots de sens négatif (refuser, ignorer), la préposition <em>sans</em>, l'adverbe <em>non</em>. La phrase reste affirmative.</td><td>« C'est un homme insensible. » « Il est sorti sans autorisation. »</td></tr></table></div>
<h3>2. La portée de la négation</h3>
<div class="table"><table><tr><th>Portée</th><th>Forme</th><th>Exemple</th></tr>
<tr><td>Totale</td><td><em>ne… pas</em>, <em>ne… point</em> : elle porte sur toute la phrase.</td><td>« Il ne vient pas. » (négation de « Il vient. »)</td></tr>
<tr><td>Partielle</td><td><em>ne</em> + rien, personne, jamais, plus, aucun, nulle part… : elle porte sur un seul élément.</td><td>« Elle ne mange rien. » (≠ quelque chose) « Elle ne travaille plus. » (≠ encore)</td></tr>
<tr><td>Restrictive (ou exceptive)</td><td><em>ne… que</em> : ce n'est pas une vraie négation, elle équivaut à « seulement ».</td><td>« Il n'aime que les films américains. »</td></tr></table></div>
<h3>3. Les cas particuliers de « ne »</h3>
<ul><li><strong>« Ne » seul, de sens négatif</strong> (langue soutenue) : « Je ne saurais vous dire. » « Elle n'ose insister. »</li>
<li><strong>« Ne » explétif, sans sens négatif</strong> : après un verbe de crainte ou d'empêchement, <em>avant que</em>, <em>à moins que</em>, ou dans une comparaison. On peut le supprimer : « J'ai peur qu'il ne vienne » = « J'ai peur qu'il vienne ».</li>
<li><strong>« Ne » supprimé</strong> à l'oral familier : « J'aime pas le mensonge. »</li></ul>
<h3>4. Deux négations dans une proposition</h3>
<p>Deux négations peuvent s'annuler et produire une affirmation renforcée : « Nous ne pouvons pas ne pas répondre » (= nous devons répondre) ; « Il n'est pas insensible » (= il est sensible). C'est le mécanisme de la <strong>litote</strong>.</p>
<aside class="astuce"><p><strong>Pour l'oral</strong>, dis toujours trois choses : la <em>forme</em> (quels mots, quelle nature), la <em>portée</em> (totale, partielle, restrictive), et l'<em>effet</em> dans le texte.</p></aside>` },
      { t: "quiz", titre: "Analyser une négation",
        questions: [
          { q: "Quelle est la portée de la négation ?", doc: "« Je n'entends personne. »", choix: ["Partielle", "Totale", "Restrictive"], bon: 0, expl: "Elle ne porte que sur le COD : « personne » s'oppose à « quelqu'un »." },
          { q: "Comment analyser « ne… que » ?", doc: "« Tout le secret ne gît qu'en un peu de grimace. »<span class=\"ref\">Corneille, Le Menteur</span>", choix: ["Négation restrictive : elle équivaut à « seulement »", "Négation totale : le secret ne se trouve absolument nulle part", "« Ne » explétif : il n'a ici aucun sens négatif réel"], bon: 0,
            expl: "Le secret réside seulement dans un peu de grimace. La restriction réduit l'art de plaire à presque rien." },
          { q: "Le « ne » a-t-il un sens négatif ?", doc: "« J'ai peur qu'il ne vienne. »", choix: ["Non : c'est un « ne » explétif", "Oui : je crains qu'il ne vienne pas"], bon: 0, expl: "Après un verbe de crainte, le « ne » peut être supprimé sans changer le sens." },
          { q: "De quel type de négation s'agit-il ?", doc: "« C'est un homme insensible. »", choix: ["Négation lexicale (préfixe in-)", "Négation syntaxique totale (ne… pas)", "Négation restrictive (ne… que)"], bon: 0, expl: "La phrase est affirmative : la négation est portée par le préfixe privatif." },
          { q: "Analyse la négation.", doc: "« Le Ciel ne me trouva point, sans doute, assez rigoureusement puni. »<span class=\"ref\">Prévost, Manon Lescaut</span>", choix: ["Négation syntaxique totale, « point » étant une variante soutenue de « pas »", "Négation partielle portant sur le temps, « point » signifiant « jamais »", "Négation lexicale, portée par l'adverbe « rigoureusement »"], bon: 0,
            expl: "« Ne… point » nie toute la phrase. L'adverbe « point » appartient à la langue classique et soutenue." },
          { q: "Quelle particularité présente cette négation ?", doc: "« Je ne saurais vous dire ce que j'en pense. »", choix: ["« Ne » est employé seul, sans « pas » : tournure soutenue", "C'est un « ne » explétif, qui n'a aucune valeur négative ici", "C'est une restriction : un « ne… que » dont le « que » est sous-entendu"], bon: 0, expl: "Avec les verbes savoir, pouvoir, oser, cesser, la langue soutenue peut omettre « pas »." },
          { q: "Comment la négation est-elle construite ?", doc: "« Elle n'affecta ni rigueur ni dédain. »<span class=\"ref\">Prévost, Manon Lescaut</span>", choix: ["L'adverbe « ne » et la conjonction « ni » répétée, qui coordonne deux COD niés", "Deux négations qui s'annulent et produisent une affirmation renforcée", "Une négation restrictive : elle n'affecta que de la rigueur et du dédain"], bon: 0,
            expl: "Manon ne montre aucune des deux attitudes attendues d'une jeune fille abordée par un inconnu : le portrait se fait par ce qu'elle n'est pas." },
          { q: "« Va, je ne te hais point. » Quel lien entre grammaire et style ?", choix: ["La négation totale d'un verbe négatif produit une litote : elle fait entendre « je t'aime »", "La négation est restrictive : Chimène veut dire qu'elle ne ressent que de la haine pour Rodrigue", "Le « ne » est explétif : sans valeur négative, la phrase signifie en réalité « je te hais »"], bon: 0,
            expl: "Nier « haïr » revient à affirmer le contraire, avec pudeur." }
        ] }
    ]
  },
  {
    id: "interrogation", titre: "L'interrogation", resume: "Directe ou indirecte, totale ou partielle, et ce qu'elle veut vraiment dire",
    etapes: [
      { t: "lecon", titre: "Syntaxe, sens et valeurs",
        texte: `<h3>1. Directe ou indirecte ?</h3>
<div class="table"><table><tr><th>Type</th><th>Caractéristiques</th><th>Exemples</th></tr>
<tr><td>Directe</td><td>Phrase interrogative, terminée par un point d'interrogation. Trois niveaux de langue.</td><td><strong>Familier</strong> (intonation seule) : « Thomas viendra demain ? »<br><strong>Courant</strong> (est-ce que) : « Est-ce que Thomas viendra demain ? »<br><strong>Soutenu</strong> (inversion) : simple, « Viendras-tu demain ? », ou complexe, quand le sujet est un groupe nominal repris par un pronom, « Thomas viendra-t-il demain ? »</td></tr>
<tr><td>Indirecte</td><td>Phrase déclarative : un verbe introducteur (demander, savoir, ignorer…) suivi d'une subordonnée interrogative indirecte, <strong>COD</strong> de ce verbe. Ni inversion ni point d'interrogation.</td><td>« Je me demande <mark>si Thomas viendra demain</mark>. » « J'ignore <mark>qui Thomas invitera</mark>. »</td></tr></table></div>
<h3>2. Totale ou partielle ?</h3>
<div class="table"><table><tr><th>Portée</th><th>Définition</th><th>Mot introducteur</th></tr>
<tr><td>Totale</td><td>Porte sur toute la phrase : on répond par oui ou par non.</td><td>Aucun dans l'interrogation directe ; <em>si</em> dans l'indirecte.</td></tr>
<tr><td>Partielle</td><td>Porte sur un élément de la phrase : on ne peut pas répondre par oui ou non.</td><td>Un <strong>pronom</strong> interrogatif (qui, que, quoi, lequel), un <strong>adverbe</strong> interrogatif (où, quand, comment, pourquoi, combien) ou un <strong>déterminant</strong> interrogatif (quel, combien de).</td></tr></table></div>
<h3>3. Les valeurs de l'interrogation</h3>
<div class="table"><table><tr><th>Valeur</th><th>Ce que fait vraiment la question</th><th>Exemple</th></tr>
<tr><td>Demande d'information</td><td>Elle attend une réponse.</td><td>« Quand viendras-tu ? »</td></tr>
<tr><td>Ordre atténué</td><td>Elle demande poliment une action.</td><td>« Peux-tu me passer le sel ? »</td></tr>
<tr><td>Question rhétorique (oratoire)</td><td>Fausse question : elle affirme avec force et n'attend pas de réponse.</td><td>« Ne sont-ils pas extraordinaires, ces enfants ? »</td></tr></table></div>
<p>Au théâtre et en poésie, la question peut encore exprimer le doute, le reproche, l'indignation, la délibération d'un personnage avec lui-même.</p>
<aside class="astuce"><p><strong>Pour l'oral</strong>, annonce dans l'ordre : directe ou indirecte ; totale ou partielle ; la marque (inversion, est-ce que, mot interrogatif et sa nature) ; le niveau de langue ; la valeur dans le texte.</p></aside>` },
      { t: "quiz", titre: "Analyser une interrogation",
        questions: [
          { q: "Analyse cette interrogation.", doc: "« Votre ordinaire est-il de rêver en parlant ? »<span class=\"ref\">Corneille, Le Menteur, I, 6</span>", choix: ["Directe, totale, avec inversion complexe", "Directe, partielle, avec inversion simple", "Indirecte, totale"], bon: 0,
            expl: "Le sujet « votre ordinaire » est un groupe nominal, repris après le verbe par le pronom « il » : c'est l'inversion complexe. On peut répondre oui ou non." },
          { q: "Analyse cette interrogation.", doc: "« Je me demande si Thomas viendra demain. »", choix: ["Indirecte, totale", "Directe, totale", "Indirecte, partielle"], bon: 0, expl: "Subordonnée introduite par « si », COD de « demande », sans point d'interrogation." },
          { q: "Quelle est la nature du mot interrogatif ?", doc: "« Quand reviendra-t-il ? »", choix: ["Adverbe interrogatif", "Pronom interrogatif", "Déterminant interrogatif"], bon: 0, expl: "« Quand » porte sur une circonstance, le temps : l'interrogation est partielle." },
          { q: "Quelle est la nature du mot interrogatif ?", doc: "« Quel livre as-tu acheté ? »", choix: ["Déterminant interrogatif", "Pronom interrogatif, COD", "Adverbe interrogatif de manière"], bon: 0, expl: "« Quel » accompagne le nom « livre » et s'accorde avec lui." },
          { q: "Quelle est la valeur de cette question ?", doc: "« Peux-tu fermer la porte ? »", choix: ["Un ordre atténué", "Une demande d'information", "Une question rhétorique"], bon: 0, expl: "On ne s'informe pas sur une capacité : on demande poliment une action." },
          { q: "Quelle est la valeur de cette question, adressée par un père à son fils menteur ?", doc: "« Est-il vice plus bas, est-il tache plus noire,<br>Plus indigne d'un homme élevé pour la gloire ? »<span class=\"ref\">Corneille, Le Menteur, V, 3</span>", choix: ["Une question rhétorique : elle affirme qu'aucun vice n'est plus bas que le mensonge", "Une demande d'information : Géronte veut savoir quel vice est le plus grave", "Un ordre atténué : il demande poliment à son fils de cesser de mentir"], bon: 0,
            expl: "Géronte n'attend pas de réponse : la question est une accusation. « Est-il » équivaut ici à « y a-t-il »." },
          { q: "À quel niveau de langue appartient cette question ?", doc: "« Tu viens ? »", choix: ["Familier : seule l'intonation marque la question", "Courant : la question est construite avec « est-ce que »", "Soutenu : le pronom sujet est inversé"], bon: 0, expl: "Aucune modification par rapport à la phrase déclarative." },
          { q: "Quelle est la fonction d'une subordonnée interrogative indirecte ?", choix: ["COD du verbe introducteur", "Complément circonstanciel", "Complément de l'antécédent"], bon: 0, expl: "« Je voudrais savoir où il habite » : je voudrais savoir quoi ?" }
        ] }
    ]
  },
  {
    id: "temps", titre: "Les temps et leurs valeurs", resume: "Nommer le temps avec précision, puis dire ce qu'il apporte au texte",
    etapes: [
      { t: "lecon", titre: "Les valeurs à connaître pour le commentaire",
        texte: `<p>Nomme toujours le temps précisément (« imparfait de l'indicatif », pas « passé »), puis donne sa <strong>valeur</strong> dans le passage.</p>
<div class="table"><table><tr><th>Temps</th><th>Valeurs principales</th></tr>
<tr><td>Présent</td><td><strong>D'énonciation</strong> : l'action a lieu au moment où l'on parle.<br><strong>De vérité générale</strong> : maximes, lois, morales (« L'homme est un loup pour l'homme »).<br><strong>De narration</strong> : dans un récit au passé, rend l'action vivante, comme sous nos yeux.<br><strong>D'habitude</strong> : action répétée.<br><strong>De description</strong> : fixe un tableau.</td></tr>
<tr><td>Imparfait</td><td><strong>Description</strong> : décor, portrait, arrière-plan du récit.<br><strong>Habitude</strong> : action répétée dans le passé.<br><strong>Durée</strong> : action en cours, sans limites précises.</td></tr>
<tr><td>Passé simple</td><td>Action ponctuelle, achevée, de <strong>premier plan</strong> : elle fait avancer le récit. Une suite de passés simples = une succession d'événements.</td></tr>
<tr><td>Passé composé</td><td>Action passée et accomplie, dont le résultat touche encore le présent de celui qui parle.</td></tr>
<tr><td>Plus-que-parfait</td><td><strong>Antériorité</strong> par rapport à un autre fait passé : retour en arrière.</td></tr>
<tr><td>Futur simple</td><td>Action à venir présentée comme certaine ; promesse, prophétie, projet ; parfois ordre.</td></tr>
<tr><td>Conditionnel</td><td><strong>Hypothèse</strong> (avec « si » + imparfait), <strong>imaginaire</strong> et rêve, <strong>atténuation</strong> polie, information incertaine. Dans un récit au passé : futur dans le passé.</td></tr>
<tr><td>Subjonctif</td><td>Mode de l'éventuel : souhait, crainte, doute, volonté, but, concession.</td></tr>
<tr><td>Impératif</td><td>Ordre, conseil, prière, exhortation.</td></tr></table></div>
<aside class="cle"><p><strong>Le couple du récit</strong> : l'imparfait pose le décor (second plan), le passé simple fait surgir l'événement (premier plan). Le passage de l'un à l'autre signale souvent un nouveau mouvement du texte.</p></aside>` },
      { t: "quiz", titre: "Identifier le temps et sa valeur",
        questions: [
          { q: "Quelle est la valeur du présent ?", doc: "« L'homme est un loup pour l'homme. »", choix: ["Présent de vérité générale", "Présent de narration, qui rend l'action vivante", "Présent d'énonciation, au moment où l'on parle"], bon: 0, expl: "La phrase énonce une loi valable en tout temps." },
          { q: "Quel est le temps de « allais », et sa valeur ?", doc: "« Je m'en allais, les poings dans mes poches crevées »<span class=\"ref\">Rimbaud, « Ma Bohème »</span>", choix: ["Imparfait : une action qui dure et se répète, celle de l'errance", "Passé simple : une action brève, le départ de Charleville", "Conditionnel : une fugue imaginaire, que le poète n'a pas faite"], bon: 0,
            expl: "L'imparfait installe la fugue dans la durée : aucun début, aucune fin." },
          { q: "Quel est le temps de « demandai », et sa valeur ?", doc: "« J'entrais à Charleroi.<br>– Au Cabaret-Vert : je demandai des tartines »", choix: ["Passé simple : une action ponctuelle de premier plan", "Imparfait : une description de l'arrière-plan, le décor du cabaret", "Passé composé : une action passée dont le résultat touche le présent"], bon: 0,
            expl: "Après l'imparfait qui pose le cadre, le passé simple fait surgir l'événement." },
          { q: "Quelle est la valeur du futur ?", doc: "« Par les soirs bleus d'été, j'irai dans les sentiers »<span class=\"ref\">Rimbaud, « Sensation »</span>", choix: ["Un projet rêvé, présenté comme certain", "Un ordre que le poète se donne à lui-même", "Une vérité générale sur les soirs d'été"], bon: 0,
            expl: "Tout le poème est au futur : le bonheur est une promesse que le poète se fait." },
          { q: "Quel est le mode de « Sourirait », et sa valeur ?", doc: "« Souriant comme<br>Sourirait un enfant malade, il fait un somme »", choix: ["Conditionnel : une comparaison imaginaire", "Imparfait : une habitude de l'enfant", "Futur : une certitude sur l'avenir"], bon: 0,
            expl: "Le conditionnel présente le sourire de l'enfant malade comme une simple image. Mais le mot « malade » inquiète déjà." },
          { q: "Quel est le temps de « avais déchiré », et sa valeur ?", doc: "« Depuis huit jours, j'avais déchiré mes bottines »", choix: ["Plus-que-parfait : une action antérieure au moment du récit", "Passé composé : une action accomplie, liée au moment présent", "Imparfait : une action en cours qui dure depuis huit jours"], bon: 0,
            expl: "Les huit jours de marche précèdent l'entrée à Charleroi." },
          { q: "Quelle est la valeur de l'impératif ?", doc: "« Nature, berce-le chaudement »", choix: ["Une prière", "Un ordre militaire", "Un conseil"], bon: 0, expl: "Le poète ne commande pas à la Nature : il l'implore." },
          { q: "Quelle est la valeur du présent dans tout « Le Dormeur du val » (« C'est un trou de verdure », « Il dort ») ?", choix: ["Un présent de description, qui place le tableau sous les yeux du lecteur", "Un présent de vérité générale, qui fait du poème une leçon universelle", "Un présent d'habitude : le soldat vient dormir chaque jour dans ce val"], bon: 0,
            expl: "Le lecteur découvre la scène en même temps que le poète, jusqu'à la révélation finale." }
        ] }
    ]
  }
  ]
});
