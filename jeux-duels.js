"use strict";

// Les épreuves à deux et par équipes : pas de questions, que de l'adresse.
// L'écran coupé en deux (arene) sert à tous les duels : un doigt par personne sur téléphone, la touche A et la touche P sur un PC.

Object.assign(REPLIQUES, {
  eq_jeu: [
    "g{n}, fais-moi rêver. Ou boire. Boire, c'est mieux.", "g^Une épreuve ! J'suis pas qualifié ! J'juge quand même !", "gSi vous perdez, j'vous aime quand même. Surtout si vous m'filez l'verre.",
    "cAllez {n} ! Y a une saucisse au bout ! Y a toujours une saucisse au bout !", "c^Du sport ! J'transpire ! Ça sent l'jambon !", "c!J'mise toute ma gamelle ! Me faites pas crever d'faim !",
    "r{n}, l'important c'est d'participer. C'est c'que disent les nuls.", "r[taffe]Du sport… J'vais regarder ça allongé.", "rCourage, {n}. Moi rien qu'à lire la règle, j'suis en sueur."
  ],
  eq_gagne: [
    "g^On a gagné ! Qui ça, « on » ? J'm'en fous ! Tournée !", "g!Vous avez perdu ? Venez là qu'j'vous bave dessus !", "c^Les perdants d'abord à la gamelle ! Euh, au bar !", "c!J'avais misé sur les autres ! Rendez-moi mon os !",
    "r^Ah, les nuls. Ils boivent, au moins ils servent à quelque chose.", "rBravo. Vous réveillerez quelqu'un que ça intéresse."
  ],
  canette: [
    "g!Secoue pas trop, {n} ! C'est d'la bière ! C'est vivant !", "g{n}, si ça pète, vise ma bouche.", "c^Ça mousse ! Comme moi quand j'mange du savon !", "c{n} ! Refile ! Refile ! J'ai peur ! J'ai faim !", "r{n}, doucement. J'ai déjà vu un mec perdre un sourcil.", "rSecoue, {n}. Au pire ça lave."
  ]
});

