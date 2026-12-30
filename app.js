"use strict";

/* ---------- Jeux et déblocages ---------- */

// `defi` et `but` : ce qu'il faut réussir dans le jeu précédent pour ouvrir celui-ci.
const JEUX = [
  { id: "av", alcool: "La Corona", flacon: "corona", nom: "Action ou vérité", regle: "Tu le fais, tu le dis, ou tu bois.", lancer: jouerActionVerite },
  { id: "hardcore", libre: true, alcool: "Le Jägermeister", flacon: "jager", nom: "Hardcore", regle: "Les questions qui niquent des amitiés.", lancer: jouerHardcore },
  { id: "pm", alcool: "Le Ricard", flacon: "ricard", nom: "Plus ou moins", regle: "La prochaine carte, plus haute ou plus basse ? Tu te plantes, tu bois.", defi: "Réussir 10 actions ou vérités sans chialer", but: 10, lancer: jouerPlusOuMoins },
  { id: "jamais", alcool: "Le Malibu", flacon: "malibu", nom: "J'ai jamais", regle: "Si tu l'as déjà fait, gros dégueulasse, tu bois.", defi: "5 bonnes réponses de suite à Plus ou moins", but: 5, lancer: jouerJamais },
  { id: "qui", alcool: "Le Get 27", flacon: "get", nom: "Qui pourrait…", regle: "Le plus balancé du groupe boit.", defi: "Un « j'ai jamais » où tout le monde boit", but: 1, lancer: jouerQui },
  { id: "bombe", alcool: "L'Absolut", flacon: "absolut", nom: "La bombe", regle: "Un mot du thème, et tu refiles le truc avant que ça pète.", defi: "Un vote unanime à Qui pourrait…", but: 1, lancer: jouerBombe },
  { id: "roi", alcool: "Le Hennessy", flacon: "hennessy", nom: "Le Roi", regle: "Chaque carte a sa règle à la con.", defi: "Une même personne survit à 3 bombes de suite", but: 3, lancer: jouerRoi },
  { id: "pref", alcool: "Le Captain Morgan", flacon: "captain", nom: "Tu préfères", regle: "Deux choix de merde. La minorité boit.", defi: "Tirer le quatrième roi", but: 1, lancer: jouerPreferes },
  { id: "reflexe", alcool: "La Skyy", flacon: "skyy", nom: "Réflexes", regle: "Le doigt le plus mou boit.", defi: "Finir seul contre tous à Tu préfères", but: 1, lancer: jouerReflexes },
  { id: "imposteur", alcool: "Le Jack Daniel's", flacon: "jack", nom: "L'imposteur", regle: "Y en a un qu'a pas le même mot. Trouvez cet enfoiré.", defi: "Réagir en moins de 300 ms à Réflexes", but: 1, lancer: jouerImposteur },
  // Les jeux des bêtes (jeux-betes.js et jeux-gestes.js) : ouverts dès le départ.
  { id: "pmu", libre: true, alcool: "Le Pastis 51", flacon: "51", nom: "Le PMU", regle: "Mise tes gorgées sur une bête. Elle perd, tu bois.", lancer: jouerPMU },
  { id: "proces", libre: true, alcool: "La Poliakov", flacon: "poliakov", nom: "Le tribunal", regle: "Accusé de saloperies, défends-toi ou bois.", lancer: jouerProces },
  { id: "saucisson", libre: true, alcool: "La Villageoise", flacon: "villageoise", nom: "Le saucisson", regle: "Pique des rondelles au clebs sans le réveiller.", lancer: jouerSaucisson },
  { id: "pression", libre: true, alcool: "La Heineken", flacon: "heineken", nom: "La pression", regle: "Sers la pinte pile au trait. Le pire serveur boit.", lancer: jouerPression },
  { id: "taffe", libre: true, alcool: "La Desperados", flacon: "desperados", nom: "La taffe", regle: "Lâche avant qu'il tousse, ou bois tout.", lancer: jouerTaffe },
  { id: "jardin", libre: true, alcool: "La Suze", flacon: "suze", nom: "Le jardin piégé", regle: "Le clebs a chié partout. Retiens où, et traverse.", lancer: () => jouerJardin() },
  { id: "corde", libre: true, alcool: "La 1664", flacon: "1664", nom: "Tir au sauciflard", regle: "À deux, chacun tire son bout. Le plus mou boit.", lancer: () => jouerCorde() },
  { id: "droit", libre: true, alcool: "Le Ballantine's", flacon: "ballantines", nom: "Marche droit", regle: "Suis la ligne sans trembler. Le plus bourré reboit.", lancer: () => jouerDroit() },
  { id: "bonneteau", libre: true, alcool: "Le Bacardi", flacon: "bacardi", nom: "Le bonneteau", regle: "Suis la pinte des yeux. T'as rien vu, tu bois.", lancer: () => jouerBonneteau() },
  { id: "boule", libre: true, alcool: "Le Baileys", flacon: "baileys", nom: "La boule de poils", regle: "Appuie sur son bide. S'il gerbe sur toi, tu bois.", lancer: () => jouerBoule() },
  { id: "chorale", libre: true, alcool: "Le Cointreau", flacon: "cointreau", nom: "La chorale", regle: "Refais les cris dans l'ordre. Tu te plantes, tu bois.", lancer: () => jouerChorale() },
  { id: "puces", libre: true, alcool: "Le Campari", flacon: "campari", nom: "Les puces", regle: "Éclate les puces du clebs. Le plus lent boit.", lancer: () => jouerPuces() },
  { id: "bluff", libre: true, alcool: "La Smirnoff", flacon: "smirnoff", nom: "Le bluff", regle: "Annonce tes dés, vrai ou pipeau. Grillé, tu bois.", lancer: () => jouerBluff() },
  { id: "griffe", libre: true, alcool: "La Passoã", flacon: "passoa", nom: "La griffe", regle: "Un doigt chacun sur l'écran. Le chat en griffe un.", lancer: () => jouerGriffe() },
  { id: "tour", libre: true, alcool: "La Leffe", flacon: "leffe", nom: "La tour de verres", regle: "Empile les verres. Qui fait tout péter boit tout.", lancer: () => jouerTour() }
];
// Les trois rayons du bar : on passe de l'un à l'autre en faisant glisser les étagères.
const RAYONS = [{ nom: "Classiques", jeux: JEUX.slice(0, 10) }, { nom: "Nouveaux", jeux: JEUX.slice(15) }, { nom: "Bêtes", jeux: JEUX.slice(10, 15) }];
// Cinq bouteilles à la fois, pour qu'on les voie vraiment.
const PAGES = RAYONS.flatMap((r, rayon) => Array.from({ length: Math.ceil(r.jeux.length / 5) }, (_, k, sur = Math.ceil(r.jeux.length / 5)) => ({ rayon, n: k + 1, sur, jeux: r.jeux.slice(k * 5, k * 5 + 5) })));
const TITRES = { equipes: "Par équipes" };
const jeu = id => JEUX.find(j => j.id === id);

/* ---------- Sauvegarde ---------- */

const CLE = "la-tournee-v1";
const ENSEIGNE = `<h1 class="enseigne"><img src="images/enseigne.webp" width="1100" height="600" alt="J&amp;J. Dans un quart d'heure tu vomis"></h1>`;
const LIBRES = JEUX.filter(j => j.libre).map(j => j.id);
const partieNeuve = () => ({ joueurs: [], ouverts: ["av", ...LIBRES], prog: {}, tour: 0, sacs: {}, survie: [], sansSurprise: 0, sansArret: 0, arrets: 0, culSec: 0, dejaCulSec: [], gorgees: 0, bu: {}, muet: false, salle: true });
let etat = charger();

function charger() {
  try {
    const lu = JSON.parse(localStorage.getItem(CLE));
    if (lu && Array.isArray(lu.joueurs) && Array.isArray(lu.ouverts)) {
      const p = Object.assign(partieNeuve(), lu);
      p.ouverts = [...new Set([...p.ouverts, ...LIBRES])];
      return p;
    }
  } catch (e) { /* sauvegarde absente ou illisible : on repart de zéro */ }
  return partieNeuve();
}
function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* navigation privée */ }
}

/* ---------- Petits outils ---------- */

const app = document.getElementById("app");
const hasard = n => Math.floor(Math.random() * n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]))
  .replace(/ ([:!?»])/g, "\u00A0$1").replace(/« /g, "«\u00A0"); // la ponctuation ne passe jamais seule à la ligne
const gorgees = n => n + (n > 1 ? " gorgées" : " gorgée");
const liste = noms => noms.length < 2 ? noms.join("") : noms.slice(0, -1).join(", ") + " et " + noms[noms.length - 1];
const nom = i => etat.joueurs[i].nom;
// Chacun a sa couleur de néon, la même toute la soirée.
// Des couleurs d'émail, comme les vieilles plaques.
const COULEURS = ["#D8452E", "#3C9DB0", "#E8B53A", "#6BA653", "#E8842F", "#9A6BB5", "#E39AA0", "#86C9A8", "#A83248", "#BCC74E", "#5B82D6", "#F0DFB8"];
const teinte = i => `style="--qui:${COULEURS[i % COULEURS.length]}"`;
const taille = i => nom(i).length > 8 ? "long" : "";
const actif = () => etat.tour % etat.joueurs.length;

function melanger(t) {
  for (let i = t.length - 1; i > 0; i--) { const k = hasard(i + 1); [t[i], t[k]] = [t[k], t[i]]; }
  return t;
}
// Pioche sans répétition : tout le paquet passe avant qu'une carte revienne.
function piocher(paquet) {
  const cartes = CONTENU[paquet];
  let sac = (etat.sacs[paquet] || []).filter(i => i < cartes.length);
  if (!sac.length) sac = melanger(cartes.map((_, i) => i));
  const carte = cartes[sac.pop()];
  etat.sacs[paquet] = sac;
  sauver();
  return carte;
}
// Le texte affiché, sans les balises : c'est ce que l'animateur lit à voix haute.
const brut = t => { const d = document.createElement("div"); d.innerHTML = t; return d.textContent.replace(/\s+/g, " "); };
function remplir(texte, i) {
  const autres = etat.joueurs.map((_, k) => k).filter(k => k !== i), autre = autres[hasard(autres.length)];
  return esc(texte).replace(/[\wÀ-ÿ]+-[\wÀ-ÿ]+/g, m => m.length < 15 ? `<span class="uni">${m}</span>` : m).replace(/\{x\}/g, () => `<b class="lui" ${teinte(autre)}>${esc(nom(autre))}</b>`);
}

/* ---------- Écrans ---------- */

// Chaque écran attend un appui sur un bouton [data-v] et renvoie sa valeur.
// Quitter un jeu affiche simplement un autre écran : l'ancien n'aura jamais de réponse.
let repondre = null, pretA = 0, minuteurs = [];

