/* Les petits princes passent le bac ! : moteur du site.
   Le contenu est dans les autres fichiers js/ (un par rubrique), qui remplissent le tableau SITE.
   Types d'étapes :
     lecon  : { t, titre, texte (HTML) }
     quiz   : { t, titre, intro?, questions:[{ q, doc?, choix:[…], bon (indice), expl, fixe? } ou { q, doc?, r:["réponse",…], expl }] }
     tri    : { t, titre, q, categories:[…], items:[{ txt, cat, expl? }] }
     ordre  : { t, titre, q, lignes:[… dans le bon ordre], expl? }
     ouvert : { t, titre, consigne, doc?, aide?, corrige (HTML), criteres:[…], oral?, chrono? (secondes) }
   Ajoutez les nouvelles étapes À LA FIN d'un module : la progression est enregistrée par position. */
(function () {
"use strict";
var CLE = "pilote-de-lignes-v1";
var etat = { fait: {}, brouillons: {}, theme: null };
try { var brut = localStorage.getItem(CLE); if (brut) { var lu = JSON.parse(brut); for (var k in lu) etat[k] = lu[k]; } } catch (e) {}
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) {} }

var app = document.getElementById("app");
var minuterie = null;
var MODS = {};
SITE.forEach(function (sec) { (sec.modules || []).forEach(function (m) { MODS[sec.id + "-" + m.id] = { sec: sec, mod: m }; }); });

function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
function melanger(t) { var a = t.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]/g, ""); }

