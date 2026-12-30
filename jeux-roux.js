"use strict";

// Les deux jeux du rouquin : la boule de poils et la chorale.

Object.assign(REPLIQUES, {
  boule: [
    "g{n}, vas-y mollo. J'ai dormi à côté, il a bouffé un tapis.", "gAppuie, {n}. Lui, on lui masse le bide. Moi, j'demande depuis 2016.", "g^Si ça part, planque ton verre d'abord. Ta gueule après.",
    "c{n} ! Appuie ! Si ça sort, j'le mange !", "cÇa sent la gerbe ! J'adore ! Vas-y {n} !", "c^Appuie fort ! Comme sur l'tube de mayo ! Jusqu'au bout !",
    "r{n}… touche pas. J'me retiens depuis mardi.", "rJ'ai une boule grosse comme ta connerie, {n}.", "rDoucement… j'ai léché le chien. Faut qu'ça ressorte."
  ],
  boule_appui: [
    "g!Il a changé de couleur, là ! J'suis pas si bourré !", "gEncore un, {n}. Il a d'la chance, ce con. Moi, personne m'appuie dessus.", "g^C'est le bruit de mon ex au réveil, ça.",
    "c!Ça bouge dedans ! Y a un truc qui bouge !", "c{n}, encore ! J'ai la gueule ouverte !", "c^Il a pété ! C'est pas moi, pour une fois !",
    "rHoulà… j'ai le goût d'hier dans la bouche.", "rAppuie pas trop bas, {n}. J'ai la vessie pleine aussi.", "rÇa monte… ça redescend… comme ta bite, {n}."
  ],
  boule_fausse: [
    "g!Fausse alerte ! J'ai failli lâcher ma bière !", "g^T'as eu peur, {n} ! Viens dans mes pattes ! Moi j'gerbe en douceur !", "gUn rot. J'suis déçu. J'avais mis un imper.",
    "c!Oh nan ! J'avais faim, moi !", "c^{n} a fait pipi ! J'le sens ! J'le sens !", "cRecommence ! Il en a plein ! J'ai déjà mis la serviette !",
    "rBurp. Pardon. C'était l'apéro.", "r^Rien par en haut, {n}. Par en bas, par contre, j'ai pissé.", "rFaux départ. J'ai l'habitude, demande à ma chatte."
  ],
  boule_gerbe: [
    "g^EN PLEINE FACE ! {n}, ferme la bouche la prochaine fois !", "g!Oh la vache, y a un mégot dedans ! Et mes clés !", "g{n}, bouge pas, j'te nettoie à la langue. Hmm. Y a du thon.",
    "c^C'est à qui ? C'est à moi ! J'lèche {n} !", "c!C'est chaud ! C'est poilu ! C'est magnifique !", "c{n}, bouge pas. T'en as dans les narines. Slurp.",
    "rAh… ça va mieux. Merci {n}. Garde-la, c'est cadeau.", "r^Ça m'a vidé. Bonne nuit, {n}. T'en as sur l'menton.", "rT'as avalé, {n} ? T'as avalé. J'le savais."
  ],
  chorale: [
    "g{n}, chante avec moi ! MIAOUUU ! À toi. C'était un do. Ou un lundi.", "gÉcoute bien, {n}. Moi j'entends double, démerde-toi.", "g^La chorale des poivrots, avec {n} en soliste !",
    "cMoi j'fais WOUAF ! C'est l'meilleur ! Mets-moi !", "c{n}, WOUAF ! T'as retenu ? WOUAF !", "c^{n} va s'planter ! J'parie un cordon bleu ! Deux ! J'en ai pas !",
    "r{n}, moi c'est KOF. J'peux pas faire mieux.", "rRéveille-moi quand {n} aura foiré.", "rTrois notes. Même ton neurone peut l'faire, {n}."
  ],
  chorale_faux: [
    "g^Faux ! J'ai pissé plus juste que ça !", "g{n}, t'écoutais pas. J'miaule avec mon cœur, et t'écoutes PAS.", "g!Oh le massacre ! On dirait mon cousin au karaoké !",
    "c!NAN ! C'était pas ça ! Même moi j'savais !", "c^{n} est con ! {n} est con ! J'l'aime bien !", "cPerdu ! Bois ! Et file-moi l'fond !",
    "r{n}, faux. Tu m'as réveillé pour cette merde ?", "r^T'oublies tout. Sauf ton ex, hein, {n}.", "r{n}, t'as moins d'mémoire que moi. Et moi c'est… quoi déjà ?"
  ],
  chorale_max: [
    "g!Quinze ! J'savais même pas compter jusque-là !", "g^Bande de grands malades ! J'vous paye rien, mais bravo !", "gVous m'avez écouté jusqu'au bout. Personne fait ça. J'vais chialer.",
    "c!J'ai plus d'voix ! Wou… wouaf… kof…", "c^VOUS ÊTES TROP FORTS ! J'ME PISSE DESSUS !", "cEncore ! Ou on mange ? On mange ! On chante en mangeant !",
    "rVous avez tout r'tenu ? Fumez, ça va passer.", "rQuinze. Et y en a pas un qui sait où il a garé.", "rBravo. Maintenant vos gueules, c'est l'heure d'la sieste."
  ]
});

