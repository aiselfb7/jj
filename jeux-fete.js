"use strict";

// Deux jeux de fin de soirée : les puces du clebs, et le bluff aux dés.

Object.assign(REPLIQUES, {
  puces: [
    "gEt voilà. Tout l'monde tripote le clebs. J'ai des puces aussi, hein.", "gLes puces, {n}, pas la truffe. Et après, tu m'fais pareil, sans taper.", "g^Y a plus de monde dans son cul que dans ton lit, {n} !",
    "cÇa gratte ! {n} ! GRATTE ! Et si t'en trouves une grosse, j'la mange !", "c!J'ai des locataires dans le slip !", "c{n}, touche pas ma truffe ou j'te bouffe un doigt !",
    "rTape, {n}. Moi pour une puce, j'me gratte même plus.", "rÇa saute partout. C'est elles ou c'est ma weed ?", "rMoi j'ai rien. J'fume. Ça les tue."
  ],
  puces_bon: [
    "g^{n}, quels doigts ! À moi ! Au dos ! Plus bas ! ENCORE !", "g!Quel carnage. J'en ai dans mon verre.", "gPropre, {n}. T'as l'habitude des morpions, ça se voit.",
    "c^Ouiii {n} ! J'ai joui de la papatte !", "cEncore ! Derrière l'oreille ! J'y range un bout d'gouda ! TOUCHE PAS !", "c!J'suis tout nu, sans mes puces !",
    "rPas mal, {n}. Un vrai génocide.", "r{n} éclate tout. Bouge pas trop, moi. Ça va, j'sais faire.", "rBeau boulot. Lave-toi les mains avant de te branler."
  ],
  puces_nul: [
    "g{n}, les puces sont sur moi, maintenant. Au moins, elles me collent.", "g^Les puces se foutent de ta gueule, {n} !", "gT'as caressé ou t'as chassé, là ?",
    "cÇa gratte ENCORE ! {n}, t'es une merde !", "c^Même moi j'les attrape avec les dents !", "c{n} ! Elles ont fait des petits pendant ce temps !",
    "r{n}, t'es aussi mou du doigt que d'ailleurs.", "rRaté, {n}. Moi j'leur pisse dessus, ça marche mieux.", "rAvec un doigté pareil, j'comprends ton célibat."
  ],
  puces_croc: [
    "g^LA TRUFFE ! {n}, t'es con ou t'es con ?", "g!Il t'a mordu, {n} ! Moi j'mords jamais ! Choisis-moi !", "gCompte tes doigts, {n}. À voix haute.",
    "c!MA TRUFFE ! ESPÈCE D'ENCULÉ !", "c^CROC ! T'as le goût de cacahuète, {n} !", "cPAS ! LA ! TRUFFE !",
    "r^{n} s'est fait bouffer. J'ai kiffé.", "rOn t'avait dit un truc, {n}. J'sais plus quoi. Trop tard.", "r{n}, met du Ricard dessus. Dans la bouche, le Ricard."
  ],
  puces_fin: [
    "gBon. Qui a les mains qui servent à rien ? Mettez-les sur moi.", "g^Y en a un qui va boire, et ça gratte déjà !", "gLes chiffres sont tombés. Comme mon froc hier.",
    "cMOI J'AI GAGNÉ ! J'ai plus de puces ! Ah si.", "c^Le dernier me lèche le dos !", "cJ'les ai comptées ! Y en avait plein ! Voilà !",
    "rLe classement des mains molles.", "rFini ? Bien. Le premier qui s'gratte dort dehors.", "rLe dernier boit. Les puces trinquent."
  ],
  bluff: [
    "g{n}, secoue. Pas ça. Le gobelet. Pas moi non plus, j'suis plein.", "gMens bien, {n}. Comme quand tu dis « j'te caresse après ».", "g^J'ai perdu une maison à ce jeu. Et ma femme. J'ai gardé le verre.",
    "cLES DÉS ! J'peux en manger un ?", "c{n} ! Dis un gros chiffre ! Comme moi quand j'commande des nems !", "c^Moi j'sais pas mentir ! J'ai toujours d'la sauce au museau !",
    "r{n}, mens comme moi : « non, l'canapé était déjà mouillé ».", "rTout le monde triche ici. Moi j'suis juste couché dessus.", "rBluffe, {n}. Et fais court, ma paupière gauche a lâché."
  ],
  bluff_mate: [
    "gFais voir tes yeux, {n}… Oh, y a moi dedans. J'suis beau.", "gPrends ton temps. Pendant qu'tu doutes, tu m'grattes ? Non ? Radin.", "g^{n} transpire du cul, j'le sens d'ici.",
    "cT'as quoi ? T'AS QUOI ? Dis-moi à l'oreille !", "c!{n} a cligné ! C'est louche ! Ou c'est l'œil !", "cJ'dirai rien ! Sauf si t'as du comté ! T'AS DU COMTÉ ?",
    "rGarde ta tête normale, {n}. Enfin, celle-là, tant pis.", "rRegarde ta main, {n}. Moi, la mienne, elle fait des vagues.", "rRespire, {n}. On dirait un contrôle des stups."
  ],
  bluff_passe: [
    "g{n}, tu crois {x}, toi ? {x} ?", "gRegarde-le dans les yeux, {n}. Lui, tu l'regardes. J'note.", "g^{x} ment comme il baise : vite et mal !",
    "cIL MENT ! Ou pas ! J'SAIS PAS ! {n} !", "c!{x} pue la peur ! Ou l'maroilles ! J'ai la dalle, j'sais plus !", "c{n}, renifle-lui le cul ! Moi j'fais ça !",
    "r{x} ment ou pas… moi j'vois qu'un gros flou qui parle.", "rRéfléchis, {n}. J'ai le temps. J'ai neuf vies.", "rDécide, {n}. J'vais pisser. Voilà, c'est fait."
  ],
  bluff_21: [
    "g!VINGT-ET-UN ? C'est l'âge que j'ai ! Ou l'heure ! J'sais plus !", "gLe 21, {n}. Le coup du siècle ou la carotte du siècle.", "g^Oh putain, {x} a sorti la grosse !",
    "c!21 ? C'EST PLUS QUE MES DOIGTS !", "c^{x} a la grosse ! {x} a la grosse !", "c{n} ! Dis menteur ! DIS-LE ! Ou dis-le pas !",
    "rVingt-et-un. Et moi j'suis vierge.", "rVingt-et-un, {n}. Le nombre d'heures que j'dors.", "r{x} a des couilles en béton. Ou un gros pipeau."
  ],
  bluff_suspense: [
    "gOn soulève. J'ai les poils du cul dressés.", "g!Que quelqu'un m'tienne la patte ! J'supporte pas l'suspense !", "gY en a un qui va pleurer. J'ai des épaules. Et d'la bave.",
    "cOUVRE ! OUVRE ! Comme une boîte de pâtée ! OUVRE !", "c!J'AI PISSÉ UN PEU !", "cC'est quoi ? C'EST QUOI ? Y a un truc à manger dessous ?",
    "rAttention les yeux. Les miens piquent déjà.", "rVas-y, soulève. Comme une jupe d'écossais.", "rQuel suspense. J'baille d'émotion."
  ],
  bluff_grille: [
    "g^GRILLÉ, {n} ! Comme une merguez !", "g{n}, tu mens comme un ministre, mais en moins riche.", "g!Il a menti ! J'peux plus aimer, moi, après ça ! Bon, si !",
    "c^MENTEUR ! MENTEUR ! LE NEZ DANS LE CUL !", "cJ'LE SAVAIS ! J'savais pas ! MAIS J'LE SAVAIS !", "c!{n}, t'iras en enfer ! Et là-bas, c'est tout végan !",
    "rPas crédible, {n}. Même tes orgasmes sont mieux joués.", "r^{n}, grillé. J'aurais pu rouler un truc avec tes cendres.", "rCramé, {n}. Et j'm'y connais, en truc cramé."
  ],
  bluff_vrai: [
    "g^C'était VRAI ! {n}, t'as le flair d'un cadavre !", "g{n}, tu fais confiance à personne. Fais-moi un câlin, ça t'soignera.", "g!Putain, un honnête ! Ici ! Appelez la presse !",
    "c^{n} s'est fait enfler ! Bien fait ! BIEN FAIT !", "c!C'ÉTAIT VRAI ! J'comprends rien ! J'ai l'cerveau en hypoglycémie !", "cIL AVAIT RAISON ! {n} A TORT ! BOIS !",
    "rParano, {n}. Fume un coup, ou arrête.", "r^{n}, dans l'os. Et profond.", "rIl disait vrai, {n}. La parano, c'est l'pétard. Baisse la dose."
  ]
});

