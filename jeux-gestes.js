"use strict";

// Les trois jeux où on tripote l'écran : le saucisson, la pression, la taffe.

Object.assign(REPLIQUES, {
  saucisson: [
    "gChut… il dort. J'lui ai mis du Ricard dans la gamelle.", "g{n}, vole-lui son sauciflard. J'fais le guet. J'vois rien.", "g^S'il se réveille, il te bouffe la main. Ou autre chose.",
    "cSauciflard… touche pas… j'compte dans ma tête…", "cOui, ma belle… encore du jambon… là, derrière l'oreille…", "c{n}… j'te sens… même en dormant… t'as mangé quoi…",
    "rDoucement, {n}. Comme quand tu te barres d'un plan cul.", "rMoi j'ai essayé une fois. Regarde mon oreille.", "r^{n} a la main qui tremble, ça va être beau."
  ],
  saucisson_vol: [
    "g!Il a bougé ! Ou c'est moi ! Quelqu'un a bougé, putain !", "gEncore une. Pour moi. Tu m'offres jamais rien. Même pas volé.", "g^{n}, t'as des couilles. Demain t'auras plus de doigts.",
    "cPas l'saucisson, maman… pas l'saucisson…", "cY en a une de moins… j'le sens dans mes rêves…", "c{n}… j'vais t'enculer… dès que j'me réveille…",
    "rCours, {n}. Moi j'cours plus, j'ai plus d'poumons.", "r!Il a arrêté de ronfler. Ah non, c'est bon.", "rPartage, {n}. J'ai une fringale à bouffer l'tapis."
  ],
  saucisson_croc: [
    "g^{n} a la main dans la gueule du clebs ! Compte tes doigts !", "g!Oh putain, y a du sang dans mon verre !",
    "c!MON SAUCISSON ! VOLEUR ! J'VAIS TE BOUFFER LES COUILLES !", "c^J'dormais que d'un œil ! Dans l'os, {n} !",
    "r^{n}, compte tes doigts. Prends ton temps.", "rJ'l'avais dit. J'l'avais pas dit ? Bah j'le pensais."
  ],
  saucisson_vide: [
    "g!Vous avez tout pris ? Sans m'en garder ? Et vous dites qu'on est potes ?", "c!Où il est ? OÙ EST MON SAUCISSON ? QUI A FAIT ÇA ?", "rPlus rien ? Et ma fringale, elle bouffe quoi, elle ?"
  ],
  pression: [
    "g{n}, sers-moi ça avec amour. Comme si t'en avais, du cœur.", "gDoucement, {n}. On caresse le robinet, on le branle pas.", "g^Vas-y {n}, tire ! J'ai la bouche dessous, au cas où !",
    "c{n} ! La mousse au trait ! Moi j'lèche ce qui tombe !", "cAppuie ! Lâche ! Appuie ! J'stresse ! J'mange quand j'stresse !", "c{n}, si ça déborde, c'est pour ma gueule !",
    "r{n}, faut lâcher au bon moment. Moi j'lâche tout l'temps. Partout.", "rTire ta pression, {n}. La mienne, j'la fais dans l'pot d'fleurs.", "rTrop tôt, trop tard… l'histoire de ta vie sexuelle, {n}."
  ],
  pression_bon: [
    "g!Pile au trait ! {n}, épouse-moi !", "g^Ça, c'est d'la pinte ! J'ai une demi-molle !", "c^Bien servi {n} ! Et avec ça ? Une planche mixte ! Pour un !", "rBelle blonde, {n}. La mienne mousse moins. Et c'est pas d'la bière."
  ],
  pression_rate: [
    "g{n}, c'est ça que tu m'sers ? À moi ? Tu m'aimes pas, en fait.", "g!C'est une pinte ou un crachat, ça ?", "c^J'pisse plus droit que ça, {n} !", "c!C'est nul ! J'bois quand même !", "r{n}, même moi j'remplis mieux un verre. Et j'vise pas.", "r^{n}, viré avant la période d'essai."
  ],
  pression_deborde: [
    "g!MA BIÈRE ! PAR TERRE ! ASSASSIN !", "g{n}, j'ai enterré des potes en chialant moins que ça.", "c^Par terre ! C'est pour moi ! Poussez-vous, j'lèche !", "cÇa déborde ! Comme moi dans l'ascenseur !",
    "r^Précoce ET mal visé. Bravo, {n}.", "r{n} en a foutu partout. Bienvenue au club, frère."
  ],
  taffe: [
    "g{n}, moi j'fume pas. Une fois, j'ai allumé une saucisse. J'ai rien senti.", "g^Tire pas trop, {n}, il a les poumons en dentelle.", "cÇa sent l'fumé ! Comme les lardons ! Vas-y {n}, encore !", "c{n} ! Lâche ! Tu vas nous l'faire en chat fumé !",
    "rAppuie, {n}, j'aspire. On fait équipe, là.", "r{n}… sois pas gourmand. J'ai les bronches de ma grand-mère.", "rGarde le doigt. Doucement. Voilà. J'plane déjà."
  ],
  taffe_ok: [
    "g^Lâché à temps ! {n} a plus de souffle que d'amis !", "c^Ouf ! J'ai failli lui faire du bouche-à-truffe !", "rNickel, {n}. J'vois des couleurs. J'vois ton âme. Elle est moche.", "rBelle taffe. J'sens plus mes couilles. Ah oui, c'est vrai."
  ],
  taffe_kof: [
    "g^{n} a tué le rouquin ! Bois un coup à sa mémoire !", "g!Il devient bleu ! J'l'aime en bleu ! Meurs pas, j'ai froid la nuit !", "c!Il crache une boule de poils ! J'peux la manger ?", "c^{n}, assassin ! Gourmand ! Assassin !",
    "r!{n}… espèce de… attends… gros… porc.", "rJ'ai vu la lumière. C'était le frigo."
  ]
});