/* ---------- La boule de poils ---------- */

const BOULE_COUPS = 3;
// Ce qu'on raconte après un appui. Ça ne dit jamais la vérité : c'est du pif.
const BOULE_SIGNES = [
  ["HEURK", "Il a fait un bruit d'évier."], ["BLURP", "Un truc a bougé là-dedans."], ["GLOUPS", "Il a ravalé. Dégueulasse."], ["PROUT", "C'est sorti de l'autre côté."],
  ["HIC", "Il a le hoquet. Bon signe ? Mystère."], ["GRRRL", "Ça gargouille jusqu'aux oreilles."], ["HEU-HEU-HEURK", "Il fait le bruit. TU SAIS, le bruit."], ["…", "Il te fixe. Il cligne même plus."],
  ["BLOUB", "Il sue des coussinets."], ["OUUUH", "Il a vu passer son kebab d'hier."]
];
// La bouillie de poils, dessinée brin par brin, avec tout ce qu'il a bouffé.
function dessinerBoule() {
  const tons = ["#D9772B", "#B4571B", "#F0A35A", "#F4E7D3", "#8A3F14", "#C9B9A2", "#6B3010"], h = (a, b) => a + Math.random() * (b - a);
  const brins = Array.from({ length: 150 }, (_, k) => {
    const a = h(0, 6.283), r = Math.sqrt(Math.random()) * 128, x = 200 + Math.cos(a) * r, y = 200 + Math.sin(a) * r * .92, d = a + h(1, 2.2), l = h(30, 78);
    return `<path d="M${x.toFixed()} ${y.toFixed()}q${(Math.cos(d) * l).toFixed()} ${(Math.sin(d) * l).toFixed()} ${(Math.cos(d + .9) * l * 1.3).toFixed()} ${(Math.sin(d + .9) * l * 1.2).toFixed()}" stroke="${tons[k % 7]}" stroke-width="${h(3, 8).toFixed(1)}"/>`;
  }).join("");
  const epis = Array.from({ length: 34 }, (_, k) => { const a = k / 34 * 6.283 + h(-.1, .1), c = Math.cos(a), s = Math.sin(a), l = h(155, 192); return `<path d="M${(200 + c * 122).toFixed()} ${(200 + s * 112).toFixed()}Q${(200 + Math.cos(a + .2) * 150).toFixed()} ${(200 + Math.sin(a + .2) * 140).toFixed()} ${(200 + Math.cos(a + .28) * l).toFixed()} ${(200 + Math.sin(a + .28) * l * .92).toFixed()}" stroke="${tons[k % 6]}" stroke-width="${h(3, 7).toFixed(1)}"/>`; }).join("");
  return `<svg class="boule-poils" viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="bouleOmbre" cx=".4" cy=".32" r=".72"><stop offset=".35" stop-color="#2A0F0400"/><stop offset="1" stop-color="#2A0F04D0"/></radialGradient><radialGradient id="bouleBave"><stop stop-color="#E9FF9C" stop-opacity=".85"/><stop offset="1" stop-color="#9CC93A" stop-opacity=".55"/></radialGradient></defs>
    <g fill="none" stroke-linecap="round">${epis}</g><ellipse cx="200" cy="200" rx="142" ry="132" fill="#9A4A18"/><g fill="none" stroke-linecap="round">${brins}</g><ellipse cx="200" cy="200" rx="160" ry="150" fill="url(#bouleOmbre)"/>
    <g transform="translate(118 236) rotate(-24)" fill="none" stroke="#FFF9E8" stroke-width="7" stroke-linecap="round"><path d="M0 0H84M20 -16V16M38 -20V20M56 -16V16"/><path d="M84 0l24 -17v34zM0 0l-20 -15q-14 15 0 30z" fill="#FFF9E8" stroke-linejoin="round"/><circle cx="-13" cy="-2" r="2.5" fill="#2A0F04" stroke="none"/></g>
    <g transform="translate(236 120) rotate(32)"><rect width="66" height="17" rx="4" fill="#F7F3EA"/><rect width="24" height="17" rx="4" fill="#E39A3B"/><path d="M66 1l9 4 -4 4 6 4 -11 4z" fill="#3A3440"/></g>
    <g transform="translate(264 250)"><circle r="27" fill="#E9DCC8"/><circle r="23" fill="#A3262B"/><g fill="#F6DCD0"><circle cx="-8" cy="-7" r="4.500"/><circle cx="8" cy="-3" r="3"/><circle cx="-3" cy="9" r="4"/><circle cx="11" cy="10" r="2.500"/></g></g>
    <g transform="translate(150 130) rotate(-14)"><path d="M0 -24l5 7 8 -4 2 9 9 1 -3 8 7 6 -8 5 1 9 -9 0 -4 8 -8 -5 -8 5 -4 -8 -9 0 1 -9 -8 -5 7 -6 -3 -8 9 -1 2 -9 8 4z" fill="#C9CDD8"/><circle r="15" fill="#E23B4E"/><path d="M-6 0L-1 6L8 -6" fill="none" stroke="#fff" stroke-width="4"/></g>
    <g fill="url(#bouleBave)"><path d="M112 96q46 -40 104 -22 34 12 20 34 -14 18 -40 6 -10 44 -24 0 -30 20 -40 2 -8 24 -18 -20z"/><path d="M196 300q40 -24 76 -6 12 26 -10 26 -4 56 -18 4 -14 14 -24 0 -8 28 -16 -4 -18 -6 -8 -20z"/></g>
    <g fill="#fff" opacity=".85"><ellipse cx="146" cy="88" rx="16" ry="5" transform="rotate(-24 146 88)"/><ellipse cx="226" cy="300" rx="13" ry="4"/></g></svg>`;
}
// Le rideau de bave qui coule du haut de l'écran.
const bouleCoulures = () => `<div class="boule-bave" aria-hidden="true">${Array.from({ length: 11 }, (_, k) => `<i style="left:${k * 9.6 - 3}%;--l:${22 + hasard(56)}dvh;--w:${8 + hasard(8)}%;animation-delay:${(Math.random() * .35).toFixed(2)}s"></i>`).join("")}</div>`;

