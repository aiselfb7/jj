"use strict";

// Les deux jeux du chat gris : Marche droit (contrôle d'alcoolémie) et le bonneteau.

Object.assign(REPLIQUES, {
  droit: [
    "gPolice nationale… {n}, sors du véhicule. Quel véhicule ?", "g{n}, tu suis la ligne. Moi j'en vois trois, prends celle du milieu.", "gContrôle ! Montre-moi tes papiers, {n}. Ou tes papouilles. J'ai oublié.",
    "cJ'peux renifler {n} ? Allez ! Juste l'entrejambe !", "cBrigade canine ! Fouille des poches ! Les biscuits, c'est confisqué !", "cTout droit {n} ! Comme quand j'vois un saucisson !",
    "rMarcher ? Pour quoi faire, {n} ? T'as un coussin là.", "rL'képi, il l'a trouvé dans une poubelle. L'flic était dedans.", "rPerso, j'marche plus depuis 2019."
  ],
  droit_bon: [
    "g!Il marche droit ! C'est suspect, ça ! Fouillez-lui le cul !", "gNickel, {n}. T'es sobre. Honte à toi.", "g{n}, circulez… Non, reviens. Reste un peu. J'suis seul, dans la police.",
    "c^Tout droit ! Bon humain ! Tiens, un nonosse !", "c!Il est pas tombé ! J'avais parié mes croquettes !", "c^{n} ! T'es droit comme ma teub !",
    "rBravo, {n}. Debout ET en avant. J'ai jamais su faire les deux.", "rSobre à cette heure-ci. C'est triste, une vie.", "rTout droit… moi ma ligne, elle zigzague et elle est jaune."
  ],
  droit_rate: [
    "g^{n}, c'est une ligne, pas un électrocardiogramme !", "g{n}, tu marches comme moi. On rentre ensemble ? J'habite… par là. Partout.", "g^Souffle pas dans le ballon, {n}, il va prendre feu !",
    "c^T'as zigzagué ! Comme moi quand j'ai la chiasse !", "c{n}, tu marches comme une boulette qui roule ! J'cours après !", "c^{n} marche comme un canard bourré !",
    "r{n}, t'as glissé ? Ouais. C'est moi, ça. Désolé. Nan.", "r^Même mon joint est plus droit que ça.", "rC'est ta mère qui t'a appris à marcher, ou ton bar ?"
  ],
  droit_tombe: [
    "g^Au fossé, {n} ! Comme mes trois permis !", "g!Homme à terre ! J'me couche dessus ! C'est du secourisme !", "g{n}, au trou. Y a de la place, j'y dors.",
    "c^T'es par terre ! Comme moi ! On se renifle ?", "c^{n} dans le caniveau ! C'est mon quartier !", "c!Bouge pas {n} ! J'te lèche la gueule !",
    "r^Il est mort ? J'prends sa weed.", "r{n} s'est couché. Enfin un qu'a tout compris.", "rReste couché. C'est là que t'es le meilleur."
  ],
  droit_verdict: [
    "gLes résultats du labo ! J'ai bu les échantillons.", "g{n}, j'dois te menotter. À moi. Pour toujours. C'est la loi.", "g^{n}, on t'retire le permis, le vélo et les lacets !",
    "c^{n} est l'plus bourré ! J'l'avais senti ! À l'haleine !", "cEn cage, {n} ! Y a une gamelle ! Attends, j'viens avec toi !", "c!{n} ! Même ton pipi prend feu !",
    "r{n}, si on t'allume, on chauffe tout l'immeuble.", "r{n}, j'ai soufflé dedans aussi. Ça a marqué « Bob Marley ».", "r^Si j'pisse dans l'ballon, {n}, on est positifs à tout."
  ],
  bonneteau: [
    "gApproche, {n}. Trois gobelets, une pinte, zéro arnaque. Ou une.", "g{n}, regarde mes pattes. Pas mes couilles, y en a plus.", "gRegarde bien, {n}. Pas les gobelets. Moi. Personne regarde jamais l'artiste.",
    "cJ'sais où elle est ! J'le dis ? J'le dis pas ! J'le dis ?", "cElle est là ! Ou là ! Cachez un nugget, j'le trouve direct !", "c{n} ! Renifle ! Moi j'fais toujours comme ça !",
    "r{n}, il a volé sa propre mère avec ce jeu.", "rSuis bien la pinte. Enfin… moi j'ai décroché.", "rTrois pintes, {n}. Moi j'en vois neuf. Et une qui m'parle."
  ],
  bonneteau_faux: [
    "gAttends, j'recommence. J'ai deux pattes gauches. Et deux arrière.", "g!Oh merde, c'est par où, la gauche ?", "g^Attends, j'ai perdu l'fil. Et la pinte. On joue à quoi ?",
    "c!Il l'a bougée ! Ah non ! Ah si !", "cJ'suis perdu ! Ça sent les frites dehors, j'peux pas suivre !", "c^Encore ! Fais tourner ! Encore !",
    "rIl improvise. Ça va être beau.", "rIl s'est perdu tout seul. Moi j'dors, prévenez-moi.", "rC'est long. J'ai le temps de mourir."
  ],
  bonneteau_bon: [
    "g!Quoi ? Rends-moi ça, enfoiré, c'était la mienne !", "gT'as trouvé, {n}… Double, ou un câlin. Moi j'prendrais l'câlin.", "g{n}, t'as triché. Moi aussi, mais moins bien.",
    "c^Oui ! La pinte ! Bravo {n} ! Maintenant trouve les cacahuètes !", "c^{n} l'a trouvée ! Donne-lui un sucre !", "c!C'est de la magie ! {n} est un sorcier !",
    "rPas mal, {n}. Pour une fois que tu trouves un trou.", "rT'as suivi tout ça, {n} ? Avec les yeux ? Quelle santé.", "rDes yeux de lynx, un cerveau d'huître."
  ],
  bonneteau_rate: [
    "g^Raté, {n} ! T'avais les yeux sur mon cul, avoue ! Merci !", "g^Y a rien là-dessous, {n} ! Comme dans ton froc !", "g{n}, t'es mon client préféré. Un pigeon, un vrai.",
    "c^Raté ! Même moi j'le savais ! J'crois !", "c!Mais elle était là ! LÀ ! T'es con ou quoi ?", "c^{n} trouverait pas un lardon dans une quiche !",
    "r^{n}, t'as pas trouvé le clito non plus.", "rRaté, {n}. Et celle qu't'as soulevée, j'avais pissé dedans.", "rIl était évident, celui-là. J'dormais, j'l'ai vu."
  ]
});