/* ---------- Outils ---------- */

// Met une bête au milieu, devant les deux autres, sans changer d'animateur.
function devant(q) {
  const places = { gris: [0, -1, 1], chien: [-1, 0, 1], roux: [-1, 1, 0] }[q];
  document.body.dataset.hote = q;
  ["gris", "chien", "roux"].forEach((b, k) => { const f = document.querySelector(`.clients .${b}`); if (f) f.style.setProperty("--p", places[k]); });
}
// Une remarque en plein écran de jeu. La bête du milieu y reste.
function commenter(fond, q, dit) { Animaux.scene(fond, dit); devant(q); }

// Garder le doigt appuyé, puis lâcher. Le doigt compte même s'il glisse hors de la zone.
function maintenir(zone, debut, fin) {
  let doigt = null;
  zone.addEventListener("pointerdown", e => {
    if (doigt !== null || performance.now() < pretA) return;
    doigt = e.pointerId;
    try { zone.setPointerCapture(doigt); } catch (x) { /* doigt simulé */ }
    const b = app.querySelector("[data-duel]");
    if (b) b.style.visibility = "hidden";
    debut();
  });
  const lacher = e => { if (e.pointerId === doigt) { doigt = null; fin(); } };
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(n => zone.addEventListener(n, lacher));
  zone.addEventListener("contextmenu", e => e.preventDefault());
  zone.addEventListener("touchstart", e => e.preventDefault(), { passive: false }); // ni loupe ni sélection sur iPhone
}
// Appelle f(secondes) à chaque image, jusqu'à ce que f renvoie false ou que l'écran change.
function chaqueImage(zone, f) {
  const t0 = performance.now();
  const pas = () => { if (zone.isConnected && f((performance.now() - t0) / 1000) !== false) requestAnimationFrame(pas); };
  requestAnimationFrame(pas);
}
// Un bruit de souffle continu. Renvoie de quoi le régler et le couper.
function bruitContinu(frequence, volume) {
  const a = etat.muet ? null : contexteAudio();
  if (!a || a.state !== "running") return { regler() {}, couper() {} };
  const b = a.createBuffer(1, a.sampleRate, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = b; s.loop = true; f.type = "bandpass"; f.frequency.value = frequence; f.Q.value = .8; g.gain.value = volume;
  s.connect(f).connect(g).connect(a.destination); s.start();
  return { regler(fr) { f.frequency.value = fr; }, couper() { g.gain.setTargetAtTime(0, a.currentTime, .05); s.stop(a.currentTime + .4); } };
}
// Un cri : une note qui glisse, avec du souffle dedans. Sert à l'aboiement, au ronflement et à la toux.
function cri(depart, arrivee, duree, volume, quand = 0, rauque = .5) {
  const a = etat.muet ? null : contexteAudio();
  if (!a || a.state !== "running") return;
  const t = a.currentTime + quand, g = a.createGain(), f = a.createBiquadFilter(), o = a.createOscillator();
  const b = a.createBuffer(1, Math.ceil(a.sampleRate * duree), a.sampleRate), d = b.getChannelData(0), s = a.createBufferSource(), gs = a.createGain();
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  s.buffer = b; gs.gain.value = rauque;
  o.type = "sawtooth"; o.frequency.setValueAtTime(depart, t); o.frequency.exponentialRampToValueAtTime(arrivee, t + duree);
  f.type = "lowpass"; f.frequency.value = Math.max(500, depart * 5);
  g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(volume, t + duree * .15); g.gain.exponentialRampToValueAtTime(.001, t + duree);
  o.connect(f); s.connect(gs).connect(f); f.connect(g).connect(a.destination);
  o.start(t); s.start(t); o.stop(t + duree); s.stop(t + duree);
}
const vibrer = motif => { if (navigator.vibrate) navigator.vibrate(motif); };

/* ---------- Le saucisson ---------- */

const RONDELLES = 10, RONDELLES_MAX = 5;
let numeroRondelle = 0;
function dessinerRondelle() {
  const n = ++numeroRondelle, gras = [];
  for (let essai = 0; essai < 160 && gras.length < 26; essai++) {
    const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * 35, r = 1.6 + Math.random() * Math.random() * 5;
    const x = 50 + Math.cos(a) * d, y = 50 + Math.sin(a) * d;
    if (d + r < 38 && gras.every(g => Math.hypot(g.x - x, g.y - y) > g.r + r + 1.4)) gras.push({ x, y, r, t: hasard(180), e: .65 + Math.random() * .35 });
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="viande${n}" cx=".42" cy=".36"><stop stop-color="#C8453F"/><stop offset=".7" stop-color="#9E2428"/><stop offset="1" stop-color="#74141C"/></radialGradient></defs>
    <circle cx="50" cy="50" r="46" fill="#E9DCC8"/><circle cx="50" cy="50" r="46" fill="none" stroke="#B79B7B" stroke-width="2" stroke-dasharray="7 3 2 4"/><circle cx="50" cy="50" r="42" fill="#5A1015"/><circle cx="50" cy="50" r="40" fill="url(#viande${n})"/>
    ${gras.map(g => `<ellipse cx="${g.x.toFixed(1)}" cy="${g.y.toFixed(1)}" rx="${g.r.toFixed(1)}" ry="${(g.r * g.e).toFixed(1)}" transform="rotate(${g.t} ${g.x.toFixed(1)} ${g.y.toFixed(1)})" fill="#F6DCD0"/>`).join("")}
    <path d="M22 36Q32 17 54 14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/></svg>`;
}

async function jouerSaucisson() {
  let planche = null;
  for (;;) {
    if (!planche) planche = { piege: hasard(RONDELLES), prises: new Set(), dessins: Array.from({ length: RONDELLES }, dessinerRondelle), poses: Array.from({ length: RONDELLES }, () => hasard(40) - 20) };
    const i = actif(), { v, n } = await volerRondelles(i, planche);
    if (v === "croc") {
      planche = null;
      await boire([i], Math.min(6, n + 1), "Il t'a chopé la main", { dit: { scene: "saucisson_croc", i } });
    } else {
      const vide = planche.prises.size === RONDELLES - 1;
      if (vide) planche = null;
      await offrir(i, n, "saucisson");
      if (vide) await ecran("saucisson", page("saucisson", "", `<h2 class="grand">Vous avez tout bouffé</h2><p class="texte">La dernière, c'était la piégée. Le clebs va vous détester. On recoupe un sauciflard.</p>`, bouton("ok", "Remets une planche")), { dit: { scene: "saucisson_vide", trio: true } });
    }
    await finTour();
  }
}

async function volerRondelles(i, planche) {
  let n = 0, fini = false;
  const reste = () => RONDELLES - planche.prises.size;
  const attente = ecran("saucisson", `<p class="zzz" aria-hidden="true">[il dort]</p>` + page("saucisson", cible(i, "", "pique du sauciflard"), `
    <p class="texte butin"></p>
    <div class="planche" data-pose="calme">${planche.dessins.map((d, k) => `<button class="rondelle ${planche.prises.has(k) ? "prise" : ""}" data-k="${k}" style="--r:${planche.poses[k]}deg" aria-label="Rondelle ${k + 1}" ${planche.prises.has(k) ? "disabled" : ""}>${d}</button>`).join("")}</div>`,
    `<div class="actions" id="suite"></div>`), { dit: { scene: "saucisson", i, debut: true } }), fin = repondre;
  devant("chien");
  const bois = app.querySelector(".planche"), butin = app.querySelector(".butin"), suite = document.getElementById("suite");
  const maj = () => {
    const stop = n >= RONDELLES_MAX || reste() === 1;
    butin.innerHTML = n ? `<b>${n} ${n > 1 ? "rondelles" : "rondelle"}</b> dans ta poche. ${stop ? "Stop, barre-toi." : `Il en reste ${reste()}, dont une piégée.`}`
      : `Il reste ${reste()} rondelles. Une seule réveille le clebs. Prends-en une, au moins.`;
    suite.innerHTML = n ? bouton("stop", `Je me barre : ${gorgees(n)} à offrir`) : `<p class="note">Touche une rondelle, et fais pas de bruit.</p>`;
    if (stop) bois.querySelectorAll(".rondelle").forEach(b => { b.disabled = true; });
  };
  maj();
  // Il ronfle tant qu'on regarde la planche.
  // (data-pose="calme" : les bêtes ne font pas les connes toutes seules pendant ce temps-là.)
  const ronfler = () => { if (!bois.isConnected || fini) return; cri(75, 48, 1.1, .05, 0, 1.2); cri(160, 220, .7, .012, 1.5, 1.5); setTimeout(ronfler, 3600); };
  setTimeout(ronfler, 900);
  bois.addEventListener("click", e => {
    const b = e.target.closest(".rondelle");
    if (!b || b.disabled || fini || performance.now() < pretA) return;
    const k = Number(b.dataset.k);
    b.disabled = true;
    if (k !== planche.piege) {
      planche.prises.add(k);
      n++;
      b.classList.add("volee");
      sonner([520 + n * 90, 700 + n * 110], .06, "sine", .1);
      maj();
      if (Math.random() < .55) commenter("saucisson", "chien", { scene: "saucisson_vol", i, sec: true });
      return;
    }
    fini = true;
    repondre = null;
    suite.innerHTML = "";
    butin.innerHTML = "<b>Oh putain.</b>";
    b.classList.add("piegee");
    Animaux.taire();
    sonner([110], .35, "sine", .2);
    // Un temps de silence, il ouvre un œil, et ça mord.
    dans(650, () => {
      bois.classList.add("reveil");
      delete bois.dataset.pose;
      app.querySelector(".zzz").remove();
      app.insertAdjacentHTML("beforeend", `<div class="eclair" aria-hidden="true"></div>`);
      bruiter("jappe", { volume: 1, vitesse: .85 }, () => [0, .3, .52].forEach((t, j) => cri(j ? 520 : 640, j ? 150 : 110, j ? .2 : .28, .5, t, .9)));
      vibrer([250, 60, 120, 60, 300]);
      Animaux.visage?.("chien", "choque");
      Animaux.grosPlan?.("chien", "choque", 1400);
    });
    dans(2300, () => fin("croc"));
  });
  const v = await attente;
  fini = true;
  return { v, n };
}

/* ---------- La pression ---------- */

// Le verre : le fond est à y=246, le bord à y=26. Un niveau de 1, c'est ras bord.
const Y = niveau => 246 - 220 * niveau;
const dessinerPinte = trait => `<svg class="pinte" viewBox="0 0 240 262" aria-hidden="true"><defs>
  <clipPath id="dansLaPinte"><path d="M50 -40H190V26L176 246Q120 252 64 246L50 26z"/></clipPath>
  <linearGradient id="blonde" x2="1" y2="0"><stop stop-color="#C9720A"/><stop offset=".25" stop-color="#FFB81C"/><stop offset=".6" stop-color="#FFCF45"/><stop offset="1" stop-color="#D07A0C"/></linearGradient>
  <linearGradient id="robinet" x2="1"><stop stop-color="#8C7A4A"/><stop offset=".4" stop-color="#FFF0B8"/><stop offset="1" stop-color="#8A6A20"/></linearGradient></defs>
  <g class="jet"><rect x="115" y="0" width="10" height="246" rx="5" fill="#FFC22E"/><rect x="118" y="0" width="3" height="246" fill="#FFF3C4"/></g>
  <path d="M50 26L64 246Q120 252 176 246L190 26z" fill="#ffffff14"/>
  <g clip-path="url(#dansLaPinte)"><g class="mousse"><rect x="40" y="6" width="160" height="300" fill="#FFF6E2"/>${Array.from({ length: 11 }, (_, k) => `<circle cx="${44 + k * 15}" cy="${7 + (k % 3) * 2}" r="${10 + (k * 7) % 5}" fill="${k % 2 ? "#FFFDF4" : "#FFF6E2"}"/>`).join("")}</g>
    <g class="biere"><rect x="40" y="0" width="160" height="300" fill="url(#blonde)"/>
    ${Array.from({ length: 16 }, () => `<circle class="bulle-biere" cx="${66 + hasard(108)}" cy="230" r="${1.2 + Math.random() * 2.2}" style="animation-delay:-${(Math.random() * 2).toFixed(2)}s;animation-duration:${(1.1 + Math.random() * 1.2).toFixed(2)}s"/>`).join("")}</g></g>
  <g class="coulures" fill="#FFF6E2"><path d="M42 20Q120 -14 198 20Q206 60 198 92Q190 104 186 84L184 40H56L52 120Q46 136 40 116Q36 60 42 20z"/><ellipse cx="120" cy="254" rx="104" ry="8"/></g>
  <path d="M50 26L64 246Q120 252 176 246L190 26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><path d="M66 44L76 220" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35"/>
  <g class="repere"><path d="M34 ${Y(trait)}H206" stroke="#12061A" stroke-width="8"/><path d="M34 ${Y(trait)}H206" stroke="#E8573A" stroke-width="4" stroke-dasharray="12 7"/><path d="M34 ${Y(trait)}l-20 -11v22zM206 ${Y(trait)}l20 -11v22z" fill="#E8573A"/></g>
</svg>`;

async function jouerPression() {
  const total = etat.joueurs.length;
  for (;;) {
    const notes = [];
    for (let k = 0; k < total; k++) { const i = (actif() + k) % total; notes[i] = await servirPinte(i, k === 0); }
    // Une pinte qui déborde est pire que tout le reste.
    const ordre = notes.map((_, i) => i).sort((x, y) => notes[x] === notes[y] ? 0 : notes[x] - notes[y]);
    const meilleur = ordre[0], pire = notes[ordre[total - 1]], perdants = ordre.filter(i => notes[i] === pire), nuls = notes[meilleur] === pire;
    await ecran("pression", page("pression", "", `<h2 class="moyen">Le palmarès des barmans</h2><ol class="classement barmans">${ordre.map(i => `<li>${esc(nom(i))} <b>${notes[i] === Infinity ? "débordé" : `à ${notes[i]} %`}</b></li>`).join("")}</ol>`, bouton("ok", "L'addition")),
      { dit: { scene: pire === Infinity ? "pression_deborde" : "pression_rate", i: perdants[0], trio: true } });
    await boire(perdants, pire === Infinity ? 3 : 2, pire === Infinity ? "T'en as foutu partout" : "Serveur de merde", { dit: { scene: "perdu", i: perdants[0] } });
    if (!nuls && total > 2) await offrir(meilleur, 2, "pression"); // à deux, le perdant a déjà bu
    await finTour();
  }
}

// Renvoie l'écart au trait en %, ou Infinity si ça déborde.
async function servirPinte(i, premier) {
  const trait = .52 + Math.random() * .36, debit = .85 + Math.random() * .5;
  const attente = ecran("pression", page("pression", cible(i, "", "sert la pinte"), `
    <p class="texte verdict">Lâche quand la mousse touche le trait. Elle monte encore un peu après.</p><div class="service-pinte"><div class="tirette"></div>${dessinerPinte(trait)}</div>`,
    `<div class="actions" id="suite"><button class="bouton doigt">Garde le doigt appuyé</button></div>`), { dit: { scene: "pression", i, debut: premier } }), fin = repondre;
  repondre = null;
  const suite = document.getElementById("suite"), doigt = app.querySelector(".doigt"), boite = app.querySelector(".service-pinte"), verdict = app.querySelector(".verdict");
  const biere = app.querySelector(".biere"), mousse = app.querySelector(".mousse"), jet = app.querySelector(".jet");
  let niveau = 0, vitesse = 0, coule = false, fini = false, note = 0, son = null;
  const montrer = () => {
    const epais = Math.min(.13, niveau * .45);
    mousse.setAttribute("transform", `translate(0 ${Y(niveau)})`);
    biere.setAttribute("transform", `translate(0 ${Y(niveau - epais)})`);
  };
  montrer();
  const conclure = () => {
    if (!boite.isConnected) return;
    note = niveau > 1 ? Infinity : Math.round(Math.abs(niveau - trait) * 100);
    const bon = note <= 3, trop = niveau > trait;
    verdict.innerHTML = note === Infinity ? "<b>Débordé.</b> Va chercher la serpillière, gros dégueulasse."
      : note === 0 ? "<b>Pile dessus !</b> T'as clairement un passé d'alcoolique."
      : `<b>${trop ? "Trop plein" : "Trop court"} de ${note} %.</b> ${bon ? "Pas dégueu, enfoiré." : note < 9 ? "Mouais. Ça passe en fin de soirée." : trop ? "T'as les doigts bourrés." : "C'est un verre ou une prise de sang ?"}`;
    suite.innerHTML = bouton("ok", "Au suivant");
    pretA = performance.now() + 450;
    repondre = fin;
    Animaux.scene("pression", { scene: note === Infinity ? "pression_deborde" : bon ? "pression_bon" : "pression_rate", i, sec: true });
    if (note === Infinity) Animaux.visage?.("gris", "choque"); else if (bon) Animaux.geste?.("gris", "boit");
  };
  const lacher = () => {
    if (!coule || fini) return;
    coule = false; fini = true;
    boite.classList.remove("coule");
    if (son) son.couper();
    if (!boite.isConnected) return;
    doigt.disabled = true;
    // La mousse continue toute seule, d'autant plus que ça coulait vite.
    const depart = niveau, encore = niveau > 1 ? .04 : .015 + vitesse * (.05 + Math.random() * .05);
    chaqueImage(boite, t => {
      const p = Math.min(1, t / .9);
      niveau = depart + encore * (1 - Math.pow(1 - p, 3));
      montrer();
      if (niveau > 1 && !boite.classList.contains("deborde")) deborder();
      if (p < 1) return true;
      dans(250, conclure);
      return false;
    });
  };
  const deborder = () => { boite.classList.add("deborde"); vibrer([120, 50, 200]); sonner([300, 220, 150], .12, "sawtooth", .1); };
  maintenir(doigt, () => {
    if (fini) return;
    coule = true;
    doigt.textContent = "Lâche au trait !";
    boite.classList.add("coule");
    son = bruitContinu(700, .07);
    let avant = 0;
    chaqueImage(boite, t => {
      if (!coule) return false;
      vitesse = (.13 + .21 * t) * debit;
      niveau += vitesse * Math.min(.1, t - avant);
      avant = t;
      son.regler(600 + niveau * 1500);
      jet.style.clipPath = `inset(0 0 ${Math.max(0, 262 - Y(niveau) - 6) / 2.62}% 0)`;
      montrer();
      if (niveau > 1.02) { lacher(); return false; }
      return true;
    });
  }, lacher);
  await attente;
  return note;
}

/* ---------- La taffe ---------- */

// Le moment où le compteur passe à 1, 2, 3… gorgées, en secondes. Après le dernier, il s'étouffe à coup sûr.
const PALIERS = [.7, 2.1, 3.4, 4.5, 5.4, 6.2, 7.3];
const RISQUES = [10, 20, 22, 18, 14, 16]; // sur 100 : à combien de gorgées ça pète

async function jouerTaffe() {
  for (;;) {
    const i = actif(), { n, etouffe } = await tirerTaffe(i);
    if (etouffe) await boire([i], n, "Il s'étouffe, t'as tout pour toi", { dit: { scene: "perdu", i } });
    else await offrir(i, n, "taffe");
    await finTour();
  }
}

async function tirerTaffe(i) {
  let de = Math.random() * 100, pete = 0;
  while (pete < 5 && (de -= RISQUES[pete]) >= 0) pete++;
  const limite = PALIERS[pete] + (.12 + Math.random() * .8) * (PALIERS[pete + 1] - PALIERS[pete]); // secret jusqu'à la fin
  const attente = ecran("taffe", `${haut("taffe")}<div class="nuages" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<i style="left:${hasard(100)}%;top:${38 + hasard(55)}%;--d:${(k / 14).toFixed(2)};animation-delay:-${hasard(9)}s"></i>`).join("")}</div>
    <button class="inhaler" data-pose="calme">${cible(i, "", "fait tirer le rouquin")}<span class="compte">0</span><span class="unite">Garde le doigt appuyé n'importe où. Lâche avant qu'il s'étouffe : t'offres les gorgées. Trop tard : tu les bois.</span></button>
    <footer class="actions" id="suite"></footer>`, { dit: { scene: "taffe", i, debut: true } }), fin = repondre;
  repondre = null;
  devant("roux");
  const zone = app.querySelector(".inhaler"), compte = zone.querySelector(".compte"), unite = zone.querySelector(".unite"), nuages = app.querySelector(".nuages"), suite = document.getElementById("suite");
  const chat = document.querySelector(".clients .roux");
  let n = 0, tire = false, fini = false, etouffe = false, son = null;
  const fumer = x => { nuages.style.setProperty("--fumee", x.toFixed(3)); chat.style.setProperty("--braise", x.toFixed(3)); };
  fumer(0);
  const conclure = () => {
    fini = true; tire = false;
    zone.classList.remove("tire");
    zone.classList.add("fini");
    if (son) son.couper();
    if (!zone.isConnected) return;
    const coup = pete + 1;
    unite.innerHTML = etouffe ? `<b>Il a craché un poumon.</b> ${gorgees(n)} pour ta gueule.`
      : `<b>${gorgees(n)} à offrir.</b> ${coup > n + 1 ? `Flipette, il tenait jusqu'à ${coup}.` : coup === n ? "Une demi-seconde de plus, et c'était pour toi." : `Il s'étouffait à ${coup}. Bien joué, enfoiré.`}`;
    unite.insertAdjacentHTML("afterend", `<span class="jauge">${PALIERS.slice(0, 6).map((_, k) => `<i class="${k < n ? "fumee-ok" : ""} ${k === pete ? "kof" : ""}">${k + 1}</i>`).join("")}</span>`);
    suite.innerHTML = bouton("ok", etouffe ? "J'assume, je bois" : "Qui va boire ?");
    pretA = performance.now() + 500;
    repondre = fin;
  };
  const tousser = () => {
    etouffe = true;
    zone.classList.add("kofkof");
    vibrer([90, 60, 90, 60, 250]);
    bruiter("toux", { volume: 1 }, () => [0, .24, .5, .95].forEach((t, k) => cri(k === 3 ? 330 : 260, 90, .19, .38, t, 2.2)));
    fumer(1);
    conclure();
    commenter("taffe", "roux", { scene: "taffe_kof", i, sec: true, delai: 900 });
    Animaux.visage?.("roux", "choque");
    Animaux.grosPlan?.("roux", "choque", 1300);
  };
  maintenir(zone, () => {
    if (fini) return;
    tire = true;
    Animaux.taire();
    zone.classList.add("tire");
    unite.textContent = "Lâche quand tu veux…";
    son = bruitContinu(1800, .05);
    chaqueImage(zone, t => {
      if (!tire) return false;
      const k = PALIERS.slice(0, 6).filter(p => t >= p).length;
      if (k !== n) {
        n = k;
        compte.textContent = n;
        compte.classList.remove("saute"); void compte.offsetWidth; compte.classList.add("saute");
        sonner([300 + n * 110, 450 + n * 150], .07, "triangle", .16);
        vibrer(20 + n * 12);
        if (n > 1) unite.textContent = gorgees(n) + (n > 3 ? " ! Il devient tout rouge…" : ". Encore ?");
      }
      fumer(Math.min(1, t / 6.6));
      son.regler(1800 + t * 260);
      if (t >= limite) { tousser(); return false; }
      return true;
    });
  }, () => {
    if (!tire || fini) return;
    if (!n) { // un simple tapotement ne compte pas
      tire = false;
      zone.classList.remove("tire");
      if (son) son.couper();
      fumer(0);
      unite.textContent = "C'était quoi, ça ? Garde le doigt appuyé, flipette.";
      return;
    }
    conclure();
    commenter("taffe", "roux", { scene: "taffe_ok", i, sec: true });
    Animaux.geste?.("roux", "taffe");
  });
  await attente;
  fumer(0);
  return { n, etouffe };
}