async function jouerBoule() {
  for (;;) {
    const total = etat.joueurs.length, depart = actif();
    // Le nombre d'appuis qu'il encaisse avant de tout lâcher : secret.
    const bide = { seuil: 4 + hasard(9 + Math.min(8, total)), n: 0, mini: 1 };
    let i = depart, k = 0;
    while (await appuyerBide(i, bide, k++) !== "gerbe") i = (i + 1) % total;
    await boire([i], bouleDose(bide.n), "T'as pris la boule dans la gueule", { dit: Math.random() < .45 ? { scene: "perdu", i } : { scene: "boule_gerbe", i, trio: true } });
    await finTour();
  }
}
// Plus on s'est acharné sur son bide, plus ça coûte.
const bouleDose = n => Math.min(6, Math.max(2, Math.ceil(n / 2.5)));

async function appuyerBide(i, bide, rang) {
  const apres = (i + 1) % etat.joueurs.length, mini = bide.mini;
  let coups = 0, pris = false;
  const attente = ecran("boule", `${haut("boule")}<section class="boule-jeu" data-pose="calme">
      ${cible(i, "", mini > 1 ? "au moins 2 coups, merci l'autre" : "à toi d'appuyer")}
      <div class="boule-table">${Animaux.html("gris", "boule-temoin")}${Animaux.html("chien", "boule-temoin")}
        <button class="boule-chat" aria-label="Appuyer sur le bide">${Animaux.html("roux")}<i class="boule-gorge" aria-hidden="true"></i><i class="boule-ici" aria-hidden="true"></i></button></div>
      <p class="boule-signe" aria-live="polite"></p>
      <p class="boule-points" aria-hidden="true">${"<i></i>".repeat(BOULE_COUPS)}</p>
    </section><footer class="actions" id="suite"></footer>`, { attente: 600, dit: rang === 0 || Math.random() < .4 ? { scene: "boule", i, sec: true } : { scene: "", garde: false } }), fin = repondre;
  devant("roux");
  const jeu = app.querySelector(".boule-jeu"), chat = app.querySelector(".boule-chat"), signe = app.querySelector(".boule-signe"), points = [...app.querySelectorAll(".boule-points i")], suite = document.getElementById("suite");
  // Le vert, le gonflement et la boule dans la gorge suivent les appuis, mais avec une grosse part de bluff.
  const etatDuBide = () => {
    const v = Math.min(1, bide.n / 14), bluff = () => Math.max(0, Math.min(1, v + (bide.n ? (Math.random() - .5) * .45 : 0)));
    jeu.style.setProperty("--gonfle", Math.min(1, bide.n / 16).toFixed(2));
    jeu.style.setProperty("--vert", bluff().toFixed(2));
    jeu.style.setProperty("--monte", bluff().toFixed(2));
  };
  const maj = () => {
    points.forEach((p, k) => p.classList.toggle("fait", k < coups));
    const pret = coups >= mini;
    suite.innerHTML = pret ? `<button class="bouton boule-passe" data-v="passe" ${teinte(apres)}>${coups === BOULE_COUPS ? "3 coups ! 2 minimum pour" : "Passe à"} ${esc(nom(apres))}</button>`
      : `<p class="note">${coups ? "Encore un, t'as pas le choix." : `${mini} à 3 coups sur le bide. S'il gerbe : ${gorgees(bouleDose(bide.n + 1))}.`}</p>`;
    if (coups === BOULE_COUPS) chat.disabled = true;
  };
  signe.innerHTML = bide.n ? `Il en est à <b>${bide.n} ${bide.n > 1 ? "coups" : "coup"}</b>. Il a pas l'air bien.` : "Une boule de poils coincée. Elle va sortir sur quelqu'un.";
  etatDuBide(); maj();
  chat.addEventListener("click", () => {
    if (pris || coups >= BOULE_COUPS || performance.now() < pretA || !chat.isConnected) return;
    pris = true;
    coups++; bide.n++;
    repondre = null;
    Animaux.taire();
    vibrer(30);
    chat.classList.remove("appuie"); void chat.offsetWidth; chat.classList.add("appuie");
    cri(120 + hasard(60), 70, .22, .2, 0, .9);
    points[coups - 1].classList.add("fait");
    const gerbe = bide.n >= bide.seuil, frousse = gerbe || (bide.n > 2 && Math.random() < .2);
    if (!frousse) return dans(260, () => {
      const [mot, dit] = BOULE_SIGNES[hasard(BOULE_SIGNES.length)];
      Animaux.crier("roux", mot, 1000);
      cri(150 + hasard(120), 80, .3, .22, 0, 1.4); if (mot.length > 6) [.3, .55].forEach(t => cri(200, 90, .22, .22, t, 1.6));
      signe.textContent = dit;
      etatDuBide();
      bouleReprendre();
      if (Math.random() < .3) commenter("boule", "roux", { scene: "boule_appui", i, sec: true });
    });
    // Le grand frisson : même début, que ça sorte ou pas.
    suite.innerHTML = "";
    signe.innerHTML = "<b>Oh merde.</b>";
    jeu.classList.add("monte");
    jeu.style.setProperty("--vert", 1); jeu.style.setProperty("--monte", 1);
    Animaux.visage("roux", "choque"); Animaux.visage("gris", "choque"); Animaux.visage("chien", "choque");
    [0, .3, .6, .85].forEach((t, k) => cri(130 + k * 45, 80, .24, .2 + k * .05, t, 1.7));
    vibrer([40, 120, 60, 100, 90, 80, 120]);
    dans(1250, () => {
      jeu.classList.remove("monte");
      if (!gerbe) {
        ["roux", "gris", "chien"].forEach(q => Animaux.visage(q, ""));
        Animaux.crier("roux", "BEUUURP", 1300);
        cri(110, 55, .8, .4, 0, 1);
        signe.innerHTML = "<b>Un rot.</b> C'était qu'un rot.";
        etatDuBide();
        bouleReprendre();
        return commenter("boule", "roux", { scene: "boule_fausse", i, sec: true });
      }
      document.body.classList.add("secousse");
      setTimeout(() => document.body.classList.remove("secousse"), 500);
      app.insertAdjacentHTML("beforeend", `<div class="boule-splash" aria-hidden="true">${bouleCoulures()}<div class="boule-vol">${dessinerBoule()}</div><b class="boule-mot">BLEUARGH&nbsp;!</b><p class="boule-pour">${cible(i, "Dans la gueule de").replace(/^<p/, "<span").replace(/p>$/, "span>")}</p></div>`);
      cri(420, 70, .9, .5, 0, 2); cri(150, 45, .5, .5, .38, 2.5);
      vibrer([300, 60, 400]);
      dans(2900, () => fin("gerbe"));
    });
  });
  function bouleReprendre() { if (!chat.isConnected) return; pris = false; maj(); if (coups >= mini) { repondre = fin; pretA = performance.now() + 250; } const d = app.querySelector("[data-duel]"); if (d) d.style.visibility = "hidden"; }
  const v = await attente;
  bide.mini = coups === BOULE_COUPS ? 2 : 1;
  return v;
}