/* Progression */
function cle(sec, mod) { return sec.id + "-" + mod.id; }
function faits(sec, mod) { var f = etat.fait[cle(sec, mod)] || []; var n = 0; for (var i = 0; i < mod.etapes.length; i++) if (f[i]) n++; return n; }
function pctSection(sec) {
  if (!sec.modules) return null;
  var n = 0, t = 0; sec.modules.forEach(function (m) { n += faits(sec, m); t += m.etapes.length; });
  return t ? Math.round(100 * n / t) : 0;
}
function majEntete(id) {
  var n = 0, t = 0;
  SITE.forEach(function (s) { (s.modules || []).forEach(function (m) { n += faits(s, m); t += m.etapes.length; }); });
  var p = t ? Math.round(100 * n / t) : 0;
  document.getElementById("stat-pct").textContent = p + " %";
  document.getElementById("jauge-pct").style.width = p + "%";
  document.querySelectorAll("#nav a").forEach(function (a) {
    if (a.dataset.id === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}
function prochaine() {
  for (var i = 0; i < SITE.length; i++) { var s = SITE[i]; if (!s.modules) continue;
    for (var j = 0; j < s.modules.length; j++) { var m = s.modules[j]; var f = faits(s, m); if (f > 0 && f < m.etapes.length) return { sec: s, mod: m }; } }
  for (i = 0; i < SITE.length; i++) { s = SITE[i]; if (!s.modules) continue;
    for (j = 0; j < s.modules.length; j++) { m = s.modules[j]; if (faits(s, m) < m.etapes.length) return { sec: s, mod: m }; } }
  return null;
}

/* Thème */
function appliquerTheme() { if (etat.theme) document.documentElement.setAttribute("data-theme", etat.theme); else document.documentElement.removeAttribute("data-theme"); }
document.getElementById("btn-theme").addEventListener("click", function () {
  var sombre = etat.theme ? etat.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  etat.theme = sombre ? "light" : "dark"; sauver(); appliquerTheme();
});
appliquerTheme();

/* Navigation */
document.getElementById("nav").innerHTML = SITE.map(function (s) { return '<a href="#' + s.id + '" data-id="' + s.id + '">' + s.court + "</a>"; }).join("");

/* Accueil */
function vueAccueil() {
  var p = prochaine();
  var html = '<section class="hero"><p class="surtitre">Bac de français · classe de Première</p>' +
    "<h1 tabindex=\"-1\">S'entraîner seul, ligne après ligne</h1>" +
    '<p class="chapo">Des leçons courtes, des exercices corrigés tout de suite et des ateliers guidés pour apprendre à commenter un texte et arriver prêt à l\'oral.</p>' +
    '<div class="actions">' + (p ? '<a class="btn" href="#' + cle(p.sec, p.mod) + '">' + (pctSection(p.sec) || faits(p.sec, p.mod) ? "Reprendre : " : "Commencer : ") + p.mod.titre + "</a>" : "") +
    '<a class="btn second" href="#vocabulaire">Chercher un mot</a></div>' +
    '<div class="epreuves"><div><b>L\'écrit : 4 heures</b>Commentaire de texte ou dissertation sur une œuvre du programme.</div>' +
    "<div><b>L'oral : 30 min + 20 min</b>Lecture, explication linéaire, question de grammaire, puis entretien sur l'œuvre choisie.</div></div></section>" +
    '<ul class="rubriques">';
  SITE.forEach(function (s, i) {
    var pc = pctSection(s);
    html += '<li><a href="#' + s.id + '"><span class="num">' + ("0" + (i + 1)).slice(-2) + "</span><h2>" + s.titre + "</h2><p>" + s.sous + "</p>" +
      (pc === null ? "" : '<span class="jauge" role="img" aria-label="' + pc + ' % fait"><i style="width:' + pc + '%"></i></span>') + "</a></li>";
  });
  app.innerHTML = html + "</ul>";
  majEntete("");
}

/* Rubrique */
function vueSection(sec) {
  var html = '<p class="fil"><a href="#accueil">← Accueil</a></p><h1 tabindex="-1">' + sec.titre + '</h1><p class="muet">' + sec.intro + '</p><ol class="plan">';
  sec.modules.forEach(function (m, i) {
    var f = faits(sec, m), t = m.etapes.length;
    html += '<li data-num="' + (i + 1) + '" class="' + (f === t ? "fini" : f ? "encours" : "") + '"><a href="#' + cle(sec, m) + '"><em>' + f + " / " + t + "</em><b>" + m.titre + "</b><span>" + m.resume + "</span></a></li>";
  });
  html += "</ol>";
  if (sec.id === "oral" && typeof blocTextesOral === "function") html += blocTextesOral();
  app.innerHTML = html;
  majEntete(sec.id);
}

/* Module */
function vueModule(sec, mod, i) {
  var id = cle(sec, mod), f = etat.fait[id] || (etat.fait[id] = []);
  if (i === undefined) { i = 0; while (i < mod.etapes.length && f[i]) i++; if (i >= mod.etapes.length) i = 0; }
  var e = mod.etapes[i];
  var noms = { lecon: "Leçon", quiz: "Exercice", tri: "Exercice", ordre: "Exercice", ouvert: e.oral ? "À l'oral" : "À toi d'écrire" };
  app.innerHTML = '<p class="fil"><a href="#' + sec.id + '">← ' + sec.titre + '</a></p><h1 tabindex="-1">' + mod.titre + '</h1><div class="pastilles" role="group" aria-label="Étapes du module"></div>' +
    '<section class="etape"><p class="genre">' + noms[e.t] + " · étape " + (i + 1) + " sur " + mod.etapes.length + "</p><h2>" + e.titre + '</h2><div class="zone"></div><div class="suite"></div></section>';
  var past = app.querySelector(".pastilles");
  mod.etapes.forEach(function (x, j) {
    var b = el('<button type="button">' + (j + 1) + "</button>");
    b.title = x.titre; if (f[j]) b.className = "fait"; if (j === i) b.setAttribute("aria-current", "step");
    b.addEventListener("click", function () { vueModule(sec, mod, j); }); past.appendChild(b);
  });
  var zone = app.querySelector(".zone"), suite = app.querySelector(".suite");
  function fin() {
    f[i] = true; sauver(); majEntete(sec.id);
    past.children[i].classList.add("fait");
    if (suite.firstChild) return;
    if (i + 1 < mod.etapes.length) {
      var b = el('<div class="actions"><button class="btn" type="button">Étape suivante →</button></div>');
      b.firstChild.addEventListener("click", function () { vueModule(sec, mod, i + 1); }); suite.appendChild(b);
    } else {
      var k = sec.modules.indexOf(mod), nx = sec.modules[k + 1];
      suite.appendChild(el('<div class="fin-module"><strong>Module terminé.</strong> ' + (faits(sec, mod) < mod.etapes.length ? "Il te reste des étapes non validées : les pastilles grises ci-dessus." : "Toutes les étapes sont validées.") +
        '<div class="actions">' + (nx ? '<a class="btn" href="#' + cle(sec, nx) + '">Module suivant : ' + nx.titre + "</a>" : "") + '<a class="btn second" href="#' + sec.id + '">Retour à la rubrique</a></div></div>'));
    }
  }
  ({ lecon: etapeLecon, quiz: etapeQuiz, tri: etapeTri, ordre: etapeOrdre, ouvert: etapeOuvert })[e.t](e, zone, fin, id + ":" + i);
  majEntete(sec.id);
  window.scrollTo(0, 0);
}

function etapeLecon(e, zone, fin) {
  zone.innerHTML = '<div class="lecon">' + e.texte + '</div><div class="actions"><button class="btn" type="button">J\'ai lu et compris</button></div>';
  zone.querySelector(".btn").addEventListener("click", function () { this.parentNode.remove(); fin(); });
}

function etapeTri(e, zone, fin) {
  etapeQuiz({ intro: e.intro, cats: true, questions: melanger(e.items).map(function (it) {
    return { q: e.q, doc: it.txt, choix: e.categories, bon: e.categories.indexOf(it.cat), expl: it.expl || "", fixe: true };
  }) }, zone, fin);
}

function etapeQuiz(e, zone, fin) {
  var n = 0, score = 0, qs = e.questions;
  function poser() {
    var q = qs[n];
    zone.innerHTML = (e.intro && n === 0 ? '<div class="lecon">' + e.intro + "</div>" : "") + '<p class="compteur">Question ' + (n + 1) + " sur " + qs.length + "</p>" +
      (q.doc ? '<blockquote class="doc">' + q.doc + "</blockquote>" : "") + '<p class="question">' + q.q + '</p><div class="reponses' + (e.cats ? " cats" : "") + '"></div><div class="retour" aria-live="polite"></div>';
    var rep = zone.querySelector(".reponses"), ret = zone.querySelector(".retour");
    function conclure(ok, bonne) {
      if (ok) score++;
      ret.innerHTML = '<p class="verdict ' + (ok ? "ok" : "ko") + '">' + (ok ? "Exact." : "Pas tout à fait." + (bonne ? " Réponse attendue : " + bonne : "")) + "</p>" + (q.expl ? "<p>" + q.expl + "</p>" : "") +
        '<div class="actions"><button class="btn" type="button">' + (n + 1 < qs.length ? "Question suivante →" : "Voir mon résultat") + "</button></div>";
      var b = ret.querySelector(".btn");
      b.addEventListener("click", function () { n++; if (n < qs.length) poser(); else bilan(); });
      b.focus();
    }
    if (q.r) {
      rep.className = "saisie";
      rep.innerHTML = '<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ta réponse"><button class="btn" type="button">Vérifier</button>';
      var inp = rep.querySelector("input"), bt = rep.querySelector("button");
      var verifier = function () {
        if (!inp.value.trim() || inp.disabled) return;
        inp.disabled = true; bt.disabled = true;
        var v = norm(inp.value);
        conclure(q.r.some(function (r) { return norm(r) === v; }), q.r[0]);
      };
      bt.addEventListener("click", verifier);
      inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter") verifier(); });
    } else {
      var ordre = q.choix.map(function (c, i) { return i; });
      if (!q.fixe) ordre = melanger(ordre);
      ordre.forEach(function (i) {
        var b = el('<button type="button" class="choix">' + q.choix[i] + "</button>");
        b.addEventListener("click", function () {
          rep.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          if (i !== q.bon) b.classList.add("faux");
          rep.querySelectorAll("button")[ordre.indexOf(q.bon)].classList.add("bon");
          conclure(i === q.bon);
        });
        rep.appendChild(b);
      });
    }
  }
  function bilan() {
    var pc = score / qs.length;
    zone.innerHTML = '<div class="bilan"><span class="note">' + score + " / " + qs.length + "</span><p>" +
      (pc === 1 ? "Sans faute : c'est acquis." : pc >= .7 ? "C'est solide. Relis les explications des questions manquées." : pc >= .5 ? "La base est là, mais refais la série pour l'ancrer." : "Reprends la leçon du module, puis recommence la série.") +
      '</p><div class="actions"><button class="btn second" type="button">Recommencer la série</button></div></div>';
    zone.querySelector(".btn").addEventListener("click", function () { n = 0; score = 0; poser(); });
    if (pc >= .5) fin();
  }
  poser();
}

function etapeOrdre(e, zone, fin) {
  function monter() {
    zone.innerHTML = '<p class="question">' + e.q + '</p><ol class="range"></ol><div class="reponses aranger"></div><div class="retour" aria-live="polite"></div>';
    var ol = zone.querySelector("ol"), pool = zone.querySelector(".aranger"), ret = zone.querySelector(".retour"), choisi = [];
    melanger(e.lignes).forEach(function (l) {
      var b = el('<button type="button" class="choix">' + l + "</button>");
      b.addEventListener("click", function () {
        choisi.push(l); b.remove(); ol.appendChild(el("<li>" + l + "</li>"));
        if (choisi.length === e.lignes.length) {
          var ok = choisi.every(function (x, i) { return x === e.lignes[i]; });
          ret.innerHTML = '<p class="verdict ' + (ok ? "ok" : "ko") + '">' + (ok ? "C'est le bon ordre." : "Ce n'est pas encore le bon ordre.") + "</p>" + (ok && e.expl ? "<p>" + e.expl + "</p>" : "") +
            (ok ? "" : '<div class="actions"><button class="btn second" type="button">Réessayer</button></div>');
          if (ok) fin(); else ret.querySelector(".btn").addEventListener("click", monter);
        }
      });
      pool.appendChild(b);
    });
  }
  monter();
}

function etapeOuvert(e, zone, fin, cleBrouillon) {
  var html = '<div class="lecon">' + e.consigne + "</div>" + (e.doc ? '<blockquote class="doc">' + e.doc + "</blockquote>" : "") +
    (e.aide ? '<details class="aide"><summary>Un coup de pouce</summary>' + e.aide + "</details>" : "");
  if (e.chrono) html += '<div class="chrono"><button class="btn second" type="button" id="go">Lancer le chrono</button><output aria-live="off"></output></div>';
  html += '<label class="muet" for="brouillon">' + (e.oral ? "Tes notes de préparation (facultatif) :" : "Ta réponse (enregistrée dans ce navigateur) :") + '</label><textarea id="brouillon"></textarea>' +
    '<div class="actions"><button class="btn" type="button" id="voir">Voir le corrigé</button></div><p class="muet" id="msg" aria-live="polite"></p><div class="lieu"></div>';
  zone.innerHTML = html;
  var ta = zone.querySelector("textarea"), msg = zone.querySelector("#msg");
  ta.value = etat.brouillons[cleBrouillon] || "";
  ta.addEventListener("input", function () { etat.brouillons[cleBrouillon] = ta.value; sauver(); });
  if (e.chrono) {
    var out = zone.querySelector("output"), reste = e.chrono;
    var aff = function () { out.textContent = Math.floor(reste / 60) + ":" + ("0" + reste % 60).slice(-2); };
    aff();
    zone.querySelector("#go").addEventListener("click", function () {
      clearInterval(minuterie); reste = e.chrono; out.className = ""; aff();
      minuterie = setInterval(function () { reste--; aff(); if (reste <= 0) { clearInterval(minuterie); out.className = "fin"; out.textContent = "Temps écoulé"; } }, 1000);
    });
  }
  zone.querySelector("#voir").addEventListener("click", function () {
    if (!e.oral && ta.value.trim().length < 40) { msg.textContent = "Écris d'abord ta réponse, même imparfaite : le corrigé ne t'apprend quelque chose que si tu as cherché."; ta.focus(); return; }
    msg.textContent = ""; this.parentNode.remove();
    var c = el('<div class="corrige"><h3>Corrigé</h3>' + e.corrige + "<h3>Compare avec ta réponse</h3><ul class=\"criteres\">" +
      e.criteres.map(function (x) { return '<li><label><input type="checkbox"> <span>' + x + "</span></label></li>"; }).join("") +
      '</ul><div class="actions"><button class="btn" type="button">J\'ai comparé : valider l\'étape</button></div><p class="muet"></p></div>');
    zone.querySelector(".lieu").appendChild(c);
    c.querySelector(".btn").addEventListener("click", function () {
      var n = c.querySelectorAll("input:checked").length, t = e.criteres.length;
      c.querySelector("p.muet").textContent = n + " critère" + (n > 1 ? "s" : "") + " sur " + t + ". " + (n === t ? "Réponse complète." : "Note ce qui manquait : c'est ce qu'il faudra penser à dire la prochaine fois.");
      this.parentNode.remove(); fin();
    });
  });
}

/* Vocabulaire */
function vueLexique(sec) {
  var cats = []; LEXIQUE.forEach(function (x) { if (cats.indexOf(x.c) < 0) cats.push(x.c); });
  app.innerHTML = '<p class="fil"><a href="#accueil">← Accueil</a></p><h1 tabindex="-1">' + sec.titre + '</h1><p class="muet">' + sec.intro + "</p>" +
    '<div class="outils"><input type="search" placeholder="Chercher un mot ou une idée (ex. : narrateur, vers, ironie)" aria-label="Chercher dans le vocabulaire">' +
    '<div class="puces" role="group" aria-label="Filtrer par domaine"><button type="button" aria-pressed="true" data-c="">Tout</button>' +
    cats.map(function (c) { return '<button type="button" aria-pressed="false" data-c="' + c + '">' + c + "</button>"; }).join("") + "</div>" +
    '<div class="actions" style="margin:0"><button class="btn" type="button" id="jouer">S\'entraîner : 10 définitions</button></div></div><div id="liste"></div>';
  var inp = app.querySelector("input"), liste = app.querySelector("#liste"), cat = "";
  function dessiner() {
    var v = norm(inp.value);
    var t = LEXIQUE.filter(function (x) { return (!cat || x.c === cat) && (!v || norm(x.m + x.d + (x.ex || "")).indexOf(v) >= 0); })
      .sort(function (a, b) { return a.m.localeCompare(b.m, "fr"); });
    liste.innerHTML = t.length ? '<p class="muet">' + t.length + " mot" + (t.length > 1 ? "s" : "") + '</p><dl class="lexique">' + t.map(function (x) {
      return "<div><dt>" + x.m + "<small>" + x.c + "</small></dt><dd>" + x.d + (x.ex ? " <i>" + x.ex + "</i>" : "") + "</dd></div>";
    }).join("") + "</dl>" : '<p class="muet">Aucun mot ne correspond. Essaie un autre terme, ou retire le filtre.</p>';
  }
  inp.addEventListener("input", dessiner);
  app.querySelectorAll(".puces button").forEach(function (b) {
    b.addEventListener("click", function () {
      cat = b.dataset.c;
      app.querySelectorAll(".puces button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      dessiner();
    });
  });
  app.querySelector("#jouer").addEventListener("click", function () {
    var base = LEXIQUE.filter(function (x) { return !cat || x.c === cat; });
    var qs = melanger(base).slice(0, 10).map(function (x) {
      var autres = melanger(LEXIQUE.filter(function (y) { return y !== x && y.c === x.c; })).slice(0, 3);
      var choix = melanger([x].concat(autres));
      return { q: "Quel mot correspond à cette définition ?", doc: x.d, choix: choix.map(function (y) { return y.m; }), bon: choix.indexOf(x), expl: x.ex ? "Exemple : " + x.ex : "", fixe: true };
    });
    liste.innerHTML = '<section class="etape"><p class="genre">Entraînement' + (cat ? " · " + cat : "") + '</p><div class="zone"></div><div class="actions"><button class="btn second" type="button">Revenir à la liste</button></div></section>';
    etapeQuiz({ questions: qs }, liste.querySelector(".zone"), function () {});
    liste.querySelector(".etape > .actions .btn").addEventListener("click", dessiner);
  });
  dessiner();
  majEntete(sec.id);
}

/* Routage : un simple #nom par vue */
function route() {
  clearInterval(minuterie);
  var h = (location.hash || "#accueil").slice(1);
  var sec = SITE.filter(function (s) { return s.id === h; })[0];
  if (sec) { if (sec.lexique) vueLexique(sec); else vueSection(sec); }
  else if (MODS[h]) vueModule(MODS[h].sec, MODS[h].mod);
  else if (typeof TEXTE_PAR_ID !== "undefined" && TEXTE_PAR_ID[h]) { vueTexte(app, TEXTE_PAR_ID[h]); majEntete("oral"); }
  else vueAccueil();
  window.scrollTo(0, 0);
  var h1 = app.querySelector("h1"); if (h1) h1.focus({ preventScroll: true });
}
window.addEventListener("hashchange", route);
route();
})();