// `dit` : ce qui se passe, pour que les bêtes réagissent (voir animaux.js).
function ecran(fond, html, { attente = 250, dit } = {}) {
  arreterMinuteurs();
  if (window.Ambiance) Ambiance.balayer();
  document.body.dataset.fond = fond;
  if (/^(boire|culsec|stop)$/.test(fond)) Brouhaha.exciter();
  app.innerHTML = html;
  ajuster();
  requestAnimationFrame(ajuster); // certains jeux ajoutent leurs boutons juste après
  Animaux.scene(fond, dit);
  window.scrollTo(0, 0);
  pretA = performance.now() + attente;
  return new Promise(r => { repondre = r; });
}
// Sur grand écran, le prénom et la question sont énormes : on les réduit juste assez pour que tout tienne sans faire défiler.
const GRAND = matchMedia("(min-width: 48rem)");
function ajuster() {
  const page = document.documentElement;
  page.style.removeProperty("--zoom");
  if (GRAND.matches) for (let z = 1; z > .5 && page.scrollHeight > innerHeight + 1;) page.style.setProperty("--zoom", (z -= .06).toFixed(2));
}
addEventListener("resize", ajuster);
if (document.fonts) document.fonts.ready.then(ajuster);
function arreterMinuteurs() { minuteurs.forEach(clearTimeout); minuteurs = []; }
function dans(ms, f) {
  minuteurs.push(setTimeout(f, ms));
  // Un écran chronométré ne peut pas être mis en pause : pas de duel à ce moment-là.
  const b = app.querySelector("[data-duel]");
  if (b) b.style.visibility = "hidden";
}

app.addEventListener("click", e => {
  contexteAudio(); // iOS n'autorise le son qu'à partir d'un geste
  Brouhaha.lancer();
  Animaux.reveil();
  garderAllume();
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  if (b.hasAttribute("data-menu")) return quitter();
  if (b.hasAttribute("data-duel")) return performance.now() >= pretA ? ouvrirDuel() : undefined;
  if (b.hasAttribute("data-v") && repondre && performance.now() >= pretA) {
    const r = repondre;
    if (!b.hasAttribute("data-reste")) repondre = null;
    r(b.dataset.v);
  }
});

let enDuel = false;
// Empêche l'écran de s'éteindre pendant la partie, quand le téléphone le permet.
let veille = null;
async function garderAllume() {
  if (veille || !navigator.wakeLock || document.visibilityState !== "visible") return;
  veille = "demande";
  try { veille = await navigator.wakeLock.request("screen"); veille.addEventListener("release", () => { veille = null; }); } catch (e) { veille = null; }
}
document.addEventListener("visibilitychange", garderAllume);

const haut = id => `<header class="haut"><button class="retour" data-menu>Bar</button><span>${id ? esc(TITRES[id] || jeu(id).nom) : ""}</span>${enDuel ? "<i></i>" : `<button class="defier" data-duel>Duel</button>`}</header>`;
const bouton = (v, texte, genre = "") => `<button class="bouton ${genre}" data-v="${v}">${texte}</button>`;
// La plaque au néon : le prénom de la personne concernée, impossible à rater.
const cible = (i, avant = "", apres = "") => `<p class="cible ${taille(i)}" ${teinte(i)}>${avant ? `<span>${avant}</span> ` : ""}<b>${esc(nom(i))}</b>${apres ? ` <span>${apres}</span>` : ""}</p>`;
const page = (id, qui, corps, actions) =>
  `${haut(id)}<section class="scene"><div class="carton">${qui && qui[0] !== "<" ? `<p class="qui">${qui}</p>` : qui}${corps}</div></section><footer class="actions">${actions}</footer>`;

function lancerJeu(id) {
  etat.dernier = id;
  sauver();
  try { history.pushState({ jeu: id }, ""); } catch (e) { /* sans importance */ }
  if (Date.now() >= etat.culSec) planifierCulSec();
  Animaux.changer();
  if (id === "equipes") jouerEquipes(); else jeu(id).lancer();
}
function quitter() {
  if (history.state && history.state.jeu) history.back(); else menu();
}
window.addEventListener("popstate", () => { etat.joueurs.length >= 2 ? menu() : reglerJoueurs(); });

/* ---------- Bouteilles ---------- */

const CADENAS = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="18" width="22" height="17" rx="4" fill="currentColor"/><path d="M13 18v-5a7 7 0 0114 0v5" fill="none" stroke="currentColor" stroke-width="4"/></svg>`;
const bouteille = (j, ouverte) => `<i class="bouteille ${ouverte ? "pleine" : "fermee"}"><img src="images/b-${j.flacon}.webp" alt="">${ouverte ? "" : CADENAS}</i>`;


// Cinq vraies bouteilles derrière les clients, d'autres à chaque partie.
function garnir() { document.querySelector(".cinq").innerHTML = melanger(JEUX.map(j => j.flacon)).slice(0, 5).map(f => `<img src="images/b-${f}.webp" alt="">`).join(""); }

/* ---------- Joueurs et menu ---------- */

async function reglerJoueurs(erreur = "") {
  let lignes = etat.joueurs.map(j => ({ ...j }));
  while (lignes.length < 3) lignes.push({ nom: "", gage: false });
  for (;;) {
    const attente = ecran("table", `
      <section class="scene reglage">
        ${ENSEIGNE}
        <div class="carton"><h2 class="moyen">C'est qui, les ivrognes ?</h2>
        <p class="aide">Mettez vos prénoms dans l'ordre autour de la table. « Gages », c'est pour ceux qui boivent pas : ils prennent des gages à la place.</p>
        <div class="lignes">${lignes.map((l, i) => `
          <div class="ligne">
            <input type="text" maxlength="14" value="${esc(l.nom)}" placeholder="Prénom" aria-label="Prénom du joueur ${i + 1}" autocomplete="off" enterkeyhint="next">
            <label class="gage"><input type="checkbox" ${l.gage ? "checked" : ""}><span>Gages</span></label>
          </div>`).join("")}
        </div>
        ${lignes.length < 12 ? bouton("plus", "Ajouter un poivrot", "discret") : ""}
        <p class="erreur" role="alert">${erreur}</p></div>
      </section>
      <footer class="actions">${bouton("ok", "On se la met")}
        <p class="note">18 ans minimum, y a que des horreurs. Et si t'as bu, tu touches pas à une bagnole.</p></footer>`);
    if (erreur) app.querySelector(".erreur").scrollIntoView({ block: "center" }); // sur un petit écran, le bouton du bas la cachait
    const v = await attente;
    lignes = [...app.querySelectorAll(".ligne")].map(d => ({
      nom: d.querySelector("[type=text]").value.trim(), gage: d.querySelector("[type=checkbox]").checked
    }));
    erreur = "";
    if (v === "plus") { lignes.push({ nom: "", gage: false }); continue; }
    const remplies = lignes.filter(l => l.nom);
    if (remplies.length < 2) { erreur = "Faut être au moins deux. Boire seul, c'est un autre problème."; continue; }
    if (new Set(remplies.map(l => l.nom.toLowerCase())).size < remplies.length) { erreur = "Y en a deux avec le même prénom. Ajoutez une initiale ou une insulte."; continue; }
    etat.joueurs = remplies;
    etat.survie = [];
    etat.dejaCulSec = [];
    etat.bu = {};
    etat.fuites = {};
    etat.tour = 0;
    sauver();
    return menu();
  }
}

async function menu() {
  Animaux.changer(); // le barman aussi change tout le temps
  garnir();
  enDuel = tourAvance = false;
  const ouvert = j => etat.ouverts.includes(j.id);
  const flacon = j => `<button class="flacon" data-b="${j.id}" aria-pressed="false" aria-label="${esc(j.nom)}${ouvert(j) ? "" : ", bouteille fermée"}">${bouteille(j, ouvert(j))}<span>${esc(j.nom)}</span></button>`;
  const attente = ecran("bar", `
    <section class="menu">
      ${ENSEIGNE}
      <div class="etageres">${PAGES.map(p => `<div class="rayon"><div class="etagere">${p.jeux.map(flacon).join("")}</div></div>`).join("")}</div>
      <div class="onglets"><button class="fleche" data-sens="-1" aria-label="Les cinq d'avant">‹</button>${RAYONS.map((r, k) => `<button data-rayon="${k}">${r.nom}</button>`).join("")}<button class="fleche" data-sens="1" aria-label="Les cinq suivantes">›</button></div>
      <div class="comptoir"><div class="service">${Animaux.html(Animaux.hote(), "patron")}<div class="bulle" aria-live="polite"></div></div>
        <div class="zinc"><div class="choix"></div>
          <div class="paire">${`<button class="bouton second" data-duel>Duel</button>`}${bouton("equipes", "Par équipes", "second")}</div>
          <div class="bas">${bouton("joueurs", "Joueurs", "discret")}${bouton("voix", etat.muet ? "Son coupé" : etat.salle ? "Son allumé" : "Sans brouhaha", "discret")}${bouton("neuf", "Tout effacer", "discret")}</div></div>
      </div>
    </section>`);
  let accueil = Animaux.dire("menu");
  const montrer = id => {
    const j = jeu(id), fait = etat.prog[id] || 0;
    app.querySelectorAll(".flacon").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.b === id)));
    app.querySelector(".bulle").innerHTML = `<p>${accueil ? esc(accueil.texte) : `${esc(j.alcool)}, c'est <b>${esc(j.nom)}</b>.`}</p><p>${ouvert(j) ? esc(j.regle) : `Pour l'ouvrir : ${esc(j.defi[0].toLowerCase() + j.defi.slice(1))}.`}</p>`;
    app.querySelector(".choix").innerHTML = ouvert(j) ? bouton(id, "Jouer")
      : `<p class="scelle">Pas touche, fermée${j.but > 1 ? `, ${fait} sur ${j.but}` : ""}</p>`;
    // Le patron penche la tête vers la bouteille.
    const b = app.querySelector(`[data-b="${id}"]`).getBoundingClientRect(), t = app.querySelector(".tete").getBoundingClientRect();
    const dx = b.x + b.width / 2 - t.x - t.width / 2;
    app.querySelector(".regard").style.transform = `rotate(${(dx / innerWidth * 14).toFixed(1)}deg)`;
  };
  const rayons = app.querySelector(".etageres"), onglets = [...app.querySelectorAll("[data-rayon]")];
  const page5 = () => Math.round(rayons.scrollLeft / rayons.clientWidth), aller = k => rayons.scrollTo({ left: (k + PAGES.length) % PAGES.length * rayons.clientWidth, behavior: "smooth" });
  const allumer = () => {
    const p = PAGES[page5()] || PAGES[0];
    onglets.forEach((b, n) => { b.setAttribute("aria-pressed", String(n === p.rayon)); b.textContent = RAYONS[n].nom + (n === p.rayon && p.sur > 1 ? ` ${p.n}/${p.sur}` : ""); });
  };
  onglets.forEach((b, k) => b.addEventListener("click", () => aller(PAGES.findIndex(p => p.rayon === k))));
  app.querySelectorAll(".fleche").forEach(b => b.addEventListener("click", () => aller(page5() + +b.dataset.sens)));
  rayons.addEventListener("scroll", allumer, { passive: true });
  app.querySelectorAll(".flacon").forEach(b => b.addEventListener("click", () => {
    accueil = null;
    montrer(b.dataset.b);
    sonner([2100, 2800], 0.06, "sine", 0.06);
    const j = jeu(b.dataset.b);
    Animaux.seul({ q: Animaux.hote(), e: "", texte: `${j.nom} ! ${ouvert(j) ? j.regle : "Fermée ! Faut la mériter."}` });
  }));
  montrer(etat.dernier && etat.ouverts.includes(etat.dernier) ? etat.dernier : etat.ouverts.filter(id => !LIBRES.includes(id)).pop());
  // On rouvre le bar au rayon du dernier jeu.
  rayons.scrollLeft = Math.max(0, PAGES.findIndex(p => p.jeux.some(j => j.id === etat.dernier))) * rayons.clientWidth;
  allumer();
  Animaux.seul(accueil);
  const v = await attente;
  if (v === "joueurs") return reglerJoueurs();
  if (v === "voix") { // tout, puis tout sauf la salle, puis plus rien
    if (etat.muet) Object.assign(etat, { muet: false, salle: true }); else if (etat.salle) etat.salle = false; else etat.muet = true;
    sauver(); Animaux.taire(); Brouhaha.regler();
    return menu();
  }
  if (v === "neuf") {
    const ok = await ecran("table", page("", "", `<h2 class="grand">On efface tout ?</h2><p class="aide">Toutes les bouteilles se referment et vous recommencez comme des merdes. Vos prénoms restent.</p>`,
      bouton("oui", "Ouais, on efface") + bouton("non", "Nan, touche à rien", "second")));
    if (ok === "oui") { const { joueurs, muet, salle } = etat; etat = Object.assign(partieNeuve(), { joueurs, muet, salle }); sauver(); }
    return menu();
  }
  lancerJeu(v);
}

