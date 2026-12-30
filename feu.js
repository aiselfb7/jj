"use strict";

// Le feu et la fumée : des bouffées déchirées, peintes une à une sur une toile. Chaque effet s'éteint et s'efface tout seul.
window.Feu = (() => {
  const C = 128, FORMES = 4, de = (a, b) => a + Math.random() * (b - a), borne = v => Math.max(0, Math.min(1, v));
  // Du cœur blanc au rouge qui s'éteint, puis les fumées.
  const BRAISES = ["#FFF4CF", "#FFD468", "#FF9A2B", "#EE560C", "#A02205"], FUMEES = { suie: ["#54483E", .85], weed: ["#E9E1D2", .28], poudre: ["#FFFFFF", .4], poussiere: ["#D2C0A2", .5] }; // la couleur, et combien la lumière la creuse
  let tampons = null;

  // Une bouffée : pleine au milieu, effilochée au bord. Rien n'est rond dans la fumée.
  function forme() {
    const g = Float32Array.from({ length: 4096 }, Math.random), v = (x, y) => g[(y & 63) << 6 | x & 63], n = new Float32Array(C * C);
    const lisse = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, w = y - j, a = u * u * (3 - 2 * u), b = w * w * (3 - 2 * w); return (v(i, j) * (1 - a) + v(i + 1, j) * a) * (1 - b) + (v(i, j + 1) * (1 - a) + v(i + 1, j + 1) * a) * b; };
    for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) {
      const r = Math.hypot(x - C / 2, y - C / 2) / (C / 2), q = lisse(x / 24, y / 24) * .5 + lisse(x / 11, y / 11) * .28 + lisse(x / 5, y / 5) * .15 + lisse(x / 2.3, y / 2.3) * .07;
      n[y * C + x] = borne((1 - r) * 1.35 + (q - .58) * 2.2) * borne((1 - r) * 4);
    }
    return n;
  }
  // La même bouffée à une couleur. Avec du relief, elle est éclairée d'en haut.
  function tampon(n, couleur, relief) {
    const c = document.createElement("canvas"); c.width = c.height = C;
    const x = c.getContext("2d"), im = x.createImageData(C, C), d = im.data, t = [1, 3, 5].map(k => parseInt(couleur.slice(k, k + 2), 16));
    for (let k = 0; k < C * C; k++) {
      const lum = relief ? Math.max(.3, Math.min(1.25, 1 - relief * .24 + ((n[k + C * 4 + 2] || 0) - (n[k - C * 4 - 2] || 0)) * relief)) : 1;
      for (let j = 0; j < 3; j++) d[k * 4 + j] = t[j] * lum;
      d[k * 4 + 3] = 255 * n[k] * (relief ? 1 : n[k]);
    }
    x.putImageData(im, 0, 0);
    return c;
  }
  function preparer() {
    if (tampons) return;
    const f = Array.from({ length: FORMES }, forme);
    tampons = { feu: BRAISES.map(b => f.map(n => tampon(n, b, 0))) };
    for (const s in FUMEES) tampons[s] = f.map(n => tampon(n, ...FUMEES[s]));
  }

  // La toile couvre l'élément donné. Un peu moins fine que l'écran : tout est flou, et le téléphone ne chauffe pas.
  function toile(dans, l, h, finesse = .6) {
    preparer();
    const c = document.createElement("canvas"); c.className = "feu"; c.width = Math.ceil(l * finesse); c.height = Math.ceil(h * finesse);
    c.style.width = `${l}px`; c.style.height = `${h}px`;
    dans.append(c);
    const x = c.getContext("2d"), grains = [];
    let avant = performance.now(), age = 0, semer = null, fini;
    const promesse = new Promise(r => { fini = r; });
    function image(t) {
      if (!c.isConnected) return fini();
      let dt = Math.min(.25, Math.max(0, (t - avant) / 1000)); avant = t;
      for (; dt > 0; dt -= .03) { const p = Math.min(.03, dt); age += p; if (semer) semer(age, p); grains.forEach(g => avancer(g, p)); }
      for (let k = grains.length; k--;) if (grains[k].age >= grains[k].vie) grains.splice(k, 1);
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
      grains.forEach(g => { if (g.sorte !== "feu" && g.sorte !== "etincelle") peindre(x, g, finesse); });
      x.globalCompositeOperation = "lighter";
      grains.forEach(g => { if (g.sorte === "feu" || g.sorte === "etincelle") peindre(x, g, finesse); });
      x.globalCompositeOperation = "source-over";
      if (!grains.length && age > .1 && !(semer && semer.dure > age)) { c.remove(); return fini(); }
      requestAnimationFrame(image);
    }
    requestAnimationFrame(image);
    return { c, grains, fin: promesse, semer(f, dure) { semer = f; semer.dure = dure; } };
  }
  function avancer(g, dt) {
    g.age += dt;
    if (g.age < 0) return;
    const f = Math.exp(-g.frein * dt);
    g.vx = g.vx * f + (g.vent || 0) * dt; g.vy = g.vy * f + g.monte * dt;
    g.x += g.vx * dt; g.y += g.vy * dt; g.a += g.va * dt;
  }
  function peindre(x, g, E) {
    if (g.age < 0) return;
    const p = g.age / g.vie;
    if (g.sorte === "etincelle") {
      x.setTransform(E, 0, 0, E, 0, 0); x.globalAlpha = Math.min(1, (1 - p) * 1.6); x.strokeStyle = p < .3 ? "#FFF1C0" : p < .65 ? "#FFB648" : "#E2560F"; x.lineWidth = g.t0; x.lineCap = "round";
      x.beginPath(); x.moveTo(g.x, g.y); x.lineTo(g.x - g.vx * .03, g.y - g.vy * .03); x.stroke();
      return;
    }
    const t = g.t0 + (g.t1 - g.t0) * (1 - (1 - p) * (1 - p)), feu = g.sorte === "feu", cos = Math.cos(g.a) * E * t / C, sin = Math.sin(g.a) * E * t / C;
    x.globalAlpha = g.force * Math.min(1, p / (g.entree || .08)) * (g.tient ? Math.min(1, (1 - p) * 4) : Math.pow(1 - p, feu ? .7 : 1.1));
    x.setTransform(cos, sin, -sin * (g.long || 1), cos * (g.long || 1), g.x * E, g.y * E);
    x.drawImage(feu ? tampons.feu[Math.min(BRAISES.length - 1, Math.floor(p * BRAISES.length + g.froid))][g.f] : tampons[g.sorte][g.f], -C / 2, -C / 2);
  }
  const grain = (sorte, x, y, o) => ({ sorte, x, y, vx: 0, vy: 0, frein: 0, monte: 0, a: de(0, 6.28), va: de(-.8, .8), f: Math.floor(Math.random() * FORMES), froid: 0, force: 1, age: 0, vie: 1, t0: 40, t1: 80, ...o });

  // Une vraie déflagration : l'éclair, la boule de feu qui gonfle, la suie qui l'avale, les escarbilles qui retombent.
  function exploser(dans, l, h, x, y, taille = 1) {
    const T = toile(dans, l, h), S = taille;
    for (let k = 0; k < 4; k++) T.grains.push(grain("feu", x, y, { vie: .24, t0: 300 * S, t1: 620 * S, force: .5 }));
    for (let k = 0; k < 64; k++) {
      const a = de(0, 6.28), v = Math.pow(Math.random(), .5) * 1250 * S;
      T.grains.push(grain("feu", x, y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v * .85, frein: 6.2, monte: -170 * S, t0: de(40, 90) * S, t1: de(130, 250) * S, vie: de(.5, 1.15), age: -Math.random() * .07, force: .42, froid: Math.random() * 1.1 }));
    }
    for (let k = 0; k < 44; k++) {
      const a = de(0, 6.28), v = Math.pow(Math.random(), .5) * 1150 * S;
      T.grains.push(grain("suie", x, y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v * .8 - 70 * S, frein: 5, monte: -150 * S, t0: de(70, 120) * S, t1: de(210, 360) * S, vie: de(1.2, 2.4), age: -de(.05, .3), force: .85, entree: .16 }));
    }
    for (let k = 0; k < 60; k++) {
      const a = de(-3.3, .2), v = de(260, 1150) * S;
      T.grains.push(grain("etincelle", x, y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, frein: 1.5, monte: 900 * S, t0: de(1.2, 3), vie: de(.5, 1.5) }));
    }
    return T.fin;
  }
  // Le bas de l'écran prend feu, pendant tant de secondes.
  function flamber(dans, l, h, dure) {
    const T = toile(dans, l, h), n = Math.min(5, Math.max(2, l / 200)), H = Math.min(1.35, Math.max(1, h / 700));
    let reste = 0;
    T.semer((age, dt) => {
      if (age > dure) return;
      const prise = borne(age * 2.2);
      for (reste += dt * 85 * n; reste > 1; reste--) {
        // Des langues qui montent et retombent, plus hautes au milieu.
        const x = l / 2 + de(-.56, .56) * l * prise, langue = .62 + .38 * Math.sin(x / 34 + age * 3.1) * Math.sin(x / 83 - age * 2.3), haut = (1 - Math.abs(x / l - .5) * .7) * langue * H;
        T.grains.push(grain("feu", x, h + 30, { vx: de(-30, 30), vy: -de(220, 620) * haut, monte: -520 * haut, vent: Math.sin(age * 5 + x / 70) * 150, a: de(-.3, .3), va: de(-.5, .5), t0: de(96, 160), t1: de(20, 54), long: 1.7, vie: de(.55, 1.2), force: .42, froid: .5 }));
        if (Math.random() < .12) T.grains.push(grain("suie", x, h - 60, { vx: de(-20, 20), vy: -de(150, 240), t0: 40, t1: de(130, 210), vie: de(.9, 1.5), force: .3, entree: .3 }));
        if (Math.random() < .14) T.grains.push(grain("etincelle", x, h - de(10, 90), { vx: de(-60, 60), vy: -de(200, 460), vent: Math.sin(age * 7 + x) * 260, t0: de(1, 2.2), vie: de(.5, 1.2) }));
      }
    }, dure);
    return T.fin;
  }
  // L'extincteur : un jet de poudre balayé d'un bord à l'autre.
  function eteindre(dans, l, h, dure = .9) {
    const T = toile(dans, l, h, .5), sens = Math.random() < .5 ? 1 : -1, bord = sens > 0 ? -30 : l + 30;
    let reste = 0;
    T.semer((age, dt) => {
      if (age > dure) return;
      for (reste += dt * 90; reste > 1; reste--) {
        const loin = age / dure, v = (.5 + loin * 1.5) * l * de(.75, 1.2);
        T.grains.push(grain("poudre", bord, h - de(20, 90), { vx: sens * v * 1.7, vy: de(-150, 70), frein: 1.9, monte: -40, t0: 34, t1: de(190, 330), vie: de(1, 1.9), force: .8, entree: .05 }));
      }
    }, dure);
    return T.fin;
  }
  // Une bouche qui recrache : sorte, sens, combien.
  function souffler(dans, l, h, x, y, { sorte = "weed", dure = 1.1, vx = 60, vy = -30, debit = 34, taille = 1, force = .5, vie = 2.6 } = {}) {
    const T = toile(dans, l, h, .7);
    let reste = 0;
    T.semer((age, dt) => {
      if (age > dure) return;
      const pousse = 1 - age / dure * .6;
      for (reste += dt * debit; reste > 1; reste--) T.grains.push(grain(sorte, x + de(-4, 4) * taille, y + de(-3, 3) * taille, { vx: vx * pousse * de(.6, 1.35), vy: vy * pousse * de(.4, 1.5) + de(-14, 14) * taille, frein: 1.3, monte: -30 * taille, vent: Math.sin(age * 4) * 22, t0: de(9, 18) * taille, t1: de(70, 130) * taille, vie: de(.6, 1) * vie, force, entree: .12 }));
    }, dure);
    return T.fin;
  }
  // Toute la salle dans la fumée, jusqu'à ce qu'on la chasse.
  function enfumer(dans, l, h) {
    const T = toile(dans, l, h, .4), n = Math.min(210, Math.round(l * h / 3300)), frein = 1.9, haut = h + 160;
    for (let k = 0; k < n; k++) {
      // Chacune vise sa place, en partant du bas : la salle se remplit de bas en haut.
      const tx = de(-.1, 1.1) * l, ty = h * 1.08 - k / n * h * 1.2, x = l / 2 + (tx - l / 2) * .5;
      T.grains.push(grain("weed", x, haut, { vx: (tx - x) * frein, vy: (ty - haut) * frein, frein, monte: 0, va: de(-.25, .25), t0: 140, t1: de(340, 560), vie: 9, age: -k / n * 1.2, force: .5, entree: .07, tient: true }));
    }
    return { fin: T.fin, chasser() { T.grains.forEach(g => { g.age = Math.max(g.age, 0); g.vie = g.age + de(.6, 1.2); g.tient = false; g.force *= .8; g.vx += de(500, 1300); g.vy -= de(60, 420); g.frein = 1; g.va *= 6; }); } };
  }
  // Un choc : la poussière part au ras du sol.
  function poussiere(dans, l, h, x, y, taille = 1) {
    const T = toile(dans, l, h, .8);
    for (let k = 0; k < 34; k++) { const s = Math.random() < .5 ? -1 : 1; T.grains.push(grain("poussiere", x + de(-20, 20) * taille, y, { vx: s * de(20, 330) * taille, vy: -de(10, 190) * taille, frein: 3.6, monte: -16 * taille, t0: 18 * taille, t1: de(60, 120) * taille, vie: de(.8, 1.7), force: .7, entree: .06 })); }
    return T.fin;
  }
  return { exploser, flamber, eteindre, souffler, enfumer, poussiere, preparer };
})();