/* ---------- Les couvre-chefs du chat gris : posés sur sa tête, visibles seulement dans ses jeux ---------- */

document.querySelector(".clients .gris .regard").insertAdjacentHTML("beforeend", `
  <svg class="gris-coiffe gris-kepi" viewBox="0 0 120 70" aria-hidden="true">
    <path d="M22 44L26 16Q60 2 94 16L98 44Q60 32 22 44z" fill="#1E2E6E" stroke="#0A1030" stroke-width="3" stroke-linejoin="round"/>
    <path d="M26 16Q60 2 94 16Q60 27 26 16z" fill="#33479C"/><path d="M22 44Q60 31 98 44L97 34Q60 21 23 34z" fill="#E9EDF7"/>
    <path d="M18 45Q60 30 102 45Q100 62 60 58Q20 62 18 45z" fill="#0B0D1C" stroke="#05060E" stroke-width="2"/><path d="M28 47Q60 37 90 46" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    <circle cx="60" cy="19" r="7" fill="#FFD23F" stroke="#9A6A08" stroke-width="2"/><path d="M60 14.500l1.500 3 3.200.4-2.400 2.200.7 3.200-3-1.700-3 1.700.7-3.200-2.400-2.200 3.200-.4z" fill="#9A6A08"/></svg>
  <svg class="gris-coiffe gris-melon" viewBox="0 0 120 70" aria-hidden="true">
    <path d="M28 50Q24 6 60 6T92 50z" fill="#2B2036" stroke="#0E0914" stroke-width="3"/><path d="M27 49L29 36Q60 28 91 36L93 49Q60 40 27 49z" fill="#E8344E"/>
    <path d="M8 46Q60 30 112 46Q116 58 100 57Q60 45 20 57Q4 58 8 46z" fill="#3A2C49" stroke="#0E0914" stroke-width="3" stroke-linejoin="round"/>
    <path d="M40 27Q43 13 56 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".3"/><rect x="74" y="17" width="15" height="21" rx="2" fill="#fff" stroke="#0E0914" stroke-width="1.500" transform="rotate(14 81 27)"/><path d="M82 23l4 6-5 5-4-6z" fill="#E8344E"/></svg>`);

/* ---------- Marche droit ---------- */