/* ---------- Ce que tous les jeux partagent ---------- */

// Fait boire des joueurs. Ceux qui jouent « Gages » reçoivent un gage à la place.
const boire = (qui, n, motif = "", options) => boireChacun(qui.map(i => ({ i, n })), motif, options);
// Chacun sa dose : parts = [{ i : joueur, n : gorgées }].
async function boireChacun(parts, motif = "", options) {
  const buveurs = parts.filter(p => p.n && !etat.joueurs[p.i].gage), gages = parts.filter(p => p.n && etat.joueurs[p.i].gage);
  if (!buveurs.length && !gages.length) return;
  buveurs.forEach(p => { etat.bu[nom(p.i)] = (etat.bu[nom(p.i)] || 0) + p.n; });
  const premier = (buveurs[0] || gages[0]).i, encore = buveurs.length === 1 && etat.bu[nom(premier)] >= 6 && Math.random() < .5;
  const scene = !buveurs.length ? "gage_sobre" : buveurs.length > 1 ? "boire_plusieurs" : encore ? "boire_encore" : "boire";
  const n = buveurs.length ? buveurs[0].n : 0, pareil = buveurs.every(p => p.n === n);
  await ecran("boire", page("", motif, `
    ${buveurs.length ? `<div class="cibles">${buveurs.map(p => cible(p.i, "", pareil ? "" : gorgees(p.n))).join("")}</div>${pareil ? `<h2 class="grand">${buveurs.length > 1 ? "Vous buvez" : "Tu bois"} ${gorgees(n)}</h2><p class="batons" aria-hidden="true">${"<i></i>".repeat(n)}</p>` : `<h2 class="grand">Buvez, bande de nazes</h2>`}` : ""}
    ${gages.map(p => `${cible(p.i)}<p class="gage-tire">${esc(piocher("gages").replace(/^./, c => c.toUpperCase()))}.</p>`).join("")}`,
    bouton("ok", buveurs.length ? "C'est bu" : "C'est fait")), { dit: { scene, i: premier }, ...options });
  etat.gorgees += buveurs.reduce((s, p) => s + p.n, 0);
  if (etat.gorgees >= etat.joueurs.length * 8) {
    etat.gorgees = 0;
    await ecran("eau", page("", "", `<h2 class="grand">De la flotte, bande de trous</h2><p class="texte">Tout le monde se descend un grand verre d'eau. Ouais, de l'eau. Vous nous remercierez demain.</p>`, bouton("ok", "C'est bu, on reprend")), { dit: { scene: "eau", trio: true } });
  }
  sauver();
}
// Quelqu'un a gagné des gorgées : il choisit qui les boit.
async function offrir(i, n, fond = "boire") {
  const { choix } = await designer(fond, "", cible(i), `Tu fais boire ${gorgees(n)} à qui ?`, { un: true, sauf: i, actions: c => c.size ? bouton("ok", "Dans sa gueule") : `<p class="note">Touche un prénom.</p>` });
  return boire(choix, n, `Cadeau de ${esc(nom(i))}`);
}

// Note la progression vers un jeu bloqué, et l'ouvre quand le but est atteint.
async function avancer(id, valeur) {
  if (etat.ouverts.includes(id)) return;
  etat.prog[id] = Math.min(valeur, jeu(id).but);
  sauver();
  if (valeur >= jeu(id).but) await debloquer(id);
}
let tourAvance = false; // vrai pendant finTour(), quand la main est déjà passée
async function debloquer(id) {
  if (etat.ouverts.includes(id)) return;
  etat.ouverts.push(id);
  sauver();
  sonner([523, 659, 784, 1047], 0.11);
  Brouhaha.exciter(3500);
  const j = jeu(id);
  const v = await ecran(id, page("", "Nouvelle bouteille, bande de soiffards", `
    <div class="deblocage">${bouteille(j, true)}${bouteille(j, false)}</div>
    <h2 class="grand centre">${esc(j.nom)}</h2><p class="texte centre">${esc(j.alcool)} est à vous. ${esc(j.regle)}</p>`,
    bouton("jouer", "On l'ouvre direct") + bouton("rester", "Plus tard, on finit ça", "second")), { attente: 700, dit: { scene: "debloque", trio: true } });
  if (v === "jouer") {
    // On peut arriver ici depuis un duel, lui-même ouvert depuis le menu.
    if (!enDuel && !tourAvance) etat.tour = (actif() + 1) % etat.joueurs.length;
    enDuel = tourAvance = false;
    etat.dernier = id;
    sauver();
    if (history.state && history.state.jeu) j.lancer(); else lancerJeu(id);
    await new Promise(() => {});
  }
}

async function finTour() {
  tourAvance = true;
  await evenements();
  tourAvance = false;
}
async function evenements() {
  etat.tour = (actif() + 1) % etat.joueurs.length;
  Animaux.changer();
  etat.sansSurprise++;
  etat.sansArret++;
  if (Date.now() >= etat.culSec) {
    planifierCulSec();
    return culSec();
  }
  if (etat.sansArret >= 9 || (etat.sansArret >= 4 && Math.random() < 0.25)) {
    etat.sansArret = 0;
    sauver();
    return interrompre();
  }
  etat.sansPodium = (etat.sansPodium || 0) + 1;
  if (etat.sansPodium >= 18 && Math.random() < .25) { etat.sansPodium = 0; return gerbesDor(); }
  const bloque = JEUX.find(j => !etat.ouverts.includes(j.id) && !(j.id === "imposteur" && etat.joueurs.length < 3));
  if (bloque && etat.sansSurprise >= 5 && Math.random() < 0.2) {
    etat.sansSurprise = 0;
    await defiSurprise(bloque);
  }
  sauver();
}
// Remise de prix : les bêtes humilient tout le monde, preuves à l'appui.
async function gerbesDor() {
  const tous = melanger(etat.joueurs.map((_, i) => i)), bu = i => etat.bu[nom(i)] || 0, fuites = i => (etat.fuites || {})[nom(i)] || 0;
  const buveur = tous.reduce((a, i) => bu(i) > bu(a) ? i : a);
  const petit = tous.filter(i => i !== buveur).reduce((a, i) => bu(i) < bu(a) ? i : a);
  // Un prix chacun, tant qu'il y a assez de monde.
  const reste = tous.filter(i => tous.length < 3 || (i !== buveur && i !== petit)), lache = reste.reduce((a, i) => fuites(i) > fuites(a) ? i : a);
  const prix = [[buveur, "Le Gosier d'or", `${gorgees(bu(buveur))}, un vrai trou`], fuites(lache) ? [lache, "La Couille molle d'or", `dégonflé ${fuites(lache)} fois`] : [reste[0], "Le Mytho d'or", "on sait pas pourquoi, mais on sait"], [petit, "Le Petit Joueur d'or", bu(petit) ? `${gorgees(bu(petit))}, même un hamster boit plus` : "zéro gorgée, la honte"]];
  sonner([392, 523, 659, 784], .14);
  await ecran("stop", page("", "Les Gerbes d'or", `<ul class="palmares">${prix.map(([i, titre, pourquoi]) => `<li ${teinte(i)}><span>${titre}</span><b>${esc(nom(i))}</b><i>${pourquoi}</i></li>`).join("")}</ul>`, bouton("ok", "Quelle honte")), { attente: 900, dit: { scene: "podium", i: petit, x: buveur } });
  await boire([petit], 2, "Le petit joueur se rattrape");
  await offrir(buveur, 2, "stop");
}
async function defiSurprise(bloque) {
  const i = hasard(etat.joueurs.length), d = piocher("surprises"), texte = remplir(d.t, i);
  sonner([392, 392, 587], 0.13);
  const v = await avecChrono("surprise", "", cible(i, "Défi surprise pour"), `<h2 class="grand">${texte}</h2>
      <p class="texte">Si t'assures, ça débloque « ${esc(bloque.nom)} ». ${etat.joueurs[i].gage ? "Si tu foires, c'est un gage." : "Si tu foires, 2 gorgées dans ta gueule."}</p>`, d.sec, bouton("oui", "Réussi") + bouton("non", "Foiré", "second"), { scene: "surprise", i });
  if (v === "oui") return debloquer(bloque.id);
  return boire([i], 2, "Défi foiré");
}

// Affiche une épreuve. Avec un temps limité, le chrono se lance d'un bouton.
async function avecChrono(fond, id, qui, corps, sec, boutons, dit) {
  if (!sec) return ecran(fond, page(id, qui, corps, boutons), { attente: 500, dit });
  await ecran(fond, page(id, qui, corps, bouton("go", `Lancer les ${sec} secondes`)), { attente: 500, dit });
  const attente = ecran(fond, page(id, qui, `${corps}<p class="chrono" role="timer">${sec}</p>`, boutons), { attente: 500 });
  const fin = performance.now() + sec * 1000, chrono = app.querySelector(".chrono");
  const tic = () => {
    const reste = Math.ceil((fin - performance.now()) / 1000);
    chrono.textContent = reste > 0 ? reste : "Fini, trop tard";
    if (reste > 0) dans(200, tic); else sonner([220, 165], 0.2);
  };
  tic();
  return attente;
}