/* ---------- Les puces ---------- */

const PUCES_DUREE = 8, PUCES_VIVANTES = 6, PUCES_DOREES = [1.6, 4, 6.2]; // secondes où une dorée déboule
const puceDessin = doree => {
  const c = doree ? ["#FFF2A0", "#FFC21F", "#A86400", "#6B3C00"] : ["#D98A5B", "#8E3F2A", "#4E1A18", "#2A0B10"], n = "puce" + (doree ? "D" : "N");
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${n}" cx=".38" cy=".3" r=".8"><stop stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient></defs>
    <g fill="none" stroke="${c[3]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M26 62L10 54L4 68M30 74L16 78L14 92M74 62L92 50L97 64M70 74L86 78L86 93"/><path d="M38 24Q32 8 20 8M60 22Q66 6 78 10" stroke-width="3.5"/></g>
    <path d="M50 18C76 18 86 42 82 62C78 84 64 92 50 92C36 92 22 84 18 62C14 42 24 18 50 18z" fill="url(#${n})" stroke="${c[3]}" stroke-width="3.5"/>
    <path d="M22 66Q50 80 79 66M28 78Q50 90 73 78" fill="none" stroke="${c[3]}" stroke-width="3" opacity=".6"/><path d="M28 40Q32 27 44 25" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" opacity=".55"/>
    <g stroke="${c[3]}" stroke-width="2.500"><circle cx="37" cy="42" r="12.500" fill="#FFF6E8"/><circle cx="62" cy="40" r="15" fill="#FFF6E8"/></g><path d="M27 38l6 3M46 49l-5-3M50 32l6 4M75 48l-6-4M73 32l-5 4" stroke="#E5383B" stroke-width="1.500"/>
    <circle cx="41" cy="45" r="4.500" fill="#14101F"/><circle cx="58" cy="37" r="5.500" fill="#14101F"/><path d="M24 36Q36 27 49 38M46 30Q62 20 78 33" fill="none" stroke="${c[3]}" stroke-width="5"/>
    <path d="M34 62Q50 56 67 62Q64 77 50 77Q37 76 34 62z" fill="#3A0610"/><path d="M41 61l3 7 4-8M55 59l3 8 4-6" fill="#FFF6E8"/><path d="M48 70Q58 66 60 76Q61 88 54 87Q48 84 48 70z" fill="#FF6F91"/>
    ${doree ? `<path d="M30 20L27 2L40 11L50 -3L60 11L73 2L70 20Q50 13 30 20z" fill="#FFE14A" stroke="#8A5200" stroke-width="3"/>` : ""}</svg>`;
};
const puceTache = doree => {
  const c = doree ? "#FFD83A" : ["#B4F13B", "#E9365A", "#8CE04A"][hasard(3)], pts = [];
  for (let k = 0; k < 18; k++) { const a = k / 18 * 6.283, r = k % 2 ? 17 + hasard(7) : 27 + hasard(20); pts.push([50 + Math.cos(a) * r, 50 + Math.sin(a) * r]); }
  const mi = (p, q) => `${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M${mi(pts[17], pts[0])}${pts.map((p, k) => `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mi(p, pts[(k + 1) % 18])}`).join("")}z" fill="${c}" stroke="#14101F" stroke-width="2.500"/><path d="M36 44Q42 35 52 36" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/>
    ${Array.from({ length: 7 }, () => { const a = Math.random() * 6.283, r = 42 + hasard(14); return `<circle cx="${(50 + Math.cos(a) * r).toFixed(1)}" cy="${(50 + Math.sin(a) * r).toFixed(1)}" r="${2 + hasard(4)}" fill="${c}"/>`; }).join("")}</svg>`;
};

async function jouerPuces() {
  const total = etat.joueurs.length, passages = etat.joueurs.map(() => 0);
  for (;;) {
    // Jusqu'à 6, tout le monde y passe. Au-delà, cinq épouilleurs : ceux qui ont le moins joué.
    const file = etat.joueurs.map((_, k) => (actif() + k) % total);
    const equipe = total <= 6 ? file : file.sort((a, b) => passages[a] - passages[b]).slice(0, 5);
    equipe.forEach(i => { passages[i]++; });
    if (total > 6) await ecran("puces", page("puces", "", `<h2 class="moyen centre">Les épouilleurs du coup</h2><div class="cibles pu-equipe">${equipe.map(i => cible(i)).join("")}</div><p class="texte centre">Le plus nul boit, le meilleur arrose.</p>`, bouton("ok", "Au boulot")), { dit: { scene: "puces", i: equipe[0], debut: true } });
    const points = {};
    for (let k = 0; k < equipe.length; k++) points[equipe[k]] = await pucesChasser(equipe[k], k === 0 && total <= 6, k, equipe.length);
    const ordre = [...equipe].sort((a, b) => points[b] - points[a]), pire = points[ordre[ordre.length - 1]], perdants = ordre.filter(i => points[i] === pire), nuls = points[ordre[0]] === pire;
    await ecran("puces", page("puces", "", `<h2 class="moyen">Le tableau de chasse</h2><ol class="classement barmans">${ordre.map(i => `<li>${esc(nom(i))} <b>${pucesTexte(points[i])}</b></li>`).join("")}</ol>`, bouton("ok", nuls ? "Égalité ? Tout le monde boit" : "L'addition")), { dit: { scene: "puces_fin", trio: true } });
    await boire(perdants, 2, nuls ? "Tous aussi manchots" : "Mains molles", { dit: { scene: "perdu", i: perdants[0] } });
    if (!nuls && equipe.length > 2) await offrir(ordre[0], 2, "puces"); // à deux, le perdant a déjà bu
    await finTour();
  }
}
const pucesTexte = n => `${n} point${Math.abs(n) > 1 ? "s" : ""}`;

async function pucesChasser(i, premier, rang, combien) {
  const attente = ecran("puces", `${haut("puces")}
    <div class="pu-arene" data-pose="calme"><div class="pu-chien"><img src="images/chien-corps.webp" alt=""><div class="pu-tete"><img class="pu-v" src="images/chien-tete.webp" alt=""><img class="pu-v pu-clin" src="images/chien-clin.webp" alt=""><img class="pu-v pu-choque" src="images/chien-choque.webp" alt=""><img class="pu-v pu-rire" src="images/chien-rire.webp" alt=""></div></div><div class="pu-couche"></div></div>
    <div class="pu-score" aria-hidden="true"><i></i><b>0</b></div>
    <section class="pu-intro"><div class="carton">${cible(i, "", "épouille le clebs")}
      <p class="texte">${PUCES_DUREE} secondes. Éclate un max de puces, les dorées valent 3. <b>Touche pas la truffe</b>, il mord : 3 points en moins.</p></div></section>
    <footer class="actions" id="suite"><button class="bouton pu-go">Je le gratte</button></footer>`, { dit: { scene: "puces", i, debut: premier, garde: false, sec: !premier } }), fin = repondre;
  repondre = null;
  devant("chien");
  const arene = app.querySelector(".pu-arene"), couche = arene.querySelector(".pu-couche"), chien = arene.querySelector(".pu-chien"), score = app.querySelector(".pu-score"), chiffre = score.querySelector("b"), jauge = score.querySelector("i"), suite = document.getElementById("suite");
  let points = 0, tues = 0, enCours = false, gele = 0, puces = [], morsures = 0, dorees = [...PUCES_DOREES], t = 0;
  const L = () => arene.clientWidth, H = () => arene.clientHeight;
  // Un coin de poils au hasard : jamais sur la truffe, jamais sous le chrono.
  const truffe = () => { const r = arene.getBoundingClientRect(), c = chien.getBoundingClientRect(); return { x: c.left - r.left + c.width * .5, y: c.top - r.top + c.height * .405, r: Math.max(26, c.width * .065) }; };
  const coin = () => {
    const n = truffe();
    for (let k = 0; k < 40; k++) {
      const x = 34 + Math.random() * (L() - 68), y = H() * .29 + Math.random() * (H() * .71 - 44);
      if (Math.hypot(x - n.x, y - n.y) > n.r + 46 && puces.every(p => Math.hypot(p.vx - x, p.vy - y) > 52)) return { x, y };
    }
    return { x: 40 + Math.random() * (L() - 80), y: H() * .85 };
  };
  const naitre = doree => {
    const e = document.createElement("div"), c = coin(), bord = Math.random() < .5 ? -50 : L() + 50;
    e.className = "pu-puce" + (doree ? " doree" : "");
    e.innerHTML = puceDessin(doree);
    couche.append(e);
    puces.push({ e, doree, x: bord, y: c.y - 60, dx: bord, dy: c.y - 60, vx: c.x, vy: c.y, saut: t, duree: .34, pause: .3 + Math.random() * .5, meurt: doree ? t + 2.1 : Infinity, tour: 0 });
  };
  const jaillir = (x, y, classe, html, ms) => {
    const e = document.createElement("div");
    e.className = classe; e.style.left = x + "px"; e.style.top = y + "px"; e.innerHTML = html;
    couche.append(e); setTimeout(() => e.remove(), ms);
  };
  const compter = n => { points += n; chiffre.textContent = points; chiffre.classList.remove("pu-saute"); void chiffre.offsetWidth; chiffre.classList.add("pu-saute"); };
  const mordre = n => {
    morsures++; compter(-3); gele = t + .8;
    chien.classList.add("mord"); arene.classList.add("pu-rouge");
    setTimeout(() => { chien.classList.remove("mord"); arene.classList.remove("pu-rouge"); }, 700);
    jaillir(n.x, n.y - 40, "pu-mot gros", "CROC ! <b>-3</b>", 900);
    [0, .16].forEach((q, k) => cri(k ? 480 : 620, 120, .2, .45, q, .9));
    vibrer([160, 40, 120]);
  };
  arene.addEventListener("pointerdown", e => {
    if (!enCours || t < gele) return;
    const r = arene.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const p = puces.map(q => ({ q, d: Math.hypot(q.x - x, q.y - y) })).sort((a, b) => a.d - b.d)[0];
    if (p && p.d < 46) {
      const q = p.q;
      puces.splice(puces.indexOf(q), 1); q.e.remove(); tues++;
      compter(q.doree ? 3 : 1);
      const tache = document.createElement("div");
      tache.className = "pu-tache"; tache.style.cssText = `left:${q.x}px;top:${q.y}px;--r:${hasard(360)}deg`; tache.innerHTML = puceTache(q.doree);
      couche.prepend(tache); setTimeout(() => tache.remove(), 2600);
      jaillir(Math.max(75, Math.min(L() - 75, q.x)), q.y - 30, "pu-mot", `${["SPLATCH", "PROUTCH", "SPROTCH", "PLOC", "CRATCH"][hasard(5)]} <b>+${q.doree ? 3 : 1}</b>`, 700);
      sonner(q.doree ? [900, 1300, 1700] : [260 + hasard(120), 90], q.doree ? .06 : .05, q.doree ? "triangle" : "square", .11);
      vibrer(18);
      return;
    }
    const n = truffe();
    if (Math.hypot(n.x - x, n.y - y) < n.r) return mordre(n);
    jaillir(x, y, "pu-rate", "", 350);
  });
  arene.addEventListener("contextmenu", e => e.preventDefault());
  arene.addEventListener("touchstart", e => e.preventDefault(), { passive: false });

  const conclure = () => {
    enCours = false;
    arene.classList.add("pu-fini");
    puces.forEach(p => p.e.classList.add("pu-nargue"));
    const nul = points < 9;
    chien.classList.add(nul ? "choque" : "rit");
    sonner([700, 700, 1050], .13, "square", .09);
    const bilan = document.createElement("section");
    bilan.className = "pu-intro pu-bilan";
    bilan.innerHTML = `<div class="carton"><p class="cible ${taille(i)}" ${teinte(i)}><span>${esc(nom(i))}</span><b>${pucesTexte(points)}</b></p><p class="texte">${tues} puce${tues > 1 ? "s" : ""} en bouillie${morsures ? `, ${morsures > 1 ? `${morsures} doigts` : "un doigt"} en moins` : ""}.</p></div>`;
    suite.before(bilan);
    suite.innerHTML = bouton("ok", rang + 1 < combien ? "Au suivant" : "Les résultats");
    pretA = performance.now() + 600;
    repondre = fin;
    Animaux.scene("puces", { scene: morsures > 1 ? "puces_croc" : nul ? "puces_nul" : "puces_bon", i, sec: true });
    devant("chien");
  };
  const lancer = () => {
    if (enCours || performance.now() < pretA) return;
    enCours = true;
    Animaux.taire();
    app.querySelector(".pu-intro").remove();
    suite.innerHTML = "";
    const duel = app.querySelector("[data-duel]");
    if (duel) duel.style.visibility = "hidden";
    score.classList.add("pu-vu");
    sonner([500, 900], .09, "square", .1);
    let avant = 0, gratte = 1.4;
    for (let k = 0; k < PUCES_VIVANTES; k++) naitre(false);
    chaqueImage(arene, s => {
      const pas = Math.min(.1, s - avant); avant = s; t += pas;
      jauge.style.transform = `scaleX(${Math.max(0, 1 - t / PUCES_DUREE)})`;
      score.classList.toggle("pu-vite", t > PUCES_DUREE - 2.5);
      if (t >= PUCES_DUREE) { conclure(); return false; }
      if (dorees.length && t >= dorees[0]) { dorees.shift(); naitre(true); cri(900, 1500, .12, .06); }
      if (puces.filter(p => !p.doree).length < PUCES_VIVANTES && Math.random() < pas * 9) naitre(false);
      // Il se gratte : tout le monde saute en même temps.
      if (t > gratte) {
        gratte = t + 1.7 + Math.random(); chien.classList.add("gratte"); setTimeout(() => chien.classList.remove("gratte"), 520);
        puces.forEach(p => { p.pause = Math.random() * .12; }); [0, .09, .18, .27].forEach(q => cri(190, 120, .07, .06, q, 2));
      }
      puces = puces.filter(p => { if (t < p.meurt) return true; p.e.classList.add("pu-fuit"); setTimeout(() => p.e.remove(), 300); return false; });
      puces.forEach(p => {
        const a = (t - p.saut) / p.duree;
        if (a >= 1) {
          p.x = p.vx; p.y = p.vy;
          if (t - p.saut > p.duree + p.pause) { p.dx = p.x; p.dy = p.y; const c = coin(); p.vx = c.x; p.vy = c.y; p.saut = t; p.duree = p.doree ? .24 : .3 + Math.random() * .12; p.pause = (p.doree ? .3 : .45) + Math.random() * .55; p.tour = hasard(50) - 25; }
        } else { p.x = p.dx + (p.vx - p.dx) * a; p.y = p.dy + (p.vy - p.dy) * a - Math.sin(a * Math.PI) * 60; }
        const sol = a >= 1, ecrase = sol ? 1 - .22 * Math.min(1, Math.max(0, 1 - (t - p.saut - p.duree) * 7)) + Math.sin(t * 9 + p.vx) * .03 : 1.12;
        p.e.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${(p.tour + (sol ? Math.sin(t * 5 + p.vy) * 9 : a * 30)).toFixed(1)}deg) scale(${(2 - ecrase).toFixed(3)},${ecrase.toFixed(3)})`;
      });
      return true;
    });
  };
  app.querySelector(".pu-go").addEventListener("click", lancer);
  await attente;
  return points;
}