/* ---------- La chorale ---------- */

const CHORALE = {
  gris: { mot: "MIAOUH", couleur: "#6BC8FF", son() { cri(330, 640, .2, .26, 0, .15); cri(620, 240, .3, .26, .17, .3); sonner([392], .32, "triangle", .14); } },
  chien: { mot: "WOUAF", couleur: "#FFD93F", son() { cri(560, 150, .17, .42, 0, .8); cri(520, 140, .16, .36, .19, .8); sonner([587], .3, "triangle", .12); } },
  roux: { mot: "KOF", couleur: "#FF7B45", son() { cri(260, 85, .15, .42, 0, 2.2); cri(230, 80, .18, .38, .2, 2.2); sonner([262], .34, "triangle", .16); } }
};
const CHORALE_BETES = Object.keys(CHORALE), CHORALE_MAX = 15;
const choraleDose = n => Math.min(6, Math.max(2, Math.ceil(n / 2)));

async function jouerChorale() {
  for (;;) {
    let i = actif(), rate = false, rang = 0;
    const suite = [CHORALE_BETES[hasard(3)], CHORALE_BETES[hasard(3)]];
    while (!rate && suite.length < CHORALE_MAX) {
      if (await chanter(i, suite, rang++) === "faux") rate = true;
      else i = (i + 1) % etat.joueurs.length;
    }
    if (rate) await boire([i], choraleDose(suite.length), "Fausse note", { dit: Math.random() < .5 ? { scene: "perdu", i } : { scene: "chorale_faux", i, trio: true } });
    else await boire(etat.joueurs.map((_, k) => k), 2, `${CHORALE_MAX} cris sans se planter. Santé !`, { dit: { scene: "chorale_max", trio: true } });
    await finTour();
  }
}