// Demande de désigner des joueurs. Renvoie { v, choix }.
async function designer(fond, id, qui, titre, { un = false, sauf = -1, actions, dit }) {
  const choix = new Set();
  const attente = ecran(fond, page(id, qui, `<h2 class="moyen">${titre}</h2>
    <div class="noms">${etat.joueurs.map((j, i) => i === sauf ? "" : `<button class="nom" data-i="${i}" aria-pressed="false">${esc(j.nom)}</button>`).join("")}</div>`,
    `<div class="actions" id="suite"></div>`), { dit });
  const suite = document.getElementById("suite");
  const maj = () => { suite.innerHTML = actions(choix); };
  app.querySelectorAll(".nom").forEach(b => b.addEventListener("click", () => {
    const i = Number(b.dataset.i), avait = choix.has(i);
    if (un) { choix.clear(); app.querySelectorAll(".nom").forEach(n => n.setAttribute("aria-pressed", "false")); }
    avait ? choix.delete(i) : choix.add(i);
    b.setAttribute("aria-pressed", String(!avait));
    maj();
  }));
  maj();
  return { v: await attente, choix: [...choix] };
}

// 3, 2, 1, puis un mot d'ordre. La suite s'affiche toute seule.
function decompte(id, mot) {
  const attente = ecran(id, page(id, "", `<p class="decompte" role="timer">3</p>`, ""));
  const chiffre = app.querySelector(".decompte"), suite = repondre;
  sonner([440], 0.12);
  dans(800, () => { chiffre.textContent = "2"; sonner([440], 0.12); });
  dans(1600, () => { chiffre.textContent = "1"; sonner([440], 0.12); });
  dans(2400, () => { chiffre.textContent = mot; chiffre.classList.add("mot"); sonner([880], 0.3); });
  dans(4200, () => suite());
  return attente;
}

/* ---------- Cul sec surprise ---------- */

// Tombe toutes les 8 à 20 minutes, au hasard. Plus espacé à deux ou trois, pour ne pas viser toujours les mêmes.
function planifierCulSec() {
  const minutes = (8 + Math.random() * 12) * Math.max(1, 4 / Math.max(2, etat.joueurs.length));
  etat.culSec = Date.now() + minutes * 60000;
  sauver();
}
async function culSec() {
  // Au hasard, mais personne n'y repasse avant que tout le monde y soit passé.
  let restants = etat.joueurs.map((_, i) => i).filter(i => !etat.dejaCulSec.includes(i));
  if (!restants.length) {
    const dernier = etat.dejaCulSec[etat.dejaCulSec.length - 1];
    etat.dejaCulSec = [];
    restants = etat.joueurs.map((_, i) => i).filter(i => i !== dernier);
  }
  const i = restants[hasard(restants.length)], sobre = etat.joueurs[i].gage;
  etat.dejaCulSec.push(i);
  sauver();
  if (navigator.vibrate) navigator.vibrate([600]);
  sonner([196, 262, 330, 392, 523], 0.13, "sawtooth", 0.12);
  const v = await ecran("culsec", page("", cible(i), `<svg class="verre" viewBox="0 0 100 120" aria-hidden="true"><defs><clipPath id="dedans"><path d="M16 8h68l-8 104H24z"/></clipPath><linearGradient id="biere" x2="1"><stop stop-color="#C8780F"/><stop offset=".22" stop-color="#F0A92B"/><stop offset=".6" stop-color="#F7BE45"/><stop offset="1" stop-color="#B9680B"/></linearGradient></defs><g clip-path="url(#dedans)"><g class="liquide"><rect x="0" y="22" width="100" height="100" fill="url(#biere)"/><g fill="#FFE9A8" opacity=".7"><circle cx="38" cy="96" r="1.500"/><circle cx="44" cy="74" r="1.200"/><circle cx="58" cy="88" r="1.600"/><circle cx="62" cy="58" r="1.200"/><circle cx="49" cy="46" r="1"/></g><path d="M0 12h100v13q-6 4-12 1t-13 1-13-1-13 1-13-1-12 1-11-1-13-1z" fill="#FFF6E3"/></g></g><path d="M16 8h68l-8 104H24z" fill="none" stroke="#FFF6E3" stroke-opacity=".62" stroke-width="3.500" stroke-linejoin="round"/><path d="M27 20l5 78" stroke="#fff" stroke-opacity=".4" stroke-width="4" stroke-linecap="round"/><path d="M24.500 108h51" stroke="#FFF6E3" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/></svg>
    <h2 class="stop">Cul sec !</h2><p class="texte">${sobre ? "Ton verre sans alcool, d'une traite. Fais-nous rêver." : "Finis ton verre d'une traite. Bière ou truc léger, hein. L'alcool fort en cul sec, c'est pour les cons."}</p>`,
    bouton("fait", "Cul sec, bordel") + bouton("non", "Je me dégonfle : un gage", "second")), { attente: 900, dit: { scene: "culsec", i } });
  if (v === "non") return gageChoc(i);
  if (!sobre) etat.bu[nom(i)] = (etat.bu[nom(i)] || 0) + 4;
  if (!sobre) etat.gorgees += 4; // rapproche la prochaine tournée d'eau
  sauver();
}

/* ---------- Interruptions : tout le monde y passe ---------- */

async function interrompre() {
  // Le dé ouvre toujours le bal, et revient plus souvent que le reste.
  const epreuve = etat.arrets === 0 ? epreuveDe : [epreuveDe, epreuveDe, epreuveRoulette, epreuveVite][hasard(4)];
  etat.arrets++;
  sauver();
  if (navigator.vibrate) navigator.vibrate([200, 80, 200, 80, 400]);
  sonner([880, 440, 880, 440, 880, 440], 0.16, "sawtooth", 0.12);
  await ecran("stop", page("", "", `<h2 class="stop">Stop !</h2><p class="texte">Plus personne bouge son cul. Y en a un de vous qui va prendre un gage, et ça va piquer.</p>`,
    bouton("ok", "On serre les fesses")), { attente: 900, dit: { scene: "stop" } });
  const i = await epreuve();
  await gageChoc(i);
}

async function gageChoc(i) {
  for (;;) {
    const sobre = etat.joueurs[i].gage, texte = remplir(piocher("gagesChoc"), i);
    const v = await ecran("stop", page("", cible(i, "Gage pour"), `<h2 class="grand">${texte}</h2>`,
      bouton("fait", "C'est fait") + bouton("non", sobre ? "Jamais de la vie : un autre" : "Jamais de la vie : 3 gorgées", "second")), { attente: 700, dit: { scene: "gage", i, question: brut(texte) } });
    if (v === "fait") return;
    if (!sobre) return boire([i], 3, "On s'est dégonflé", { dit: { scene: "refus", i } });
  }
}

const POINTS = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const dessinerDe = n => `<svg class="de" viewBox="0 0 100 100" role="img" aria-label="Dé : ${n || "pas encore lancé"}"><rect x="3" y="3" width="94" height="94" rx="20"/>${(POINTS[n] || []).map(p => `<circle cx="${25 + p % 3 * 25}" cy="${25 + Math.floor(p / 3) * 25}" r="9"/>`).join("")}${n ? "" : '<text x="50" y="53" text-anchor="middle" dominant-baseline="central">?</text>'}</svg>`;

// Chacun lance le dé. Le plus loin du chiffre annoncé a perdu ; en cas d'égalité, on relance entre perdants.
async function epreuveDe() {
  const vise = 1 + hasard(6);
  let enJeu = etat.joueurs.map((_, i) => i);
  for (;;) {
    const tirages = {};
    const vue = (i, n) => page("", `Vise le ${vise}`, `${cible(i)}<div class="zone-de">${dessinerDe(n)}</div>
      <ul class="tirages">${enJeu.map(k => `<li>${esc(nom(k))} <b>${tirages[k] || "–"}</b></li>`).join("")}</ul>`, n === 0 ? bouton("go", "Lancer le dé") : "");
    for (const i of enJeu) {
      await ecran("stop", vue(i, 0), { dit: { scene: "de", i, trio: true, seul: true } });
      const n = 1 + hasard(6), attente = ecran("stop", vue(i, 1 + hasard(6)), { dit: { garde: true } }), suite = repondre;
      const zone = app.querySelector(".zone-de");
      zone.classList.add("roule");
      for (let k = 1; k < 9; k++) dans(k * 80, () => { zone.innerHTML = dessinerDe(1 + hasard(6)); sonner([200 + hasard(120)], 0.03, "square", 0.05); });
      dans(740, () => {
        tirages[i] = n;
        zone.classList.remove("roule");
        zone.innerHTML = dessinerDe(n);
        app.querySelectorAll(".tirages li b")[enJeu.indexOf(i)].textContent = n;
        sonner([n === vise ? 880 : 330], 0.2);
      });
      dans(1900, () => suite());
      await attente;
    }
    const ecart = i => Math.abs(tirages[i] - vise), pire = Math.max(...enJeu.map(ecart));
    const perdants = enJeu.filter(i => ecart(i) === pire);
    const bilan = `<ul class="tirages">${enJeu.map(k => `<li class="${ecart(k) === pire ? "perd" : ""}">${esc(nom(k))} <b>${tirages[k]}</b></li>`).join("")}</ul>`;
    if (perdants.length === 1) {
      await ecran("stop", page("", `Fallait viser ${vise}`, `${cible(perdants[0])}<h2 class="grand">Le plus loin, donc le plus nul</h2>${bilan}`, bouton("ok", "Voir le gage")), { dit: { scene: "perdu", i: perdants[0] } });
      return perdants[0];
    }
    await ecran("stop", page("", `Fallait viser ${vise}`, `<h2 class="grand">Aussi nuls l'un que l'autre : ${esc(liste(perdants.map(nom)))}</h2>${bilan}`, bouton("ok", "Qu'ils se départagent")), { dit: { scene: "egalite" } });
    enJeu = perdants;
  }
}

// Les prénoms défilent de moins en moins vite, et ça s'arrête sur quelqu'un.
async function epreuveRoulette() {
  await ecran("stop", page("", "", `<h2 class="grand">La roulette des baisés</h2><p class="texte">Elle s'arrête sur une pauvre merde. Pas la peine de chialer.</p>`, bouton("go", "Fais tourner")), { dit: { scene: "roulette" } });
  const total = etat.joueurs.length, perd = hasard(total), pas = 18 + hasard(5);
  const attente = ecran("stop", page("", "", `<h2 class="enorme" id="tourne"></h2>`, `<div class="actions" id="suite"></div>`), { dit: { garde: true } });
  const affiche = document.getElementById("tourne");
  const tourner = k => {
    const i = (perd + k) % total;
    affiche.textContent = nom(i);
    affiche.className = "enorme " + taille(i);
    affiche.style.setProperty("--lueur", COULEURS[i % COULEURS.length]);
    if (k === 0) { Animaux.scene("stop", { scene: "perdu", i }); sonner([523, 392, 262], 0.16); document.getElementById("suite").innerHTML = bouton("ok", "Voir le gage"); return; }
    sonner([600], 0.03, "square", 0.05);
    dans(60 + Math.pow(1 - k / pas, 3) * 420, () => tourner(k - 1));
  };
  tourner(pas);
  await attente;
  return perd;
}