// La route : on part du bas (y=236), on arrive en haut (y=30). Unités du dessin : 300 x 270.
const DROIT = { bas: 236, haut: 30, bord: 36, duree: 14 };
const droitTaux = t => t.toFixed(2).replace(".", ",") + " g/L";
const droitBu = i => (etat.bu || {})[nom(i)] || 0;

async function jouerDroit() {
  for (;;) {
    const total = etat.joueurs.length, tous = Array.from({ length: total }, (_, k) => (actif() + k) % total);
    // À plus de six, la patrouille n'en arrête que cinq : celui dont c'est le tour, et quatre au pif.
    const suspects = total > 6 ? [tous[0], ...melanger(tous.slice(1)).slice(0, 4)] : tous, taux = {}, chutes = {};
    if (total > 6) await ecran("droit", page("droit", "Contrôle de police", `<h2 class="moyen">Vous cinq, descendez du tabouret</h2><ul class="droit-suspects">${suspects.map(i => `<li ${teinte(i)}>${esc(nom(i))}</li>`).join("")}</ul><p class="texte">Le plus bourré reboit. Les autres, foutez-vous de leur gueule.</p>`, bouton("ok", "Oui, monsieur l'agent")), { dit: { scene: "droit", i: suspects[0], debut: true } });
    for (const [k, i] of suspects.entries()) { const r = await droitMarcher(i, k === 0 && total <= 6, k === suspects.length - 1); taux[i] = r.taux; chutes[i] = r.chute; }
    const ordre = [...suspects].sort((x, y) => taux[x] - taux[y]), meilleur = ordre[0], pire = taux[ordre[ordre.length - 1]];
    const perdants = ordre.filter(i => taux[i] === pire), nuls = taux[meilleur] === pire, i = perdants[0];
    await ecran("droit", page("droit", "", `<h2 class="moyen">Résultat des prises de sang</h2><ol class="classement droit-labo">${ordre.map(j => `<li ${teinte(j)}><span>${esc(nom(j))}</span><i style="--plein:${Math.min(100, taux[j] / 5 * 100).toFixed()}%"></i><b>${droitTaux(taux[j])}</b></li>`).join("")}</ol>`, bouton("ok", "Au trou")),
      { dit: { scene: "droit_verdict", i, trio: true } });
    await boire(perdants, chutes[i] ? 3 : 2, "Soigner le mal par le mal", { dit: { scene: "perdu", i } });
    if (!nuls && suspects.length > 2) await offrir(meilleur, 2, "droit"); // à deux, le perdant a déjà bu
    await finTour();
  }
}

// Le petit bonhomme qui titube, aux couleurs du joueur. Ses pieds sont en (0, 0).
const DROIT_BONHOMME = `<g class="droit-gus"><ellipse cx="0" cy="1" rx="11" ry="3.500" fill="#0007"/><g class="droit-corps">
  <path class="droit-jambe" d="M-3 -12L-5 0" stroke="#1B2140" stroke-width="5" stroke-linecap="round"/><path class="droit-jambe autre" d="M3 -12L5 0" stroke="#1B2140" stroke-width="5" stroke-linecap="round"/>
  <path d="M-8 -26Q0 -32 8 -26L7 -11Q0 -8 -7 -11z" fill="var(--qui)" stroke="#12061A" stroke-width="1.500"/>
  <path d="M-7 -24L-15 -17" stroke="var(--qui)" stroke-width="4.500" stroke-linecap="round"/><g class="droit-bras"><path d="M7 -24L14 -32" stroke="var(--qui)" stroke-width="4.500" stroke-linecap="round"/><path d="M12 -34h5v-7l-1 -5h-3l-1 5z" fill="#3DDC78" stroke="#0B3A1C" stroke-width="1"/></g>
  <circle cx="0" cy="-37" r="8.500" fill="#FFD5B0" stroke="#12061A" stroke-width="1.500"/><path d="M-8 -39Q-6 -48 1 -47Q9 -46 8 -38Q0 -43 -8 -39z" fill="#5A3320"/><circle cx="-3" cy="-37" r="1.400" fill="#12061A"/><path d="M2 -38l3 2M5 -38l-3 2" stroke="#12061A" stroke-width="1.200"/><circle cx="0" cy="-34" r="2.200" fill="#FF5F6E"/><path d="M-3 -31.500q3 1.800 6 -.4" fill="none" stroke="#12061A" stroke-width="1.200" stroke-linecap="round"/></g></g>`;

