"use strict";

// Les deux jeux du clebs : le jardin où il a chié partout, et le tir au sauciflard.

Object.assign(REPLIQUES, {
  jardin: [
    "gMémorise, {n}. Moi, j'me rappelle plus où j'ai mis mes pattes.", "g{n}, traverse droit. Enfin… plus droit que moi.", "g^J'ai perdu une pantoufle dans ce jardin. Elle y est encore.",
    "cMon jardin ! Tout est fait maison ! Avec des vrais bouts de maïs !", "c^J'ai mangé un cassoulet, {n} ! Bonne chance !", "cY en a une encore chaude ! Je dis pas laquelle !",
    "r{n}, mémoire de poisson rouge et pieds nus. Ça va être beau.", "rMoi j'fais dans une litière. Comme un seigneur.", "rRetiens bien, {n}. Moi j'ai oublié c'qu'on… quel jardin ?"
  ],
  jardin_pas: [
    "gDoucement, {n}… Tu veux que j'te tienne la patte ? Moi j'veux bien.", "g!Oh putain, c'était à un poil de cul !", "gContinue, {n}. J'crois en toi. J'crois aussi que l'eau brûle.",
    "c!Tu chauffes ! Enfin, ça schlingue !", "c^Celle d'à côté, elle fait un kilo deux !", "cVas-y {n} ! Celles-là, c'est l'menu kebab ! Sauce blanche !",
    "rAvance, {n}. Si c'est juste mouillé, c'est moi.", "rLà, t'as eu du cul. Ça durera pas.", "rJ'sens une odeur, {n}. Pour une fois, c'est pas toi."
  ],
  jardin_splotch: [
    "g^{n} a mis les deux orteils dedans ! Jusqu'à la cheville !", "g{n}, plus d'câlin. Tu pues. Bon, un p'tit. Par-derrière.", "g!Ça a giclé dans mon verre ! …J'le finis quand même.",
    "c^C'est la mienne ! C'est la mienne ! J'suis fier !", "c{n}, elle avait trois jours, celle-là ! Bien crémeuse !", "c^T'as marché dans mon cassoulet, {n} !",
    "r{n}, la merde c'est l'chien. La flaque à côté, c'est moi.", "r^Ça porte bonheur du pied gauche. Là, c'était le droit.", "r{n} pue la merde. Bougez pas, j'fume, ça couvre."
  ],
  jardin_ok: [
    "g^{n} est passé sans une trace ! Chapeau, le danseur !", "gBravo, {n}. T'es passé, et tu m'as laissé tout seul de l'autre côté.", "gBravo {n}. Moi, à ta place, j'serais couvert de merde.",
    "c!Quoi ? T'as RIEN écrasé ? J'ai chié pour rien ?", "cLa prochaine fois j'en mets plus, {n} ! J'vais bouffer des pruneaux !", "c^{n} est passé entre mes chefs-d'œuvre ! Faut que j'remange !",
    "rPas mal, {n}. T'as raté ta vie, mais pas ton jardin.", "rT'as traversé tout l'jardin ? À pied ? T'es un grand malade.", "r{n} est passé partout au sec. J'ai mal fait mon boulot."
  ],
  corde: [
    "g{n} contre {x}. Et moi, personne m'tire ? Ni dans un sens ni dans l'autre ?", "gTirez pas trop fort, ça m'a coûté une hanche, moi.", "g^{n}, sers-toi de ton poignet. T'as de l'entraînement.",
    "cC'est MON sauciflard ! J'lâcherai jamais !", "cSi j'grogne, vous lâchez ! Sinon j'mords les couilles !", "c^Tirez ! Tirez ! J'ai des dents partout !",
    "r{n} contre {x}. Le combat des mous.", "rTapez vite. Rien que d'le dire, j'suis essoufflé.", "rTirez sur la corde. Moi j'tire sur aut' chose."
  ],
  corde_fin: [
    "g^{n} s'est fait traîner comme un caddie !", "g{n}, t'as des bras tout mous. C'est parfait pour me porter.", "gMême bourré, j'tire mieux que toi, {n}. Et j'suis TOUT LE TEMPS bourré.",
    "c^J'ai rien lâché ! {n} a lâché ! {n} est nul !", "c{n}, t'as tiré comme une saucisse molle !", "cJ'ai du {n} entre les dents ! C'est fade !",
    "r^{n}, le poignet faible. On t'imaginait plus entraîné.", "r{n} a tout donné. C'était donc ça. D'accord.", "r{n}, mou comme moi au réveil. Donc comme moi tout l'temps."
  ],
  corde_nul: [
    "gÉgalité ! Donc tout le monde boit, c'est la loi du bar !", "g^Deux mous pour le prix d'un !", "gPersonne gagne. Comme en amour. J'vous ai déjà parlé d'mon poteau ?",
    "c^C'est MOI qui gagne ! Le sauciflard est à moi !", "cVous êtes nuls ! Vous avez pas mangé à midi ? Moi si ! Trois fois !", "cMIAM ! Merci les mous !",
    "rÉgalité. Tout ça pour ça. J'ai raté un rêve, moi.", "rJ'ai vu des siestes plus violentes.", "r^Battus par un clebs de quatre kilos. Bravo."
  ]
});

