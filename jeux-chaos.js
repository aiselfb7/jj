"use strict";

// Les deux jeux où ça finit mal : la griffe (un doigt chacun sur l'écran) et la tour de verres.

Object.assign(REPLIQUES, {
  griffe: [
    "gPosez vos doigts. Les propres. Bon, posez quand même.", "g^Un doigt, j'ai dit. Pas là, gros dégueulasse. Sur l'écran.", "gMoi j'griffe que ceux qui m'ignorent. Donc tout l'monde.",
    "cUn doigt ! On dirait une saucisse cocktail ! J'peux ?", "c!Ça va saigner ! Bleu, saignant ou à point ? Moi j'prends tout !", "cMoi j'mords, eux ils griffent ! On s'complète !",
    "rPosez vos doigts. J'me réveille quand j'me réveille.", "rJ'ai pas coupé mes griffes depuis le confinement.", "r^C'est comme au pieu. Faut juste rester en place et subir."
  ],
  griffe_feinte: [
    "g^Oh, des doigts ! C'est pour me gratter ? C'est pour moi ?", "gJ'vise mal quand j'ai bu. J'ai bu.", "gBouge pas… bouge pas, ma p'tite saucisse…",
    "c!Là ! Non ! Là ! Griffe-le lui !", "cÇa sent l'doigt gras ! Quelqu'un a mangé des chips ! QUI ?", "c^Y en a un qui a pété de trouille !",
    "rAm, stram, gram… et bite, et bite, et ratatam.", "rJ'hésite. J'ai fumé, faut dire.", "r^Il tremble. Ou c'est moi. J'vois tout qui bouge."
  ],
  griffe_touche: [
    "g^Dans ta face, {n} ! Enfin, dans ton doigt !", "g{n}, c'était une caresse. J'sais pas rentrer les griffes, bourré.", "g!Pardon, {n} ! J'vais lécher ! Mets du Ricard dessus, j'lèche mieux !",
    "c^{n} en tranches ! Fines, pour moi, les tranches !", "c{n} saigne ! J'peux goûter ? J'peux goûter ?", "c!Oh la gueule ! On dirait moi devant une gamelle vide !",
    "r^Pardon {n}, j'visais la chips.", "r{n}, plus de branlette pendant quinze jours.", "rJ'ai griffé {n} et j'm'en bats la queue."
  ],
  griffe_fuite: [
    "g^{n} retire son doigt ! Comme son père aurait dû faire !", "g{n}, tu retires ta main ? Quand j'viens enfin vers toi ? Ça fait mal, ça.", "g!Reviens, {n} ! J'voulais juste te tenir la main ! Avec les griffes !",
    "c^{n} a fui ! Flipette ! Flipette ! Flipette !", "c{n} s'est pissé dessus ! J'reconnais l'odeur !", "c!Reviens, {n} ! C'était pour rire ! Non !",
    "r^{n} se retire avant la fin. Une habitude, à c'qu'on dit.", "r{n} s'est barré. Tant d'énergie. Ça m'écœure.", "r{n}… reviens, j'ai la flemme de tendre la patte."
  ],
  griffe_sauf: [
    "g^Tout le monde y passe ! Sauf {n}, il paye mes verres !", "gTous griffés, sauf {n}. Lui, il m'a gratté l'oreille, une fois.", "g!Carnage ! {n}, t'as le cul bordé de nouilles !",
    "c^Tous morts ! Sauf {n} ! {n} a triché !", "cUn vrai carpaccio ! Oh ! J'ai oublié {n} !", "c!Y a du sang partout ! Sauf chez {n} !",
    "r{n}, t'es épargné. J'avais une crampe.", "r^Tout le monde a mangé sauf {n}. J'me suis endormi avant.", "rJ'ai zappé {n}. J'ai fumé, j'compte plus bien."
  ],
  tour: [
    "gEmpilez-moi ça droit. J'ai vu des bites plus droites.", "g!Des verres pleins, en équilibre ? Vous voulez ma mort !", "gSi ça tombe, j'lèche. Si ça tombe pas, j'pousse. J'suis un chat.",
    "cPlus haut ! Comme un burger ! Rajoute du bacon ! PLUS HAUT !", "cJ'remue pas la queue ! J'remue pas ! J'remue un peu !", "c!Si ça tombe, c'est à moi ! C'est la règle ! Cinq secondes !",
    "rUne tour. J'ai tellement envie d'la pousser.", "rFaites gaffe au verre du bas. C'est pas d'la bière, ça.", "r^Ça tient comme votre couple. Trois minutes."
  ],
  tour_pose: [
    "g{n}, tu touches ce verre avec une tendresse… Et moi, alors ?", "gÇa penche. Non, c'est moi. Non, ça penche.", "g^{n}, t'as la main d'un mec qui a rien bu. Suspect.",
    "cÇa bouge ! {n} ! Ça tremble comme un flan ! J'veux un flan !", "c^Ça tient ! Comment ça tient ?", "cJ'ose plus respirer ! Ni péter !",
    "rC'est droit, {n} ? Moi j'vois tout penché depuis midi.", "rHm. Ça penche. J'vais faire une sieste dessous.", "r^{n} vise comme il pisse."
  ],
  tour_pile: [
    "g!PILE POIL ! {n}, t'as triché ou t'es à jeun ?", "g^Oh la vache, {n} ! J'en ai une demi-molle !", "gPropre, {n}. Empile-moi, maintenant. J'veux être en haut.",
    "c^PILE ! PILE POIL ! Moi aussi j'ai des poils !", "c{n} ! T'es un génie ! Épouse-moi ! J'prends l'gâteau !", "c!Au milieu ! Direct ! Comme mon museau dans l'entrejambe !",
    "rPile poil. {n} sait enfin viser un trou.", "rJ'applaudirais, {n}, mais faut lever les deux pattes.", "r^{n} vise mieux qu'moi. J'ai encore pissé à côté."
  ],
  tour_bu: [
    "gQuoi ? Il était plein ? J'ai rien vu. J'ai tout bu.", "g^J'allège la tour. C'est de l'ingénierie.", "gIl m'regardait, c'verre. Lui, au moins, il m'regardait.",
    "c!Le gris a tout bu ! J'l'ai vu ! J'balance !", "c^Voleur ! Partage ! Partage !", "cIl a bu l'verre du haut ! Et y avait même pas d'cacahuètes avec !",
    "rLe gris a craqué. Vingt secondes. Son record.", "rLe gris a tout bu. Même celui où j'avais pissé.", "r^Il a dit « elle est tiède, celle-là ». J'ai rien dit."
  ],
  tour_patte: [
    "g!Le rouquin a touché ! Pas touche, connard !", "gRougeaud, pousse-moi, moi ! Pas ma bière ! Prends ma vie !", "g^Il peut pas s'en empêcher, ce con.",
    "c!NON ! PAS POUSSER ! PAS POUSSER !", "cIl a poussé ! C'est pas moi ! Pour une fois !", "c^Encore ! Pousse encore !",
    "rJ'm'étirais. Voilà. Ça m'a tué, j'vais m'recoucher.", "r^J'suis un chat. J'pousse des trucs. C'est tout c'que j'ai.", "rJ'voulais pisser dessus. J'ai mal calculé."
  ],
  tour_chute: [
    "g!NOOOON ! TOUTE CETTE BIÈRE ! {n}, ASSASSIN !", "g{n}, pousse-toi, j'me roule dedans. C'est mon bain.", "g^{n} a tout pété ! Comme son dernier couple !",
    "c^C'est par terre ! C'est à moi ! C'EST À MOI !", "c!Y a du verre partout ! J'marche dessus ! Aïe ! Aïe !", "c{n}, bravo ! J'ai fait pareil avec la pièce montée du voisin !",
    "r^{n}, y a d'la bière partout. On verra même plus ma flaque.", "r{n}, putain, j'dormais. Fais moins d'bruit quand tu foires.", "rTout par terre, {n}. Comme moi vers 18 heures."
  ]
});