const DROIT_ROUTE = `<svg class="droit-route" viewBox="0 0 300 270" aria-hidden="true"><defs>
    <linearGradient id="droitBitume" x2="0" y2="1"><stop stop-color="#211E1B"/><stop offset="1" stop-color="#3B3732"/></linearGradient></defs>
  <rect width="300" height="270" fill="url(#droitBitume)"/>
  ${Array.from({ length: 46 }, (_, k) => `<circle cx="${(k * 67) % 300}" cy="${(k * 41) % 270}" r="${.7 + k % 3 * .5}" fill="#fff" opacity="${(.05 + k % 4 * .025).toFixed(3)}"/>`).join("")}
  <path d="M10 0V270M290 0V270" stroke="#FFD23F" stroke-width="4" opacity=".75"/>
  <path class="droit-marge" fill="none" stroke="#ffffff12" stroke-width="${DROIT.bord * 2}" stroke-linecap="butt"/>
  <path class="droit-ligne" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
  <g class="droit-arrivee">${Array.from({ length: 20 }, (_, k) => `<rect x="${k % 10 * 30}" y="${k < 10 ? 10 : 18}" width="30" height="8" fill="${(k + (k < 10 ? 0 : 1)) % 2 ? "#fff" : "#12061A"}"/>`).join("")}</g>
  ${[[24, 74], [276, 130], [24, 196]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse cy="1" rx="11" ry="3" fill="#0006"/><path d="M-8 0L-2.500 -20H2.500L8 0z" fill="#FF6A1F"/><path d="M-6 -7L-4.300 -13H4.300L6 -7z" fill="#fff"/></g>`).join("")}
  <polyline class="droit-trace" fill="none" stroke="var(--qui)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <g class="droit-pouce"><circle r="17" fill="none" stroke="#fff" stroke-width="3"/><circle r="8" fill="#fff"/></g>
  ${DROIT_BONHOMME}</svg>`;

// Renvoie { taux, chute }. Le bonhomme suit le doigt avec un temps de retard, et reste au-dessus : on voit ce qu'on fait.
async function droitMarcher(i, premier, dernier) {
  const bu = Math.min(14, droitBu(i));
  const a = 34 + Math.random() * 14, f = (.95 + Math.random() * .5) * 6.283, p = Math.random() * 6.283, b = 10 + Math.random() * 8, g = (2 + Math.random()) * 6.283;
  const tangue = 5 + bu * 1.700, rythme = 1.100 + bu * .06, sens = Math.random() < .5 ? 1 : -1;
  // Où est la ligne à cette hauteur, à cet instant. Elle part toujours du milieu.
  const ligneX = (y, t) => {
    const u = (DROIT.bas - y) / (DROIT.bas - DROIT.haut), v = Math.max(0, Math.min(1, u / .28)), doux = v * v * (3 - 2 * v);
    return 150 + sens * doux * (a * Math.sin(f * u + p) + b * Math.sin(g * u) + tangue * Math.sin(t * rythme + u * 4.500));
  };
  const attente = ecran("droit", page("droit", cible(i, "", bu > 7 ? "marche droit, si tu peux" : "marche droit"), `
    <p class="texte droit-ethylo"><span>Pose ton doigt sur le rond et suis la ligne jusqu'en haut. Lâche pas.</span></p>
    <div class="droit-piste" ${teinte(i)}><i class="droit-gyro"></i><i class="droit-gyro droite"></i>${DROIT_ROUTE}</div>`,
    `<div class="actions" id="suite"></div>`), { dit: { scene: "droit", i, debut: premier, sec: !premier } }), fin = repondre;
  repondre = null;
  devant("gris");
  const piste = app.querySelector(".droit-piste"), svg = piste.querySelector("svg"), texte = app.querySelector(".droit-ethylo"), suite = document.getElementById("suite");
  const ligne = svg.querySelector(".droit-ligne"), marge = svg.querySelector(".droit-marge"), trace = svg.querySelector(".droit-trace"), gus = svg.querySelector(".droit-gus"), pouce = svg.querySelector(".droit-pouce");
  let x = 150, y = DROIT.bas, tx = x, ty = y, penche = 0, marche = false, fini = false, temps = 0, somme = 0, vus = 0, doigt = null, ox = 0, oy = 0, pas = 0, r = { taux: 0, chute: false };
  const points = [];
  const tracer = () => {
    let d = "";
    for (let h = DROIT.bas + 4; h >= DROIT.haut - 6; h -= 6) d += `${d ? "L" : "M"}${ligneX(h, temps).toFixed(1)} ${h}`;
    ligne.setAttribute("d", d); marge.setAttribute("d", d);
    gus.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${penche.toFixed(1)})`);
  };
  pouce.setAttribute("transform", "translate(150 248)");
  tracer();
  const lire = e => { const c = svg.getBoundingClientRect(); return [(e.clientX - c.left) * 300 / c.width, (e.clientY - c.top) * 270 / c.height]; };

  const conclure = () => {
    if (!piste.isConnected) return;
    const n = r.taux, bon = !r.chute && n < 1;
    texte.classList.add("lit");
    // L'éthylotest grimpe jusqu'au taux.
    chaqueImage(piste, t => {
      const q = Math.min(1, t / .8);
      texte.innerHTML = `<b>${droitTaux(n * (1 - Math.pow(1 - q, 3)))}</b>`;
      if (q < 1) return true;
      sonner(bon ? [880, 1175] : [330, 220], .1, "square", .05);
      texte.innerHTML = `<b>${droitTaux(n)}</b><span>${r.motif}</span>`;
      suite.innerHTML = bouton("ok", dernier ? "Au labo" : "Au suivant");
      pretA = performance.now() + 400;
      repondre = fin;
      Animaux.scene("droit", { scene: r.chute ? "droit_tombe" : bon ? "droit_bon" : "droit_rate", i, sec: true });
      devant("gris");
      return false;
    });
  };
  const arreter = (chute, motif) => {
    if (fini) return;
    fini = true; marche = false;
    piste.classList.remove("marche");
    const ecart = vus ? somme / vus : 0, reste = (y - DROIT.haut) / (DROIT.bas - DROIT.haut);
    // Tomber, c'est toujours pire qu'arriver au bout en zigzag.
    r = chute ? { taux: Math.round((3 + reste * 2) * 100) / 100, chute: true, motif } : { taux: Math.round((.05 + Math.min(2.900, Math.pow(ecart / 4.500, 1.250) * .6)) * 100) / 100, chute: false };
    if (!chute) r.motif = r.taux < .5 ? "Sobre. T'es malade ou enceinte ?" : r.taux < 1 ? "Ça passe. Rends quand même les clés." : r.taux < 1.700 ? "T'as pris toute la route, gros." : "T'as inventé un nouveau virage.";
    if (chute) {
      piste.classList.add("tombe");
      gus.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      vibrer([140, 50, 200]); sonner([420, 300, 190, 90], .1, "sawtooth", .12);
      Animaux.visage?.("gris", "choque");
    } else { piste.classList.add("arrive"); sonner([523, 659, 784], .09, "square", .07); }
    dans(chute ? 800 : 450, conclure);
  };

  piste.addEventListener("pointerdown", e => {
    if (doigt !== null || fini || performance.now() < pretA) return;
    doigt = e.pointerId;
    const [px, py] = lire(e);
    ox = x - px; oy = y - py; // on ne saute pas sous le doigt : on part d'où on est
  });
  piste.addEventListener("pointermove", e => {
    if (e.pointerId !== doigt || !marche) return;
    const [px, py] = lire(e);
    tx = px + ox; ty = Math.min(DROIT.bas, py + oy);
    pouce.setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)})`);
  });
  maintenir(piste, () => {
    if (fini) return;
    marche = true;
    Animaux.taire(); devant("gris");
    piste.classList.add("marche");
    texte.innerHTML = "<span>Avance ! Et reste dessus.</span>";
    let avant = 0;
    chaqueImage(piste, t => {
      if (!marche) return false;
      const dt = Math.min(.05, t - avant); avant = t; temps = t;
      const k = 1 - Math.exp(-dt * 11), vx = (tx - x) * k, vy = Math.max(-105 * dt, Math.min(60 * dt, (ty - y) * k));
      x = Math.max(6, Math.min(294, x + vx)); y = Math.min(DROIT.bas, y + vy);
      const ecart = Math.abs(x - ligneX(y, t));
      if (y < DROIT.bas - 4) { somme += ecart * Math.abs(vy); vus += Math.abs(vy); }
      penche += (Math.max(-28, Math.min(28, vx / Math.max(dt, .001) * .12 + Math.sin(t * 6) * (3 + bu * .5))) - penche) * .2;
      if (!points.length || Math.hypot(points[points.length - 1][0] - x, points[points.length - 1][1] - y) > 3) { points.push([x, y]); trace.setAttribute("points", points.map(q => q.map(n => n.toFixed(1)).join(",")).join(" ")); }
      if ((pas += Math.abs(vy)) > 15) { pas = 0; sonner([150 + hasard(40)], .03, "square", .03); }
      piste.classList.toggle("danger", ecart > DROIT.bord * .6);
      tracer();
      if (ecart > DROIT.bord) { arreter(true, "Dans le fossé. La ligne, elle était là, hein."); return false; }
      if (y <= DROIT.haut + 1) { arreter(false); return false; }
      if (t > DROIT.duree) { arreter(true, "Trop lent. Tu t'es endormi debout."); return false; }
      return true;
    });
  }, () => {
    doigt = null;
    if (!marche || !piste.isConnected) return;
    // Un doigt posé puis levé sans avoir avancé ne compte pas.
    if (y > DROIT.bas - 8) { marche = false; x = tx = 150; y = ty = DROIT.bas; penche = 0; somme = vus = 0; points.length = 0; trace.setAttribute("points", ""); piste.classList.remove("marche", "danger"); pouce.setAttribute("transform", "translate(150 248)"); tracer(); return; }
    arreter(true, "T'as lâché. Délit de fuite.");
  });
  await attente;
  return r;
}

