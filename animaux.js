"use strict";

// Les trois bêtes : une seule anime à la fois, les trois s'en mêlent sur les « Stop ».
// Elles ne bloquent jamais la partie : changer d'écran leur coupe la parole.
const Animaux = (() => {
  const LETTRES = { g: "gris", c: "chien", r: "roux" }, BETES = Object.values(LETTRES);
  const clients = document.querySelector(".clients"), bulle = document.getElementById("parole");
  const tetes = q => ["tete", "parle", "choque", "rire"].map(e => `<img class="t-${e}" src="images/${q}-${e}.webp" alt="">`).join("");
  const POSES = { gris: ["boit1", "boit2", "moque"], chien: ["croque1", "croque2", "moque"], roux: ["taffe1", "taffe2", "moque"] };
  const poses = q => POSES[q].map(p => `<img class="pose p-${p}" src="images/${q}-${p}.webp" alt="">`).join("");
  const html = (q, classe = "") => `<div class="animal ${q} ${classe}" data-bete="${q}"><div class="figure"><img class="corps" src="images/${q}-corps.webp" alt=""><div class="regard"><div class="tete">${tetes(q)}<img class="clin" src="images/${q}-clin.webp" alt="">${q === "roux" ? `<i class="joint"><i></i><i></i><i></i></i>` : ""}</div></div>${poses(q)}</div></div>`;
  clients.innerHTML = BETES.map(q => html(q)).join("");

  // Qui est à gauche (-1), au milieu (0) et à droite (1), selon qui anime.
  const PLACES = { tous: [-1, 0, 1], gris: [0, -1, 1], chien: [-1, 0, 1], roux: [-1, 1, 0] };
  const place = q => PLACES[document.body.dataset.hote][BETES.indexOf(q)];

  let hote = BETES[Math.floor(Math.random() * 3)], jeton = 0, bouche = 0, nouveau = true;
  const figures = q => document.querySelectorAll(`[data-bete="${q}"]`);
  const humeur = (q, e) => figures(q).forEach(f => { f.dataset.tete = e; });
  const plusTard = (ms, f) => { const j = jeton; setTimeout(() => { if (j === jeton) f(); }, ms); };

  /* ---------- Les gestes : boire, croquer, fumer, se casser la gueule ---------- */
  const bruit = (notes, duree, type, vol = .05) => { if (typeof etat === "object" && !etat.muet) sonner(notes, duree, type, vol); }; // sur un réseau lent, les bêtes s'agitent avant que la partie soit chargée
  // Le vrai enregistrement s'il est chargé, sinon le bruit fabriqué.
  const vrai = (nom, reglages, repli) => { if (typeof etat === "object" && window.Bruits) return bruiter(nom, reglages, repli); };
  // Une réplique en sous-titre, au-dessus de la tête d'une bête. Jamais par-dessus sa bulle.
  function crier(q, texte, ms = 1800) {
    const x = [...figures(q)].find(f => f.offsetWidth && getComputedStyle(f).visibility !== "hidden" && !f.closest(".piste"));
    if (!x || bulle.className || !window.Ambiance) return;
    const r = x.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) Ambiance.replique(texte, r.x + r.width / 2, r.y + r.height * .1, ms);
  }
  const parfois = (chance, q, dits, ms) => { if (Math.random() < chance && window.Ambiance && Ambiance.libre()) crier(q, dits[Math.floor(Math.random() * dits.length)], ms); };
  // Ce qu'il fume, c'est pas du thym.
  const FUMETTE = ["Trois feuilles. Pour un seul joint.", "C'est médical.", "Ça, c'est d'la frappe.", "J'ai mis tout le pochon.", "J'vois la musique.", "C'est un petit. Pour ce matin.", "Weed de compétition. J'suis médaillé.", "J'ai plus de feuilles. J'ai pris l'annuaire.", "J'arrête demain. Ou l'an deux mille."];
  function souffler(q) {
    figures(q).forEach(x => {
      // La toile déborde de trois fois la bête : il en recrache pour toute la salle.
      const n = document.createElement("i"), w = x.offsetWidth, l = w * 3.4, h = w * 2.6;
      if (!w || !window.Feu) return;
      n.className = "nuage"; n.style.cssText = `left:${-w * 1.2}px;top:${-w * 1.1}px`;
      x.append(n); Feu.souffler(n, l, h, w * (1.2 + BOUCHE.x), w * (1.1 + BOUCHE.y), { taille: w / 160, vx: w * .5, vy: -w * .3, debit: 46, dure: 1.4 }).then(() => n.remove());
    });
  }
  const BOUCHE = { x: .5, y: .52 }; // où il recrache, en largeurs de bête
  const glou = () => vrai("glou", { volume: .6 }, () => bruit([190, 260, 180, 270, 170, 250, 190, 260, 180, 270, 170, 250], .11, "sine", .12));
  const croc = () => vrai("croque", { volume: .55 }, () => bruit([900, 300, 1200, 260], .03, "square", .05));
  // Le même rire pour les trois, à peine plus grave ou plus aigu.
  const rire = q => vrai("rire", { volume: .7, vitesse: { gris: .85, chien: 1.15, roux: 1 }[q] });
  // Chaque étape : pose affichée, durée, ce qui se passe, visage.
  const GESTES = {
    boit: [["boit1", 500], ["boit2", 1300, glou], ["boit1", 350], ["", 900, q => { parfois(.3, q, ["Pardon.", "C'était l'apéro.", "Ça vient du cœur.", "J'en avais besoin.", "Celui-là, il avait un goût."]); vrai("rot", { volume: .75 }, () => bruit([120, 95, 80, 100, 70], .12, "sawtooth", .12)); }, "rire"]],
    croque: [["croque1", 380], ["croque2", 300, croc], ["croque1", 260], ["croque2", 300, croc], ["croque1", 260], ["croque2", 420, croc], ["croque2", 700, q => parfois(.25, q, ["Y avait la ficelle.", "J'ai pas mâché.", "C'était à qui ?", "J'ai encore faim."])]],
    taffe: [["taffe1", 1500, () => vrai("taffe", { volume: .6 }, () => bruit([2400, 2200, 2500, 2100, 2600], .28, "sine", .012))], ["taffe2", 1900, q => { souffler(q); vrai("souffle", { volume: .5 }); if (Math.random() < .25) vrai("toux", { volume: .5, dans: 1.5 }); parfois(.35, q, FUMETTE, 2300); }]],
    moque: [["moque", 1700, rire]],
    tourne: [["tourne", 1900, q => crier(q, ["C'est à qui, cette queue ?", "Elle me suit.", "J'l'aurai demain."][Math.floor(Math.random() * 3)])]],
    tombe: [["tombe", 1250, null, "choque"], ["tombe", 1500, () => { vrai("corps", { volume: 1 }, () => bruit([90, 60, 45], .13, "sawtooth", .3)); vrai("verre", { volume: .5, dans: .12 }); document.body.classList.add("secousse"); setTimeout(() => document.body.classList.remove("secousse"), 450); }, "choque"], ["tombe", 2000, null, "dort"]]
  };
  const tours = {};
  function reposer(q) { tours[q] = (tours[q] || 0) + 1; figures(q).forEach(x => { delete x.dataset.pose; }); }
  function geste(q, quoi) {
    const etapes = GESTES[quoi];
    if (!etapes || !BETES.includes(q)) return Promise.resolve();
    reposer(q);
    const n = tours[q];
    return new Promise(fini => {
      const pas = k => {
        if (tours[q] !== n) return fini();
        if (k >= etapes.length) { reposer(q); humeur(q, ""); return fini(); }
        const [pose, ms, action, visage] = etapes[k];
        figures(q).forEach(x => { if (pose) x.dataset.pose = pose; else delete x.dataset.pose; });
        if (visage !== undefined) humeur(q, visage);
        if (action) action(q);
        setTimeout(() => pas(k + 1), ms);
      };
      pas(0);
    });
  }
  // La tête géante qui débarque par-dessus l'écran pour se foutre de vous. Elle ne bloque pas les boutons.
  let plan = null;
  function grosPlan(q, e = "rire", ms = 1900) {
    if (plan) plan.remove();
    plan = document.createElement("div");
    plan.className = `gros-plan ${e}`;
    plan.setAttribute("aria-hidden", "true");
    plan.innerHTML = e === "rire" ? `<img src="images/${q}-moque.webp" alt="">` : e === "choque" ? `<img src="images/${q}-corps.webp" alt=""><img src="images/${q}-choque.webp" alt="">` : `<img src="images/${q}-${{ gris: "boit1", chien: "croque1", roux: "taffe1" }[q]}.webp" alt="">`;
    plan.style.setProperty("--duree", ms + "ms");
    document.body.append(plan);
    const p = plan;
    setTimeout(() => p.remove(), ms);
    if (e === "rire") rire(q);
  }
  // De temps en temps, quand personne ne parle : une gorgée, une taffe, une bouchée. Et rarement, une gamelle.
  const MANIE = { gris: "boit", chien: "croque", roux: "taffe" };
  let chute = Date.now();
  setInterval(() => {
    if (document.hidden || bulle.className || plan && plan.isConnected || document.querySelector("[data-pose]") || Math.random() < .8) return;
    const visibles = BETES.filter(q => [...figures(q)].some(x => x.offsetWidth && getComputedStyle(x).visibility !== "hidden" && !x.closest(".piste")));
    if (!visibles.length) return;
    const q = visibles[Math.floor(Math.random() * visibles.length)];
    if (Date.now() - chute > 150000 && Math.random() < .25) { chute = Date.now(); return geste(q === "chien" ? "gris" : q, "tombe"); }
    geste(q, q === "chien" && Math.random() < .2 ? "tourne" : MANIE[q]);
  }, 4500); // une fois toutes les vingt secondes, à peu près

  /* ---------- Piocher une réplique, sans se répéter ---------- */
  const sacs = {};
  function tirer(cle, dits, q) {
    const cles = `${cle}/${q || ""}`, bons = q ? dits.filter(d => LETTRES[d[0]] === q) : dits;
    if (!sacs[cles] || !sacs[cles].length) sacs[cles] = melanger([...bons]);
    return sacs[cles].pop();
  }
  function preparer(brut, c) {
    const autres = etat.joueurs.map(j => j.nom).filter(n => n !== c.n);
    let avant = "", apres = "";
    const texte = brut.slice(1).replace(/^[\^!]/, "").replace(/^\[(\w+)\]/, (_, a) => { avant = a; return ""; }).replace(/\[(\w+)\]$/, (_, a) => { apres = a; return ""; }).replace(/\{(\w)\}/g, (_, k) => k === "x" ? c.x || autres[hasard(autres.length)] || "personne" : k === "k" ? c.k : c.n || autres[hasard(autres.length)] || "toi");
    return { q: LETTRES[brut[0]], e: brut[1] === "^" ? "rire" : brut[1] === "!" ? "choque" : "", texte, avant, apres };
  }
  const dire = (scene, q, c) => REPLIQUES[scene] ? preparer(tirer(scene, REPLIQUES[scene], q), c) : null;
  // Une réaction sur le sujet de la question, ou une réaction passe-partout.
  function reagir(texte, repli, q, c) {
    const sujet = SUJETS.findIndex(s => s.mots.test(texte));
    if (sujet >= 0 && Math.random() < .8) return preparer(tirer("sujet" + sujet, SUJETS[sujet].dits, q), c);
    return dire(repli, q, c);
  }

  /* ---------- Parler ---------- */
  // Elles parlent en sous-titres, sans voix. Les tics : le gris rote au milieu de ses phrases (et ça s'entend), le chien finit sur un rire débile, le roux bégaie.
  const roter = () => vrai("rot", { volume: .9, vitesse: 1.15 });
  // Rend ce qui s'écrit dans la bulle, et s'il faut roter.
  function tiquer(q, texte) {
    if (texte.length < 12 || /Zzz|KOF|BLEU|\bHic\b/i.test(texte)) return [texte];
    if (q === "gris" && Math.random() < .55) {
      // Le rot tombe sur l'espace le plus proche du milieu, jamais avant une ponctuation.
      const trous = [...texte.matchAll(/[ ](?![:!?»])/g)].map(m => m.index).filter(p => p > 3 && p < texte.length - 4);
      if (!trous.length) return [texte];
      const m = trous.reduce((a, p) => Math.abs(p - texte.length / 2) < Math.abs(a - texte.length / 2) ? p : a);
      return [`${texte.slice(0, m)} [rot] ${texte.slice(m + 1)}`, true];
    }
    if (q === "chien" && Math.random() < .5) return [`${texte} [il rit tout seul]`];
    if (q === "roux" && Math.random() < .6) {
      const mot = (texte.match(/^[A-Za-zÀ-ÿ]+(?:['’][A-Za-zÀ-ÿ]+)?(?= )/) || [""])[0], bas = mot.toLowerCase();
      if (mot && mot.length < 7 && !etat.joueurs.some(j => j.nom.toLowerCase().startsWith(bas))) return [`${mot}, ${bas}, ${bas}${texte.slice(mot.length)}`];
    }
    return [texte];
  }
  function taire() {
    jeton++;
    clearInterval(bouche);
    bulle.className = "";
    BETES.forEach(q => { reposer(q); humeur(q, ""); figures(q).forEach(f => f.classList.remove("cause")); });
  }
  function parler(l, suite) {
    const j = jeton, base = l.e, f = figures(l.q);
    BETES.forEach(q => { if (q !== l.q) { humeur(q, l.e === "choque" ? "choque" : ""); figures(q).forEach(x => x.classList.remove("cause")); } });
    const [texte, rot] = tiquer(l.q, l.texte);
    bulle.textContent = texte.replace(/-/g, "\u2060-\u2060").replace(/ ([:!?»])/g, "\u00A0$1"); // un mot composé ne se coupe pas
    bulle.className = `vue de-${l.q}`;
    bulle.style.setProperty("--p", place(l.q));
    f.forEach(x => x.classList.add("cause"));
    humeur(l.q, base);
    clearInterval(bouche);
    let ouverte = false;
    bouche = setInterval(() => { ouverte = !ouverte; if (!base) humeur(l.q, ouverte ? "parle" : ""); }, 125);
    if (rot) plusTard(300 + l.texte.length * 20, roter);
    // Le temps de lire la bulle.
    plusTard((texte === l.texte ? 900 : 1500) + l.texte.length * 42, () => {
      clearInterval(bouche);
      humeur(l.q, base);
      f.forEach(x => x.classList.remove("cause"));
      suite();
    });
  }
  function enchainer(lignes, suite) {
    if (!lignes.length) return suite && suite();
    const l = lignes[0], j = jeton;
    const apres = () => { if (j === jeton) plusTard(lignes.length > 1 ? 350 : 1900, () => enchainer(lignes.slice(1), suite)); };
    const dit = () => { if (j === jeton) parler(l, () => l.apres ? geste(l.q, l.apres).then(apres) : apres()); };
    l.avant ? geste(l.q, l.avant).then(dit) : dit();
  }
  function ranger() { bulle.className = ""; BETES.forEach(q => humeur(q, "")); }

  /* ---------- Qui anime ---------- */
  function changer() {
    hote = BETES.filter(q => q !== hote)[hasard(2)];
    nouveau = true;
  }
  const autre = () => BETES.filter(q => q !== hote)[hasard(2)];

  // Appelée à chaque écran. s : { nom de la scène, i : joueur concerné, x : son adversaire, question, trio, garde }
  // Là, elles se foutent de toi toutes les trois.
  const HONTE = { perdu: .8, boum: .7, refus: .9, degonfle: 1, duel_fin: .7, hard_vote: .8, reflexe_nul: .3, imposteur_vu: .8, imposteur_rate: .8, boire: .3, boire_encore: .5 };
  let dernierPerdant = "";
  function scene(fond, s) {
    const honte = s && HONTE[s.scene];
    const trio = honte || fond === "stop" || fond === "culsec" || (s && s.trio);
    document.body.dataset.hote = trio ? "tous" : hote;
    BETES.forEach(q => clients.querySelector(`.${q}`).style.setProperty("--p", place(q)));
    if (s && s.garde) return;
    taire();
    if (!s || !s.scene) return;
    const c = { n: s.i >= 0 ? nom(s.i) : "", x: s.x >= 0 ? nom(s.x) : "", k: s.i >= 0 ? (etat.bu || {})[nom(s.i)] || 0 : 0 };
    if (s.scene === "refus" || s.scene === "degonfle") { etat.fuites = etat.fuites || {}; etat.fuites[c.n] = (etat.fuites[c.n] || 0) + 1; }
    let lignes = [];
    if (DIALOGUES[s.scene]) lignes = tirer("dialogue-" + s.scene, DIALOGUES[s.scene]).map(d => preparer(d, c));
    else if (honte) {
      // Fou rire en gros plan, la vanne de l'animateur, puis une deuxième bête en remet une couche.
      const fuites = (etat.fuites || {})[c.n] || 0, q2 = autre();
      lignes = [dire(s.scene, hote, c)];
      if (/refus|degonfle/.test(s.scene) && fuites >= 2) lignes.push(dire("moquerie_lache", q2, { ...c, k: fuites }));
      else if (dernierPerdant === c.n && s.scene !== "boire") lignes.push(dire("moquerie_encore", q2, c));
      else if (Math.random() < .75) lignes.push(dire("moquerie", q2, c));
      if (Math.random() < .3) lignes.push(dire("moquerie", BETES.find(q => q !== hote && q !== q2), c));
      if (!/^boire/.test(s.scene)) dernierPerdant = c.n;
      if (Math.random() < honte) { const j = jeton; setTimeout(() => { if (j === jeton) { grosPlan(hote); BETES.forEach(q => { if (q !== hote) geste(q, "moque"); }); } }, s.delai || 150); s = { ...s, delai: (s.delai || 150) + 1750 }; }
    }
    else if (trio) {
      const ordre = melanger([...BETES]);
      lignes = (s.seul ? ordre.slice(0, 1) : ordre).map(q => dire(s.scene, q, c));
      if (s.question) { lignes[0] = dire("annonce", ordre[0], c); }
    }
    else if (s.question) {
      // L'animateur annonce la question, puis quelqu'un la commente.
      const a = dire(nouveau && Math.random() < .35 ? "arrivee" : s.i >= 0 ? "annonce" : "annonce_tous", hote, c);
      nouveau = false;
      lignes = [a, reagir(s.question, s.reaction || (s.i >= 0 ? "reaction" : "reaction_tous"), autre(), c)];
      if (Math.random() < .45) lignes.push(reagir(s.question, s.reaction || "reaction", hote, c));
    } else {
      if (nouveau && s.debut && Math.random() < .6) lignes.push(...(Math.random() < .3 ? tirer("dialogue-relais", DIALOGUES.relais).map(d => preparer(d, c)) : [dire("arrivee", hote, c)]));
      if (s.debut) nouveau = false;
      lignes.push(dire(s.scene, hote, c));
      if (s.sec !== true && Math.random() < .35) lignes.push(dire(s.scene, autre(), c));
    }
    plusTard(s.delai || 200, () => enchainer(lignes.filter(Boolean), () => { ranger(); if (!s.sec) patienter(c, 9000); }));
  }
  function patienter(c, ms) {
    plusTard(ms, () => enchainer([dire("attente", document.body.dataset.hote === "tous" ? BETES[hasard(3)] : Math.random() < .5 ? hote : autre(), c)], () => { ranger(); patienter(c, 22000); }));
  }

  // On peut tripoter une bête : elle répond.
  document.addEventListener("click", e => {
    if (e.target.closest("button, input, label, .carton, .bulle, .passe, .arene")) return;
    const b = [...document.querySelectorAll(".animal")].filter(f => f.offsetParent).find(f => {
      const r = f.getBoundingClientRect();
      return e.clientX > r.left + r.width * .15 && e.clientX < r.right - r.width * .15 && e.clientY > r.top && e.clientY < r.bottom;
    });
    if (!b) return;
    const l = dire("toque", b.dataset.bete, {});
    taire();
    plusTard(30, () => enchainer([l], ranger));
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) taire(); });

  return {
    scene, changer, taire, html, geste, grosPlan, crier, visage: humeur,
    hote: () => hote,
    dire: (cle, c = {}) => dire(cle, hote, c),
    seul: l => { taire(); plusTard(30, () => enchainer([l], ranger)); }
  };
})();