const surPC = () => matchMedia("(pointer: fine) and (min-width: 48rem)").matches;
const ecouterTouches = (zone, f) => { // f(touche, appuyée)
  const e = x => { if (!zone.isConnected) { removeEventListener("keydown", e); removeEventListener("keyup", e); return; } if (!x.repeat) f(x.key.toLowerCase(), x.type === "keydown"); };
  addEventListener("keydown", e); addEventListener("keyup", e);
};
// Suit les doigts posés sur une zone. f(posé) à chaque doigt qui arrive ou qui part.
function doigts(zone, f) {
  const la = new Set();
  zone.addEventListener("pointerdown", e => { e.preventDefault(); la.add(e.pointerId); try { zone.setPointerCapture(e.pointerId); } catch (x) { /* doigt simulé */ } f(true, la.size); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(n => zone.addEventListener(n, e => { if (la.delete(e.pointerId)) f(false, la.size); }));
  zone.addEventListener("touchstart", e => e.preventDefault(), { passive: false });
  zone.addEventListener("contextmenu", e => e.preventDefault());
}
// Le temps écoulé entre deux images, jamais plus d'un dixième de seconde.
function animer(zone, f) { let avant = 0; chaqueImage(zone, t => { const dt = Math.min(.1, t - avant); avant = t; return f(dt, t); }); }
const borner = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const cacherDuel = () => { const b = app.querySelector("[data-duel]"); if (b) b.style.visibility = "hidden"; };

/* ---------- L'arène ---------- */

// Écran coupé en deux, une moitié par personne : a en bas, b en haut et à l'envers. Sur un PC : a à gauche, b à droite.
// jouer reçoit de quoi tout piloter ; `classe` habille les nouvelles arènes aux couleurs des joueurs.
async function arene(a, b, titre, regle, jouer, classe = "") {
  const cote = surPC();
  await ecran("duel", page("", titre, cote
    ? `<h2 class="grand">Une touche chacun</h2><p class="texte">${esc(nom(a))} à gauche, touche <kbd>A</kbd>. ${esc(nom(b))} à droite, touche <kbd>P</kbd>. ${regle}</p>`
    : `<h2 class="grand">Posez le téléphone à plat entre vous</h2><p class="texte">${esc(nom(a))} en bas, ${esc(nom(b))} en haut. ${regle}</p>`, bouton("go", "Prêts")), { dit: { scene: "duel", i: a, x: b, sec: true } });
  const camp = (i, genre) => `<button class="camp ${genre}" ${teinte(i)} aria-label="${esc(nom(i))}"><b>${esc(nom(i))}${cote ? ` <kbd>${i === a ? "A" : "P"}</kbd>` : ""}</b><span class="enorme"></span></button>`;
  const attente = ecran("duel", `<div class="arene ${cote ? "cote" : ""} ${classe}">${camp(b, "envers")}${camp(a, "")}</div>`, { attente: 0 }), fin = repondre;
  repondre = null;
  const zone = app.querySelector(".arene"), [cb, ca] = zone.querySelectorAll(".camp"), camps = { [a]: ca, [b]: cb };
  const mot = (i, t) => { const s = camps[i].querySelector(".enorme"); if (s.textContent !== t) { s.textContent = t; s.classList.toggle("long", t.length > 11); } };
  const dire = t => { mot(a, t); mot(b, t); };
  const tapes = [], tenues = [], bas = { [a]: 0, [b]: 0 };
  let fini = false;
  const presser = (i, oui) => {
    const avant = bas[i]; bas[i] = Math.max(0, bas[i] + (oui ? 1 : -1));
    if (fini) return;
    if (oui) tapes.forEach(f => f(i));
    if (!avant !== !bas[i]) tenues.forEach(f => f(i, !!bas[i]));
  };
  [a, b].forEach(i => doigts(camps[i], oui => presser(i, oui)));
  ecouterTouches(zone, (t, oui) => { if (t === "a") presser(a, oui); if (t === "p") presser(b, oui); });
  jouer({
    zone, camps, mot, dire, cote,
    finir: g => { if (!fini) { fini = true; fin(g); } },
    // La fin des nouvelles arènes : on voit qui a gagné avant de changer d'écran.
    gagner: (g, pourquoi = "Perdu") => {
      if (fini) return;
      fini = true;
      const p = g === a ? b : a;
      camps[g].classList.add("gagne"); camps[p].classList.add("perdu"); mot(g, "Gagné !"); mot(p, pourquoi);
      zone.classList.add("terminee");
      sonner([523, 659, 784], .1); vibrer([80, 40, 160]);
      dans(1700, () => fin(g));
    },
    enCours: () => !fini,
    toucher: f => tapes.push(f), tenir: f => tenues.push(f),
    // f : la part de l'écran que a a gagnée sur b, en %.
    pousser: f => { if (cote) zone.style.gridTemplateColumns = `${50 + f}fr ${50 - f}fr`; else zone.style.gridTemplateRows = `${50 - f}fr ${50 + f}fr`; },
    compter: (depart, f) => { ["3", "2", "1"].forEach((t, k) => dans(k * 700, () => { dire(t); sonner([440], .12); })); dans(2100, () => { dire(depart); sonner([880], .25); f(); }); }
  });
  return attente;
}

/* ---------- Duel : cul sec ---------- */

const verreDuel = i => `<svg class="cs-verre" viewBox="0 0 120 150" aria-hidden="true"><defs><clipPath id="cs${i}"><path d="M14 8L24 140Q60 147 96 140L106 8z"/></clipPath><linearGradient id="csb${i}" x2="1" y2="0"><stop stop-color="#C9720A"/><stop offset=".3" stop-color="#FFBE2A"/><stop offset=".65" stop-color="#FFD257"/><stop offset="1" stop-color="#CF780B"/></linearGradient></defs>
  <path d="M14 8L24 140Q60 147 96 140L106 8z" fill="#ffffff1c"/><g clip-path="url(#cs${i})"><g class="cs-biere"><rect y="0" width="120" height="16" fill="#FFF6E2"/><circle cx="26" cy="3" r="8" fill="#FFF6E2"/><circle cx="48" cy="1" r="9" fill="#FFFDF4"/><circle cx="72" cy="2" r="9" fill="#FFF6E2"/><circle cx="95" cy="3" r="8" fill="#FFFDF4"/><rect y="14" width="120" height="160" fill="url(#csb${i})"/></g></g>
  <path d="M14 8L24 140Q60 147 96 140L106 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><path d="M27 22L34 122" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/></svg>`;

function duelCulSec(a, b) {
  return arene(a, b, "Cul sec", "Garde appuyé pour boire. La jauge monte : si elle est pleine, tu gerbes dans ton verre. Relâche pour respirer. Le premier verre vide gagne.", ({ camps, zone, mot, gagner, enCours, tenir, compter }) => {
    const j = {};
    let parti = false;
    [a, b].forEach(i => {
      camps[i].insertAdjacentHTML("beforeend", `<div class="cs-table">${verreDuel(i)}<i class="cs-jauge"><i></i></i></div>`);
      j[i] = { reste: 1, gerbe: 0, boit: false, malade: 0, biere: camps[i].querySelector(".cs-biere"), jauge: camps[i].querySelector(".cs-jauge") };
      j[i].biere.setAttribute("transform", "translate(0 14)");
    });
    tenir((i, oui) => { const e = j[i]; e.boit = oui; if (oui && parti && !e.malade) bruiter("glou", { volume: .45 }); });
    compter("Bois !", () => {
      parti = true;
      animer(zone, dt => {
        if (!enCours()) return false;
        for (const i of [a, b]) {
          const e = j[i];
          if (e.malade) { e.malade = Math.max(0, e.malade - dt); if (!e.malade) camps[i].classList.remove("cs-malade"); }
          else if (e.boit) {
            e.reste -= dt * (.11 + .17 * e.gerbe); // plus il est près de gerber, plus il descend vite
            e.gerbe += dt * .6;
            mot(i, e.gerbe > .72 ? "Lâche !" : "Glouglou");
            if (e.gerbe >= 1) { e.malade = 1.5; e.gerbe = .45; e.reste = Math.min(1, e.reste + .14); camps[i].classList.add("cs-malade"); mot(i, "T'as gerbé"); bruiter("rot", { volume: .9, vitesse: .7 }); vibrer(200); }
          } else { e.gerbe = Math.max(0, e.gerbe - dt * .85); mot(i, "Respire"); }
          e.biere.setAttribute("transform", `translate(0 ${(14 + 132 * (1 - Math.max(0, e.reste))).toFixed(1)})`);
          e.jauge.style.setProperty("--g", e.gerbe.toFixed(3));
        }
        const vides = [a, b].filter(i => j[i].reste <= 0);
        if (vides.length) { gagner(vides.length > 1 ? (j[a].reste <= j[b].reste ? a : b) : vides[0], "Trop lent"); return false; }
      });
    });
  }, "neuf cs");
}

/* ---------- Duel : bras de fer ---------- */

function duelBras(a, b) {
  return arene(a, b, "Bras de fer", "Tape quand l'aiguille passe dans le vert. Dans le rouge, tu t'écrases tout seul.", ({ camps, zone, mot, gagner, enCours, toucher, compter }) => {
    zone.insertAdjacentHTML("beforeend", `<i class="bf-fond de-b" ${teinte(b)}></i><i class="bf-fond" ${teinte(a)}></i><div class="bf-table"><img class="bf-bras" src="images/bras-gris.webp" alt=""><img class="bf-bras la-haut" src="images/bras-roux.webp" alt=""></div>`);
    const poing = zone.querySelector(".bf-table"), j = {};
    let force = 0, vu = 0, parti = false;
    const viser = i => { const e = j[i]; e.large = Math.max(.13, .3 - e.coups * .02); e.vert = .08 + Math.random() * (.84 - e.large); e.barre.style.setProperty("--v", e.vert); e.barre.style.setProperty("--l", e.large); };
    [a, b].forEach((i, k) => {
      camps[i].insertAdjacentHTML("beforeend", `<div class="bf-barre"><i class="bf-vert"></i><i class="bf-aiguille"></i></div>`);
      j[i] = { coups: 0, x: 0, phase: k * .5, sonne: 0, barre: camps[i].querySelector(".bf-barre") };
      viser(i);
    });
    toucher(i => {
      const e = j[i];
      if (!parti || e.sonne > 0) return;
      const sens = i === a ? 1 : -1, bon = e.x > e.vert - .015 && e.x < e.vert + e.large + .015, pile = Math.abs(e.x - e.vert - e.large / 2) < e.large * .18;
      if (bon) { e.coups++; force += sens * (pile ? .3 : .2); mot(i, pile ? "En plein dedans" : "Pousse !"); sonner([330 + e.coups * 30, 500 + e.coups * 40], .05, "square", .07); vibrer(30); viser(i); e.sonne = .12; }
      else { force -= sens * .12; e.sonne = .5; mot(i, "Raté"); cri(260, 120, .16, .2, 0, 1); }
      e.barre.classList.remove("touche", "rate"); void e.barre.offsetWidth; e.barre.classList.add(bon ? "touche" : "rate");
    });
    compter("Pousse !", () => {
      parti = true;
      animer(zone, (dt, t) => {
        for (const i of [a, b]) {
          const e = j[i];
          e.sonne = Math.max(0, e.sonne - dt);
          e.phase += dt * (.62 + e.coups * .045); // l'aiguille s'énerve
          e.x = Math.abs((e.phase % 2) - 1);
          e.barre.style.setProperty("--x", e.x.toFixed(4));
        }
        vu += (borner(force, -1, 1) - vu) * Math.min(1, dt * 9);
        poing.style.setProperty("--f", (vu + Math.sin(t * 31) * .008).toFixed(4));
        if (!enCours()) return zone.isConnected;
        if (Math.abs(force) >= 1 || t > 35 && Math.abs(force) > .02) gagner(force > 0 ? a : b, "Écrasé");
      });
    });
  }, "neuf bf");
}

/* ---------- Duel : chope la chope ---------- */

const PIEGES = ["gros-joint", "b-corona", "b-ricard", "b-heineken", "lampe", "chien-tete", "gris-choque", "roux-tete", "b-leffe"];

function duelChope(a, b) {
  return arene(a, b, "Chope la chope", "Tape dès que la CHOPE de bière apparaît. Tout le reste est un piège : tu tapes, l'autre marque. Trois points.", ({ camps, zone, mot, gagner, enCours, toucher, compter }) => {
    const points = { [a]: 0, [b]: 0 }, bloque = { [a]: 0, [b]: 0 };
    let montre = "", pause = true, vides = 0, tour = 0;
    [a, b].forEach(i => camps[i].insertAdjacentHTML("beforeend", `<img class="ch-objet" alt=""><p class="ch-points" aria-hidden="true"><i></i><i></i><i></i></p>`));
    const cacher = () => { montre = ""; [a, b].forEach(i => { camps[i].querySelector(".ch-objet").className = "ch-objet"; }); };
    const marquer = (i, msg, autre) => {
      points[i]++; pause = true; tour++;
      camps[i].querySelectorAll(".ch-points i").forEach((x, k) => x.classList.toggle("oui", k < points[i]));
      mot(i, msg[0]); mot(autre, msg[1]);
      if (points[i] >= 3) return gagner(i, "Trop mou");
      const n = tour; dans(1300, () => { if (n === tour && enCours()) { cacher(); mot(a, ""); mot(b, ""); suivant(); } });
    };
    function suivant() {
      pause = false; const n = ++tour;
      dans(700 + hasard(1500), () => {
        if (n !== tour || !enCours()) return;
        const bon = vides >= 3 || Math.random() < .42; vides = bon ? 0 : vides + 1;
        montre = bon ? "chope" : PIEGES[hasard(PIEGES.length)];
        [a, b].forEach(i => { const o = camps[i].querySelector(".ch-objet"); o.src = `images/${montre}.webp`; o.className = `ch-objet vu ${montre === "chope" ? "bon" : ""}`; });
        sonner([720], .04, "sine", .08);
        dans(bon ? 1500 : 750 + hasard(450), () => { if (n === tour && enCours()) { cacher(); suivant(); } });
      });
    }
    toucher(i => {
      const autre = i === a ? b : a, t = performance.now();
      if (pause || t < bloque[i]) return;
      if (!montre) { bloque[i] = t + 1000; mot(i, "Trop tôt"); dans(950, () => { if (enCours() && !pause) mot(i, ""); }); return; } // celui qui tape au pif se bloque
      if (montre === "chope") { bruiter("verre", { volume: .6 }); vibrer(60); marquer(i, ["Chopée !", "Trop tard"], autre); }
      else { cri(300, 120, .2, .25, 0, 1); marquer(autre, ["Merci !", "C'était un piège"], i); }
    });
    ["chope", ...PIEGES].forEach(n => { new Image().src = `images/${n}.webp`; });
    compter("", suivant);
  }, "neuf ch");
}

/* ---------- Duel : la capsule ---------- */

const capsule = (c1 = "#E8C15A", c2 = "#8A5E1E") => `<svg viewBox="-50 -50 100 100" aria-hidden="true"><path d="${Array.from({ length: 42 }, (_, k) => { const t = k / 42 * 6.2832, r = k % 2 ? 42 : 48; return `${k ? "L" : "M"}${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`; }).join("")}z" fill="${c2}"/><circle r="38" fill="${c1}"/><circle r="38" fill="none" stroke="#fff6" stroke-width="3" stroke-dasharray="50 190" stroke-dashoffset="-120"/><text y="13" text-anchor="middle" font-family="Abril, Georgia, serif" font-size="36" fill="${c2}">J&amp;J</text></svg>`;

function duelCapsule(a, b) {
  return arene(a, b, "La capsule", "Renvoie la capsule quand elle passe ta ligne. Plus tu attends, plus elle repart vite. Trois points.", ({ camps, zone, mot, gagner, enCours, toucher, compter }) => {
    zone.insertAdjacentHTML("beforeend", `<i class="cp-ligne de-a"></i><i class="cp-ligne de-b"></i><div class="cp-balle">${capsule()}</div>`);
    [a, b].forEach(i => camps[i].insertAdjacentHTML("beforeend", `<p class="ch-points" aria-hidden="true"><i></i><i></i><i></i></p>`));
    const balle = zone.querySelector(".cp-balle"), points = { [a]: 0, [b]: 0 }, bloque = { [a]: 0, [b]: 0 }, LIGNE = .31;
    let p = .5, v = 0, x = 0, vx = 0, tourne = 0; // p : 0 chez a, 1 chez b
    const servir = vers => { p = .5; x = 0; vx = (Math.random() - .5) * .5; v = 0; mot(a, ""); mot(b, ""); dans(650, () => { if (enCours()) v = vers === a ? -.5 : .5; }); };
    toucher(i => {
      if (!v || performance.now() < bloque[i] || (i === a) !== (v < 0)) return;
      const loin = i === a ? p : 1 - p;
      // Taper au pif bloque la main : sinon, il suffirait de marteler.
      if (loin > LIGNE) { bloque[i] = performance.now() + 800; mot(i, "Trop tôt"); return; }
      const fort = 1 - loin / LIGNE; // 0 à la ligne, 1 au ras du bord
      v = -Math.sign(v) * Math.min(2.1, Math.abs(v) * (1.03 + fort * .32));
      vx = (Math.random() - .5) * 1.1;
      mot(i, fort > .7 ? "Quel smash" : ""); sonner([fort > .7 ? 900 : 560, 340], .04, "square", .09); vibrer(25);
      zone.classList.remove("tac"); void zone.offsetWidth; zone.classList.add("tac");
    });
    compter("", () => {
      servir(Math.random() < .5 ? a : b);
      animer(zone, dt => {
        if (!enCours()) return false;
        p += v * dt; x += vx * dt * Math.abs(v); tourne += dt * v * 500;
        if (Math.abs(x) > .36) { x = Math.sign(x) * .36; vx = -vx; }
        if (p < -.04 || p > 1.04) {
          const g = p < 0 ? b : a, q = g === a ? b : a;
          points[g]++; v = 0; p = borner(p, -.2, 1.2); bruiter("vitre", { volume: .4 });
          camps[g].querySelectorAll(".ch-points i").forEach((n, k) => n.classList.toggle("oui", k < points[g]));
          mot(g, "Dedans !"); mot(q, "Passoire");
          if (points[g] >= 3) { gagner(g, "Passoire"); return false; }
          dans(1300, () => { if (enCours()) servir(q); });
          p = p < 0 ? -.2 : 1.2;
        }
        balle.style.setProperty("--p", p.toFixed(4)); balle.style.setProperty("--x", x.toFixed(4)); balle.style.setProperty("--r", `${tourne.toFixed(0)}deg`);
      });
    });
  }, "neuf cp");
}

/* ---------- Duel : la canette ---------- */

const dessinCanette = `<svg class="can-svg" viewBox="0 0 140 250" aria-hidden="true"><defs><linearGradient id="canA" x2="1" y2="0"><stop stop-color="#6B120A"/><stop offset=".22" stop-color="#D8402B"/><stop offset=".38" stop-color="#FF9A80"/><stop offset=".55" stop-color="#C62F1D"/><stop offset="1" stop-color="#560D07"/></linearGradient><linearGradient id="canB" x2="1" y2="0"><stop stop-color="#6E6E70"/><stop offset=".35" stop-color="#FAFAFA"/><stop offset="1" stop-color="#6A6A6C"/></linearGradient></defs>
  <path d="M26 24H114L128 48V206L116 232H24L12 206V48z" fill="url(#canB)"/><path d="M12 48H128V206H12z" fill="url(#canA)"/><ellipse cx="70" cy="24" rx="44" ry="9" fill="#D9D9DB" stroke="#8C8C8E" stroke-width="2"/><ellipse cx="70" cy="23" rx="15" ry="4.500" fill="#A5A5A8"/>
  <path d="M12 92Q70 112 128 92V166Q70 186 12 166z" fill="#F6E9CF"/><text x="70" y="136" text-anchor="middle" font-family="Abril, Georgia, serif" font-size="30" fill="#7A160C">BIBINE</text><text x="70" y="158" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="700" font-size="11" fill="#7A160C">12 % de regrets</text>
  <path d="M30 56V200" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".28"/></svg>`;

// Chacun secoue une à trois fois, puis refile. Elle pète à un nombre de secousses que personne ne connaît. Renvoie qui gagne.
async function duelCanette(a, b) {
  const limite = 5 + hasard(10);
  let secousses = 0, i = Math.random() < .5 ? a : b;
  for (;;) {
    const autre = i === a ? b : a;
    let n = 0, pete = false;
    const attente = ecran("duel", page("", cible(i, "", "a la canette"), `<p class="texte can-dit">Secoue-la une à trois fois, puis refile-la. À la secousse de trop, elle te pète à la gueule.</p><button class="can" style="--p:${borner(secousses / 14)}" data-pose="calme" aria-label="Secouer la canette">${dessinCanette}<i class="can-mousse"></i></button>`,
      `<div class="actions" id="suite"><p class="note">Touche la canette pour la secouer.</p></div>`), { dit: { scene: "canette", i, sec: true } }), fin = repondre;
    repondre = null;
    const can = app.querySelector(".can"), dit = app.querySelector(".can-dit"), suite = document.getElementById("suite");
    cacherDuel();
    can.addEventListener("click", () => {
      if (pete || n >= 3 || performance.now() < pretA) return;
      n++; secousses++;
      can.style.setProperty("--p", borner(secousses / 14).toFixed(2));
      can.classList.remove("secoue"); void can.offsetWidth; can.classList.add("secoue");
      bruitContinu(1400 + secousses * 120, .12).couper(); sonner([180 + secousses * 25, 240 + secousses * 25, 180 + secousses * 25], .05, "triangle", .12); vibrer([30, 30, 30]);
      if (secousses >= limite) {
        pete = true; repondre = null; suite.innerHTML = "";
        dit.innerHTML = "<b>Et merde.</b>";
        dans(500, () => { can.classList.add("pete"); bruiter("extincteur", { volume: .9 }); bruiter("explosion", { volume: .45 }); vibrer([200, 60, 300]); });
        dans(2100, () => fin("pete"));
        return;
      }
      dit.innerHTML = Math.random() < .5 ? unParmi(["Ça gonfle.", "Elle siffle un peu.", "Elle est tiède. C'est louche.", "T'as entendu ?", "Elle transpire."]) : unParmi(["Ça va, elle tient.", "Rien. Tout va bien.", "Encore une petite ?", "Tranquille."]);
      suite.innerHTML = bouton("ok", `Refiler à ${esc(nom(autre))}`);
      pretA = performance.now() + 150; repondre = fin;
      if (n >= 3) can.disabled = true;
    });
    if (await attente === "pete") return autre;
    i = autre;
  }
}
const unParmi = l => l[hasard(l.length)];

/* ---------- Duel : le morpion ---------- */

const LIGNES3 = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
async function duelMorpion(a, b) {
  await ecran("duel", page("", "Le morpion", `<h2 class="grand">Trois à la suite</h2><p class="texte">Trois pions chacun, pas plus : au quatrième, ton plus vieux disparaît. Dix secondes pour jouer, sinon tu passes ton tour.</p>`, bouton("go", "Ça gratte")), { dit: { scene: "duel", i: a, x: b, sec: true } });
  const attente = ecran("duel", page("", `<div class="mo-tete"></div>`, `<div class="mo-grille" data-pose="calme">${Array.from({ length: 9 }, (_, k) => `<button class="mo-case" data-k="${k}" aria-label="Case ${k + 1}"></button>`).join("")}</div><div class="mo-temps"><i></i></div>`, ""), { attente: 200 }), fin = repondre;
  repondre = null;
  cacherDuel();
  const cases = [...app.querySelectorAll(".mo-case")], tete = app.querySelector(".mo-tete"), barre = app.querySelector(".mo-temps i"), pions = { [a]: [], [b]: [] };
  const dessin = { [a]: dessinerRondelle(), [b]: `<img src="images/chope.webp" alt="">` };
  let i = Math.random() < .5 ? a : b, reste = 10, fini = false;
  const montrer = () => {
    tete.innerHTML = cible(i, "", "joue");
    cases.forEach((c, k) => {
      const q = [a, b].find(x => pions[x].includes(k));
      if (q === undefined) { if (c.innerHTML) c.innerHTML = ""; c.className = "mo-case"; return; }
      if (c.dataset.de !== String(q) || !c.innerHTML) c.innerHTML = dessin[q];
      c.dataset.de = q; c.className = `mo-case pris ${!fini && q === i && pions[q].length === 3 && pions[q][0] === k ? "part" : ""}`;
    });
  };
  const passer = () => { i = i === a ? b : a; reste = 10; montrer(); };
  montrer();
  cases.forEach((c, k) => c.addEventListener("click", () => {
    if (fini || performance.now() < pretA || c.classList.contains("pris")) return;
    if (pions[i].length === 3) pions[i].shift();
    pions[i].push(k);
    sonner([i === a ? 392 : 523], .07, "triangle", .14); vibrer(20);
    const ligne = LIGNES3.find(l => l.every(x => pions[i].includes(x)));
    if (!ligne) return passer();
    fini = true; montrer(); ligne.forEach(x => cases[x].classList.add("bon"));
    tete.innerHTML = cible(i, "", "a trois à la suite");
    sonner([523, 659, 784], .1);
    dans(1600, () => fin(i));
  }));
  animer(tete, dt => { if (fini) return false; reste -= dt; barre.style.transform = `scaleX(${borner(reste / 10)})`; if (reste <= 0) { sonner([196, 165], .12); passer(); } });
  return attente;
}

/* ---------- Le lancer de capsule, à deux ou par équipes ---------- */

// Garder appuyé : la cible court sur la table. Relâcher : ça part. Renvoie { dedans, ecart }.
async function lancerCapsule(i, titre, sous, loin, vite = 1) {
  const X = 105 + loin * 200, LARGE = 58;
  const attente = ecran("duel", page("", cible(i, "", titre), `<p class="texte lc-dit">${sous}</p><svg class="lc" data-pose="calme" viewBox="0 0 340 215" aria-hidden="true">
      <path class="lc-arc" fill="none" stroke="#FFF6E3" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
      <rect y="194" width="340" height="21" rx="4" fill="#7A4A22"/><rect y="194" width="340" height="4" rx="2" fill="#C98B4C"/>
      <g transform="translate(${X} 194)"><path d="M${-LARGE / 2} -62L${-LARGE / 2 + 7} -3Q0 2 ${LARGE / 2 - 7} -3L${LARGE / 2} -62z" fill="#ffffff1f"/><path class="lc-fond" d="M${-LARGE / 2 + 3.500} -30L${-LARGE / 2 + 7} -3Q0 2 ${LARGE / 2 - 7} -3L${LARGE / 2 - 3.500} -30z" fill="#F2A92A"/></g>
      <g class="lc-balle"><g class="lc-tour"><g transform="scale(.23)">${capsule().replace(/<\/?svg[^>]*>/g, "")}</g></g></g>
      <g transform="translate(${X} 194)"><path d="M${-LARGE / 2} -62L${-LARGE / 2 + 7} -3Q0 2 ${LARGE / 2 - 7} -3L${LARGE / 2} -62" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/></g>
      <path class="lc-vise" d="M0 -8L8 6H-8z" fill="#FFD25E"/></svg>`,
    `<div class="actions" id="suite"><button class="bouton doigt">Garde appuyé pour viser</button></div>`), { attente: 200 }), fin = repondre;
  repondre = null;
  cacherDuel();
  const svg = app.querySelector(".lc"), doigt = app.querySelector(".doigt"), dit = app.querySelector(".lc-dit"), balle = svg.querySelector(".lc-balle"), tour = svg.querySelector(".lc-tour"), vise = svg.querySelector(".lc-vise"), arc = svg.querySelector(".lc-arc"), suite = document.getElementById("suite");
  let phase = 0, tient = false, parti = false, r = null;
  const D = [26, 170], poser = (x, y, a = 0) => { balle.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); tour.setAttribute("transform", `rotate(${a.toFixed(0)})`); };
  const but = () => 70 + 255 * (1 - Math.abs((phase % 2) - 1));
  poser(...D); vise.style.visibility = "hidden";
  const conclure = dedans => {
    if (!svg.isConnected) return;
    dit.innerHTML = dedans ? unParmi(["<b>Dedans !</b> Comme un pro du bar.", "<b>Dedans !</b> T'as pas bu assez.", "<b>Panier !</b> Même ta mère serait fière."]) : r.ecart < 45 ? unParmi(["<b>Au bord.</b> Ça compte pas.", "<b>Si près.</b> Comme ta dernière conquête."]) : unParmi(["<b>À côté.</b> Très à côté.", "<b>Raté.</b> T'as visé le voisin ?", "<b>Par terre.</b> Ramasse, porc."]);
    suite.innerHTML = bouton("ok", "Suivant");
    pretA = performance.now() + 350; repondre = () => fin(r);
  };
  const voler = cible => {
    const haut = 105 + (cible - 70) * .16, d = cible - X, dedans = Math.abs(d) < LARGE / 2 - 4, bord = !dedans && Math.abs(d) < LARGE / 2 + 9, chance = bord && Math.random() < .4;
    r = { dedans: dedans || chance, ecart: Math.round(Math.abs(d)) };
    bruiter("pousse", { volume: .5, vitesse: 1.5 }, () => sonner([420, 640], .05, "triangle", .1));
    const T = .8, arrivee = dedans || bord ? 132 : 186;
    animer(svg, (dt, t) => {
      const k = Math.min(1, t / T);
      poser(D[0] + (cible - D[0]) * k, D[1] + (arrivee - D[1]) * k - haut * 4 * k * (1 - k) * .8, t * 720);
      if (k < 1) return;
      bruiter(dedans || chance ? "verre" : "corps", { volume: dedans || chance ? .5 : .25 }); vibrer(dedans ? [40, 30, 90] : 30);
      const x1 = chance ? X : dedans ? cible + (X - cible) * .5 : bord ? X + Math.sign(d) * 52 : Math.min(330, cible + 26), y1 = dedans || chance ? 183 : 186, saut = dedans ? 6 : 34;
      animer(svg, (dt2, u) => { const q = Math.min(1, u / .5); poser(cible + (x1 - cible) * q, arrivee + (y1 - arrivee) * q * q - saut * 4 * q * (1 - q), t * 720 + u * 500 * (1 - q)); if (q >= 1) { conclure(r.dedans); return false; } });
      return false;
    });
  };
  const debut = () => { if (parti || tient) return; tient = true; phase = 0; vise.style.visibility = ""; doigt.textContent = "Lâche au-dessus du verre"; animer(svg, dt => {
    if (!tient) return false;
    phase += dt * 1.05 * vite; const x = but(); vise.setAttribute("transform", `translate(${x.toFixed(1)} 204)`);
    arc.setAttribute("d", `M${D[0]} ${D[1]}Q${(D[0] + x) / 2} ${-40 - (x - 70) * .1} ${x.toFixed(1)} 130`);
  }); };
  const lacher = () => { if (!tient || parti) return; tient = false; parti = true; doigt.disabled = true; vise.style.visibility = "hidden"; arc.style.visibility = "hidden"; voler(but()); };
  maintenir(doigt, debut, lacher);
  ecouterTouches(svg, (t, oui) => { if (t === " ") oui ? debut() : lacher(); });
  return attente;
}

async function duelLancer(a, b) {
  const paniers = { [a]: 0, [b]: 0 }, ecarts = { [a]: 0, [b]: 0 };
  for (let m = 1; ; m++) {
    const loin = Math.random();
    for (const i of [a, b]) {
      const r = await lancerCapsule(i, `${paniers[a]} à ${paniers[b]}`, m === 1 ? "Mets la capsule dans le verre. Le premier à deux paniers gagne." : "Même distance pour les deux.", loin, 1 + m * .08);
      if (r.dedans) paniers[i]++;
      ecarts[i] += r.ecart;
    }
    if (paniers[a] !== paniers[b] && Math.max(paniers[a], paniers[b]) >= 2) return paniers[a] > paniers[b] ? a : b;
    if (m >= 6) return paniers[a] !== paniers[b] ? (paniers[a] > paniers[b] ? a : b) : ecarts[a] <= ecarts[b] ? a : b; // au bout de six, le moins loin gagne
  }
}

/* ---------- Les épreuves par équipes ---------- */

// Chacune reçoit c = { e : l'équipe qui commence, equipes, membres(équipe), suivant(équipe), pageE } et renvoie l'équipe gagnante, ou -1.
const nomEq = (c, k) => esc(c.equipes[k]);
const annonce = (c, titre, regle, i, go = "On y va") => c.pageE("Épreuve", `<h2 class="grand">${titre}</h2><p class="texte">${regle}</p>`, bouton("go", go), { scene: "eq_jeu", i, sec: true });
const passeA = (c, k, i, texte, go = "J'ai le téléphone") => ecran("duel", page("", nomEq(c, k), `${cible(i)}<p class="texte">${texte}</p>`, bouton("go", go)));
const duo = async (c, titre, notes, dire) => { // le résultat : le plus grand gagne
  const g = notes[0] === notes[1] ? -1 : notes[0] > notes[1] ? 0 : 1;
  await c.pageE(titre, `<h2 class="moyen">${g < 0 ? "Égalité parfaite" : `${nomEq(c, g)} gagnent`}</h2><ol class="classement sans">${(g === 1 ? [1, 0] : [0, 1]).map(k => `<li>${nomEq(c, k)} <b>${dire(notes[k])}</b></li>`).join("")}</ol>`, bouton("ok", "Continuer"), { scene: "eq_gagne", i: c.membres(g < 0 ? 0 : 1 - g)[0], sec: true });
  return g;
};

// Un champion par équipe, une arme au pif.
async function eqChampions(c) {
  const d = DUELS.filter(x => x.id !== "face" && x.id !== c.dernierDuel)[hasard(DUELS.length - (c.dernierDuel ? 2 : 1))], a = c.suivant(0), b = c.suivant(1);
  c.dernierDuel = d.id;
  await c.pageE("Duel de champions", `<div class="cibles">${cible(a)}${cible(b)}</div><h2 class="grand">${esc(d.nom)}</h2><p class="texte">${esc(d.aide)}</p>`, bouton("go", "Qu'ils s'étripent"), { scene: "match", i: a, x: b, sec: true });
  return Number(await d.jouer(a, b)) === a ? 0 : 1;
}

// La pompe : tout le monde pompe cinq secondes à la chaîne, et le fût se remplit.
async function eqPompe(c) {
  const relais = Math.min(4, Math.max(c.membres(0).length, c.membres(1).length)), notes = [0, 0];
  await annonce(c, "La pompe à bière", `Chacun son tour, cinq secondes pour pomper comme un malade. ${relais} passages par équipe. Tous les doigts sont permis.`, c.membres(c.e)[0]);
  for (const k of [c.e, 1 - c.e]) for (let r = 0; r < relais; r++) {
    const i = c.suivant(k);
    await passeA(c, k, i, r ? "À toi, magne-toi. Le chrono part à ton premier coup." : "Tu commences. Le chrono part à ton premier coup.");
    const attente = ecran("duel", `<button class="po" data-pose="calme" style="--n:${borner(notes[k] / (relais * 42))}"><span class="po-nom">${esc(nom(i))}</span><span class="po-chope"><img src="images/chope.webp" alt=""><img class="po-plein" src="images/chope.webp" alt=""></span><b class="po-n">${notes[k]}</b><span class="po-t">Tape, tape, tape !</span></button>`, { attente: 0 }), fin = repondre;
    repondre = null;
    const z = app.querySelector(".po"), n = z.querySelector(".po-n"), t = z.querySelector(".po-t");
    let parti = false, fini = false;
    const taper = () => {
      if (fini || !z.isConnected) return;
      if (!parti) {
        parti = true;
        animer(z, (dt, s) => { t.textContent = `${Math.max(0, 5 - s).toFixed(1).replace(".", ",")} s`; if (s < 5) return; fini = true; t.textContent = "Stop !"; z.classList.add("stop"); sonner([220, 165], .2); dans(900, () => fin()); return false; });
      }
      notes[k]++; n.textContent = notes[k];
      z.style.setProperty("--n", borner(notes[k] / (relais * 42)).toFixed(3));
      z.classList.remove("coup"); void z.offsetWidth; z.classList.add("coup");
      sonner([170 + (notes[k] % 8) * 22], .035, "square", .04);
    };
    doigts(z, pose => { if (pose) taper(); });
    ecouterTouches(z, (t2, oui) => { if (oui && t2.length === 1) taper(); });
    await attente;
  }
  return duo(c, "La pompe à bière", notes, n => `${n} coups`);
}

// Le mime : un seul voit le mot, son équipe devine. Même contrainte pour les deux équipes.
const FACONS = [["Rien qu'en mimant", "Pas un mot, pas un bruit."], ["Rien qu'avec des bruits", "Pas un mot, pas un geste."], ["En un seul mot", "Un mot par devinette, pas un de plus."], ["Sans bouger les lèvres", "Tu décris, mais bouche fermée comme un ventriloque bourré."]];
async function eqMime(c) {
  const [facon, detail] = FACONS[hasard(FACONS.length)], notes = [0, 0], SEC = 45;
  await annonce(c, "Fais deviner", `${facon}. ${detail} ${SEC} secondes par équipe, un max de trucs trouvés.`, c.membres(c.e)[0]);
  for (const k of [c.e, 1 - c.e]) {
    const i = c.suivant(k);
    await passeA(c, k, i, `Cache l'écran aux autres. ${facon}. Ton équipe devine.`, "Lancer les 45 secondes");
    const attente = ecran("duel", page("", `<p class="qui mi-tete"><span>${facon}</span><b class="mi-t">${SEC}</b></p>`, `<h2 class="grand mi-mot"></h2><p class="texte"><b class="mi-n">0</b> trouvé</p>`, `<div class="paire"><button class="bouton" id="miOui">Trouvé</button><button class="bouton second" id="miNon">Passe</button></div>`), { attente: 0 }), fin = repondre;
    repondre = null; cacherDuel();
    const mot = app.querySelector(".mi-mot"), n = app.querySelector(".mi-n"), t = app.querySelector(".mi-t");
    let fini = false, pret = 0;
    const suivant = () => { mot.textContent = piocher("mimes"); pret = performance.now() + 350; };
    suivant();
    document.getElementById("miOui").addEventListener("click", () => { if (fini || performance.now() < pret) return; notes[k]++; n.textContent = notes[k]; sonner([660, 880], .07, "triangle", .15); suivant(); });
    document.getElementById("miNon").addEventListener("click", () => { if (fini || performance.now() < pret) return; sonner([300, 240], .07, "triangle", .12); suivant(); });
    let avant = SEC;
    animer(mot, (dt, s) => { const r = Math.ceil(SEC - s); if (r !== avant) { avant = r; t.textContent = Math.max(0, r); if (r <= 5 && r > 0) sonner([520], .06); } if (s < SEC) return; fini = true; mot.textContent = "Stop !"; sonner([220, 165], .25); vibrer(300); dans(1300, () => fin()); return false; });
    await attente;
  }
  return duo(c, "Fais deviner", notes, n => `${n} trouvé${n > 1 ? "s" : ""}`);
}

// Trois lancers par équipe, chacun son tour.
async function eqPanier(c) {
  const notes = [0, 0], ecarts = [0, 0];
  await annonce(c, "Capsules dans le verre", "Trois lancers par équipe, chacun son tour. Garde appuyé pour viser, relâche pour lancer. Si c'est pareil, le moins à côté gagne.", c.membres(c.e)[0]);
  for (let m = 0; m < 3; m++) {
    const loin = Math.random();
    for (const k of [c.e, 1 - c.e]) { const r = await lancerCapsule(c.suivant(k), `${notes[k]} dedans`, `${nomEq(c, k)}, lancer ${m + 1} sur 3.`, loin, 1 + m * .12); if (r.dedans) notes[k]++; ecarts[k] += r.ecart; }
  }
  if (notes[0] === notes[1] && ecarts[0] !== ecarts[1]) notes[ecarts[0] < ecarts[1] ? 0 : 1] += .5;
  return duo(c, "Capsules dans le verre", notes, n => n % 1 ? `${Math.floor(n)}, au plus près` : `${n} dedans`);
}

// Le plateau : deux serveurs, un doigt chacun, et les verres qui glissent. Le plus long gagne.
const PLATEAU = { pousse: 5.2, freine: 2.4, verse: 1.5, glisse: 2.6, frotte: 1.1, MAX: 45 };
function plateauPas(p, gauche, droite, dt, t, dur) { // la physique, à part, pour pouvoir l'essayer sans écran
  const vent = (Math.sin(t * 1.7 + p.g) + Math.sin(t * 2.9 + p.g * 3) * .7) * (.35 + t * .13) * dur;
  p.w += (PLATEAU.pousse * ((gauche ? 1 : 0) - (droite ? 1 : 0)) + vent + PLATEAU.verse * p.a - PLATEAU.freine * p.w) * dt;
  p.a = borner(p.a + p.w * dt, -.7, .7); if (Math.abs(p.a) >= .7) p.w = 0;
  p.vx += (PLATEAU.glisse * Math.sin(p.a) - PLATEAU.frotte * p.vx) * dt;
  p.x += p.vx * dt;
  return Math.abs(p.x) < 1;
}
async function eqPlateau(c) {
  const notes = [0, 0];
  await annonce(c, "Le plateau du serveur", "Deux par équipe, un doigt chacun : le gauche lève la gauche, le droit lève la droite. Gardez les verres dessus le plus longtemps possible.", c.membres(c.e)[0]);
  for (const k of [c.e, 1 - c.e]) {
    const i = c.suivant(k), seul = c.membres(k).length < 2, q = seul ? i : c.suivant(k), pc = surPC();
    await ecran("duel", page("", nomEq(c, k), `<div class="cibles">${cible(i, "", "à gauche")}${seul ? "" : cible(q, "", "à droite")}</div><p class="texte">${seul ? "T'es tout seul : un pouce de chaque côté." : "Un pouce chacun, côte à côte."}${pc ? " Au clavier : A et P." : ""} Appuyer lève votre côté.</p>`, bouton("go", "On sert")));
    const attente = ecran("duel", `<div class="pl" data-pose="calme"><p class="pl-t">0,0 s</p><div class="pl-scene"><div class="pl-bascule"><div class="pl-verres"><img src="images/b-ricard.webp" alt=""><img src="images/chope.webp" alt=""><img src="images/b-jack.webp" alt=""></div><i class="pl-plat"></i></div><i class="pl-pied"></i></div><button class="pl-main" ${teinte(i)}><b>${esc(nom(i))}</b>${pc ? "<kbd>A</kbd>" : ""}</button><button class="pl-main" ${teinte(q)}><b>${esc(nom(q))}</b>${pc ? "<kbd>P</kbd>" : ""}</button></div>`, { attente: 0 }), fin = repondre;
    repondre = null;
    const z = app.querySelector(".pl"), mains = [...z.querySelectorAll(".pl-main")], bascule = z.querySelector(".pl-bascule"), verres = z.querySelector(".pl-verres"), temps = z.querySelector(".pl-t");
    const tient = [false, false], cle = [false, false], p = { a: 0, w: 0, x: 0, vx: 0, g: Math.random() * 6 };
    mains.forEach((m, s) => doigts(m, (pose, n) => { tient[s] = n > 0; m.classList.toggle("leve", n > 0); }));
    ecouterTouches(z, (t, oui) => { const s = t === "a" ? 0 : t === "p" ? 1 : -1; if (s >= 0) { cle[s] = oui; mains[s].classList.toggle("leve", oui); } });
    await new Promise(ok => { ["3", "2", "1"].forEach((t, n) => dans(n * 600, () => { temps.textContent = t; sonner([440], .1); })); dans(1800, () => { sonner([880], .2); ok(); }); });
    animer(z, (dt, t) => {
      let tenu = true; for (let r = 0; r < 4 && tenu; r++) tenu = plateauPas(p, tient[0] || cle[0], tient[1] || cle[1], dt / 4, t, 1);
      bascule.style.transform = `rotate(${(p.a * 40).toFixed(2)}deg)`; verres.style.transform = `translateX(${(p.x * 100).toFixed(1)}%)`;
      temps.textContent = `${t.toFixed(1).replace(".", ",")} s`;
      if (tenu && t < PLATEAU.MAX) return;
      notes[k] = Math.round(Math.min(t, PLATEAU.MAX) * 10) / 10;
      if (!tenu) { z.style.setProperty("--sens", Math.sign(p.x)); z.classList.add("pl-tombe"); dans(350, () => { bruiter("verre", { volume: .9 }); bruiter("vitre", { volume: .7 }); vibrer([120, 50, 200]); }); }
      dans(1700, () => fin()); return false;
    });
    await attente;
  }
  return duo(c, "Le plateau du serveur", notes, n => `${n.toFixed(1).replace(".", ",")} s`);
}

// La commande : une suite de bouteilles à retenir, chacun en sert une et passe le téléphone.
const NOTES = [262, 311, 370, 440, 523, 622]; // une note par bouteille
async function eqCommande(c) {
  const notes = [0, 0];
  await annonce(c, "La commande", "Le patron montre une suite de bouteilles. Servez-les dans l'ordre : une chacun, et le téléphone tourne dans l'équipe. Une bouteille de plus à chaque tournée.", c.membres(c.e)[0]);
  for (const k of [c.e, 1 - c.e]) {
    const choix = melanger(JEUX.map(j => j.flacon)).slice(0, 6), suite = [], ajouter = () => suite.push(unParmi(choix.filter(f => f !== suite[suite.length - 1]))); // jamais deux fois la même d'affilée : on croirait en avoir raté une
    ajouter(); ajouter(); ajouter();
    let i = c.suivant(k);
    await passeA(c, k, i, "Mettez-vous côte à côte. Regardez bien, tous.", "Envoie la commande");
    for (let ok = true; ok;) {
      const attente = ecran("duel", page("", `<div class="co-tete"></div>`, `<div class="co-etagere" data-pose="calme">${choix.map(f => `<button class="co-b" data-f="${f}" aria-label="${f}"><img src="images/b-${f}.webp" alt=""></button>`).join("")}</div><p class="co-suite" aria-hidden="true">${suite.map(() => "<i></i>").join("")}</p>`, ""), { attente: 0 }), fin = repondre;
      repondre = null; cacherDuel();
      const tete = app.querySelector(".co-tete"), bs = [...app.querySelectorAll(".co-b")], points = [...app.querySelectorAll(".co-suite i")];
      let rang = -1;
      const montre = (b, cl, ms) => { b.classList.add(cl); setTimeout(() => b.classList.remove(cl), ms); };
      tete.innerHTML = `<p class="cible tous"><b>Regardez</b></p>`;
      const pas = Math.max(430, 760 - suite.length * 40);
      suite.forEach((f, n) => dans(700 + n * pas, () => { const m = choix.indexOf(f); montre(bs[m], "montre", pas * .72); sonner([NOTES[m]], .22, "triangle", .16); }));
      dans(700 + suite.length * pas + 150, () => { rang = 0; tete.innerHTML = cible(i, "", "sert"); });
      bs.forEach((b, m) => b.addEventListener("click", () => {
        if (rang < 0) return;
        if (b.dataset.f === suite[rang]) {
          montre(b, "bon", 260); points[rang].classList.add("oui"); sonner([NOTES[m]], .18, "triangle", .16);
          rang++;
          if (rang === suite.length) { rang = -1; tete.innerHTML = `<p class="cible tous"><b>Santé !</b></p>`; notes[k] = suite.length; dans(900, () => fin(true)); return; }
          i = c.suivant(k); tete.innerHTML = cible(i, "", "sert");
        } else {
          const bon = bs.find(x => x.dataset.f === suite[rang]); rang = -1;
          b.classList.add("faux"); bon.classList.add("bon"); tete.innerHTML = cible(i, "", "s'est planté"); cri(300, 110, .3, .25, 0, 1); vibrer(200); dans(1900, () => fin(false));
        }
      }));
      ok = await attente;
      if (ok && suite.length >= 10) break;
      ajouter();
    }
  }
  return duo(c, "La commande", notes, n => n ? `${n} bouteilles` : "rien du tout");
}

// La dynamite : pour la refiler à l'équipe d'en face, il faut finir une petite corvée. Elle pète quand elle veut.
const CORVEES = {
  megots: () => ({ dit: "Écrase les cinq mégots", html: `<div class="dy-zone">${eparpiller(5).map(([x, y], n) => `<button class="dy-megot" style="left:${x}%;top:${y}%;--r:${n * 67}deg" aria-label="Mégot"><img src="images/gros-joint.webp" alt=""></button>`).join("")}</div>`,
    brancher(z, fini) { let n = 0; z.querySelectorAll(".dy-megot").forEach(b => b.addEventListener("pointerdown", () => { if (b.classList.contains("mort")) return; b.classList.add("mort"); sonner([300 - n * 20], .05, "square", .06); if (++n === 5) fini(); })); } }),
  ordre: () => ({ dit: "Touche de 1 à 5, dans l'ordre", html: `<div class="dy-zone">${eparpiller(5).map(([x, y], n) => `<button class="dy-num" style="left:${x}%;top:${y}%" data-n="${n + 1}">${n + 1}</button>`).join("")}</div>`,
    brancher(z, fini) { let n = 1; z.querySelectorAll(".dy-num").forEach(b => b.addEventListener("pointerdown", () => { if (+b.dataset.n === n) { b.classList.add("mort"); sonner([300 + n * 80], .05, "triangle", .12); if (++n > 5) fini(); } else if (+b.dataset.n > n) { n = 1; z.querySelectorAll(".mort").forEach(m => m.classList.remove("mort")); cri(260, 130, .12, .2, 0, 1); } })); } }),
  trouve: () => { const l = melanger([...JEUX]).slice(0, 9), v = l[hasard(9)]; return { dit: `Trouve : ${v.alcool}`, html: `<div class="dy-bar">${l.map(j => `<button data-f="${j.flacon}" aria-label="${esc(j.alcool)}"><img src="images/b-${j.flacon}.webp" alt=""></button>`).join("")}</div>`,
    brancher(z, fini) { let attend = 0; z.querySelectorAll("button").forEach(b => b.addEventListener("pointerdown", () => { if (performance.now() < attend) return; if (b.dataset.f === v.flacon) { b.classList.add("bon"); fini(); } else { b.classList.add("faux"); attend = performance.now() + 700; cri(260, 130, .12, .2, 0, 1); setTimeout(() => b.classList.remove("faux"), 600); } })); } }; },
  tenir: () => ({ dit: "Garde le doigt dessus sans trembler", html: `<button class="dy-tenir"><i></i><img src="images/chope.webp" alt=""></button>`,
    brancher(z, fini) { const b = z.querySelector(".dy-tenir"); let la = false, r = 0, ok = false; doigts(b, (pose, n) => { la = n > 0; }); animer(b, dt => { if (ok) return false; r = la ? r + dt / 1.8 : Math.max(0, r - dt * 1.5); b.style.setProperty("--r", borner(r).toFixed(3)); if (r >= 1) { ok = true; fini(); } }); } })
};
// Des places au hasard, jamais l'une sur l'autre, en % de la zone.
function eparpiller(n) { const l = []; for (let g = 0; l.length < n && g < 900; g++) { const p = [12 + Math.random() * 76, 14 + Math.random() * 72]; if (l.every(q => Math.hypot((p[0] - q[0]) * 1.2, p[1] - q[1]) > 27 - g * .02)) l.push(p); } return l; }

async function eqDynamite(c) {
  await annonce(c, "La dynamite", "Finis la corvée à l'écran, puis balance le téléphone à l'équipe d'en face. L'équipe qui l'a dans les mains quand ça pète a perdu.", c.membres(c.e)[0], "Allumer la mèche");
  const DUREE = 26 + Math.random() * 30, t0 = performance.now(), passe = () => (performance.now() - t0) / 1000;
  let k = c.e, i = c.suivant(k), derniere = "";
  for (;;) {
    const genre = unParmi(Object.keys(CORVEES).filter(x => x !== derniere)), co = CORVEES[genre](); derniere = genre;
    const attente = ecran("duel", page("", cible(i), `<p class="texte dy-dit"><b>${esc(co.dit)}</b></p><div class="dy" data-pose="calme">${co.html}</div>`, `<p class="note">${nomEq(c, k)} tiennent la dynamite.</p>`), { attente: 0 }), fin = repondre;
    repondre = null; cacherDuel();
    const z = app.querySelector(".dy"); let fini = false, bip = 0;
    co.brancher(z, () => { if (fini) return; fini = true; sonner([660, 990], .07); vibrer(60); dans(220, () => fin("passe")); });
    animer(z, dt => {
      const reste = DUREE - passe();
      if (reste <= 0) { fini = true; exploser(); z.classList.add("boum"); dans(1500, () => fin("boum")); return false; }
      bip -= dt; if (bip <= 0) { sonner([880 + (Math.random() < .3 ? 120 : 0)], .03, "square", .05); bip = .28 + Math.random() * .55; } // jamais régulier : ça ne prévient de rien
    });
    if (await attente === "boum") break;
    k = 1 - k; i = c.suivant(k);
  }
  await c.pageE("La dynamite", `${cible(i)}<h2 class="grand">T'as fait péter ${nomEq(c, k)}</h2>`, bouton("ok", "Continuer"), { scene: "eq_gagne", i, sec: true });
  return 1 - k;
}

const EPREUVES = { champions: eqChampions, pompe: eqPompe, mime: eqMime, panier: eqPanier, plateau: eqPlateau, commande: eqCommande, dynamite: eqDynamite };
async function jouerEpreuve(c) {
  let id = piocher("eqEpreuves");
  // À un tout seul, on ne fait rien deviner.
  while (id === "mime" && Math.min(c.membres(0).length, c.membres(1).length) < 2) id = piocher("eqEpreuves");
  return EPREUVES[id](c);
}