/* ---------- Le bonneteau ---------- */

const BONN_MISES = [1, 2, 4, 6], BONN_TOURS = [4, 6, 8, 11], BONN_VITESSES = [.560, .430, .330, .260];

const BONN_GOBELET = `<svg viewBox="0 0 100 120" aria-hidden="true"><defs><linearGradient id="bonnRouge" x2="1"><stop stop-color="#8E0F20"/><stop offset=".3" stop-color="#F2394F"/><stop offset=".5" stop-color="#FF6A78"/><stop offset=".75" stop-color="#D01F36"/><stop offset="1" stop-color="#7A0A1A"/></linearGradient></defs>
  <path d="M24 10Q50 3 76 10L92 108Q50 122 8 108z" fill="url(#bonnRouge)"/><path d="M24 10Q50 3 76 10Q50 18 24 10z" fill="#FF97A0"/><path d="M20 36Q50 46 80 36M17 54Q50 65 83 54" fill="none" stroke="#6E0817" stroke-width="2.500" opacity=".6"/>
  <path d="M8 105Q50 119 92 105L94 112Q50 127 6 112z" fill="#FFE9EC"/><path d="M31 20L22 96" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/></svg>`;
const BONN_PINTE = `<svg viewBox="0 0 80 86" aria-hidden="true"><path d="M58 30h10q8 0 8 10v14q0 10 -10 10h-8" fill="none" stroke="#F4F8FF" stroke-width="7"/><path d="M12 20H60L57 80Q36 86 15 80z" fill="#FFB81C"/><path d="M17 26L20 76" stroke="#FFE28A" stroke-width="5" stroke-linecap="round"/><path d="M34 36v36M46 36v36" stroke="#D98308" stroke-width="3" opacity=".6"/>
  <path d="M8 24Q4 10 18 11Q24 1 36 6Q48 0 54 10Q68 10 64 24Q58 32 50 26Q46 38 38 27Q28 33 22 26Q12 32 8 24z" fill="#FFF6E2"/><path d="M12 24L15 80Q36 86 57 80L60 24" fill="none" stroke="#fff" stroke-width="3.500" opacity=".8"/></svg>`;