/* ---------- Outils ---------- */

// Une boucle d'animation qui s'arrête quand on quitte l'écran, mais patiente pendant un duel.
function chaosBoucle(zone, f) {
  let avant = performance.now();
  const pas = () => {
    const t = performance.now(), dt = Math.min(.05, (t - avant) / 1000);
    avant = t;
    if (zone.isConnected) { if (f(dt) === false) return; }
    else if (!enDuel) return;
    requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}
const chaosSecouer = () => { document.body.classList.add("secousse"); setTimeout(() => document.body.classList.remove("secousse"), 500); };

/* ---------- La griffe ---------- */

const GRIFFE_DOIGTS = 5; // un iPhone ne suit pas plus de cinq doigts
// Où poser son doigt : largeur et hauteur en part de la zone libre, sous la table.
const GRIFFE_PLACES = {
  2: [[.24, .5], [.76, .5]],
  3: [[.2, .22], [.8, .22], [.5, .74]],
  4: [[.2, .2], [.8, .2], [.2, .74], [.8, .74]],
  5: [[.17, .14], [.83, .14], [.5, .45], [.17, .78], [.83, .78]]
};
const GRIFFE_PELAGE = {
  gris: { fond: ["#5B5B6B", "#2E2E3A"], poils: ["#8E8EA2", "#23232D", "#6C6C7E"] },
  roux: { fond: ["#F08A34", "#A94A10"], poils: ["#FFC07A", "#B9530F", "#FF9E48"] }
};
let griffeDepart = 0;

// La patte, vue de dessus, griffes en bas. La chaussette blanche commence à y = 640.
function griffePatte(q) {
  const c = GRIFFE_PELAGE[q], brins = {};
  const brin = (couleur, x, y, dx, dy) => { (brins[couleur] = brins[couleur] || []).push(`M${x.toFixed(0)} ${y.toFixed(0)}q${(dx * .2).toFixed(1)} ${(dy * .6).toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)}`); };
  const R = () => Math.random() - .5, blancs = ["#FFFFFF", "#D9CFDA", "#F6EDF2"];
  for (let k = 0; k < 620; k++) { // le bras
    const y = Math.random() * 690, x = 120 + R() * (118 + (y > 600 ? (y - 600) * .5 : 0));
    brin(y + R() * 70 > 640 ? blancs[k % 3] : c.poils[k % 3], x, y, R() * 12 + (x - 120) * .07, 20 + Math.random() * 16);
  }
  for (let k = 0; k < 300; k++) { // la main
    const a = Math.random() * 6.283, d = Math.sqrt(Math.random());
    brin(blancs[k % 3], 120 + Math.cos(a) * d * 82, 742 + Math.sin(a) * d * 66, R() * 10 + Math.cos(a) * 9, 14 + Math.random() * 12);
  }
  for (let y = 0; y < 690; y += 7) for (const s of [-1, 1]) brin(y > 640 ? "#FFFFFF" : c.poils[y % 3], 120 + s * (56 + R() * 6), y, s * (7 + Math.random() * 9), 18); // le bord ébouriffé
  const doigts = [[54, 790, 27, 33, -16], [98, 812, 28, 36, -5], [143, 812, 28, 36, 5], [187, 790, 27, 33, 16]];
  return `<svg viewBox="0 0 240 900" aria-hidden="true"><defs><linearGradient id="griffePoil" x2="1" y2="0"><stop stop-color="${c.fond[1]}"/><stop offset=".45" stop-color="${c.fond[0]}"/><stop offset="1" stop-color="${c.fond[1]}"/></linearGradient>
    <radialGradient id="griffeBlanc" cx=".45" cy=".35"><stop stop-color="#fff"/><stop offset=".65" stop-color="#EFE5EC"/><stop offset="1" stop-color="#A998AF"/></radialGradient><linearGradient id="griffeCorne" x2="0" y2="1"><stop stop-color="#F7D9C8"/><stop offset=".5" stop-color="#FFF6E8"/><stop offset="1" stop-color="#C9B9A6"/></linearGradient></defs>
    <path d="M62 -10H178V640Q190 690 204 740H36Q50 690 62 640z" fill="url(#griffePoil)"/><path d="M58 646l10 -16 9 14 12 -20 11 18 13 -22 11 21 12 -17 12 18 11 -20 10 19 13 -5Q196 690 204 742H36Q46 690 58 646z" fill="url(#griffeBlanc)"/>
    <g class="griffe-ongles">${doigts.map(([x, y, , , r]) => `<path transform="translate(${x} ${y + 22}) rotate(${-r})" d="M-9 0Q-10 26 3 52Q12 26 9 0z" fill="url(#griffeCorne)" stroke="#5B3E48" stroke-width="2.500"/>`).join("")}</g>
    <ellipse cx="120" cy="744" rx="88" ry="70" fill="url(#griffeBlanc)"/>${doigts.map(([x, y, a, b, r]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${-r} ${x} ${y})" fill="url(#griffeBlanc)"/>`).join("")}
    ${Object.entries(brins).map(([k, d]) => `<path d="${d.join("")}" fill="none" stroke="${k}" stroke-width="2.200" stroke-linecap="round" opacity=".8"/>`).join("")}
    ${[76, 120, 165].map((x, k) => `<path d="M${x} ${k === 1 ? 842 : 826}Q${x + (1 - k) * 3} 800 ${x + (1 - k) * 8} 772" fill="none" stroke="#7D6A86" stroke-width="5" stroke-linecap="round" opacity=".75"/>`).join("")}</svg>`;
}
// Les trois lacérations, à l'endroit touché.
const griffeLacere = (x, y) => `<svg class="griffe-lacere" aria-hidden="true" viewBox="-150 -190 300 380" style="left:${x}px;top:${y}px">${[-62, -20, 24, 66].map((d, k) => { const h = k % 3 ? 178 : 140, m = 9 + (k % 3 ? 4 : 0);
  return `<g transform="translate(${d} ${k * 6 - 10})"><path style="animation-delay:${k * 35}ms" d="M34 ${-h}Q${6 - m} -20 -30 ${h}Q${12 + m} 10 34 ${-h}z" fill="#FFE9EE"/><path style="animation-delay:${k * 35}ms" d="M32 ${-h + 14}Q${9 - m * .5} -18 -27 ${h - 16}Q${11 + m * .5} 8 32 ${-h + 14}z" fill="#B00025"/></g>`; }).join("")}</svg>`;

async function jouerGriffe() {
  for (;;) {
    const total = etat.joueurs.length, n = Math.min(GRIFFE_DOIGTS, total);
    const groupe = Array.from({ length: n }, (_, k) => (griffeDepart + k) % total);
    griffeDepart = total > GRIFFE_DOIGTS ? (griffeDepart + n) % total : 0;
    const r = await griffer(groupe);
    if (r.genre === "fuite") await boire(r.qui, 2, r.qui.length > 1 ? "Bande de flipettes" : "T'as retiré ton doigt, flipette");
    else if (r.genre === "sauf") await boire(r.qui, 2, `Tous griffés, sauf ${esc(nom(r.epargne))}`);
    else await boire(r.qui, 3, "Griffé jusqu'à l'os");
    await finTour();
  }
}

async function griffer(groupe) {
  const n = groupe.length, bete = Math.random() < .5 ? "gris" : "roux", trop = etat.joueurs.length > GRIFFE_DOIGTS;
  const attente = ecran("griffe", `${haut("griffe")}<div class="griffe-zone" data-pose="calme">
    <p class="griffe-mot"></p>
    ${groupe.map((i, k) => { const [x, y] = GRIFFE_PLACES[n][k]; return `<button class="griffe-pastille ${taille(i)}" data-k="${k}" style="--qui:${COULEURS[i % COULEURS.length]};--x:${x};--y:${y}" aria-label="Le doigt de ${esc(nom(i))}"><i></i><b>${esc(nom(i))}</b></button>`; }).join("")}
    <div class="griffe-bras" aria-hidden="true"><div class="griffe-ombre"></div><div class="griffe-patte">${griffePatte(bete)}</div></div>
    <div class="griffe-fin"></div></div>`, { dit: { scene: "griffe", i: groupe[0], debut: true } }), fin = repondre;
  repondre = null;
  devant(bete);
  const zone = app.querySelector(".griffe-zone"), mot = zone.querySelector(".griffe-mot"), patte = zone.querySelector(".griffe-patte"), ombre = zone.querySelector(".griffe-ombre"), bilan = zone.querySelector(".griffe-fin");
  const pastilles = [...zone.querySelectorAll(".griffe-pastille")];
  const tenu = groupe.map(() => null); // l'identifiant du doigt posé, ou « clic » avec une souris
  let phase = "pose", manche = 0, fuyards = [];
  // La patte suit sa cible comme un ressort. h : la hauteur au-dessus de l'écran, de 0 à 1.
  const p = { x: 0, y: 0, vx: 0, vy: 0, h: 1, bx: 0, by: 0, bh: 1, raide: 60, t: 0 };
  const centre = k => { const z = zone.getBoundingClientRect(), r = pastilles[k].querySelector("i").getBoundingClientRect(); return { x: r.left + r.width / 2 - z.left, y: r.top + r.height / 2 - z.top }; };
  const viser = (x, y, h, raide = 60) => Object.assign(p, { bx: x, by: y, bh: h, raide });
  const ranger = () => viser(zone.clientWidth / 2, 60, 1, 45);
  ranger(); p.x = p.bx; p.y = p.by;
  chaosBoucle(zone, dt => {
    p.t += dt;
    for (let k = 0; k < 2; k++) { const d = dt / 2, fr = 2 * Math.sqrt(p.raide) * .72; p.vx += ((p.bx - p.x) * p.raide - p.vx * fr) * d; p.vy += ((p.by - p.y) * p.raide - p.vy * fr) * d; p.x += p.vx * d; p.y += p.vy * d; }
    p.h += (p.bh - p.h) * Math.min(1, dt * (p.raide > 200 ? 26 : 9));
    const l = zone.clientWidth, flou = Math.sin(p.t * 3.1) * 5 * p.h;
    patte.style.transform = `translate(${(p.x + flou).toFixed(1)}px, ${(p.y - p.h * 46 + Math.cos(p.t * 2.3) * 4 * p.h).toFixed(1)}px) rotate(${((.5 - p.x / l) * 44 + p.vx * .008).toFixed(2)}deg) scale(${(1 + p.h * .16).toFixed(3)})`;
    ombre.style.transform = `translate(${p.x.toFixed(1)}px, ${(p.y + 14).toFixed(1)}px) scale(${(1.25 - p.h * .3).toFixed(3)})`;
    ombre.style.opacity = (.75 - p.h * .35).toFixed(2);
  });

  const poses = () => tenu.filter(t => t !== null).length;
  const consigne = () => {
    const r = n - poses(), duel = app.querySelector("[data-duel]");
    if (r && duel) duel.style.visibility = "";
    mot.innerHTML = !poses() ? `<b>Un doigt chacun.</b> ${trop ? "Vous cinq, là. Sur votre prénom, et on bouge plus." : "Posez-le sur votre prénom et gardez-le."}` : r ? `<b>Encore ${r} doigt${r > 1 ? "s" : ""}.</b> Et on bouge plus.` : `<b>Bougez plus.</b>`;
  };
  consigne();
  const marquer = k => pastilles[k].classList.toggle("tenue", tenu[k] !== null);

  function poser(k, e) {
    if (phase !== "pose" || tenu[k] !== null || performance.now() < pretA) return;
    // Une souris n'a qu'une flèche : un clic, et le doigt reste posé.
    const doigt = e.pointerType === "touch" || e.pointerType === "pen";
    tenu[k] = doigt ? e.pointerId : "clic";
    if (doigt) try { pastilles[k].setPointerCapture(e.pointerId); } catch (x) { /* doigt simulé */ }
    marquer(k);
    sonner([380 + k * 90], .08, "sine", .12);
    vibrer(20);
    consigne();
    if (poses() === n) { const m = ++manche; dans(650, () => { if (m === manche && poses() === n && phase === "pose") roder(); }); }
  }
  function retirer(e, perdu) {
    const k = tenu.indexOf(e.pointerId);
    if (k < 0) return;
    if (phase === "pose") { tenu[k] = null; marquer(k); return consigne(); }
    if (phase !== "rode" && phase !== "fuite") return;
    if (perdu) { // le téléphone a lâché le doigt tout seul : personne n'est puni
      if (phase === "fuite") return;
      manche++; phase = "pose";
      tenu.forEach((_, j) => { tenu[j] = null; marquer(j); });
      ranger();
      mot.innerHTML = "<b>Le téléphone a perdu un doigt.</b> Reposez-les tous.";
      return;
    }
    tenu[k] = null; marquer(k);
    fuyards.push(k);
    if (phase === "rode") fuir();
  }
  pastilles.forEach((b, k) => {
    b.addEventListener("pointerdown", e => poser(k, e));
    b.addEventListener("pointerup", e => retirer(e));
    b.addEventListener("pointercancel", e => retirer(e, true));
  });
  zone.addEventListener("contextmenu", e => e.preventDefault());
  zone.addEventListener("touchstart", e => { if (e.target.closest(".griffe-pastille")) e.preventDefault(); }, { passive: false });

  // Il rôde, il hésite, il fait semblant, et il frappe.
  function roder() {
    phase = "rode";
    const m = ++manche, sauf = n > 2 && Math.random() < .2, elu = hasard(n);
    const pas = Array.from({ length: 4 + hasard(4) }, () => ({ k: hasard(n), feinte: Math.random() < .42 }));
    for (let j = 1; j < pas.length; j++) if (pas[j].k === pas[j - 1].k) pas[j].k = (pas[j].k + 1) % n;
    zone.classList.add("rode");
    mot.innerHTML = "<b>Il choisit.</b> Le premier qui retire son doigt boit.";
    cri(70, 95, 1.2, .07, 0, 1.1);
    if (Math.random() < .7) dans(1300, () => { if (m === manche) { commenter("griffe", bete, { scene: "griffe_feinte", i: groupe[elu], sec: true }); } });
    const suivant = j => {
      if (m !== manche || !zone.isConnected) return;
      if (j >= pas.length) return sauf ? carnage(elu, m) : frapper(elu, m);
      const { k, feinte } = pas[j], c = centre(k);
      viser(c.x, c.y, .8, 40 + j * 8);
      pastilles.forEach((b, q) => b.classList.toggle("visee", q === k));
      sonner([150 + hasard(40)], .09, "sine", .1);
      const temps = 480 + hasard(620);
      if (!feinte) return dans(temps, () => suivant(j + 1));
      dans(temps, () => { // la feinte : il plonge, et s'arrête à un poil du doigt
        if (m !== manche) return;
        zone.classList.add("sort");
        viser(c.x, c.y - 26, .12, 420);
        const crache = bruiter("rage", { volume: .6 }, () => cri(420, 700, .16, .16, 0, 1.4));
        if (crache) setTimeout(crache.couper, 380);
        vibrer(35);
        dans(340, () => { if (m !== manche) return; zone.classList.remove("sort"); viser(c.x, c.y - 50, 1, 50); dans(420, () => suivant(j + 1)); });
      });
    };
    suivant(0);
  }
  const clore = (genre, qui, html, texte, epargne) => {
    bilan.innerHTML = `${html}${bouton("ok", texte)}`;
    zone.classList.add("bilan");
    pretA = performance.now() + 450;
    repondre = () => fin({ genre, qui, epargne });
  };
  const coup = k => {
    const c = centre(k);
    zone.insertAdjacentHTML("beforeend", griffeLacere(c.x, c.y));
    pastilles[k].classList.add("griffee");
    zone.classList.remove("choc"); void zone.offsetWidth; zone.classList.add("choc");
    bruiter("rage", { volume: 1 }, () => { cri(820, 240, .3, .42, 0, 1.6); cri(180, 60, .22, .3, .02, 1); }); bruiter("griffes", { volume: .5 });
    vibrer([220, 40, 120]);
    chaosSecouer();
  };
  function frapper(k, m) {
    const c = centre(k);
    pastilles.forEach((b, q) => b.classList.toggle("visee", q === k));
    zone.classList.add("sort");
    viser(c.x + 20, c.y - 90, 1, 90); // il arme
    dans(330, () => {
      if (m !== manche) return;
      phase = "griffe"; // trop tard pour se barrer
      viser(c.x - 14, c.y + 30, 0, 900);
      dans(110, () => {
        coup(k);
        mot.innerHTML = "";
        Animaux.taire();
        dans(480, () => { zone.classList.remove("sort"); ranger(); });
        dans(900, () => {
          clore("touche", [groupe[k]], cible(groupe[k], "", "s'est fait griffer"), "Je saigne, je bois");
          commenter("griffe", bete, { scene: "griffe_touche", i: groupe[k], sec: true });
          Animaux.geste(bete, "moque");
        });
      });
    });
  }
  // Une fois sur cinq, tout le monde y passe, sauf un.
  function carnage(k, m) {
    const autres = melanger(groupe.map((_, q) => q).filter(q => q !== k));
    phase = "griffe";
    zone.classList.add("sort");
    pastilles.forEach(b => b.classList.remove("visee"));
    mot.innerHTML = "";
    autres.forEach((q, j) => dans(260 + j * 300, () => { const c = centre(q); viser(c.x, c.y + 20, 0, 900); dans(110, () => coup(q)); }));
    dans(300 + autres.length * 300, () => {
      zone.insertAdjacentHTML("beforeend", `<b class="griffe-cri">Carnage.</b>`);
      pastilles[k].classList.add("sauvee");
      zone.classList.remove("sort"); ranger();
      dans(950, () => {
        clore("sauf", autres.map(q => groupe[q]), cible(groupe[k], "", "s'en tire, les autres boivent"), "Bande de salauds", groupe[k]);
        commenter("griffe", bete, { scene: "griffe_sauf", i: groupe[k], sec: true });
        Animaux.geste(bete, "moque");
      });
    });
  }
  function fuir() {
    phase = "fuite";
    manche++;
    zone.classList.remove("sort");
    pastilles.forEach(b => b.classList.remove("visee"));
    ranger();
    sonner([500, 420, 340, 200], .1, "square", .08);
    // Un petit délai : s'ils sont plusieurs à avoir sursauté, ils boivent tous.
    dans(320, () => {
      phase = "fini";
      const qui = [...new Set(fuyards)].map(k => groupe[k]);
      fuyards.forEach(k => pastilles[k].classList.add("lache"));
      mot.innerHTML = "";
      clore("fuite", qui, qui.length > 1 ? `<h2 class="moyen centre">${esc(liste(qui.map(nom)))} ont retiré leur doigt</h2>` : cible(qui[0], "", "a retiré son doigt"), qui.length > 1 ? "On est des merdes" : "Je suis une merde");
      commenter("griffe", bete, { scene: "griffe_fuite", i: qui[0], sec: true });
      Animaux.grosPlan(bete, "rire", 1500);
    });
  }
  return attente;
}

/* ---------- La tour de verres ---------- */

const TOUR_H = 66, TOUR_APPUI = 27, TOUR_PILE = 5; // hauteur d'un verre, demi-largeur du fond, marge du « pile poil »
let tourNumero = 0;
const tourDose = hauteur => Math.min(6, 1 + Math.floor(hauteur / 2));
// Une chope posée sur (0, 0), remplie de la couleur de celui qui la pose.
function tourVerre(couleur) {
  const id = "tourV" + (++tourNumero);
  return `<g class="tour-verre"><defs><clipPath id="${id}"><path d="M-28 -58H28L24 -5Q0 -1 -24 -5z"/></clipPath></defs>
    <path d="M29 -50q21 0 20 20t-23 17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/>
    <path d="M-32 -64H32L27 -1H-27z" fill="#ffffff20"/>
    <g clip-path="url(#${id})"><g class="tour-jus"><rect x="-32" y="-48" width="64" height="50" fill="${couleur}"/><rect x="-32" y="-48" width="14" height="50" fill="#fff" opacity=".28"/><rect x="14" y="-48" width="18" height="50" fill="#000" opacity=".16"/>
      <circle cx="-8" cy="-14" r="2.200" fill="#fff" opacity=".7"/><circle cx="7" cy="-26" r="1.800" fill="#fff" opacity=".7"/><circle cx="-2" cy="-36" r="1.500" fill="#fff" opacity=".7"/>
      <path d="M-32 -44V-54Q-24 -60 -17 -55Q-9 -62 -1 -55Q8 -61 15 -55Q24 -60 32 -54V-44Q20 -40 12 -44T-8 -43T-32 -44z" fill="#FFF8EA"/></g></g>
    <path d="M-32 -64L-27 -1H27L32 -64z" fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"/><path d="M-27 -3H27" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/><path d="M-21 -55L-18 -14" stroke="#fff" stroke-width="4.500" stroke-linecap="round" opacity=".55"/></g>`;
}
const tourPatte = `<svg class="tour-patte" viewBox="0 0 300 90" aria-hidden="true"><path d="M0 14H205V76H0z" fill="#E8812F"/><path d="M190 14l-14 8 16 7 -18 8 18 9 -16 8 16 9 -14 13H230V14z" fill="#FFF6EC"/><ellipse cx="238" cy="45" rx="46" ry="37" fill="#FFF6EC"/><path d="M0 14H200M0 76H200" stroke="#FFB067" stroke-width="7" stroke-dasharray="9 5"/>
  <path d="M30 24l22 8M70 20l24 9M112 26l22 7M150 20l20 9M40 60l24 -7M88 66l22 -8M136 62l22 -7M20 44l22 2M64 45l26 1M110 45l24 2" stroke="#B9530F" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <ellipse cx="268" cy="24" rx="20" ry="14" fill="#fff"/><ellipse cx="277" cy="45" rx="21" ry="14" fill="#fff"/><ellipse cx="268" cy="66" rx="20" ry="14" fill="#fff"/><path d="M256 35q14 -2 26 0M256 56q14 2 26 0" stroke="#B79AA6" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`;