/* ---------- Le bluff ---------- */

// Du plus nul au plus fort : les mélanges, puis les doubles, puis le 21.
const BLUFF = [31, 32, 41, 42, 43, 51, 52, 53, 54, 61, 62, 63, 64, 65, 11, 22, 33, 44, 55, 66, 21], BLUFF_MAX = BLUFF.length - 1;
const bluffPoints = { 1: [[50, 50]], 2: [[27, 27], [73, 73]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[27, 27], [73, 27], [27, 73], [73, 73]], 5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]], 6: [[28, 23], [72, 23], [28, 50], [72, 50], [28, 77], [72, 77]] };
const bluffDe = (n, r = 0) => `<svg class="bl-de" style="--r:${r}deg" viewBox="0 0 100 108" aria-hidden="true"><rect x="2" y="10" width="96" height="96" rx="20" fill="#A7123A"/><rect x="2" y="2" width="96" height="96" rx="20" fill="#FFF7EA"/><rect x="7" y="6" width="86" height="84" rx="17" fill="#fff"/>
  ${bluffPoints[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${n === 1 ? 15 : 10}" fill="${n === 1 ? "#E9194F" : "#1A1026"}"/><circle cx="${x - 3}" cy="${y - 3}" r="2.500" fill="#fff" opacity=".45"/>`).join("")}</svg>`;
const bluffDes = v => `<span class="bl-des">${bluffDe(Math.floor(v / 10), -9)}${bluffDe(v % 10, 8)}</span>`;
const BLUFF_GOBELET = `<svg class="bl-gobelet" viewBox="0 0 200 210" aria-hidden="true"><defs><linearGradient id="blCuir" x2="1"><stop stop-color="#3A0F16"/><stop offset=".28" stop-color="#A83A34"/><stop offset=".45" stop-color="#C9574A"/><stop offset=".75" stop-color="#7A1F26"/><stop offset="1" stop-color="#2C0910"/></linearGradient></defs>
  <path d="M46 16Q100 2 154 16L180 186Q100 214 20 186z" fill="url(#blCuir)" stroke="#1B060B" stroke-width="4"/><path d="M46 16Q100 30 154 16Q100 2 46 16z" fill="#D8705E"/><path d="M52 27Q100 40 148 27M24 172Q100 200 176 172" fill="none" stroke="#FFD28A" stroke-width="3" stroke-dasharray="8 6"/>
  <path d="M19 180Q100 208 181 180L183 194Q100 222 17 194z" fill="#E0A63C" stroke="#5E3A08" stroke-width="3"/>
  <g transform="translate(100 108)"><circle r="37" fill="#FFE9B8" stroke="#5E3A08" stroke-width="4"/><path d="M0 -25C4 -10 25 -5 21 10C18 19 7 17 4 11Q5 21 11 25H-11Q-5 21 -4 11C-7 17 -18 19 -21 10C-25 -5 -4 -10 0 -25z" fill="#1A1026"/></g>
  <path d="M60 44L46 160" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".18"/></svg>`;
const bluffTapis = des => `<div class="bl-tapis"><i class="bl-carte"></i><i class="bl-carte"></i><i class="bl-capsule"></i><div class="bl-sous">${des}</div>${BLUFF_GOBELET}</div>`;
// L'échelle : `min` est le rang de la dernière annonce, tout ce qui est dessous est grillé.
const bluffEchelle = min => `<div class="bl-echelle" role="group" aria-label="Les annonces, de la plus nulle à la plus forte">${BLUFF.map((v, k) => `<button data-k="${k}" class="${k === BLUFF_MAX ? "bl-roi" : k > 13 ? "bl-double" : ""} ${k === min ? "bl-derniere" : ""}" ${k <= min ? "disabled" : ""}>${v}</button>`).join("")}</div>`;

async function jouerBluff() {
  const total = etat.joueurs.length;
  for (;;) {
    let i = actif(), rang = -1, reel = -1, avant = -1; // reel : ce qu'il y a vraiment sous le gobelet, à ne montrer à personne d'autre
    for (;;) {
      ({ rang, reel } = await bluffLancer(i, rang, avant < 0));
      avant = i;
      i = (i + 1) % total;
      const v = await bluffCroire(i, avant, rang);
      if (v === "menteur") {
        const grille = reel < rang, perdant = grille ? avant : i, dose = rang === BLUFF_MAX ? 4 : 2;
        await bluffReveler(i, avant, rang, reel, grille);
        await boire([perdant], dose, grille ? "Menteur grillé" : "T'accuses à tort", { dit: { scene: "perdu", i: perdant } });
        break;
      }
      if (rang === BLUFF_MAX) { // rien au-dessus du 21 : on se couche et on recommence
        await boire([i], 1, "Tu te couches devant le 21", { dit: { scene: "perdu", i } });
        break;
      }
    }
    await finTour();
  }
}

// Secouer, mater en cachette, annoncer. Renvoie le rang annoncé et le vrai.
async function bluffLancer(i, min, premier) {
  const attente = ecran("bluff", page("bluff", cible(i, "", min < 0 ? "ouvre la partie" : `doit dire mieux que ${BLUFF[min]}`), `
    <p class="texte bl-mot">${premier ? "Mate tes dés en douce, annonce ce que tu veux. Grillé, tu bois." : "Nouveau lancer. Et tu montres rien à personne."}</p>
    ${bluffTapis("")}${bluffEchelle(min)}`, `<div class="actions" id="suite"><button class="bouton bl-secouer">Secoue le gobelet</button></div>`), { dit: { scene: "bluff", i, debut: premier, sec: !premier } }), fin = repondre;
  repondre = null;
  const carton = app.querySelector(".carton"), tapis = carton.querySelector(".bl-tapis"), sous = tapis.querySelector(".bl-sous"), mot = carton.querySelector(".bl-mot"), echelle = carton.querySelector(".bl-echelle"), suite = document.getElementById("suite");
  const a = 1 + hasard(6), b = 1 + hasard(6), valeur = Math.max(a, b) * 10 + Math.min(a, b), reel = BLUFF.indexOf(valeur);
  let choisi = -1, vu = false;
  carton.classList.add("bl-attend");
  const secouer = () => {
    if (performance.now() < pretA || tapis.classList.contains("secoue")) return;
    Animaux.taire();
    tapis.classList.add("secoue");
    suite.innerHTML = `<p class="note">Glin glin glin…</p>`;
    vibrer([30, 40, 30, 40, 30, 40, 30, 40, 60]);
    Array.from({ length: 11 }, (_, k) => k * .085).forEach(q => cri(1500 + hasard(900), 500, .035, .11, q, 1.6));
    dans(1000, () => {
      tapis.classList.remove("secoue"); tapis.classList.add("pose");
      cri(150, 45, .16, .5, 0, .8);
      vibrer(70);
      mot.innerHTML = "Planque l'écran et <b>garde le doigt sur le gobelet</b> pour mater.";
      suite.innerHTML = `<button class="bouton bl-dire" disabled>Mate d'abord tes dés</button>`;
      maintenir(tapis, () => {
        sous.innerHTML = bluffDes(valeur) + `<b>${valeur}</b>`;
        tapis.classList.add("leve");
        sonner([420, 620], .05, "sine", .05);
      }, () => {
        tapis.classList.remove("leve");
        setTimeout(() => { if (!tapis.classList.contains("leve")) sous.innerHTML = ""; }, 200);
        if (vu || !tapis.isConnected) return;
        vu = true;
        carton.classList.remove("bl-attend");
        mot.innerHTML = min < 0 ? "Choisis ton annonce. <b>Vrai ou pipeau</b>, c'est toi qui vois." : `Choisis plus haut que <b>${BLUFF[min]}</b>. Vrai ou pipeau.`;
        dire();
        Animaux.scene("bluff", { scene: "bluff_mate", i, sec: true });
      });
    });
  };
  const dire = () => {
    suite.innerHTML = choisi < 0 ? `<button class="bouton bl-dire" disabled>Touche un chiffre</button>` : bouton("dit", `J'annonce ${BLUFF[choisi]}`);
    if (choisi >= 0) repondre = fin;
  };
  echelle.addEventListener("click", e => {
    const c = e.target.closest("button");
    if (!c || c.disabled || !vu) return;
    choisi = Number(c.dataset.k);
    echelle.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === c)));
    sonner([400 + choisi * 35], .06, "triangle", .1);
    dire();
  });
  suite.querySelector(".bl-secouer").addEventListener("click", secouer);
  await attente;
  return { rang: choisi, reel };
}