const BONN_PATTE = `<svg viewBox="0 0 80 110" aria-hidden="true"><path d="M22 -10L18 66Q10 96 40 100Q70 96 62 66L58 -10z" fill="#6E7182"/><path d="M30 -10L27 60" stroke="#8E92A6" stroke-width="7" stroke-linecap="round"/><path d="M14 72Q8 102 40 105Q72 102 66 72Q54 58 40 60Q26 58 14 72z" fill="#F3F1F6"/><path d="M29 84v18M40 86v18M51 84v18" stroke="#B9B6C6" stroke-width="3" stroke-linecap="round"/></svg>`;

async function jouerBonneteau() {
  for (;;) {
    const i = actif();
    let niveau = 0, v = "";
    do { v = await bonnManche(i, niveau); } while (v === "doubler" && ++niveau < BONN_MISES.length);
    const mise = BONN_MISES[Math.min(niveau, BONN_MISES.length - 1)];
    if (v === "perdu") await boire([i], mise, "Pigeon plumé", { dit: { scene: "perdu", i } });
    else await offrir(i, mise, "bonneteau");
    await finTour();
  }
}

// Une manche. Renvoie "perdu", "encaisser" ou "doubler".
async function bonnManche(i, niveau) {
  const mise = BONN_MISES[niveau], suivante = BONN_MISES[niveau + 1];
  const attente = ecran("bonneteau", page("bonneteau", cible(i, "", `joue ${gorgees(mise)}`), `
    <p class="texte bonn-texte">${niveau ? "Même pinte, mêmes gobelets, mais il s'énerve." : "La pinte est sous un gobelet. Quitte-la pas des yeux."}</p>
    <div class="bonn-table"><div class="bonn-pinte">${BONN_PINTE}</div>${[0, 1, 2].map(k => `<button class="bonn-gobelet" data-k="${k}" aria-label="Gobelet ${k + 1}" disabled><span>${BONN_GOBELET}</span></button>`).join("")}<i class="bonn-patte">${BONN_PATTE}</i><i class="bonn-patte autre">${BONN_PATTE}</i></div>`,
    `<div class="actions" id="suite"><button class="bouton bonn-go">Vas-y, mélange</button></div>`), { dit: { scene: niveau ? "bonneteau_faux" : "bonneteau", i, debut: !niveau, sec: niveau > 0 } }), fin = repondre;
  repondre = null;
  devant("gris");
  const table = app.querySelector(".bonn-table"), pinte = table.querySelector(".bonn-pinte"), gob = [...table.querySelectorAll(".bonn-gobelet")], pattes = [...table.querySelectorAll(".bonn-patte")];
  const texte = app.querySelector(".bonn-texte"), suite = document.getElementById("suite");
  const bon = hasard(3), places = [0, 1, 2]; // places[k] : où se trouve le gobelet k. La pinte ne quitte jamais le gobelet `bon`.
  let choisi = false;
  const poser = (k, x, y = 0, e = 1) => {
    gob[k].style.transform = `translate(${x * 100}%, ${y}rem) scale(${e})`;
    gob[k].style.zIndex = y > .05 ? 4 : y < -.05 ? 1 : 2;
    if (k === bon) { pinte.style.transform = `translate(${x * 100}%, ${y}rem) scale(${e})`; pinte.style.zIndex = y < -.05 ? 0 : 1; }
  };
  const ranger = () => places.forEach((p, k) => poser(k, p));
  ranger();
  gob[bon].classList.add("leve");

  const pause = ms => new Promise(ok => { dans(ms, ok); });
  // Fait glisser les gobelets : trajets = [{ k, de, a, y }], y = hauteur de l'arc (devant ou derrière).
  const glisser = (trajets, duree, retour = false) => new Promise(ok => {
    trajets.slice(0, 2).forEach((t, n) => pattes[n].classList.add("vue"));
    chaqueImage(table, t => {
      const q = Math.min(1, t / duree), s = q * q * (3 - 2 * q), av = retour ? Math.sin(q * Math.PI) * .42 : s;
      trajets.forEach((o, n) => {
        const x = o.de + (o.a - o.de) * av, h = Math.sin((retour ? av : q) * Math.PI) * o.y;
        poser(o.k, x, h, 1 + h * .055);
        if (n < 2) { pattes[n].style.transform = `translate(${x * 100}%, ${h}rem)`; pattes[n].style.zIndex = h > 0 ? 5 : 2; }
      });
      if (q < 1) return true;
      ok();
      return false;
    });
  });
  const enPlace = p => places.indexOf(p);

  const melangerGobelets = async () => {
    suite.innerHTML = `<p class="note">Mise : ${gorgees(mise)}</p>`;
    const duel = app.querySelector("[data-duel]"); if (duel) duel.style.visibility = "hidden";
    Animaux.taire(); devant("gris");
    texte.textContent = "Bouge pas les yeux.";
    gob[bon].classList.remove("leve");
    pinte.classList.add("cachee");
    sonner([190, 120], .05, "square", .1);
    await pause(420);
    const duree = BONN_VITESSES[niveau];
    // Faux départ : il se goure de patte et recommence. La pinte, elle, n'a pas bougé.
    if (Math.random() < .35) {
      const [p, q] = melanger([0, 1, 2]);
      await glisser([{ k: enPlace(p), de: p, a: q, y: 1.600 }, { k: enPlace(q), de: q, a: p, y: -1.200 }], .7, true);
      ranger(); pattes.forEach(b => b.classList.remove("vue"));
      commenter("bonneteau", "gris", { scene: "bonneteau_faux", i, sec: true, delai: 30 });
      texte.textContent = "Faux départ. Il est bourré, ce con.";
      await pause(1500);
      texte.textContent = "Cette fois c'est la bonne.";
    }
    const tours = BONN_TOURS[niveau], rot = 1 + hasard(tours - 1);
    let derniere = "";
    for (let n = 0; n < tours; n++) {
      if (niveau >= 2 && Math.random() < .28) {
        // Les trois tournent d'un cran.
        const s = Math.random() < .5 ? 1 : 2, t = [0, 1, 2].map(k => ({ k, de: places[k], a: (places[k] + s) % 3 })).map(o => ({ ...o, y: Math.abs(o.a - o.de) === 2 ? 1.700 : -1.100 }));
        t.sort((x, y) => y.y - x.y);
        await glisser(t, duree * 1.250);
        t.forEach(o => { places[o.k] = o.a; });
        derniere = "";
      } else {
        let p, q;
        do { [p, q] = melanger([0, 1, 2]); } while ([p, q].sort().join() === derniere && Math.random() < .8);
        derniere = [p, q].sort().join();
        const kp = enPlace(p), kq = enPlace(q);
        await glisser([{ k: kp, de: p, a: q, y: 1.700 }, { k: kq, de: q, a: p, y: -1.300 }], duree);
        places[kp] = q; places[kq] = p;
      }
      ranger();
      sonner([260 + hasard(80)], .025, "square", .05);
      if (n === rot && Math.random() < .55) {
        // Un gobelet rote, n'importe lequel : ça ne veut rien dire du tout.
        const k = hasard(3), b = document.createElement("b");
        b.className = "bonn-rot"; b.textContent = "Pardon."; gob[k].append(b); gob[k].classList.add("rote");
        bruiter("rot", { volume: .8 }, () => cri(120, 70, .45, .22, 0, 1.100));
        await pause(620);
        b.remove(); gob[k].classList.remove("rote");
      }
    }
    pattes.forEach(b => b.classList.remove("vue"));
    texte.innerHTML = "<b>Elle est où, la pinte ?</b>";
    suite.innerHTML = `<p class="note">Touche un gobelet.</p>`;
    table.classList.add("choix-libre");
    gob.forEach(b => { b.disabled = false; });
  };

  const reveler = async k => {
    choisi = true;
    table.classList.remove("choix-libre");
    gob.forEach(b => { b.disabled = true; });
    gob[k].classList.add("elu");
    suite.innerHTML = "";
    texte.textContent = "Alors…";
    sonner([110, 110, 110, 110, 110, 110], .09, "square", .06); // roulement de tambour
    await pause(750);
    pinte.classList.remove("cachee");
    gob[k].classList.add("leve");
    const gagne = k === bon;
    if (!gagne) {
      gob[k].insertAdjacentHTML("beforeend", `<i class="bonn-vide">Que dalle</i>`);
      sonner([300, 220, 140], .13, "sawtooth", .1); vibrer([120, 60, 180]);
      await pause(700);
      gob[bon].classList.add("leve");
      texte.innerHTML = "<b>Raté.</b> Elle était là, sous ton gros pif.";
      suite.innerHTML = bouton("perdu", `Fait chier, je bois ${mise}`);
    } else {
      table.classList.add("gagne");
      sonner([523, 659, 784, 1047], .08, "triangle", .14);
      texte.innerHTML = suivante ? "<b>Trouvé !</b> Tu prends et tu te casses, ou t'as des couilles ?" : "<b>Trouvé !</b> T'as plumé le chat. Respect.";
      suite.innerHTML = (suivante ? bouton("doubler", `Je remets ça pour ${suivante}`) : "") + bouton("encaisser", `J'encaisse : ${gorgees(mise)} à offrir`, suivante ? "second" : "");
    }
    pretA = performance.now() + 400;
    repondre = fin;
    commenter("bonneteau", "gris", { scene: gagne ? "bonneteau_bon" : "bonneteau_rate", i, sec: true });
    if (gagne) Animaux.visage?.("gris", "choque"); else Animaux.geste?.("gris", "moque");
  };

  suite.querySelector(".bonn-go").addEventListener("click", e => {
    if (performance.now() < pretA) return;
    e.currentTarget.disabled = true;
    melangerGobelets();
  });
  gob.forEach((b, k) => b.addEventListener("click", () => { if (!choisi && !b.disabled) reveler(k); }));
  return attente;
}