async function jouerTour() {
  for (;;) {
    const r = await monterTour(actif());
    await boire([r.perdant], tourDose(r.hauteur), r.hauteur > 1 ? `${r.hauteur} verres pétés` : "Même pas foutu d'en poser deux");
    // Le roi du « pile poil » se fait payer.
    const roi = Object.keys(r.piles).map(Number).filter(i => i !== r.perdant).sort((a, b) => r.piles[b] - r.piles[a])[0];
    if (roi !== undefined) await offrir(roi, Math.min(3, r.piles[roi]), "tour");
    etat.tour = r.perdant; // la suivante commence juste après lui
    await finTour();
  }
}

async function monterTour(premier) {
  const attente = ecran("tour", `${haut("tour")}<button class="tour-zone" data-pose="calme" aria-label="Lâcher le verre">
    <svg class="tour-dessin" aria-hidden="true"><g class="tour-monde"><g class="tour-plateau"><ellipse cx="0" cy="16" rx="150" ry="16" fill="#000" opacity=".5"/><path d="M-132 0H132L120 15H-120z" fill="#3A2415"/><path d="M-138 -3H138" stroke="var(--lueur)" stroke-width="6" stroke-linecap="round"/></g><g class="tour-pile"></g><g class="tour-guide"><path d="M0 0V40" stroke="#fff" stroke-width="3" stroke-dasharray="4 8" stroke-linecap="round" opacity=".6"/></g><g class="tour-eclats"></g></g></svg>
    ${tourPatte}<span class="tour-bravo" aria-hidden="true"></span>
    <span class="tour-pied"><span class="tour-qui"></span><span class="tour-mise"></span></span></button>`, { dit: { scene: "tour", i: premier, debut: true } }), fin = repondre;
  repondre = null;
  const NS = "http://www.w3.org/2000/svg", zone = app.querySelector(".tour-zone"), monde = zone.querySelector(".tour-monde"), pileG = zone.querySelector(".tour-pile"), guide = zone.querySelector(".tour-guide"), eclatsG = zone.querySelector(".tour-eclats"), pied = zone.querySelector(".tour-pied");
  const quiG = zone.querySelector(".tour-qui"), mise = zone.querySelector(".tour-mise"), patte = zone.querySelector(".tour-patte"), bravo = zone.querySelector(".tour-bravo");
  const pile = [], piles = {}, eclats = [];
  let i = premier, main = null, etape = "vise", temps = 0, horloge = 0, travers = 0, choc = 0, chocT = 0, phaseX = 0, zoom = 1, cam = 0, perdant = -1, brises = 0, hauteurFinale = 0;
  const creer = (parent, html) => { const g = document.createElementNS(NS, "g"); g.innerHTML = html; parent.append(g); return g; };
  const placer = (g, x, y, r = 0) => g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)})`);

  // Ça tangue : rien en bas, de plus en plus vers le haut, et plus c'est monté de travers, pire c'est.
  const tangage = () => (Math.min(26, pile.length * 1.1 + travers * .16) * Math.sin(horloge * 2.7) + choc * Math.exp(-chocT * 2.6) * Math.sin(chocT * 13));
  const ecart = (k, t) => t * Math.pow((k + 1) / Math.max(4, pile.length), 1.6);

  function preparerVerre() {
    main = { g: creer(pileG, tourVerre(COULEURS[i % COULEURS.length])), x: 0, y: 0, v: 0 };
    phaseX = Math.random() < .5 ? -1.57 : 1.57; // il part d'un bord
    etape = "vise"; temps = 0;
    const h = pile.length;
    quiG.innerHTML = cible(i, "", h ? "touche pour lâcher ton verre" : "pose le premier verre").replace("<p", "<span").replace("</p>", "</span>");
    mise.innerHTML = h ? `<b>${h} verre${h > 1 ? "s" : ""} debout.</b> Tu fais tomber, tu bois ${gorgees(tourDose(h + 1))}.` : "Touche l'écran quand il passe au-dessus du plateau.";
    if (h) sonner([520], .05, "sine", .05);
  }
  preparerVerre();
  zone.addEventListener("pointerdown", () => {
    if (etape !== "vise" || performance.now() < pretA) return;
    etape = "tombe"; main.v = 0;
    sonner([900, 640], .06, "sine", .08);
  });
  zone.addEventListener("click", e => { if (e.detail === 0 && etape === "vise" && performance.now() >= pretA) { etape = "tombe"; main.v = 0; } }); // au clavier
  zone.addEventListener("contextmenu", e => e.preventDefault());

  // Tient-elle debout ? À chaque étage, le poids de tout ce qui est au-dessus doit rester sur le verre du dessous.
  function lache() {
    let somme = 0, compte = 0;
    for (let k = pile.length - 1; k > 0; k--) {
      somme += pile[k].x; compte++;
      const d = somme / compte - pile[k - 1].x;
      if (Math.abs(d) > TOUR_APPUI) return Math.sign(d);
    }
    return 0;
  }
  function feter(texte) {
    bravo.textContent = texte;
    bravo.classList.remove("vu"); void bravo.offsetWidth; bravo.classList.add("vu");
  }
  function atterrir() {
    const h = pile.length, t = tangage();
    let d = h ? main.x - (pile[h - 1].x + ecart(h - 1, t)) : 0;
    const pilePoil = h > 0 && Math.abs(d) <= TOUR_PILE;
    if (pilePoil) d = 0;
    pile.push({ g: main.g, x: h ? pile[h - 1].x + d : main.x, qui: i });
    main.g.firstElementChild.classList.add("pose");
    main = null;
    const sens = lache();
    if (sens) return ecrouler(sens);
    cri(1900, 1500, .07, .1, 0, .1); sonner([1700 + h * 60, 2500 + h * 80], .05, "sine", .1);
    vibrer(25);
    travers += Math.abs(d);
    etape = "pause"; temps = .55;
    if (pilePoil) {
      piles[i] = (piles[i] || 0) + 1;
      travers *= .45;
      feter("PILE POIL !");
      sonner([784, 988, 1319, 1568], .07, "triangle", .16);
      commenter("tour", Animaux.hote(), { scene: "tour_pile", i, sec: true });
      temps = .9;
    } else if (pile.length >= 4 && Math.random() < .13) { // le gris siffle le verre du haut
      const g = pile[pile.length - 1].g;
      commenter("tour", "gris", { scene: "tour_bu", i, sec: true, delai: 1300 });
      Animaux.geste("gris", "boit");
      setTimeout(() => g.firstElementChild.classList.add("bu"), 450);
      temps = 1.6;
    } else if (pile.length >= 4 && Math.random() < .13) { // le rouquin ne peut pas s'en empêcher
      commenter("tour", "roux", { scene: "tour_patte", i, sec: true, delai: 500 });
      patte.style.setProperty("--py", `${Math.max(90, sol() - (pile.length - .5) * TOUR_H * zoom + cam)}px`);
      patte.classList.remove("vu"); void patte.getBoundingClientRect(); patte.classList.add("vu");
      setTimeout(() => { choc = 20; chocT = 0; sonner([1500, 1900, 1400], .06, "sine", .1); }, 380);
      temps = 2.3; // le temps que ça se calme : il n'a jamais fait tomber la tour de quelqu'un
    } else if (h && Math.random() < .4) commenter("tour", Animaux.hote(), { scene: "tour_pose", i, sec: true });
    else if (Math.abs(d) > 17) feter("Doucement.");
  }
  function ecrouler(sens) {
    perdant = i; etape = "croule"; temps = 2.5; hauteurFinale = pile.length;
    const t = tangage();
    pile.forEach((v, k) => { v.sx = v.x + ecart(k, t); v.sy = -k * TOUR_H; v.r = 0; v.vx = sens * (40 + k * 34 + Math.random() * 60); v.vy = -40 - Math.random() * 90; v.vr = sens * (60 + Math.random() * 260); v.retard = (pile.length - 1 - k) * .035; });
    zone.classList.add("croule");
    quiG.querySelector(".cible > span").textContent = "a tout pété";
    guide.style.display = "none";
    mise.innerHTML = `<b>${tourDose(hauteurFinale) > 1 ? "Oh putain." : "Déjà ?"}</b> ${gorgees(tourDose(hauteurFinale))} pour ta gueule.`;
    Animaux.taire();
    cri(300, 900, .5, .12, 0, .3);
    vibrer([60, 40, 60, 40, 60, 40, 300]);
    const j = perdant;
    setTimeout(() => { if (zone.isConnected && !enDuel) { chaosSecouer(); feter("Bravo, champion."); commenter("tour", Animaux.hote(), { scene: "tour_chute", i: j, sec: true, delai: 500 }); ["gris", "chien", "roux"].forEach(q => Animaux.visage(q, "choque")); } }, 420);
  }
  function briser(v, y) {
    v.mort = true; v.g.remove(); brises++;
    if (brises < 9) bruiter("verre", { volume: .6 }, () => { cri(2600 + hasard(1400), 900, .16, .16, 0, 2); sonner([2400 + hasard(1500), 3200 + hasard(1500), 2100 + hasard(900)], .045, "sine", .09); });
    const c = COULEURS[v.qui % COULEURS.length];
    for (let k = 0; k < 13; k++) {
      const goutte = k > 7, l = goutte ? 3 + Math.random() * 5 : 8 + Math.random() * 13;
      const g = creer(eclatsG, goutte ? `<circle r="${l.toFixed(1)}" fill="${c}"/>` : `<path d="M0 ${(-l).toFixed(1)}L${(l * .7).toFixed(1)} ${(l * .4).toFixed(1)}L${(-l * .4).toFixed(1)} ${(l * .7).toFixed(1)}z" fill="#ffffff55" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`);
      eclats.push({ g, x: v.sx + (Math.random() - .5) * 44, y: y - 14, vx: (Math.random() - .5) * 420 + v.vx * .4, vy: -140 - Math.random() * 380, r: hasard(360), vr: (Math.random() - .5) * 900, vie: 1.4 });
    }
  }
  const sol = () => zone.clientHeight - pied.offsetHeight - 24;

  chaosBoucle(zone, dt => {
    horloge += dt; chocT += dt; temps -= dt;
    const n = pile.length, l = zone.clientWidth, bas = sol(), libre = bas - 74;
    // Le cadrage recule un peu, puis la caméra monte avec la tour.
    if (etape !== "croule") {
      const besoin = n * TOUR_H + 190, z = Math.max(.62, Math.min(1, libre / besoin)), f = Math.min(1, dt * 5);
      zoom += (z - zoom) * f; cam += (Math.max(0, besoin * z - libre) - cam) * f;
    }
    monde.setAttribute("transform", `translate(${(l / 2).toFixed(1)} ${(bas + cam).toFixed(1)}) scale(${zoom.toFixed(4)})`);
    if (etape === "croule") {
      const plancher = -cam / zoom;
      pile.forEach(v => {
        if (v.mort) return;
        if ((v.retard -= dt) > 0) return;
        v.vy += 1500 * dt; v.sx += v.vx * dt; v.sy += v.vy * dt; v.r += v.vr * dt;
        placer(v.g, v.sx, v.sy, v.r);
        if (v.sy >= plancher && v.vy > 0) briser(v, plancher);
      });
      for (const e of eclats) {
        if (e.vie <= 0) continue;
        e.vie -= dt; e.vy += 1300 * dt; e.x += e.vx * dt; e.y += e.vy * dt; e.r += e.vr * dt;
        if (e.y > plancher && e.vy > 0) { e.y = plancher; e.vy *= -.35; e.vx *= .6; e.vr *= .5; }
        placer(e.g, e.x, e.y, e.r);
        e.g.setAttribute("opacity", Math.max(0, Math.min(1, e.vie * 2)).toFixed(2));
      }
      if (temps <= 0) { fin("boum"); return false; }
      return true;
    }
    const t = tangage();
    pile.forEach((v, k) => placer(v.g, v.x + ecart(k, t), -k * TOUR_H, ecart(k, t) * (k + 1) / Math.max(4, n) * .28));
    if (etape === "vise") {
      const large = Math.min(n ? 135 : 82, (l / 2 - 40) / zoom), duree = Math.max(1.55, 3 - n * .13);
      phaseX += dt * 6.283 / duree;
      main.x = Math.sin(phaseX) * large;
      main.y = -(n * TOUR_H + 104) + Math.sin(horloge * 5) * 3;
      placer(main.g, main.x, main.y, Math.cos(phaseX) * -7);
      guide.style.display = ""; placer(guide, main.x, main.y + 12);
    } else if (etape === "tombe") {
      guide.style.display = "none";
      main.v += 2600 * dt; main.y += main.v * dt;
      if (main.y >= -n * TOUR_H) atterrir(); else placer(main.g, main.x, main.y);
    } else if (etape === "pause" && temps <= 0) { i = (i + 1) % etat.joueurs.length; preparerVerre(); }
    return true;
  });
  await attente;
  return { perdant, hauteur: hauteurFinale, piles };
}