// Le suivant prend le téléphone : il gobe, ou il accuse. Rien ici ne trahit les vrais dés.
function bluffCroire(i, x, rang) {
  const roi = rang === BLUFF_MAX;
  return ecran("bluff", page("bluff", cible(i, "", "prend le téléphone"), `
    <p class="texte">${`<b class="lui" ${teinte(x)}>${esc(nom(x))}</b>`} annonce</p>
    <div class="bl-annonce ${roi ? "bl-roi" : ""}">${bluffDes(BLUFF[rang])}<b>${BLUFF[rang]}</b></div>
    ${bluffEchelle(rang).replace(/<button /g, "<button disabled ")}
    <p class="aide">${roi ? "Le 21, y a rien au-dessus. Si tu l'accuses, ça se joue à 4 gorgées." : "Si tu gobes, tu relances et tu dois annoncer mieux. Si tu l'accuses, 2 gorgées pour celui qui a tort."}</p>`,
    bouton("menteur", "Menteur !") + bouton("croire", roi ? "J'y crois, je bois 1" : "J'y crois, je relance", "second")), { attente: 600, dit: { scene: roi ? "bluff_21" : "bluff_passe", i, x, sec: true } });
}

async function bluffReveler(i, x, rang, reel, grille) {
  const attente = ecran("bluff", page("bluff", cible(i, "", `traite ${esc(nom(x))} de menteur`), `
    <p class="texte bl-verdict">Annoncé : <b>${BLUFF[rang]}</b>. On soulève…</p>${bluffTapis("")}`, `<div class="actions" id="suite"></div>`), { dit: { scene: "bluff_suspense", i, trio: true, seul: true, sec: true } }), fin = repondre;
  repondre = null;
  const tapis = app.querySelector(".bl-tapis"), verdict = app.querySelector(".bl-verdict"), suite = document.getElementById("suite");
  tapis.classList.add("tremble");
  for (let k = 0; k < 12; k++) cri(90 + k * 4, 60, .07, .1 + k * .02, .2 + k * .15 - k * k * .004, 1.6);
  dans(2100, () => {
    Animaux.taire();
    tapis.classList.remove("tremble");
    tapis.querySelector(".bl-sous").innerHTML = bluffDes(BLUFF[reel]) + `<b>${BLUFF[reel]}</b>`;
    tapis.classList.add("ouvert", grille ? "bl-faux" : "bl-juste");
    verdict.innerHTML = grille ? `<strong>PIPEAU !</strong> ${esc(nom(x))} avait ${BLUFF[reel]}, pas ${BLUFF[rang]}.` : `<strong>C'ÉTAIT VRAI !</strong> ${reel > rang ? `${esc(nom(x))} avait même mieux.` : `${esc(nom(x))} disait la vérité.`}`;
    vibrer([200, 60, 300]);
    sonner(grille ? [420, 330, 240, 150] : [440, 660, 880, 1320], .12, grille ? "sawtooth" : "triangle", .13);
    Animaux.scene("bluff", { scene: grille ? "bluff_grille" : "bluff_vrai", i: grille ? x : i, trio: true, seul: true, sec: true, delai: 300 });
    dans(900, () => {
      suite.innerHTML = bouton("ok", `${esc(nom(grille ? x : i))} trinque`);
      repondre = fin;
    });
  });
  await attente;
}