/* ---------- Le jardin piégé ---------- */

const JARDIN_COL = 5, JARDIN_LIG = 6;
let jardinNiveau = 1; // monte à chaque traversée, retombe quand quelqu'un marche dedans

// Une merde de dessin animé. Trois humeurs, toutes contentes d'être là.
function jardinCrotte(k) {
  const bouche = ["M39 70Q50 82 61 70", "M41 74Q50 66 59 74", "M40 69H60Q58 82 50 82 42 82 40 69z"][k % 3], teint = ["#8A5426", "#7A4720", "#96602E"][k % 3];
  return `<svg class="jardin-crotte" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="91" rx="42" ry="7" fill="#0A200A" opacity=".55"/>
    <path d="M50 8Q66 16 60 28 74 32 71 46 88 50 85 66 96 72 90 84 84 93 50 93 16 93 10 84 4 72 15 66 12 50 30 46 26 34 40 29 52 24 50 8z" fill="${teint}" stroke="#2E1606" stroke-width="4" stroke-linejoin="round"/>
    <path d="M36 35Q44 40 56 34M25 53Q42 60 68 51M18 73Q26 78 34 78" fill="none" stroke="#C98B4E" stroke-width="4" stroke-linecap="round" opacity=".75"/>
    <g><circle cx="38" cy="57" r="8" fill="#fff"/><circle cx="62" cy="57" r="8" fill="#fff"/><circle cx="${39 + k % 3}" cy="58" r="3.8" fill="#1A0C04"/><circle cx="${61 - k % 3}" cy="58" r="3.8" fill="#1A0C04"/></g>
    <path d="${bouche}" fill="${k % 3 === 2 ? "#4A1010" : "none"}" stroke="#2E1606" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
const jardinHerbe = k => `<svg class="jardin-touffe" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${Array.from({ length: 9 }, (_, j) => { const x = 4 + j * 11, h = 26 + (j * 37 + k * 23) % 46, p = (j * 13 + k * 7) % 15 - 7; return `M${x} 100Q${x + 1} ${100 - h / 2} ${x + p} ${100 - h} ${x + 7} ${100 - h / 2} ${x + 9} 100z`; }).join("")}"/></svg>`;
// Un pied nu, aux ongles de la couleur du joueur.
const jardinPied = `<svg viewBox="0 0 60 90" aria-hidden="true"><g fill="#FFD2AE" stroke="#3A1A10" stroke-width="3.5" stroke-linejoin="round"><path d="M12 34Q8 20 26 20 48 20 50 36 51 50 43 60 45 86 30 86 15 86 18 62 13 50 12 34z"/><ellipse cx="15" cy="14" rx="8" ry="10"/><circle cx="29" cy="11" r="6"/><circle cx="39" cy="14" r="5.2"/><circle cx="47" cy="19" r="4.6"/><circle cx="53" cy="26" r="4"/></g>
  <g fill="var(--qui)"><ellipse cx="14" cy="9.500" rx="4.500" ry="4"/><circle cx="29" cy="8" r="3"/><circle cx="40" cy="11.500" r="2.500"/></g></svg>`;

// Trace d'abord un chemin sûr, puis chie partout ailleurs.
function jardinSemer(combien) {
  const sur = new Set();
  let c = hasard(JARDIN_COL);
  for (let l = 0; l < JARDIN_LIG; l++) {
    sur.add(l * JARDIN_COL + c);
    const but = hasard(JARDIN_COL);
    if (l < JARDIN_LIG - 1 && l > 0) while (c !== but) { c += Math.sign(but - c); sur.add(l * JARDIN_COL + c); }
  }
  return new Set(melanger(Array.from({ length: JARDIN_COL * JARDIN_LIG }, (_, k) => k).filter(k => !sur.has(k))).slice(0, combien));
}

async function jouerJardin() {
  jardinNiveau = 1;
  for (;;) {
    const i = actif(), gain = Math.min(5, 1 + jardinNiveau), v = await jardinTraverser(i, gain);
    if (v === "merde") {
      jardinNiveau = 1;
      await boire([i], gain, "En plein dedans", { dit: { scene: "jardin_splotch", i } });
    } else {
      if (v === "passe") {
        await ecran("jardin", page("jardin", cible(i, "", "a les pieds propres"), `<p class="texte">Traversée sans une tache. ${jardinNiveau < 5 ? "Le clebs est vexé : il va en remettre une couche." : "Le clebs a plus rien dans le bide."}</p>`, bouton("ok", `${gorgees(gain)} à offrir`)), { dit: { scene: "jardin_ok", i, trio: true } });
        jardinNiveau = Math.min(5, jardinNiveau + 1);
      }
      await offrir(i, v === "passe" ? gain : 1, "jardin");
    }
    await finTour();
  }
}

async function jardinTraverser(i, gain) {
  const merdes = jardinSemer(7 + jardinNiveau * 2), montre = 2500 - jardinNiveau * 220;
  let ici = -1, phase = "attend"; // attend, montre, marche, fini
  const attente = ecran("jardin", page("jardin", cible(i, "", "traverse pieds nus"), `
    <p class="texte jardin-info">Le clebs a laissé <b>${merdes.size} merdes</b>. Retiens où, puis traverse de bas en haut.</p>
    <div class="jardin-pre" data-pose="calme" ${teinte(i)}>${Array.from({ length: JARDIN_LIG * JARDIN_COL }, (_, k) => k).map(k => `<button class="jardin-case" data-k="${k}" style="--d:${(Math.random() * .5).toFixed(2)}s;--h:${hasard(3)}" aria-label="Rangée ${JARDIN_LIG - Math.floor(k / JARDIN_COL)}, case ${k % JARDIN_COL + 1}" disabled>${merdes.has(k) ? jardinCrotte(k) : ""}${jardinHerbe(k)}</button>`).join("")}<i class="jardin-pied" hidden>${jardinPied}</i><i class="jardin-temps"></i></div>`,
    `<div class="actions" id="suite"><button class="bouton jardin-go">Montre-moi la merde</button></div>`), { dit: { scene: "jardin", i, debut: true, sec: true } }), fin = repondre;
  devant("chien");
  const pre = app.querySelector(".jardin-pre"), info = app.querySelector(".jardin-info"), suite = document.getElementById("suite"), pied = app.querySelector(".jardin-pied"), cases = [...pre.querySelectorAll(".jardin-case")];
  const voisines = k => k < 0 ? cases.map((_, c) => c).filter(c => c >= JARDIN_COL * (JARDIN_LIG - 1))
    : [k - JARDIN_COL, k + JARDIN_COL, k % JARDIN_COL ? k - 1 : -1, k % JARDIN_COL < JARDIN_COL - 1 ? k + 1 : -1].filter(c => c >= 0 && c < cases.length);
  const ouvrir = () => { const v = voisines(ici); cases.forEach((b, k) => { b.disabled = !v.includes(k); }); };
  const poser = k => { // le pied avance jusqu'à la case
    const b = cases[k];
    pied.hidden = false;
    pied.style.transform = `translate(${b.offsetLeft + b.offsetWidth / 2}px, ${b.offsetTop + b.offsetHeight / 2}px) translate(-50%, -62%) rotate(${k % 2 ? 9 : -9}deg)`;
    pied.classList.toggle("autre");
  };
  suite.querySelector(".jardin-go").addEventListener("click", () => {
    if (phase !== "attend" || performance.now() < pretA) return;
    phase = "montre";
    suite.innerHTML = `<p class="note">Ouvre grand les yeux. Et bouche ton nez.</p>`;
    info.innerHTML = "<b>Mate bien. Ça va pas durer.</b>";
    Animaux.taire(); devant("chien");
    pre.classList.add("ouvert");
    // Il chie en rafale.
    for (let k = 0; k < 5; k++) cri(130 + hasard(60), 60 + hasard(30), .13, .16, k * .13, .9);
    pre.style.setProperty("--jt", montre + "ms");
    dans(600 + montre, () => {
      phase = "marche";
      pre.classList.remove("ouvert");
      pre.classList.add("marche");
      info.innerHTML = "Pars d'en bas. <b>Une case à la fois.</b>";
      suite.innerHTML = `<p class="note">Touche une case qui brille.</p>`;
      sonner([500, 380, 300], .06, "sine", .1);
      ouvrir();
    });
  });
  pre.addEventListener("click", e => {
    const b = e.target.closest(".jardin-case");
    if (!b || b.disabled || phase !== "marche") return;
    const k = Number(b.dataset.k), avant = Math.floor(ici / JARDIN_COL);
    if (ici >= 0) cases[ici].classList.add("foulee");
    ici = k;
    poser(k);
    const rang = JARDIN_LIG - Math.floor(k / JARDIN_COL);
    if (merdes.has(k)) return dedans(b);
    cri(300, 180, .08, .05, 0, 1.4);
    sonner([380 + rang * 70], .07, "sine", .1);
    if (rang === JARDIN_LIG) return arrive();
    ouvrir();
    const reste = JARDIN_LIG - rang;
    info.innerHTML = `Propre. Encore <b>${reste} ${reste > 1 ? "rangées" : "rangée"}</b>, et t'offres ${gorgees(gain)}.`;
    suite.innerHTML = rang >= 3 ? bouton("barre", "Je me barre : 1 gorgée à offrir", "second") : `<p class="note">Dès la troisième rangée, tu peux te barrer.</p>`;
    if (Math.floor(k / JARDIN_COL) !== avant && Math.random() < .5) commenter("jardin", "chien", { scene: "jardin_pas", i, sec: true });
  });
  const figer = () => { phase = "fini"; repondre = null; suite.innerHTML = ""; cases.forEach(c => { c.disabled = true; }); Animaux.taire(); };
  function dedans(b) {
    figer();
    info.innerHTML = "<b>C'est… tiède.</b>";
    b.classList.add("ecrasee");
    cri(170, 70, .5, .3, .1, 1.6);
    dans(650, () => {
      pre.classList.add("ouvert", "vu");
      app.insertAdjacentHTML("beforeend", `<div class="jardin-splotch" aria-hidden="true"><svg viewBox="0 0 400 400"><path d="M200 34C226 30 224 84 250 82 282 78 304 34 326 58 346 82 296 112 312 136 330 156 388 140 388 178 386 214 326 200 320 230 316 262 372 288 350 318 324 344 292 292 264 306 238 322 252 384 214 380 178 376 198 318 168 306 138 296 104 350 76 326 50 300 98 268 90 238 80 210 14 222 14 184 16 148 74 166 88 138 100 110 44 78 68 54 94 32 122 84 152 80 180 76 172 36 200 34z" fill="#6E3F18" stroke="#2A1304" stroke-width="7"/><path d="M130 130Q160 104 206 112M96 184Q92 170 104 158" fill="none" stroke="#B87A3E" stroke-width="13" stroke-linecap="round" opacity=".8"/></svg>${"<i></i>".repeat(9)}<b>SPLOTCH</b></div>`);
      cri(260, 45, .55, .5, 0, 2);
      bruitContinu(420, .25).couper();
      vibrer([180, 50, 260]);
      Animaux.visage("chien", "rire");
    });
    dans(2700, () => fin("merde"));
  }
  function arrive() {
    figer();
    info.innerHTML = "<b>Passé ! Les orteils nickel !</b>";
    pre.classList.add("ouvert", "vu", "gagne");
    sonner([523, 659, 784, 1047], .1);
    Animaux.visage("chien", "choque");
    dans(1500, () => fin("passe"));
  }
  return attente;
}

/* ---------- Le tir au sauciflard ---------- */

const CORDE_MAX = 14; // secondes, après quoi le clebs siffle la fin
let cordeFois = {};

// L'adversaire : quelqu'un qui a le moins tiré jusqu'ici.
function cordeAdversaire(i) {
  const autres = melanger(etat.joueurs.map((_, k) => k).filter(k => k !== i)), n = k => cordeFois[nom(k)] || 0;
  return autres.reduce((a, k) => n(k) < n(a) ? k : a);
}
const cordeSaucisson = `<svg class="corde-sauciflard" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><defs>
    <linearGradient id="cordePeau" x2="0" y2="1"><stop stop-color="#F3D9C4"/><stop offset=".3" stop-color="#D68E7A"/><stop offset=".72" stop-color="#9A4038"/><stop offset="1" stop-color="#5A1A1C"/></linearGradient></defs>
  <rect x="6" y="8" width="1188" height="74" rx="37" fill="url(#cordePeau)" stroke="#2C0B0E" stroke-width="5"/>
  <g fill="#FBEBDD" opacity=".55">${Array.from({ length: 70 }, (_, k) => `<ellipse cx="${30 + (k * 163) % 1140}" cy="${20 + (k * 29) % 50}" rx="${4 + k % 6}" ry="${2 + k % 3}"/>`).join("")}</g>
  <path d="${Array.from({ length: 19 }, (_, k) => `M${50 + k * 61} 8Q${68 + k * 61} 45 ${50 + k * 61} 82`).join("")}" fill="none" stroke="#FFF6E0" stroke-width="7"/><path d="M40 24H1160" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".4"/></svg>`;

async function jouerCorde() {
  cordeFois = {};
  for (;;) {
    const i = actif(), x = cordeAdversaire(i);
    [i, x].forEach(k => { cordeFois[nom(k)] = (cordeFois[nom(k)] || 0) + 1; });
    await ecran("corde", page("corde", "", `<div class="cibles corde-affiche">${cible(i)}<i>contre</i>${cible(x)}</div>
      <p class="texte">Posez le téléphone à plat entre vous. Chacun martèle sa moitié pour tirer le clebs vers soi.</p><p class="texte"><b class="corde-regle">Il grogne ? Touchez plus à rien,</b> sinon vous reculez.</p>`,
      bouton("ok", "On tire")), { dit: { scene: "corde", i, x, debut: true, sec: true } });
    const { p, vite } = await cordeTirer(i, x);
    if (!p) await boire([i, x], 2, "Battus par un clebs", { dit: { scene: "corde_nul", trio: true } });
    else {
      const perdant = p > 0 ? x : i;
      await boire([perdant], vite ? 4 : 3, vite ? "Plié en deux secondes" : "Mou du poignet", { dit: { scene: "corde_fin", i: perdant, trio: true } });
    }
    await finTour();
  }
}

// i est en bas, x en haut. p va de -1 (gagné pour x) à 1 (gagné pour i).
async function cordeTirer(i, x) {
  const camp = (k, envers) => `<div class="camp corde-camp ${envers ? "envers" : ""}" ${teinte(k)}><i class="corde-puce"></i></div>`;
  // Les mots passent par-dessus le sauciflard, donc dans une couche à part.
  const dits = (k, envers) => `<div class="corde-dit ${envers ? "envers" : ""}"><p class="corde-mot"></p><b class="${taille(k)}">${esc(nom(k))}</b></div>`;
  const attente = ecran("corde", `<div class="arene corde-arene">${camp(x, true)}${camp(i, false)}
    <i class="corde-ligne la-haut"></i><i class="corde-ligne en-bas"></i>
    <div class="corde-attelage"><div class="corde-roule"><div class="corde-bete"><img class="corde-t" src="images/chien-tete.webp" alt=""><img class="corde-r" src="images/chien-rire.webp" alt=""><img class="corde-c" src="images/chien-choque.webp" alt=""></div>${cordeSaucisson}<svg class="corde-crocs" viewBox="0 0 100 60" aria-hidden="true"><path d="M0 0Q50 -16 100 0 92 16 84 9 76 24 68 12 50 20 32 12 24 24 16 9 8 16 0 0z" fill="#22151A"/><path d="M16 9l9 24 8 -21zM67 12l8 21 9 -24z" fill="#fff" stroke="#22151A" stroke-width="2"/></svg></div></div>
    <p class="corde-grr" aria-hidden="true"></p>${dits(x, true)}${dits(i, false)}</div>`, { attente: 0 }), fin = repondre;
  const arene = app.querySelector(".corde-arene"), camps = [...arene.querySelectorAll(".camp")].reverse(), mots = [...arene.querySelectorAll(".corde-mot")].reverse(), attelage = arene.querySelector(".corde-attelage");
  let p = 0, vu = 0, etape = "pret", depuis = 0, prochain = 0, alerte = 0;
  const dire = (a, b = a) => { mots[0].textContent = a; mots[1].textContent = b; };
  const maintenant = () => performance.now() / 1000;
  arene.dataset.etat = "pret";
  dire("3"); sonner([440], .12);
  dans(700, () => { dire("2"); sonner([440], .12); });
  dans(1400, () => { dire("1"); sonner([440], .12); });
  dans(2100, () => {
    etape = "tire"; depuis = maintenant(); prochain = depuis + 1.8 + Math.random() * 1.6;
    arene.dataset.etat = "tire"; dire("TIRE !"); sonner([880, 1175], .12);
    chaqueImage(arene, boucle);
  });
  camps.forEach((c, k) => {
    const sens = k ? -1 : 1, puce = c.querySelector(".corde-puce");
    c.addEventListener("pointerdown", e => {
      e.preventDefault();
      if (etape !== "tire" && etape !== "grogne") return;
      if (etape === "grogne") {
        if (maintenant() - alerte < .38) return; // le temps de réagir
        p -= sens * .085;
        mots[k].textContent = "LÂCHE, CON !";
        c.classList.remove("mordu"); void c.offsetWidth; c.classList.add("mordu");
        cri(500, 200, .1, .2, 0, .8); vibrer(60);
      } else { p += sens * .042; sonner([k ? 260 : 210], .035, "square", .035); }
      puce.classList.remove("tape"); void puce.offsetWidth; puce.classList.add("tape");
    });
    c.addEventListener("touchstart", e => e.preventDefault(), { passive: false });
    c.addEventListener("contextmenu", e => e.preventDefault());
  });
  function boucle() {
    if (etape === "fini") return false;
    const t = maintenant();
    p = Math.max(-1, Math.min(1, p));
    vu += (p - vu) * .28;
    attelage.style.setProperty("--p", vu.toFixed(4));
    if (Math.abs(p) >= 1 || t - depuis > CORDE_MAX) { finir(t - depuis); return false; }
    if (etape === "tire" && t > prochain) {
      etape = "grogne"; alerte = t; prochain = t + 1 + Math.random() * .7;
      arene.dataset.etat = "grogne"; dire("LÂCHE !");
      cri(95, 70, 1, .4, 0, 1.6); vibrer([90, 40, 90]);
    } else if (etape === "grogne" && t > prochain) {
      etape = "tire"; prochain = t + 1.7 + Math.random() * 2;
      arene.dataset.etat = "tire"; dire("TIRE !"); sonner([880], .08);
    }
  }
  function finir(duree) {
    etape = "fini"; repondre = null;
    if (Math.abs(p) < .06) p = 0; // trop serré : c'est le clebs qui gagne
    arene.dataset.etat = "fini";
    attelage.style.setProperty("--p", p ? Math.sign(p) * 1.05 : 0);
    if (p) {
      dire(p > 0 ? "À TOI LA VIANDE" : "T'ES MOU", p > 0 ? "T'ES MOU" : "À TOI LA VIANDE");
      camps[p > 0 ? 0 : 1].classList.add("gagne"); camps[p > 0 ? 1 : 0].classList.add("perdu");
    } else dire("DEUX MOUS !");
    sonner([523, 659, 784, 1047], .09); bruiter("jappe", { volume: .7, dans: .15 }, () => { cri(420, 700, .16, .25, .1, .5); cri(420, 760, .16, .25, .4, .5); });
    vibrer([120, 50, 200]);
    dans(2000, () => fin({ p, vite: Math.abs(p) >= 1 && duree < 5 }));
  }
  return attente;
}
