"use strict";

// La pisse et la bière : un liquide qui s'écrase sur la vitre et qui coule. On calcule son relief case par case, la lumière fait le reste.
window.Liquide = (() => {
  const de = (a, b) => a + Math.random() * (b - a), borne = v => Math.max(0, Math.min(1, v)), cloche = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1;
  // La couleur quand c'est fin, puis quand c'est épais.
  const TEINTES = { pisse: [[250, 214, 78], [214, 146, 14]], biere: [[250, 186, 70], [176, 88, 10]], vomi: [[206, 178, 84], [138, 104, 34]] };
  // Ce qui flotte dedans : la mousse de la bière, les morceaux du reste. Et ce qu'on voit au travers.
  const DEDANS = { pisse: [255, 244, 220], biere: [255, 244, 220], vomi: [206, 92, 34] }, FOND = { pisse: .5, biere: .5, vomi: .84 };
  const GRAVITE = 2300, SEUIL = .16;

  // Une vitre mouillée. `depose` reste collé et sèche, `mobile` est refait à chaque image.
  function vitre(dans, l, h, teinte) {
    const c = document.createElement("canvas"), L = c.width = Math.ceil(l), H = c.height = Math.ceil(h);
    c.className = "vitre-mouillee";
    dans.append(c);
    const x = c.getContext("2d"), image = x.createImageData(L, H), pixels = image.data, depose = new Float32Array(L * H), mobile = new Float32Array(L * H), mousse = new Float32Array(L * H), [fin, epais] = TEINTES[teinte], MOUSSE = DEDANS[teinte], fond = FOND[teinte];
    // Un grain fixe : une traînée qui sèche se casse en perles au lieu de s'effacer d'un bloc.
    const g = Float32Array.from({ length: 1024 }, Math.random), bruit = (i, j) => { const a = i / 7, b = j / 9, p = Math.floor(a), q = Math.floor(b), u = a - p, w = b - q, v = (s, t) => g[(t & 31) << 5 | s & 31]; return (v(p, q) * (1 - u) + v(p + 1, q) * u) * (1 - w) + (v(p, q + 1) * (1 - u) + v(p + 1, q + 1) * u) * w; };
    const bord = { x0: L, x1: 0, y0: H, y1: 0 }, gouttes = [], vols = [];
    let avant = performance.now(), age = 0, semer = null, arreter = 0, fini;
    const promesse = new Promise(r => { fini = r; });

    // Une bosse de liquide : `mode` 0 s'ajoute, 1 garde le plus haut, 2 s'ajoute sans déborder.
    function bosse(champ, cx, cy, r, force, mode = 0, long = 1) {
      const x0 = Math.max(1, Math.floor(cx - r)), x1 = Math.min(L - 2, Math.ceil(cx + r)), y0 = Math.max(1, Math.floor(cy - r * long)), y1 = Math.min(H - 2, Math.ceil(cy + r * long));
      if (x0 > x1 || y0 > y1) return;
      if (x0 < bord.x0) bord.x0 = x0; if (x1 > bord.x1) bord.x1 = x1; if (y0 < bord.y0) bord.y0 = y0; if (y1 > bord.y1) bord.y1 = y1;
      const rr = r * r;
      for (let j = y0; j <= y1; j++) for (let i = x0, dy = (j - cy) / long; i <= x1; i++) {
        const d = (i - cx) * (i - cx) + dy * dy; if (d >= rr) continue;
        const q = 1 - d / rr, v = q * q * force, k = j * L + i;
        champ[k] = mode === 1 ? Math.max(champ[k], v) : mode ? Math.max(champ[k], Math.min(.95, champ[k] + v)) : champ[k] + v;
      }
    }
    // Une goutte qui descend en laissant sa trace. Plus elle est grosse, plus elle file ; elle accroche, elle repart, elle maigrit.
    function goutte(gx, gy, r) { gouttes.push({ x: gx, y: gy, r, v: 0, colle: de(0, .35), pente: 0, but: 0 }); }
    // Une éclaboussure en l'air, qui finit collée ou qui tombe.
    function voler(gx, gy, vx, vy, r, vie, colle) { vols.push({ x: gx, y: gy, vx, vy, r, vie, age: 0, colle }); }

    function avancer(dt) {
      age += dt;
      if (semer) semer(age, dt);
      for (let k = vols.length; k--;) {
        const p = vols[k]; p.age += dt; p.vy += GRAVITE * dt * (p.poids === undefined ? .6 : p.poids); p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.age >= p.vie || p.y > H + 20) { vols.splice(k, 1); if (p.arrive) p.arrive(p); else if (p.colle && p.y < H) { bosse(depose, p.x, p.y, p.r * 1.25, .75, 1); if (p.r > 3.4 && Math.random() < .5) goutte(p.x, p.y, p.r); } }
      }
      for (let k = gouttes.length; k--;) {
        const p = gouttes[k];
        if (p.colle > 0) { p.colle -= dt; p.v *= Math.exp(-9 * dt); } else { p.v += (Math.pow(p.r / 6, 2) * 330 - p.v) * Math.min(1, dt * 3.2); if (Math.random() < dt * .7) p.colle = de(.05, .45); }
        if (Math.random() < dt * 5) p.but = de(-.24, .24);
        p.pente += (p.but - p.pente) * Math.min(1, dt * 6);
        const pas = p.v * dt, n = Math.max(1, Math.ceil(pas / 2.5));
        for (let s = 0; s < n; s++) { p.y += pas / n; p.x += pas / n * p.pente; bosse(depose, p.x, p.y, p.r * .82, .44, 1); }
        p.r -= pas * .0055;
        if (p.r < 2.3 || p.y > H + 14) { if (p.y < H) bosse(depose, p.x, p.y, p.r * 1.3, .8, 1); gouttes.splice(k, 1); }
      }
    }

    function peindre(dt) {
      // On nettoie et on refait seulement ce qui est mouillé.
      const { x0, x1, y0, y1 } = bord; if (x0 > x1) return;
      const seche = Math.exp(-dt * .3), retombe = teinte === "vomi" ? 1 : Math.exp(-dt * .9);
      for (let j = y0; j <= y1; j++) mobile.fill(0, j * L + x0, j * L + x1 + 1);
      gouttes.forEach(p => { const e = 1 + Math.min(.7, p.v / 420); bosse(mobile, p.x, p.y, p.r * 1.35, 1.15, 0, e); });
      vols.forEach(p => bosse(mobile, p.x, p.y, p.r * 1.3, 1.1, 0, p.etire || 1));
      const X0 = Math.max(1, bord.x0 - 1), X1 = Math.min(L - 2, bord.x1 + 1), Y0 = Math.max(1, bord.y0 - 1), Y1 = Math.min(H - 2, bord.y1 + 1);
      const lire = k => Math.min(1.7, depose[k] + mobile[k]);
      for (let j = Y0; j <= Y1; j++) for (let i = X0; i <= X1; i++) {
        const k = j * L + i, o = k * 4;
        if (depose[k] > .002) depose[k] *= seche;
        if (mousse[k] > .01) mousse[k] *= retombe;
        const e = lire(k); if (e < .08) { if (pixels[o + 3]) pixels[o + 3] = 0; continue; }
        const s = SEUIL + (mobile[k] > .05 ? 0 : (bruit(i, j) - .35) * .2);
        if (e <= s) { if (pixels[o + 3]) pixels[o + 3] = 0; continue; }
        // La pente donne la lumière : sombre en haut, clair en bas comme dans une vraie goutte, et le reflet de la lampe.
        const gx = lire(k + 1) - lire(k - 1), gy = lire(k + L) - lire(k - L), z = 1 / Math.sqrt(1 + (gx * gx + gy * gy) * 7), nx = -gx * 2.65 * z, ny = -gy * 2.65 * z;
        const plein = borne((e - s) / .13), masse = borne((e - s) * 1.15), clair = .8 + ny * .62 + nx * .14, rayon = nx * -.34 + ny * -.62 + z * .71, eclat = rayon > .9 ? Math.pow((rayon - .9) * 10, 3) : 0, m = Math.min(1, mousse[k]) * plein;
        for (let q = 0; q < 3; q++) {
          const teint = (fin[q] + (epais[q] - fin[q]) * masse) * clair + 250 * eclat * (1 - m);
          pixels[o + q] = teint + (MOUSSE[q] * (.82 + ny * .3) - teint) * m;
        }
        pixels[o + 3] = 255 * plein * Math.min(1, fond + masse * .34 + eclat * .5 + m * .4);
      }
      x.putImageData(image, 0, 0, X0, Y0, X1 - X0 + 1, Y1 - Y0 + 1);
    }
    function tour(t) {
      if (!c.isConnected) return fini();
      const dt = Math.min(.12, Math.max(0, (t - avant) / 1000)); avant = t;
      for (let r = dt; r > 0; r -= .02) avancer(Math.min(.02, r));
      peindre(dt);
      if (arreter && age > arreter) return fini();
      requestAnimationFrame(tour);
    }
    requestAnimationFrame(tour);
    return { c, bosse, goutte, voler, vols, depose, mousse, semer(f) { semer = f; }, arreter(s) { arreter = age + s; }, fin: promesse };
  }

  // Le jet part de (px, py), s'écrase sur la vitre en (ix, iy), et tout dégouline. À la fin il n'a plus de pression.
  function pisser(dans, l, h, { px, py, ix, iy, dure = 2.7 }) {
    const V = vitre(dans, l, h, "pisse"), T = .46, vx = (ix - px) / T, vy = (iy - py) / T - GRAVITE * T / 2, debit = Math.max(240, Math.min(760, Math.hypot(vx, vy + GRAVITE * T / 2) / 3.4)), gros = Math.min(1.35, Math.max(1, l / 900));
    let reste = 0, suite = 0, a = 0, b = 0;
    V.semer((age, dt) => {
      if (age > dure) return V.arreter(6), V.semer(null);
      const p = age / dure, saccade = p > .84 ? (Math.sin(age * 21) > -.1 ? 1 : 0) : 1, force = Math.min(1, age * 5) * (p < .72 ? 1 : 1 - (p - .72) * 1.9) * (1 + Math.sin(age * 5.3) * .02 + Math.sin(age * 13.1) * .012);
      a += (de(-1, 1) - a) * Math.min(1, dt * 9); b += (de(-1, 1) - b) * Math.min(1, dt * 7);
      for (reste += dt * debit * saccade; reste > 1; reste--) {
        const r = de(3.4, 4.5) * gros * (.6 + .4 * force);
        V.vols.push({ x: px + de(-1, 1), y: py + de(-1, 1), vx: vx * force * (1 + a * .03) + de(-5, 5), vy: vy * (.45 + .55 * force) * (1 + b * .03) + de(-7, 7), poids: 1, r, age: -reste / debit, vie: T, etire: 1.25, arrive: e => {
          V.bosse(V.depose, e.x + cloche() * 17, e.y + cloche() * 10, de(9, 15) * gros, 48 / debit, 2);
          if (Math.random() < 76 / debit) V.voler(e.x + de(-6, 6), e.y, e.vx * de(-.05, .3) + de(-190, 190), -de(40, 330), de(1, 2.3), de(.16, .5), Math.random() < .35);
        } });
      }
      // Ça déborde : une goutte part de la flaque, plus ou moins loin du milieu.
      for (suite += dt * (age > T ? 7.5 : 0); suite > 1; suite--) V.goutte(ix - (ix - px) * (1 - force) * .8 + cloche() * 34, iy + de(2, 12), de(4.6, 8.6));
    });
    return V;
  }

  // Tout le dîner, de la bouche (px, py) jusqu'au voisin en (ix, iy). Épais, par à-coups, avec des morceaux.
  function vomir(dans, l, h, { px, py, ix, iy, dure = 1.6, taille = 1 }) {
    const V = vitre(dans, l, h, "vomi"), S = taille, T = .4, vx = (ix - px) / T, vy = (iy - py) / T - GRAVITE * T / 2, debit = Math.max(170, Math.min(420, Math.hypot(ix - px, iy - py) / T / (3.2 * S)));
    let reste = 0, suite = 0;
    const jet = depart => (age, dt) => {
      const a = age - depart; if (a > dure) return V.semer(null);
      const force = Math.min(1, a * 7) * (a < dure * .7 ? 1 : 1 - (a / dure - .7) * 1.7) * (1 + Math.sin(a * 17) * .09);
      for (reste += dt * debit; reste > 1; reste--) {
        const morceau = Math.random() < .1;
        V.vols.push({ x: px + de(-5, 5) * S, y: py + de(-3, 3) * S, vx: vx * force + de(-60, 60) * S, vy: vy * (.4 + .6 * force) + de(-55, 55) * S, poids: 1, r: de(4, 8.5) * S, age: -reste / debit, vie: T * de(.82, 1.12), etire: 1.1, arrive: e => {
          V.bosse(V.depose, e.x + cloche() * 13 * S, e.y + cloche() * 11 * S, de(8, 15) * S, .3, 2);
          if (morceau) { const mx = e.x + cloche() * 22 * S, my = e.y + cloche() * 18 * S; V.bosse(V.depose, mx, my, 5 * S, .9, 1); V.bosse(V.mousse, mx, my, de(2.6, 4.4) * S, 1.6, 1); }
          if (Math.random() < .2) V.voler(e.x, e.y, de(-230, 230) * S, -de(60, 330) * S, de(1.2, 3) * S, de(.14, .4), true);
        } });
      }
      for (suite += dt * (a > T ? 10 : 0); suite > 1; suite--) V.goutte(ix + cloche() * 40 * S, iy + de(0, 16) * S, de(5, 9.5) * Math.min(1.3, S));
    };
    let debut = 0; V.semer((age, dt) => { debut = age; V.semer(jet(debut)); });
    return { encore(d) { dure = d; V.semer((age) => { V.semer(jet(age)); }); } };
  }

  // Un verre entier dans la vitre : l'étoile de gouttes, la mousse, puis les coulures.
  function eclabousser(dans, l, h, x, y, taille = 1) {
    const V = vitre(dans, l, h, "biere"), S = taille;
    for (let k = 0; k < 34; k++) { const a = de(0, 6.28), d = Math.pow(Math.random(), .8) * 46 * S; V.bosse(V.depose, x + Math.cos(a) * d, y + Math.sin(a) * d * .9, de(14, 27) * S, .3, 2); }
    for (let k = 0; k < 30; k++) { const a = de(0, 6.28), d = Math.pow(Math.random(), .7) * 52 * S; V.bosse(V.mousse, x + Math.cos(a) * d, y - 8 + Math.sin(a) * d * .8, de(10, 22) * S, .5, 2); }
    // Des rayons : de grosses gouttes près du choc, de plus en plus fines au loin.
    for (let k = 0; k < 95; k++) { const a = de(0, 6.28), loin = Math.pow(Math.random(), 1.5), v = (240 + loin * 1150) * S; V.voler(x + Math.cos(a) * 26 * S, y + Math.sin(a) * 24 * S, Math.cos(a) * v, Math.sin(a) * v, (1.2 + (1 - loin) * de(1, 4.6)) * S, de(.07, .17), true); }
    for (let k = 0; k < 13; k++) V.goutte(x + cloche() * 62 * S, y + de(6, 42) * S, de(5, 9.8));
    V.arreter(9);
    return V;
  }
  return { pisser, vomir, eclabousser };
})();