async function epreuveVite() {
  await ecran("stop", page("", "", `<h2 class="grand">Tenez-vous prêts</h2><p class="texte">Un ordre va s'afficher. Vous obéissez direct, comme des clébards.</p>`, bouton("go", "Balance l'ordre")), { dit: { scene: "vite" } });
  sonner([988], 0.4);
  const { choix } = await designer("stop", "", esc(piocher("derniers")), "C'est qui, le boulet ?", {
    un: true, actions: c => c.size ? bouton("ok", "Voir le gage") : `<p class="note">Touchez son prénom.</p>`
  });
  return choix[0];
}

/* ---------- Son ---------- */

let audio = null;
// L'interrupteur silencieux de l'iPhone couperait sinon tous les signaux.
try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* ancien iOS */ }
function contexteAudio() {
  try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state !== "running" && !document.hidden) audio.resume().catch(() => {}); } catch (e) { audio = null; }
  return audio;
}
function sonner(notes, duree, type = "triangle", volume = 0.18) {
  const a = etat.muet ? null : contexteAudio(); if (!a || a.state !== "running") return;
  notes.forEach((f, k) => {
    const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + k * duree;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(volume, t); g.gain.exponentialRampToValueAtTime(0.001, t + duree);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + duree);
  });
}
function exploser() {
  if (navigator.vibrate) navigator.vibrate([400, 80, 200]);
  const boule = document.createElement("div"); boule.className = "deflagration"; document.body.append(boule);
  Feu.exploser(boule, innerWidth, innerHeight, innerWidth / 2, innerHeight * .55, Math.max(1.2, Math.min(2.2, Math.min(innerWidth, innerHeight) / 340))).then(() => boule.remove());
  if (bruiter("explosion", { volume: 1 })) return;
  const a = etat.muet ? null : contexteAudio(); if (!a) return;
  const b = a.createBuffer(1, a.sampleRate * 0.9, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = b; f.type = "lowpass"; f.frequency.value = 900; g.gain.value = 0.7;
  s.connect(f).connect(g).connect(a.destination); s.start();
}

/* ---------- Cartes ---------- */

const FIGURES = { 11: "V", 12: "D", 13: "R", 14: "A" };
const DITES = { 11: "un valet", 12: "une dame", 13: "un roi", 14: "un as" };
const jeuDeCartes = () => melanger(["♠", "♥", "♦", "♣"].flatMap(c => Array.from({ length: 13 }, (_, i) => ({ v: i + 2, c }))));
const dessinerCarte = k => `<div class="carte ${"♥♦".includes(k.c) ? "rouge" : ""}" role="img" aria-label="${FIGURES[k.v] || k.v} ${k.c}"><b>${FIGURES[k.v] || k.v}</b><i>${k.c}\uFE0E</i></div>`;

/* ---------- 1. Action ou vérité ---------- */

async function jouerActionVerite() {
  for (;;) {
    const i = actif();
    const choix = await ecran("av", page("av", "", `${cible(i)}<p class="texte">Action ou vérité ?</p>`,
      bouton("actions", "Action") + bouton("verites", "Vérité")), { dit: { scene: "av_choix", i, debut: true } });
    const texte = remplir(piocher(choix), i);
    const r = await ecran("av", page("av", cible(i, choix === "actions" ? "Action pour" : "Vérité pour"),
      `<h2 class="grand">${texte}</h2>`,
      bouton("fait", choix === "actions" ? "C'est fait" : "J'ai tout dit") + bouton("non", etat.joueurs[i].gage ? "Plutôt crever : un gage" : "Plutôt crever : 2 gorgées", "second")), { dit: { scene: "question", i, question: brut(texte) } });
    if (r === "fait") await avancer("pm", (etat.prog.pm || 0) + 1);
    else await boire([i], 2, "", { dit: { scene: "refus", i } });
    await finTour();
  }
}

/* ---------- 2. Plus ou moins ---------- */

async function jouerPlusOuMoins() {
  let cartes = jeuDeCartes(), carte = cartes.pop(), serie = 0, message = "";
  if (!etat.ouverts.includes("jamais")) etat.prog.jamais = 0;
  for (;;) {
    const i = actif();
    const v = await ecran("pm", page("pm", cible(i), `${dessinerCarte(carte)}
      <p class="texte centre">${message || "La prochaine, elle est…"}</p>`,
      `<div class="paire">${bouton("1", "Plus haute")}${bouton("-1", "Plus basse")}</div>`), { dit: { scene: serie && Math.random() < .5 ? "pm_bon" : "pm", i: serie ? (i + etat.joueurs.length - 1) % etat.joueurs.length : i, debut: true } });
    if (!cartes.length) cartes = jeuDeCartes();
    const suivante = cartes.pop(), ecart = Math.sign(suivante.v - carte.v);
    carte = suivante;
    if (ecart === 0) message = "Égalité, personne boit. Dommage.";
    else if (ecart === Number(v)) {
      serie++;
      message = serie > 1 ? `Bien vu, ${serie} de suite, enfoirés.` : "Bien vu, gros cul.";
      await avancer("jamais", serie);
    } else {
      const n = Math.min(3, 1 + Math.floor(serie / 2));
      serie = 0; message = "";
      await avancer("jamais", 0);
      await boire([i], n, `Dans le cul, c'était ${DITES[carte.v] || "un " + carte.v}`);
    }
    await finTour();
  }
}

/* ---------- 3. J'ai jamais ---------- */

// Si l'animateur a une voix, c'est lui qui lit.
const lecteur = () => Animaux.lit() ? `<p class="cible tous"><b>Tout le monde</b></p>` : cible(actif(), "", "lit à voix haute");

async function jouerJamais() {
  for (;;) {
    const total = etat.joueurs.length;
    const phrase = piocher("jamais");
    const { choix } = await designer("jamais", "jamais", lecteur(), `J'ai jamais ${esc(phrase)}.`, {
      dit: { scene: "question", question: `J'ai jamais ${phrase}.`, reaction: "jamais" },
      actions: c => `<p class="note">Touchez les prénoms des gros dégueulasses qui l'ont déjà fait.</p>` +
        bouton("ok", c.size === 0 ? "Personne, bande de mythos" : c.size === total ? "Tout le monde, bande de porcs" : c.size === 1 ? "Y en a un qui l'a fait" : `${c.size} l'ont fait`)
    });
    if (choix.length) await boire(choix, 1);
    if (choix.length === total) await avancer("qui", 1);
    await finTour();
  }
}

/* ---------- 4. Qui pourrait… ---------- */

async function jouerQui() {
  for (;;) {
    const phrase = piocher("qui"), question = `Qui pourrait ${esc(phrase)} ?`;
    await ecran("qui", page("qui", lecteur(), `<h2 class="grand">${question}</h2><p class="texte">À la fin du décompte, balancez tous quelqu'un du doigt.</p>`,
      bouton("go", "Lancer le décompte")), { dit: { scene: "question", question: `Qui pourrait ${phrase} ?`, reaction: "qui" } });
    await decompte("qui", "Balancez !");
    const { v, choix } = await designer("qui", "qui", question, "Qui s'est pris le plus de doigts ?", {
      dit: { scene: "pointez", sec: true },
      actions: c => c.size === 0 ? `<p class="note">Touchez un prénom, ou plusieurs si y a égalité.</p>`
        : bouton("ok", "Valider") + (c.size === 1 ? bouton("unanime", "Unanime, la honte", "second") : "")
    });
    await boire(choix, v === "unanime" ? 2 : 1, v === "unanime" ? "Tout le monde pense à toi" : "");
    if (v === "unanime") await avancer("bombe", 1);
    await finTour();
  }
}

/* ---------- 5. La bombe ---------- */

async function jouerBombe() {
  let porteur = actif();
  for (;;) {
    const theme = esc(piocher("themes"));
    await ecran("bombe", page("bombe", cible(porteur, "", "commence"), `<h2 class="grand">${theme}</h2>
      <p class="texte">Dis un mot du thème, touche l'écran et refile le téléphone. Tu répètes, t'es mort.</p>`, bouton("go", "Allumer la mèche")), { dit: { scene: "bombe", i: porteur, debut: true } });
    const debut = performance.now(), duree = 15000 + hasard(25000);
    let explose = false;
    const attente = ecran("bombe", `${haut("bombe")}<button class="passe" data-v="passe" data-reste>
      <span class="qui">${theme}</span><span class="enorme" id="porteur"></span><span class="texte">Touche dès que t'as trouvé, magne-toi</span></button>`);
    const affiche = document.getElementById("porteur"), fin = repondre;
    affiche.textContent = nom(porteur); affiche.className = "enorme " + taille(porteur);
    app.querySelector(".passe").addEventListener("click", () => {
      if (explose || performance.now() < pretA) return;
      pretA = performance.now() + 250;
      porteur = (porteur + 1) % etat.joueurs.length;
      affiche.textContent = nom(porteur); affiche.className = "enorme " + taille(porteur);
    });
    repondre = null; // seule l'explosion termine cet écran
    const tic = () => {
      const part = (performance.now() - debut) / duree;
      if (part >= 1) { explose = true; exploser(); return fin(); }
      sonner([part > 0.75 ? 990 : 740], 0.05, "square", 0.06);
      dans(Math.max(140, 850 - 700 * part), tic);
    };
    tic();
    await attente;
    await boire([porteur], 2, "C'est pété, dans ta gueule", { attente: 1000, dit: { scene: "boum", i: porteur, delai: 700 } });
    etat.survie = etat.joueurs.map((_, i) => i === porteur ? 0 : (etat.survie[i] || 0) + 1);
    await avancer("roi", Math.max(...etat.survie));
    await finTour();
  }
}

/* ---------- 6. Le Roi ---------- */

async function jouerRoi() {
  let cartes = jeuDeCartes(), rois = 0;
  for (;;) {
    const i = actif(), total = etat.joueurs.length;
    await ecran("roi", page("roi", "", `${cible(i)}<p class="texte">${rois ? `${rois} ${rois > 1 ? "rois sont sortis" : "roi est sorti"}. ` : ""}Le quatrième, c'est 3 gorgées dans la gueule.</p>`,
      bouton("go", "Tirer une carte")), { dit: { scene: "roi", i, debut: true } });
    const carte = cartes.pop();
    let r = CONTENU.roi[carte.v];
    if (carte.v === 13) {
      rois++;
      r = rois < 4 ? { nom: `Roi numéro ${rois}`, regle: "Rien pour l'instant. Mais le quatrième, il va faire mal au cul." }
        : { nom: "Le quatrième roi", regle: "C'est pour ta gueule. Après, on remélange tout et les règles à la con s'arrêtent.", qui: "moi", n: 3 };
    }
    await ecran("roi", page("roi", cible(i), `${dessinerCarte(carte)}<h2 class="moyen centre">${esc(r.nom)}</h2><p class="texte centre">${esc(r.regle)}</p>`, bouton("ok", "Continuer")), { dit: { scene: "roi_carte", i } });
    if (r.qui === "moi") await boire([i], r.n);
    else if (r.qui === "tous") await boire(etat.joueurs.map((_, k) => k), r.n);
    else if (r.qui === "voisins") await boire([...new Set([(i + total - 1) % total, (i + 1) % total])], r.n);
    else if (r.qui) {
      const { choix } = await designer("roi", "roi", esc(r.nom), r.qui === "choix" ? `${esc(nom(i))}, tu fais boire qui ?` : "Qui s'est planté ?", {
        un: true, actions: c => c.size ? bouton("ok", "Valider") : `<p class="note">Touchez un prénom.</p>`
      });
      await boire(choix, r.n);
    }
    if (rois === 4) { cartes = jeuDeCartes(); rois = 0; await avancer("pref", 1); }
    await finTour();
  }
}

/* ---------- 7. Tu préfères ---------- */

async function jouerPreferes() {
  for (;;) {
    const [un, deux] = piocher("preferes").map(esc), total = etat.joueurs.length;
    await ecran("pref", page("pref", lecteur(), `<div class="duel"><p>Main gauche</p><h2 class="moyen">${un}</h2><p>Main droite</p><h2 class="moyen">${deux}</h2></div>`,
      `<p class="note">À la fin du décompte, levez tous la main de votre choix. Personne triche.</p>` + bouton("go", "Lancer le décompte")), { dit: { scene: "question", question: `Tu préfères : ${un}, ou ${deux} ?`.replace(/&#39;/g, "'"), reaction: "pref" } });
    await decompte("pref", "Votez !");
    const { choix } = await designer("pref", "pref", "Main gauche", `Qui a choisi « ${un} » ?`, {
      actions: c => bouton("ok", c.size === 0 ? "Personne" : c.size === total ? "Tout le monde" : "Valider")
    });
    const autres = etat.joueurs.map((_, i) => i).filter(i => !choix.includes(i));
    if (!choix.length || !autres.length) {
      await ecran("pref", page("pref", "", `<h2 class="grand">Tous d'accord</h2><p class="texte">Personne boit. Bande de lâches.</p>`, bouton("ok", "Continuer")), { dit: { scene: "daccord" } });
    } else if (choix.length === autres.length) {
      await boire([...choix, ...autres], 1, "Égalité, tout le monde trinque");
      if (total === 2) await avancer("reflexe", 1); // à deux, un désaccord suffit
    } else {
      const minorite = choix.length < autres.length ? choix : autres, seul = minorite.length === 1;
      await boire(minorite, seul ? 2 : 1, seul ? "Seul contre tous, gros taré" : "La minorité, vos gueules");
      if (seul) await avancer("reflexe", 1);
    }
    await finTour();
  }
}

/* ---------- 8. Réflexes ---------- */

// Renvoie le temps de réaction en ms, ou Infinity si le doigt part trop tôt.
async function mesurer(i) {
  await ecran("reflexe", page("reflexe", "", `${cible(i)}<p class="texte">Quand l'écran devient vert, tape dessus le plus vite possible. Pas avant, gros malin.</p>`, bouton("go", "Commencer")), { dit: { scene: "reflexe", i, debut: true } });
  const attente = ecran("attends", `<button class="passe"><span class="enorme" id="ordre">Attends…</span></button>`), fin = repondre;
  repondre = null;
  let vert = 0, fini = false;
  dans(1500 + hasard(3500), () => requestAnimationFrame(() => {
    if (fini) return;
    document.body.dataset.fond = "vert";
    document.getElementById("ordre").textContent = "Tape !";
    vert = performance.now();
  }));
  app.querySelector(".passe").addEventListener("pointerdown", () => {
    if (fini) return;
    fini = true;
    fin(vert ? Math.max(1, Math.round(performance.now() - vert)) : Infinity);
  });
  return attente;
}
async function jouerReflexes() {
  const dire = t => t === Infinity ? "précoce" : t + " ms";
  for (;;) {
    const temps = [];
    for (let k = 0; k < etat.joueurs.length; k++) {
      const i = (actif() + k) % etat.joueurs.length;
      temps[i] = await mesurer(i);
      await ecran("reflexe", page("reflexe", cible(i), `<h2 class="enorme">${temps[i] === Infinity ? "Précoce" : temps[i] + " ms"}</h2>`, bouton("ok", "Au suivant")), { attente: 500, dit: { scene: temps[i] < 330 ? "reflexe_bon" : "reflexe_nul", i } });
    }
    const ordre = temps.map((_, i) => i).sort((x, y) => temps[x] === temps[y] ? 0 : temps[x] - temps[y]);
    const pire = temps[ordre[ordre.length - 1]], perdants = ordre.filter(i => temps[i] === pire);
    await ecran("reflexe", page("reflexe", "", `<h2 class="moyen">Classement</h2><ol class="classement">${ordre.map(i => `<li>${esc(nom(i))} <b>${dire(temps[i])}</b></li>`).join("")}</ol>`, bouton("ok", "Continuer")));
    await boire(perdants, 2, pire === Infinity ? "Parti trop tôt, comme au lit" : "Le doigt le plus mou");
    if (temps[ordre[0]] < 300) await avancer("imposteur", 1);
    await finTour();
  }
}

/* ---------- 9. L'imposteur ---------- */

async function jouerImposteur() {
  const total = etat.joueurs.length;
  if (total < 3) {
    await ecran("imposteur", page("imposteur", "", `<h2 class="grand">Faut être au moins trois</h2><p class="texte">Trouvez-vous des potes et ajoutez-les avec « Joueurs », au bar.</p>`, bouton("ok", "Revenir au bar")));
    return quitter();
  }
  for (;;) {
    const paire = melanger([...piocher("mots")]), imposteur = hasard(total), premier = actif();
    for (let k = 0; k < total; k++) {
      const i = (premier + k) % total;
      await ecran("imposteur", page("imposteur", "", `${cible(i, "File le téléphone à")}<p class="texte">Les autres, regardez vos pieds.</p>`, bouton("voir", "Voir mon mot")), { dit: k === 0 ? { scene: "imposteur", debut: true, sec: true } : undefined });
      await ecran("imposteur", page("imposteur", "Ton mot", `<h2 class="enorme long">${esc(paire[i === imposteur ? 1 : 0])}</h2><p class="texte">Retiens-le et ferme ta gueule. Y en a un qu'a pas le même, et c'est peut-être toi.</p>`, bouton("ok", "Cacher mon mot")));
    }
    await ecran("imposteur", page("imposteur", cible(premier, "", "commence"), `<h2 class="grand">Donnez chacun un indice sur votre mot</h2><p class="texte">Deux tours de table, sans jamais dire le mot. Après, on vote et on fout quelqu'un dehors.</p>`, bouton("ok", "On vote")), { dit: { scene: "imposteur_vote" } });
    const { choix } = await designer("imposteur", "imposteur", "Après le vote", "Vous balancez qui ?", {
      un: true, actions: c => c.size ? bouton("ok", "C'est ce fumier") : `<p class="note">Touchez un prénom.</p>`
    });
    const trouve = choix[0] === imposteur;
    await ecran("imposteur", page("imposteur", trouve ? "Grillé" : "Vous vous êtes fait baiser", `<h2 class="grand">L'imposteur, c'était ${esc(nom(imposteur))}</h2>
      <p class="texte">Son mot : <b>${esc(paire[1])}</b>. Le vôtre : <b>${esc(paire[0])}</b>.</p>`, bouton("ok", "Continuer")), { attente: 600, dit: { scene: trouve ? "imposteur_vu" : "imposteur_rate", i: imposteur } });
    if (trouve) await boire([imposteur], 3); else await boire(etat.joueurs.map((_, i) => i).filter(i => i !== imposteur), 1);
    await finTour();
  }
}

/* ---------- 10. Hardcore ---------- */

const pageH = (qui, corps, actions, options) => ecran("hardcore", page("hardcore", qui, corps, actions), options);

async function jouerHardcore() {
  const seuls = etat.joueurs.length < 3; // à deux, un vote secret ne l'est plus
  await pageH("", `<h2 class="grand">Ça va partir en couille</h2><p class="texte">Ce qui se dit ici reste ici. Si c'est trop, tu passes, ça se paie en gorgées. Personne force personne.</p>`, bouton("ok", "On y va"), { dit: { scene: "hard_intro", trio: true } });
  let avant = null;
  for (;;) {
    const manches = (seuls ? [hardGril, hardDevine] : [hardGril, hardDevine, hardSecret, hardVote]).filter(m => m !== avant);
    avant = manches[hasard(manches.length)];
    await avant(actif());
    await finTour();
  }
}

// Fait passer le téléphone à une personne, à l'abri des regards.
const passerA = i => pageH("", `${cible(i, "File le téléphone à")}<p class="texte">Les autres, regardez ailleurs.</p>`, bouton("ok", "C'est moi"), { dit: Math.random() < .3 ? { scene: "hard_passe", i, sec: true } : undefined });

// Une question à voix haute, les yeux dans les yeux.
async function hardGril(i) {
  const texte = remplir(piocher("hardQuestions"), i);
  const v = await pageH(cible(i, "Tout le monde regarde"), `<h2 class="grand">${texte}</h2>`,
    bouton("fait", "J'ai répondu") + bouton("non", etat.joueurs[i].gage ? "Plutôt crever : un gage" : "Plutôt crever : 3 gorgées", "second"), { attente: 500, dit: { scene: "question", i, question: brut(texte), debut: true } });
  if (v === "non") return boire([i], 3, "Gros malaise", { dit: { scene: "refus", i } });
  const cru = await pageH("Au groupe de juger", `<h2 class="grand">Vous croyez ${esc(nom(i))} ?</h2>`, bouton("oui", "Ouais, ça passe") + bouton("non", "Gros mytho", "second"), { dit: { scene: "hard_croire", i } });
  if (cru === "non") await boire([i], 1, "Personne y croit, à tes conneries");
}

// Une personne répond en secret, les autres devinent.
async function hardDevine(i) {
  const question = esc(piocher("hardSecrets"));
  await passerA(i);
  const vrai = await pageH("Réponds en secret, et mens pas", `<h2 class="grand">${question}</h2>`, `<div class="paire">${bouton("oui", "Oui")}${bouton("non", "Non")}</div>`, { attente: 500 });
  const devine = await pageH(cible(i, "Dans la tête de"), `<h2 class="grand">${question}</h2><p class="texte">${esc(nom(i))} a répondu. Les autres, accordez-vous : c'est quoi, sa réponse ?</p>`,
    `<div class="paire">${bouton("oui", "Oui")}${bouton("non", "Non")}</div>`, { attente: 500, dit: { scene: "hard_devine", i } });
  const juste = vrai === devine;
  await pageH(cible(i, "La réponse de"), `<h2 class="stop">${vrai === "oui" ? "Oui" : "Non"}</h2><p class="texte">${juste ? "Vous l'avez cramé direct." : "Vous connaissez rien à vos potes, bravo."}</p>`, bouton("ok", "Continuer"), { attente: 700, dit: { scene: vrai === "oui" ? "hard_oui" : "hard_non", i } });
  if (juste) await boire([i], 2); else await boire(etat.joueurs.map((_, k) => k).filter(k => k !== i), 1);
}

// Tout le monde répond en secret. On ne montre que le nombre de oui, et rien n'est enregistré.
async function hardSecret(depart) {
  const question = esc(piocher("hardSecrets")), total = etat.joueurs.length;
  await pageH("Réponses secrètes", `<h2 class="grand">${question}</h2><p class="texte">Le téléphone fait le tour. Chacun répond en cachette. On saura combien ont dit oui, pas qui.</p>`, bouton("ok", "Commencer"), { dit: { scene: "question", question: brut(question) } });
  let oui = 0;
  for (let k = 0; k < total; k++) {
    await passerA((depart + k) % total);
    if (await pageH("Réponds, et mens pas", `<h2 class="grand">${question}</h2>`, `<div class="paire">${bouton("oui", "Oui")}${bouton("non", "Non")}</div>`, { attente: 500 }) === "oui") oui++;
  }
  await pageH("Posez le téléphone au milieu", `<h2 class="grand">Tout le monde a répondu</h2>`, bouton("ok", "Révéler le nombre"));
  sonner([196, 185, 175], 0.3);
  if (!oui) {
    await pageH(question, `<h2 class="stop">Zéro</h2><p class="texte">Personne a dit oui. Ou y a un gros mytho.</p>`, bouton("ok", "Continuer"), { attente: 700, dit: { scene: "hard_zero", trio: true } });
    return;
  }
  const v = await pageH(question, `<h2 class="stop">${oui} sur ${total}</h2><p class="texte">${oui === total ? "Tout le monde a dit oui. Belle bande de détraqués." : "ont dit oui. Celui qui avoue distribue 2 gorgées. Si personne avoue, tout le monde boit."}</p>`,
    oui === total ? bouton("ok", "Continuer") : bouton("ok", "Y en a un qui a avoué") + bouton("silence", "Personne moufte", "second"), { attente: 700, dit: { scene: "hard_nombre", trio: true } });
  if (v === "silence") await boire(etat.joueurs.map((_, k) => k), 1, "Bande de lâches");
}

// Chacun vote en secret pour quelqu'un, puis on affiche les voix.
async function hardVote(depart) {
  const question = `Qui ici ${esc(piocher("hardVotes"))} ?`, total = etat.joueurs.length, voix = etat.joueurs.map(() => 0);
  await pageH("Vote secret", `<h2 class="grand">${question}</h2><p class="texte">Le téléphone fait le tour. Votez en cachette, on montre que les résultats.</p>`, bouton("ok", "Commencer"), { dit: { scene: "question", question: brut(question), reaction: "qui" } });
  for (let k = 0; k < total; k++) {
    const i = (depart + k) % total;
    await passerA(i);
    const { choix } = await designer("hardcore", "hardcore", cible(i, "", "vote en secret"), question, { un: true, sauf: i, actions: c => c.size ? bouton("ok", "Voter") : `<p class="note">Touche un prénom.</p>` });
    voix[choix[0]]++;
  }
  await pageH("Posez le téléphone au milieu", `<h2 class="grand">Tout le monde a voté</h2>`, bouton("ok", "Voir les résultats"));
  sonner([196, 185, 175], 0.3);
  const max = Math.max(...voix), elus = voix.map((_, i) => i).filter(i => voix[i] === max);
  const ordre = voix.map((_, i) => i).filter(i => voix[i]).sort((x, y) => voix[y] - voix[x]);
  await pageH(question, `<h2 class="grand">${esc(liste(elus.map(nom)))}</h2><ul class="classement sans">${ordre.map(i => `<li>${esc(nom(i))} <b>${voix[i]} voix</b></li>`).join("")}</ul>`, bouton("ok", "Continuer"), { attente: 700, dit: { scene: "hard_vote", i: elus[0], trio: true } });
  await boire(elus, 2, "Le groupe a parlé, et il t'aime pas");
}

/* ---------- Par équipes ---------- */

const POINTS_POUR_GAGNER = 7;

async function jouerEquipes() {
  const total = etat.joueurs.length;
  if (total < 3) {
    await ecran("equipes", page("equipes", "", `<h2 class="grand">Faut être au moins trois</h2><p class="texte">Trouvez-vous des potes et ajoutez-les avec « Joueurs », au bar.</p>`, bouton("ok", "Revenir au bar")));
    return quitter();
  }
  const camps = [], tirer = () => melanger(etat.joueurs.map((_, i) => i)).forEach((i, k) => { camps[i] = k % 2; });
  tirer();
  for (;;) {
    const equipes = melanger([...CONTENU.equipes]).slice(0, 2);
    await composer(camps, equipes, tirer);
    if (await manchesEquipes(camps, equipes) !== "encore") return quitter();
  }
}

// Répartition au hasard, à corriger en touchant un prénom.
async function composer(camps, equipes, tirer) {
  let erreur = "";
  for (;;) {
    const colonne = c => `<div><h3>${esc(equipes[c])}</h3>${etat.joueurs.map((j, i) => camps[i] === c ? `<button class="nom" data-v="${i}">${esc(j.nom)}</button>` : "").join("")}</div>`;
    const v = await ecran("equipes", page("equipes", "", `<h2 class="moyen">Les équipes</h2><p class="aide">Touchez un prénom pour le virer dans l'autre équipe.</p>
      <div class="camps">${colonne(0)}${colonne(1)}</div><p class="erreur" role="alert">${erreur}</p>`, bouton("ok", "Allez, baston") + bouton("mele", "Remélanger", "second")), { dit: erreur ? undefined : { scene: "equipes", debut: true, sec: true } });
    erreur = "";
    if (v === "mele") tirer();
    else if (v !== "ok") camps[v] = 1 - camps[v];
    else if (camps.includes(0) && camps.includes(1)) return;
    else erreur = "Faut au moins quelqu'un dans chaque équipe, gros malins.";
  }
}

async function manchesEquipes(camps, equipes) {
  const membres = c => camps.map((_, i) => i).filter(i => camps[i] === c);
  const files = [melanger(membres(0)), melanger(membres(1))], score = [0, 0];
  const suivant = c => { const i = files[c].shift(); files[c].push(i); return i; };
  let active = hasard(2), regle = null;
  for (let carte = 1; Math.max(...score) < POINTS_POUR_GAGNER; carte++) {
    const e = active, qui = [suivant(0), suivant(1)];
    active = 1 - active;
    const mots = { A: equipes[0], B: equipes[1], a: nom(qui[0]), b: nom(qui[1]), E: equipes[e], F: equipes[1 - e], e: nom(qui[e]) };
    const joueur = { a: qui[0], b: qui[1], e: qui[e] };
    const texte = t => esc(t).replace(/\{(\w)\}/g, (_, k) => k in joueur ? `<b class="lui" ${teinte(joueur[k])}>${esc(mots[k])}</b>` : `<b>${esc(mots[k])}</b>`);
    const marque = `<div class="score"><span>${esc(equipes[0])} <b>${score[0]}</b></span><span>${esc(equipes[1])} <b>${score[1]}</b></span></div>`;
    const pageE = (titre, corps, actions, dit) => ecran("equipes", page("equipes", titre, marque + corps, actions), { attente: 400, dit });

    if (regle && carte >= regle.fin) {
      await pageE("Fin de la règle", `<h2 class="grand">C'est fini, lâchez-vous</h2><p class="texte">${regle.texte}</p>`, bouton("ok", "Putain, enfin"));
      regle = null;
    }
    const de = Math.random();
    if (carte > 2 && !regle && de < 0.16) {
      regle = { texte: texte(piocher("eqVirus")), fin: carte + 4 + hasard(3) };
      await pageE("Jusqu'à nouvel ordre", `<h2 class="grand">${regle.texte}</h2>`, bouton("ok", "Compris"), { scene: "virus", debut: true });
    } else if (carte > 1 && de < 0.34) {
      const t = texte(piocher("eqTous"));
      await pageE("Pour tout le monde", `<h2 class="grand">${t}</h2>`, bouton("ok", "C'est fait"), { scene: "question", question: brut(t) });
    } else if (de < 0.62) {
      let m = piocher("eqMissions");
      while (m.groupe && membres(e).length < 2) m = piocher("eqMissions");
      const v = await avecChrono("equipes", "equipes", `Mission pour ${esc(equipes[e])}`, `${marque}<h2 class="grand">${texte(m.t)}</h2>`, m.sec, bouton("oui", "Réussi") + bouton("non", "Foiré", "second"), { scene: "mission", i: qui[e], debut: true });
      if (v === "oui") { score[e]++; await boire(membres(1 - e), 1, `Un point pour ${esc(equipes[e])}`); }
      else await boire(membres(e), 2, "Mission foirée");
    } else {
      const v = await pageE("Équipe contre équipe", `<h2 class="grand">${texte(piocher("eqMatchs"))}</h2><p class="texte">Quelle équipe gagne ?</p>`,
        bouton("0", esc(equipes[0])) + bouton("1", esc(equipes[1])) + bouton("nul", "Égalité, tout le monde boit", "second"), { scene: "match", i: qui[0], x: qui[1], debut: true });
      if (v === "nul") await boire(camps.map((_, i) => i), 1, "Égalité");
      else { score[v]++; await boire(membres(1 - v), 1, `Un point pour ${esc(equipes[v])}`); }
    }
    await finTour();
  }
  const g = score[0] > score[1] ? 0 : 1;
  sonner([523, 659, 784, 1047], 0.12);
  await ecran("equipes", page("equipes", `${score[g]} à ${score[1 - g]}`, `<h2 class="grand">${esc(equipes[g])} vous ont défoncés</h2><p class="texte">${esc(liste(membres(g).map(nom)))}, trouvez un gage bien crade pour toute l'équipe d'en face.</p>`, bouton("ok", "Gage choisi")), { attente: 700, dit: { scene: "victoire", trio: true } });
  await boire(membres(1 - g), 3, "L'addition des merdes");
  return ecran("equipes", page("equipes", "", `<h2 class="grand">On remet ça ?</h2>`, bouton("encore", "Revanche") + bouton("fin", "Revenir au bar", "second")));
}

/* ---------- Duels ---------- */

// Met l'écran en cours de côté, joue le duel, puis remet l'écran tel quel.
async function ouvrirDuel() {
  const avant = { fond: document.body.dataset.fond, contenu: [...app.childNodes], repondre, y: window.scrollY };
  const duBar = avant.fond === "bar";
  if (duBar) try { history.pushState({ jeu: "duel" }, ""); } catch (e) { /* sans importance */ }
  enDuel = true;
  await duel();
  enDuel = false;
  if (duBar) return quitter(); // redessine le bar : la progression a pu changer
  arreterMinuteurs();
  if (window.Ambiance) Ambiance.balayer();
  document.body.dataset.fond = avant.fond;
  app.replaceChildren(...avant.contenu);
  Animaux.scene(avant.fond);
  repondre = avant.repondre;
  pretA = performance.now() + 250;
  window.scrollTo(0, avant.y);
}

const DUELS = [
  { id: "degaine", nom: "Dégaine", aide: "Le premier qui dégaine au signal gagne. Trop tôt, c'est mort.", jouer: duelDegaine },
  { id: "corde", nom: "Tir à la corde", aide: "Tapez comme des bourrins.", jouer: duelCorde },
  { id: "dix", nom: "Dix secondes pile", aide: "Arrête le chrono au pif. Bourré, c'est drôle.", jouer: duelDix },
  { id: "cartes", nom: "Bataille", aide: "La plus grosse gagne, en deux points.", jouer: duelCartes },
  { id: "face", nom: "Face à face", aide: "Barbichette, bras de fer, concours de gémissements…", jouer: duelFace }
];

async function duel() {
  const un = c => c.size ? bouton("ok", "Valider") : `<p class="note">Touchez un prénom.</p>`;
  const annuler = bouton("non", "Annuler", "second");
  const r = await designer("duel", "", "Duel", "Qui veut se battre ?", { un: true, actions: c => un(c) + annuler });
  if (r.v === "non") return;
  const a = r.choix[0];
  let b = 1 - a;
  if (etat.joueurs.length > 2) {
    const s = await designer("duel", "", "Duel", `${esc(nom(a))}, tu veux éclater qui ?`, { un: true, sauf: a, actions: c => un(c) + annuler });
    if (s.v === "non") return;
    b = s.choix[0];
  }
  const id = await ecran("duel", page("", `${esc(nom(a))} contre ${esc(nom(b))}`, `<h2 class="moyen">Choisis ton arme, ${esc(nom(a))}</h2>
    <div class="armes">${DUELS.map(d => `<button class="arme" data-v="${d.id}"><b>${esc(d.nom)}</b><span>${esc(d.aide)}</span></button>`).join("")}</div>`,
    bouton("hasard", "Au pif") + annuler), { dit: { scene: "duel", i: a, x: b } });
  if (id === "non") return;
  const mise = await ecran("duel", page("", `${esc(nom(a))} contre ${esc(nom(b))}`, `<h2 class="grand">On joue quoi ?</h2>`,
    bouton("1", "1 gorgée") + bouton("3", "3 gorgées") + bouton("gage", "Un gage corsé")));
  const ok = await ecran("duel", page("", cible(b), `<h2 class="grand">T'as les couilles d'accepter ?</h2><p class="texte">${esc(nom(a))} met en jeu ${mise === "gage" ? "un gage corsé" : gorgees(Number(mise))}.</p>`,
    bouton("oui", "J'accepte") + bouton("non", etat.joueurs[b].gage ? "J'ai pas les couilles : un gage" : "J'ai pas les couilles : 1 gorgée", "second")));
  if (ok === "non") return boire([b], 1, "Se chier dessus, ça se paie", { dit: { scene: "degonfle", i: b } });
  for (;;) {
    const jeuDuel = DUELS.find(d => d.id === id) || DUELS[hasard(DUELS.length)];
    const gagne = await jeuDuel.jouer(a, b), perd = gagne === a ? b : a;
    sonner([523, 659, 784], 0.12);
    const motif = `${esc(nom(gagne))} t'a défoncé`;
    if (mise === "gage") {
      await ecran("duel", page("", "", `${cible(perd)}<h2 class="grand">${motif}</h2>`, bouton("ok", "Voir ton gage")), { attente: 700, dit: { scene: "duel_fin", i: perd } });
      await gageChoc(perd);
    } else await boire([perd], Number(mise), motif, { attente: 700, dit: { scene: "duel_fin", i: perd } });
    const v = await ecran("duel", page("", cible(perd), `<h2 class="grand">Tu veux ta revanche ?</h2>`, bouton("non", "Nan, on reprend") + bouton("oui", "Revanche", "second")));
    if (v !== "oui") return;
  }
}

// Écran coupé en deux, une moitié par personne : a en bas, b en haut et à l'envers.
async function arene(a, b, titre, regle, jouer) {
  await ecran("duel", page("", titre, `<h2 class="grand">Posez le téléphone à plat entre vous</h2><p class="texte">${esc(nom(a))} en bas, ${esc(nom(b))} en haut. ${regle}</p>`, bouton("go", "Prêts")), { dit: { scene: "duel", i: a, x: b, sec: true } });
  const camp = (i, classe) => `<button class="camp ${classe}"><b>${esc(nom(i))}</b><span class="enorme"></span></button>`;
  const attente = ecran("duel", `<div class="arene">${camp(b, "envers")}${camp(a, "")}</div>`), fin = repondre;
  repondre = null;
  const [cb, ca] = app.querySelectorAll(".camp");
  const dire = t => [ca, cb].forEach(x => { x.querySelector("span").textContent = t; });
  let fini = false;
  jouer({ zone: app.querySelector(".arene"), dire, finir: g => { if (!fini) { fini = true; fin(g); } },
    toucher: f => [[ca, a], [cb, b]].forEach(([x, i]) => x.addEventListener("pointerdown", e => { e.preventDefault(); if (!fini) f(i); })) });
  return attente;
}

function duelDegaine(a, b) {
  return arene(a, b, "Dégaine", "Attendez « Tire ! ». Toucher avant, c'est perdre.", ({ zone, dire, finir, toucher }) => {
    let signal = false;
    dire("Attends…");
    dans(2000 + hasard(4000), () => { signal = true; zone.classList.add("feu"); dire("Tire !"); sonner([990], 0.15, "square", 0.15); });
    toucher(i => finir(signal ? i : i === a ? b : a));
  });
}

function duelCorde(a, b) {
  return arene(a, b, "Tir à la corde", "Tapez votre moitié le plus vite possible pour repousser l'autre.", ({ zone, dire, finir, toucher }) => {
    let force = 0, parti = false, temps = false;
    const maj = () => { zone.style.gridTemplateRows = `${50 - force * 2.5}fr ${50 + force * 2.5}fr`; };
    ["3", "2", "1"].forEach((t, k) => dans(k * 800, () => { dire(t); sonner([440], 0.12); }));
    dans(2400, () => { parti = true; dire("Tape !"); sonner([880], 0.25); });
    // Au bout de 20 secondes, la moindre avance suffit.
    dans(22400, () => { temps = true; if (force) finir(force > 0 ? a : b); });
    toucher(i => {
      if (!parti) return;
      force += i === a ? 1 : -1;
      maj();
      if (Math.abs(force) >= 15 || (temps && force)) finir(force > 0 ? a : b);
    });
  });
}

async function duelDix(a, b) {
  for (;;) {
    const ecarts = {}, temps = {};
    for (const i of [a, b]) {
      await ecran("duel", page("", cible(i), `<p class="texte">Le chrono se barre après 3 secondes. Tape quand tu crois être à 10.</p>`, bouton("go", "Lancer le chrono")));
      const attente = ecran("duel", `<button class="passe"><span class="qui">${esc(nom(i))}</span><span class="chrono">0,0</span><span class="texte">Touche à 10 secondes pile</span></button>`), fin = repondre;
      repondre = null;
      const debut = performance.now(), chrono = app.querySelector(".chrono");
      const tic = () => {
        const t = (performance.now() - debut) / 1000;
        chrono.textContent = t < 3 ? t.toFixed(1).replace(".", ",") : "?";
        if (t < 3) dans(50, tic);
      };
      tic();
      app.querySelector(".passe").addEventListener("pointerdown", () => { const t = performance.now() - debut; if (t > 1000) fin(t); });
      temps[i] = Math.round(await attente / 10);
      ecarts[i] = Math.abs(temps[i] - 1000);
    }
    const dire = i => `<li>${esc(nom(i))} <b>${(temps[i] / 100).toFixed(2).replace(".", ",")} s</b></li>`;
    const egal = ecarts[a] === ecarts[b], ordre = ecarts[a] <= ecarts[b] ? [a, b] : [b, a];
    await ecran("duel", page("", "Dix secondes pile", `<h2 class="moyen">${egal ? "Égalité, on recommence" : "Au plus près"}</h2><ol class="classement">${ordre.map(dire).join("")}</ol>`, bouton("ok", "Continuer")), { attente: 600 });
    if (!egal) return ordre[0];
  }
}

async function duelCartes(a, b) {
  let cartes = jeuDeCartes();
  const points = { [a]: 0, [b]: 0 };
  for (;;) {
    if (cartes.length < 2) cartes = jeuDeCartes();
    await ecran("duel", page("", "Bataille", `<h2 class="grand">${esc(nom(a))} ${points[a]}, ${esc(nom(b))} ${points[b]}</h2><p class="texte">Le premier à deux points gagne.</p>`, bouton("go", "Retourner les cartes")));
    const ka = cartes.pop(), kb = cartes.pop(), g = ka.v === kb.v ? -1 : ka.v > kb.v ? a : b;
    if (g >= 0) points[g]++;
    await ecran("duel", page("", "Bataille", `<div class="bataille"><div>${dessinerCarte(ka)}<p>${esc(nom(a))}</p></div><div>${dessinerCarte(kb)}<p>${esc(nom(b))}</p></div></div>
      <h2 class="moyen centre">${g < 0 ? "Égalité, pas de point" : `Point pour ${esc(nom(g))}`}</h2>`, bouton("ok", "Continuer")));
    if (g >= 0 && points[g] === 2) return g;
  }
}

async function duelFace(a, b) {
  const g = await ecran("duel", page("", `${esc(nom(a))} contre ${esc(nom(b))}`, `<h2 class="grand">${esc(piocher("duels"))}</h2><p class="texte">Qui a gagné ?</p>`,
    `<div class="paire">${bouton(a, esc(nom(a)))}${bouton(b, esc(nom(b)))}</div>`), { attente: 600 });
  return Number(g);
}

/* ---------- Départ ---------- */

try { history.replaceState(null, ""); } catch (e) { /* sans importance */ }
etat.joueurs.length >= 2 ? menu() : reglerJoueurs();

// Copie hors ligne : seulement quand l'appli vient d'une adresse web, pas d'un double-clic.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