async function chanter(i, suite, rang) {
  const attente = ecran("chorale", `${haut("chorale")}<section class="chorale-jeu" data-pose="calme">
      ${cible(i, "", "c'est ton solo")}
      <p class="chorale-dit" aria-live="polite"></p>
      <div class="chorale-scene">${CHORALE_BETES.map((q, k) => `<button class="chorale-bete" data-q="${q}" style="--teinte:${CHORALE[q].couleur};--place:${k}" aria-label="${CHORALE[q].mot}" disabled>${Animaux.html(q)}<b>${CHORALE[q].mot}</b></button>`).join("")}</div>
      <p class="chorale-points" aria-hidden="true">${suite.map(() => "<i></i>").join("")}<i class="plus">+</i></p>
    </section><footer class="actions" id="suite">${`<button class="bouton" id="choraleGo">${rang ? "Envoie les cris" : "On commence"}</button>`}</footer>`,
    { attente: 500, dit: rang === 0 || Math.random() < .45 ? { scene: "chorale", i, sec: true } : undefined }), fin = repondre;
  repondre = null;
  devant("roux");
  const jeu = app.querySelector(".chorale-jeu"), dit = app.querySelector(".chorale-dit"), points = [...app.querySelectorAll(".chorale-points i")], pied = document.getElementById("suite");
  const pads = Object.fromEntries([...app.querySelectorAll(".chorale-bete")].map(b => [b.dataset.q, b]));
  const ouvrir = oui => CHORALE_BETES.forEach(q => { pads[q].disabled = !oui; });
  dit.textContent = rang ? `Refais les ${suite.length} cris, puis ajoute le tien.` : "Regarde, refais pareil, puis ajoute un cri.";
  // Une bête gueule : elle s'allume, son mot jaillit, la bouche s'ouvre.
  const gueuler = (q, ms = 380) => {
    const b = pads[q];
    CHORALE[q].son();
    vibrer(35);
    b.classList.remove("gueule"); void b.offsetWidth; b.classList.add("gueule");
    Animaux.visage(q, q === "roux" ? "choque" : "parle");
    clearTimeout(b.repos);
    b.repos = setTimeout(() => { b.classList.remove("gueule"); if (b.isConnected && !b.classList.contains("rate")) Animaux.visage(q, ""); }, ms);
  };
  // Les emmerdeurs : ça gigote, mais ça ne s'allume pas, donc ça ne compte pas.
  const betise = () => {
    const [q, mot] = [["gris", "burp…"], ["chien", "ouais ouais ouais"], ["roux", "zzz…"], ["chien", "écureuil ?"], ["gris", "pardon"]][hasard(5)];
    const n = document.createElement("em"); n.textContent = mot;
    pads[q].classList.add("betise"); pads[q].append(n);
    setTimeout(() => { pads[q].classList.remove("betise"); n.remove(); }, 750);
  };
  let faits = 0, mode = "attente";
  document.getElementById("choraleGo").addEventListener("click", e => {
    if (performance.now() < pretA || mode !== "attente") return;
    mode = "ecoute";
    e.currentTarget.remove();
    pied.innerHTML = `<p class="note">Seuls ceux qui s'allument comptent.</p>`;
    Animaux.taire();
    dit.innerHTML = "<b>Regarde bien</b>";
    jeu.classList.add("ecoute");
    const pas = Math.max(430, 700 - suite.length * 22), piege = suite.length > 2 && Math.random() < .6 ? 1 + hasard(suite.length - 1) : -1;
    let t = 500;
    suite.forEach((q, k) => {
      if (k === piege) { dans(t, betise); t += 800; }
      dans(t, () => { gueuler(q, pas * .7); points[k].classList.add("vu"); });
      t += pas;
    });
    dans(t + 150, () => {
      const danse = suite.length > 4 && Math.random() < .4;
      if (danse) { // Ils changent de place, ces cons. La suite, elle, ne bouge pas.
        const p = [[1, 2, 0], [2, 0, 1], [1, 0, 2]][hasard(3)];
        CHORALE_BETES.forEach((q, k) => pads[q].style.setProperty("--place", p[k]));
        dit.innerHTML = "<b>Ils changent de place, ces cons !</b>";
        sonner([300, 500, 350, 600], .08, "square", .05);
      }
      dans(danse ? 850 : 0, () => {
        jeu.classList.remove("ecoute");
        points.forEach(x => x.classList.remove("vu"));
        if (!danse) dit.innerHTML = "<b>À toi, gueule !</b>";
        pied.innerHTML = `<p class="note">Touche les bêtes dans le même ordre.</p>`;
        mode = "chant";
        ouvrir(true);
      });
    });
  });
  Object.values(pads).forEach(b => b.addEventListener("click", () => {
    const q = b.dataset.q;
    if (!b.isConnected || b.disabled) return;
    if (mode === "ajout") {
      mode = "fini";
      ouvrir(false);
      gueuler(q, 700);
      suite.push(q);
      points[points.length - 1].classList.add("fait");
      dit.innerHTML = `<b>${CHORALE[q].mot}</b> ajouté. ${suite.length < CHORALE_MAX ? `Refile à <b class="lui" ${teinte((i + 1) % etat.joueurs.length)}>${esc(nom((i + 1) % etat.joueurs.length))}</b>.` : ""}`;
      pied.innerHTML = "";
      return dans(1300, () => fin("ok"));
    }
    if (mode !== "chant") return;
    if (q === suite[faits]) {
      gueuler(q, 260);
      points[faits++].classList.add("fait");
      if (faits === suite.length) {
        mode = "ajout";
        jeu.classList.add("ajout");
        dit.innerHTML = "<b>Nickel.</b> Maintenant ajoute un cri.";
        pied.innerHTML = `<p class="note">Choisis le plus chiant pour ${esc(nom((i + 1) % etat.joueurs.length))}.</p>`;
        dans(180, () => sonner([660, 880, 1175], .08, "triangle", .12));
      }
      return;
    }
    // Raté : on montre ce qu'il fallait.
    mode = "fini";
    ouvrir(false);
    const bon = suite[faits];
    points[faits].classList.add("faux");
    b.classList.add("rate", "faute");
    Animaux.visage(q, "choque");
    vibrer([200, 60, 250]);
    sonner([180, 140, 95], .16, "sawtooth", .22);
    dit.innerHTML = `Raté ! C'était <b>${CHORALE[bon].mot}</b>, tête de nœud.`;
    pied.innerHTML = "";
    dans(700, () => { gueuler(bon, 900); pads[bon].classList.add("bonne"); });
    dans(1500, () => {
      CHORALE_BETES.forEach(x => Animaux.visage(x, "rire"));
      pied.innerHTML = bouton("faux", `J'assume, je bois ${gorgees(choraleDose(suite.length))}`);
      pretA = performance.now() + 300;
      repondre = fin;
    });
  }));
  return attente;
}
