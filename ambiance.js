"use strict";

// Le bordel ambiant : dès que personne ne touche l'écran, il se passe une connerie dans le bar.
// Rien ici ne bloque un bouton, et rien n'arrive pendant une épreuve chronométrée ou un secret.
window.Ambiance = (() => {
  const zone = document.createElement("div");
  zone.id = "betises"; zone.setAttribute("aria-hidden", "true");
  document.body.append(zone);
  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  let dernier = Date.now(), suivante = Date.now() + 12000, occupe = false, vie = 0, sac = [], finir = () => {};

  /* ---------- Outils ---------- */
  const L = () => innerWidth, H = () => innerHeight, rem = n => n * parseFloat(getComputedStyle(document.documentElement).fontSize);
  const de = (a, b) => a + Math.random() * (b - a), unDe = t => t[hasard(t.length)];
  const son = f => { if (!etat.muet) f(); };
  // Le vrai bruit, sinon le fabriqué. Changer d'écran les coupe tous.
  let enCours = [];
  const bruit = (nom, reglages, repli) => { const b = bruiter(nom, reglages, repli); if (b && b.couper) enCours.push(b); return b; };
  // Une connerie balayée ne reprend jamais la main : ses attentes ne finissent plus, ses effets en retard sautent.
  const tantQue = p => { const n = vie; return new Promise(r => { p.then(() => { if (n === vie) r(); }); }); };
  const attendre = ms => tantQue(new Promise(r => setTimeout(r, ms)));
  const plusTard = (f, ms) => { attendre(ms).then(f); };
  function mettre(classe, html = "", style = {}) {
    const e = document.createElement("div");
    e.className = classe; e.innerHTML = html;
    for (const k in style) e.style.setProperty(k, style[k]);
    zone.append(e);
    return e;
  }
  const bouger = (e, etapes, options) => tantQue(e.animate(etapes, { fill: "both", ...options }).finished.catch(() => {}));
  // Une réplique, comme un sous-titre de film. Entre crochets, ce que le son ne dit pas. Jamais de bruit écrit.
  function replique(texte, x, y, ms = 1700) {
    const e = mettre(texte[0] === "[" ? "replique note" : "replique", "<b></b>", { "--ms": `${ms}ms` }), b = e.firstChild;
    b.textContent = texte.replace(/ ([:!?»])/g, "\u00A0$1");
    // Jamais coupée au bord.
    const d = b.offsetWidth / 2 + rem(.5), h = b.offsetHeight / 2 + rem(.5);
    e.style.left = `${Math.max(d, Math.min(L() - d, x))}px`; e.style.top = `${Math.max(h, Math.min(H() - h, y))}px`;
    setTimeout(() => e.remove(), ms);
  }
  function secouer() { document.body.classList.add("secousse"); setTimeout(() => document.body.classList.remove("secousse"), 500); }
  const tetes = e => ["gris", "chien", "roux"].forEach(q => Animaux.visage(q, e));
  // Tout le monde sursaute, puis se calme (sauf si quelqu'un parle).
  function sursaut(ms = 1300) { if (document.getElementById("parole").className) return; tetes("choque"); setTimeout(() => { if (!document.getElementById("parole").className) tetes(""); }, ms); }

  /* ---------- La casse ---------- */
  const VERRES = ["#9FE3C0", "#FFC66B", "#BFE6FF", "#7BD98F", "#F2A38E"];
  function briser(x, y, teinte = unDe(VERRES)) {
    bruit("verre", { volume: .8 }, () => { cri(2600, 420, .16, .16, 0, 1.6); sonner([4200, 3100, 5200, 3600, 4700], .035, "triangle", .05); });
    const flaque = mettre("flaque", "", { left: `${x}px`, top: `${y}px`, "--verre": teinte });
    bouger(flaque, [{ transform: "translate(-50%,-50%) scale(.1)", opacity: .9 }, { transform: "translate(-50%,-50%) scale(1)", opacity: .85, offset: .2 }, { transform: "translate(-50%,-50%) scale(1.08)", opacity: 0 }], { duration: 2600, easing: "ease-out" }).then(() => flaque.remove());
    for (let k = 0; k < 13; k++) {
      const goutte = k > 8, t = goutte ? de(5, 10) : de(9, 24), e = mettre(goutte ? "goutte" : "eclat", "", { left: `${x}px`, top: `${y}px`, width: `${t}px`, height: `${t * de(.7, 1.5)}px`, "--verre": teinte, "--p": `${hasard(60)}%` });
      const dx = de(-95, 95), haut = de(30, 110), r = de(-500, 500);
      bouger(e, [{ transform: "translate(-50%,-50%)", easing: "cubic-bezier(.1,.7,.4,1)" }, { transform: `translate(${dx * .6}px,${-haut}px) rotate(${r * .5}deg)`, offset: .38, easing: "cubic-bezier(.6,0,.9,.5)" }, { transform: `translate(${dx}px,${de(4, 26)}px) rotate(${r}deg)`, opacity: 1, offset: .8 }, { transform: `translate(${dx}px,30px) rotate(${r}deg)`, opacity: 0 }], { duration: de(800, 1250) }).then(() => e.remove());
    }
  }
  // Une bouteille bascule, tombe et pète. L'originale, sur l'étagère, revient après.
  async function tomber(img, r, vers, bas) {
    const e = mettre("bouteille-folle", `<img src="${img}" alt="">`, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.width}px`, height: `${r.height}px` });
    await bouger(e, [{ transform: "none" }, { transform: `rotate(${vers * 9}deg)`, offset: .3 }, { transform: `rotate(${vers * -5}deg)`, offset: .55 }, { transform: `rotate(${vers * 32}deg)` }], { duration: 480, easing: "ease-in-out" });
    const chute = bas - r.y - r.height * .7;
    await bouger(e, [{ transform: `rotate(${vers * 32}deg)` }, { transform: `translate(${vers * de(18, 46)}px,${chute}px) rotate(${vers * de(150, 290)}deg)` }], { duration: Math.max(320, Math.sqrt(chute) * 27), easing: "cubic-bezier(.5,0,.95,.6)" });
    if (!e.isConnected) return;
    const f = e.getBoundingClientRect();
    e.remove();
    briser(f.x + f.width / 2, bas);
  }

  /* ---------- Où on marche ---------- */
  function rebord() {
    const etagere = [...document.querySelectorAll(".etagere")].filter(e => { const r = e.getBoundingClientRect(); return r.x > -5 && r.x < L() / 2; });
    if (etagere.length) {
      const e = unDe(etagere), r = e.getBoundingClientRect();
      return { y: r.bottom - rem(2.5), x0: r.x, x1: r.right, vraies: [...e.querySelectorAll(".bouteille")] };
    }
    const c = document.querySelector("#app .carton");
    if (c) { const r = c.getBoundingClientRect(); if (r.top > rem(9) && r.top < H() * .72) return { y: r.top, x0: r.x, x1: r.right, vraies: [] }; }
    return { y: H() - rem(1), x0: 0, x1: L(), vraies: [] };
  }
  const bete = (planche, largeur, vers) => mettre(`marcheur ${planche}`, `<i style="background-image:url(images/${planche}.webp)"></i>`, { width: `${largeur}px`, "--vers": vers });

  /* ---------- Les conneries ---------- */
  // Un chat se balade et pousse les bouteilles, exprès, en vous regardant.
  const POUSSE = ["Vous y teniez ?", "Regarde-moi bien.", "Elle allait tomber.", "C'est la gravité, ça. Pas moi.", "Celle-là, j'l'aime pas."], POUSSE_ENCORE = ["Et celle-là ?", "J'ai pas fini.", "Encore une.", "Personne m'a dit non.", "Ça me détend."];
  async function promenade() {
    const q = Math.random() < .6 ? "gris" : "roux", vers = Math.random() < .5 ? 1 : -1, bord = rebord(), l = Math.min(rem(9.5), L() * .4), n = vie, revenir = sortir(q);
    let cibles;
    if (bord.vraies.length) cibles = melanger([...bord.vraies]).slice(0, 2).map(b => ({ b, img: b.querySelector("img").src, r: b.getBoundingClientRect() }));
    else {
      const h = Math.min(rem(5.2), H() * .1), w = h * .32, noms = melanger(JEUX.map(j => j.flacon)).slice(0, 2);
      cibles = noms.map((f, k) => {
        const x = bord.x0 + (bord.x1 - bord.x0) * (k ? de(.7, .86) : de(.12, .3)), e = mettre("bouteille-folle", `<img src="images/b-${f}.webp" alt="">`, { left: `${x}px`, top: `${bord.y - h}px`, width: `${w}px`, height: `${h}px` });
        bouger(e, [{ transform: "translateY(60%) scale(0)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 350, easing: "cubic-bezier(.3,1.6,.5,1)" });
        return { b: e, img: `images/b-${f}.webp`, r: { x, y: bord.y - h, width: w, height: h } };
      });
    }
    cibles.sort((a, b) => (a.r.x - b.r.x) * vers);
    const chat = bete(`${q}-marche`, l, vers);
    chat.style.top = `${bord.y - l * .75 + 2}px`;
    let x = vers > 0 ? -l : L();
    const vitesse = 105; // pixels par seconde
    chat.style.left = "0"; chat.style.transform = `translateX(${x}px)`;
    const aller = async vise => { const d = Math.abs(vise - x) / vitesse * 1000; await bouger(chat, [{ transform: `translateX(${x}px)` }, { transform: `translateX(${vise}px)` }], { duration: d, easing: "linear" }); x = vise; };
    for (const c of cibles) {
      await aller(vers > 0 ? c.r.x - l * .9 : c.r.x + c.r.width - l * .1);
      if (n !== vie) return;
      // Il s'arrête. Il vous mate. Il pousse.
      chat.classList.add("arret");
      if (q === "gris") chat.firstChild.style.backgroundImage = "url(images/gris-patte.webp)";
      if (q === "gris") chat.classList.add("patte");
      replique(unDe(c === cibles[0] ? POUSSE : POUSSE_ENCORE), x + l * (vers > 0 ? .8 : .2), bord.y - l * .8, 1500);
      await attendre(1350);
      if (n !== vie) return;
      c.b.style.opacity = "0";
      bruit("pousse", { volume: .7 }, () => sonner([300, 240], .05, "square", .05));
      tomber(c.img, c.r, vers, Math.min(H() - rem(1.4), bord.y + Math.max(rem(9), H() * .32))).then(sursaut);
      if (bord.vraies.length) setTimeout(() => { c.b.style.opacity = ""; if (c.b.isConnected) c.b.animate([{ transform: "translateY(12%) scale(.2)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.3,1.6,.5,1)" }); }, 4200);
      else c.b.remove();
      await attendre(420);
      chat.classList.remove("arret", "patte");
      chat.firstChild.style.backgroundImage = `url(images/${q}-marche.webp)`;
    }
    await aller(vers > 0 ? L() + 10 : -l - 10);
    chat.remove(); revenir();
  }
  // Le clebs traverse à fond avec son sauciflard. Sauf que c'est un bâton de dynamite.
  async function dynamite() {
    const vers = Math.random() < .5 ? 1 : -1, l = Math.min(rem(10), L() * .42), n = vie, chien = bete("chien-court", l, vers), revenir = sortir("chien");
    chien.style.top = `${H() - l * .75 - rem(.6)}px`; chien.style.left = "0";
    chien.insertAdjacentHTML("beforeend", `<span class="meche">${"<i></i>".repeat(5)}</span>`);
    bruit("halete", { volume: .7, boucle: 2.3 }); bruit("etincelles", { volume: .4, boucle: 2.6 }, () => sonner([2600, 3300, 2900, 3400], .02, "square", .016));
    await bouger(chien, [{ transform: `translateX(${vers > 0 ? -l : L()}px)` }, { transform: `translateX(${vers > 0 ? L() + 10 : -l - 10}px)` }], { duration: 2300, easing: "linear" });
    chien.remove(); setTimeout(revenir, 900);
    if (n !== vie) return;
    await attendre(550);
    if (n !== vie) return;
    Feu.exploser(zone, L(), H(), vers > 0 ? L() : 0, H() * .8, Math.max(1.1, Math.min(2, Math.min(L(), H()) / 380)));
    bruit("explosion", { volume: 1 }, () => { cri(160, 32, .9, .5, 0, 1.6); cri(70, 28, 1.2, .5, .05, .8); });
    secouer(); sursaut(1800); vibrer(120);
    await attendre(1500);
    Animaux.crier("chien", unDe(["C'était pas du porc.", "J'ai plus de sourcils.", "Ça avait un goût d'été.", "J'entends plus rien. C'est reposant.", "J'en reprendrais bien un."]), 2400);
  }
  // Le lustre se décroche, pend au bout de son fil et remonte.
  async function lustre() {
    const p = document.querySelector("#bar .pendule");
    bruit("etincelles", { volume: .6 }, () => sonner([900, 200, 1100, 180], .05, "square", .04));
    const r = p.querySelector("svg").getBoundingClientRect();
    etincelles(r.x + r.width / 2, r.y + r.height * .4);
    if (!bruit("ferraille", { volume: 1, dans: .28 })) plusTard(() => son(() => { cri(500, 70, .4, .3, 0, 1); sonner([90, 60], .1, "sawtooth", .2); }), 480);
    plusTard(() => { bruit("grince", { volume: .35, dans: 1.1 }); bruit("grince", { volume: .22, dans: 2 }); secouer(); sursaut(); }, 480);
    plusTard(() => replique(unDe(["[c'est aux normes]", "[ça fait ça depuis 1998]", "[le patron est au courant]"]), L() / 2, H() * .3, 2000), 1500);
    await bouger(p, [{ transform: "rotate(0)" }, { transform: "translateY(9.500rem) rotate(4deg)", offset: .13, easing: "ease-out" }, { transform: "translateY(7rem) rotate(-15deg)", offset: .24 }, { transform: "translateY(8.500rem) rotate(13deg)", offset: .38 }, { transform: "translateY(8rem) rotate(-9deg)", offset: .52 }, { transform: "translateY(8.200rem) rotate(5deg)", offset: .66 }, { transform: "translateY(8rem) rotate(0)", offset: .78 }, { transform: "translateY(0) rotate(0)" }], { duration: 3800, fill: "none" });
  }
  function etincelles(x, y, n = 14) {
    for (let k = 0; k < n; k++) {
      const e = mettre("etincelle", "", { left: `${x}px`, top: `${y}px` }), a = de(0, 6.28), d = de(25, 90);
      bouger(e, [{ transform: `rotate(${a}rad) translateX(0) scale(1)`, opacity: 1 }, { transform: `rotate(${a}rad) translateX(${d}px) scale(.3)`, opacity: 0 }], { duration: de(300, 750), delay: hasard(250), easing: "ease-out" }).then(() => e.remove());
    }
  }
  // Quelqu'un a renversé du rhum près d'un gros joint.
  async function flambee() {
    const n = vie;
    Feu.flamber(zone, L(), H(), 2.4);
    bruit("feu", { volume: 1, boucle: 2.6 }, () => { const b = bruitContinu(420, .09); setTimeout(() => b.couper(), 2300); });
    setTimeout(() => { if (n === vie) replique(unDe(["Cherchez pas. C'est mon joint.", "Qui a mis du rhum sous mon joint ?", "Bougez pas, j'm'en rallume un dessus."]), L() / 2, H() * .6, 1900); }, 400);
    sursaut(2200);
    await attendre(2300);
    // L'extincteur.
    if (n !== vie) return;
    Feu.eteindre(zone, L(), H());
    bruit("extincteur", { volume: .8 }, () => { const b = bruitContinu(3200, .07); setTimeout(() => b.couper(), 800); });
    await attendre(1700);
  }
  // Une chope balancée du fond de la salle finit dans l'écran.
  async function chope() {
    const x = de(.25, .75) * L(), y = de(.3, .68) * H(), n = vie;
    const v = mettre("chope", `<img src="images/chope.webp" alt="">`, { left: `${x}px`, top: `${y}px` });
    await bouger(v, [{ transform: `translate(-50%,-50%) translate(${de(-60, 60)}px,-120px) scale(.12) rotate(0)`, opacity: .4 }, { transform: "translate(-50%,-50%) scale(1.9) rotate(600deg)", opacity: 1 }], { duration: 620, easing: "cubic-bezier(.5,0,.9,.5)" });
    v.remove();
    if (n !== vie) return;
    const f = mettre("fele", `<img src="images/felure.webp" alt="" style="transform:rotate(${hasard(360)}deg)">`, { left: `${x}px`, top: `${y}px` });
    const b = mettre("mouille"); Liquide.eclabousser(b, L(), H(), x, y); zone.append(f);
    bruit("vitre", { volume: .9 }); briser(x, y, "#FFC24A"); secouer(); vibrer(60);
    Animaux.crier(unDe(["gris", "chien", "roux"]), unDe(["Ma bière.", "C'est pas moi.", "Elle était pleine, en plus.", "Quelqu'un vous aime pas.", "Bon. Ça, c'est votre vitre."]), 2000);
    await attendre(3200);
    await Promise.all([f, b].map(e => bouger(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 900 })));
    f.remove(); b.remove();
  }
  // Le néon fait des siennes. Trois baisses lentes, pas de stroboscope.
  async function courtJus() {
    const x = de(.1, .9) * L();
    document.body.classList.add("court-jus");
    for (let k = 0; k < 3; k++) { etincelles(x, rem(3), 10); bruit("etincelles", { volume: .7 }, () => sonner([120, 90, 130], .05, "sawtooth", .05)); await attendre(620); }
    Animaux.crier(unDe(["roux", "gris"]), unDe(["J'ai pissé sur la prise.", "C'est normal, ça ?", "Personne touche au mur.", "J'ai vu ma mère."]), 2200);
    sursaut();
    await attendre(500);
    document.body.classList.remove("court-jus");
  }
  // Une bête s'écrase contre l'écran et glisse en griffant tout.
  async function glissade() {
    const q = unDe(["gris", "roux", "chien"]), x = de(.3, .7) * L();
    const e = mettre("glisse", `<img src="images/${q}-corps.webp" alt=""><img src="images/${q}-choque.webp" alt="">`, { left: `${x}px` }), l = e.offsetWidth;
    const g = mettre("griffures", "<i></i><i></i><i></i><u></u><i></i><i></i><i></i>", { left: `${x}px`, width: `${l * .8}px` });
    bruit("corps", { volume: .9, dans: .2 }, () => cri(300, 90, .12, .3, 0, 1)); vibrer(50);
    await bouger(e, [{ transform: "translate(-50%,-105%) scale(.8)" }, { transform: "translate(-50%,6vh) scale(1.12,.95)", offset: .5, easing: "ease-out" }, { transform: "translate(-50%,4vh) scale(1)" }], { duration: 420, easing: "ease-in" });
    await attendre(500);
    if (!e.isConnected) return;
    bruit("griffes", { volume: .5 }, () => { for (let k = 0; k < 4; k++) cri(2100, 1500, .4, .05, k * .42, .3); });
    replique(unDe(["J'avais pas vu la vitre.", "Faites comme si j'étais pas là.", "J'maîtrise.", "[personne ne l'aide]"]), L() / 2, H() * .16, 2000);
    bouger(g, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 2000, easing: "ease-in" });
    await bouger(e, [{ transform: "translate(-50%,4vh)" }, { transform: "translate(-50%,104vh)" }], { duration: 2100, easing: "cubic-bezier(.4,.1,.8,.7)" });
    e.remove();
    await attendre(700);
    await bouger(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 700 });
    g.remove();
  }
  // Le rouquin descend du plafond la tête en bas, souffle sa fumée et remonte.
  async function plafond() {
    const x = de(.25, .75) * L(), e = mettre("plafond", Animaux.html("roux"), { left: `${x}px` });
    bruit("grince", { volume: .4 });
    await bouger(e, [{ transform: "translate(-50%,-100%) rotate(180deg)" }, { transform: "translate(-50%,-18%) rotate(176deg)", offset: .8 }, { transform: "translate(-50%,-24%) rotate(181deg)" }], { duration: 1100, easing: "cubic-bezier(.3,1.2,.5,1)" });
    await Animaux.geste("roux", "taffe");
    await bouger(e, [{ transform: "translate(-50%,-24%) rotate(181deg)" }, { transform: "translate(-50%,-110%) rotate(180deg)" }], { duration: 500, easing: "ease-in" });
    e.remove();
  }

  // Une place libre : entre la carte et les boutons s'il y a du vide, sinon en bas de l'écran.
  function creux(voulu) {
    const c = document.querySelector("#app .carton"), a = document.querySelector("#app > .actions"), rc = c && c.getBoundingClientRect(), ra = a && a.getBoundingClientRect();
    if (rc && ra && ra.top - rc.bottom > rem(9)) return { bas: ra.top - 4, haut: Math.min(voulu, ra.top - rc.bottom - 8) };
    return { bas: H() - 4, haut: Math.min(voulu, H() * .36) };
  }
  // Tout ce qui se lit ou se touche en ce moment. Une connerie ne passe pas devant.
  function lisible() {
    const pris = [], app = document.getElementById("app"), ajouter = r => { if (r.height > 2 && r.width > 2 && r.bottom > 0 && r.top < H()) pris.push(r); };
    app.querySelectorAll("button, .carton, .cible, .enseigne").forEach(x => { if (getComputedStyle(x).visibility !== "hidden") ajouter(x.getBoundingClientRect()); });
    const textes = document.createTreeWalker(app, NodeFilter.SHOW_TEXT), zone = document.createRange();
    while (textes.nextNode()) if (textes.currentNode.data.trim()) { zone.selectNodeContents(textes.currentNode); ajouter(zone.getBoundingClientRect()); }
    const p = document.getElementById("parole"); if (p.className) ajouter(p.getBoundingClientRect());
    return pris;
  }
  // L'encoche en haut et la barre en bas de l'iPhone : rien ne doit s'y glisser.
  const sonde = document.createElement("div"); sonde.className = "sonde"; document.body.append(sonde);
  const bords = () => { const c = getComputedStyle(sonde); return { haut: parseFloat(c.paddingTop) || 0, bas: parseFloat(c.paddingBottom) || 0 }; };
  // Entre ces deux abscisses, la plus grande bande libre.
  function vide(x0 = 0, x1 = L()) {
    const pris = lisible().filter(r => r.right > x0 && r.left < x1).map(r => [r.top, r.bottom]); pris.push([H(), H()]); pris.sort((a, b) => a[0] - b[0]);
    let y = bords().haut + 4, mieux = { y: 0, h: 0 };
    for (const [a, b] of pris) { if (a - y > mieux.h) mieux = { y, h: a - y }; y = Math.max(y, b + 4); }
    return mieux;
  }
  // Le plus grand trou pour un cadre de cette forme (largeur / hauteur), au milieu de préférence.
  function trou(forme) {
    const m = Math.max(12, L() * .035), haut = bords().haut + m, fond = H() - bords().bas - m;
    const pris = lisible().map(r => ({ l: r.left - 8, t: r.top - 8, r: r.right + 8, b: r.bottom + 8 })), ys = [haut, ...pris.map(r => r.b)].filter(y => y >= haut), xs = [m, ...pris.map(r => r.r), ...Array.from({ length: 24 }, (_, k) => k / 24 * L())].filter(x => x >= m);
    let mieux = { h: 0, note: 0 };
    for (const y of ys) for (const x of xs) {
      let h = Math.min(fond - y, (L() - m - x) / forme, rem(22));
      for (const o of pris) if (o.r > x && o.b > y) h = Math.min(h, Math.max((o.l - x) / forme, o.t - y));
      const note = h * (1 - Math.abs(x + h * forme / 2 - L() / 2) / L() * .8);
      if (h > 0 && note > mieux.note) mieux = { x, y, h, w: h * forme, note };
    }
    return mieux;
  }
  // Deux bêtes face à face au comptoir, en plus gros, là où il n'y a rien à lire. Chacune a son lot de têtes.
  function face(qa, ta, qb, tb) {
    const c = document.querySelector(".clients"), r = c && c.getBoundingClientRect();
    if (!teteGris() || !r.height) return null;
    const l0 = r.height * .88, ecart = Math.min(l0 * .5, L() / 2 - l0 * .42), place = vide(L() / 2 - ecart - l0 * .3, L() / 2 + ecart + l0 * .3), bas = Math.min(r.bottom, place.y + place.h) - place.y, h = Math.min(bas - 6, rem(19)), l = h * .8;
    if (h < rem(6)) return null;
    const e = mettre("malaise", "", { left: "0", right: "0", top: `${place.y}px`, height: `${bas}px` }), retours = [sortir(qa), sortir(qb)];
    const bete = (q, tetes, cote) => {
      const b = document.createElement("div"), cx = L() / 2 + cote * Math.min(l * .56, L() / 2 - l * .44); b.className = "malade";
      b.innerHTML = `<img src="images/${q}-corps.webp" alt=""><div>${tetes.map(t => `<img data-t="${t}" src="images/${q}-${t}.webp" alt="">`).join("")}</div>`;
      b.style.cssText = `width:${l}px;height:${h}px;left:${cx - l / 2}px;top:${bas - h}px`; e.append(b);
      const tete = b.lastChild, changer = t => { [...tete.children].forEach(i => { i.style.visibility = i.dataset.t === t ? "visible" : "hidden"; }); }; changer(tetes[0]);
      bouger(b, [{ transform: "translateY(101%)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,1.2,.5,1)" });
      return { b, tete, cx, changer, dit: (txt, ms) => replique(txt, cx, place.y + rem(1.2), ms) };
    };
    const a = bete(qa, ta, -1), b = bete(qb, tb, 1);
    return { e, a, b, l, h, bas, y: place.y, async finir() { await Promise.all([a.b, b.b].map(x => bouger(x, [{ transform: "none" }, { transform: "translateY(102%)" }], { duration: 380, easing: "ease-in" }))); e.remove(); retours.forEach(f => f()); } };
  }
  // Ils se foutent sur la gueule : ça roule d'un bout à l'autre du comptoir, les poils volent.
  async function castagne(F, planche, teintes, ms) {
    F.a.b.style.visibility = F.b.b.style.visibility = "hidden"; F.a.tete.querySelectorAll("img").forEach(i => { i.style.visibility = "hidden"; }); F.b.tete.querySelectorAll("img").forEach(i => { i.style.visibility = "hidden"; });
    const w = Math.min(L() * .72, F.h * 1.25), t = document.createElement("i"), c = L() / 2 - w / 2, d = Math.min(L() / 2 - w * .5, w * .45), haut = F.bas - w * .75; t.className = "tas";
    t.style.cssText = `width:${w}px;height:${w * .75}px;top:${haut}px;background-image:url(images/${planche}.webp)`; F.e.append(t);
    bruit("rage", { volume: .9 }, () => { for (let k = 0; k < 5; k++) cri(700 + k * 90, 300, .3, .2, k * .4, .8); }); bruit("corps", { volume: .8, dans: .1 }); bruit("verre", { volume: .6, dans: .9 }); bruit("griffes", { volume: .5, dans: .5 });
    if (planche.includes("chien")) bruit("jappe", { volume: .8, dans: .3 }); vibrer([60, 50, 60, 50, 120]);
    Feu.poussiere(F.e, L(), F.bas, L() / 2, F.bas, .7);
    for (let k = 0; k < Math.round(ms / 110); k++) plusTard(() => {
      const r = t.getBoundingClientRect(), p = document.createElement("i"), g = de(.35, .8), dx = de(-1, 1) * w * .6; p.className = "touffe";
      p.style.cssText = `left:${r.x + w * de(.3, .7)}px;top:${haut + w * de(.2, .5)}px;width:${g}rem;height:${g * .7}rem;background:${unDe(teintes)}`; F.e.append(p);
      bouger(p, [{ transform: "none", opacity: 1, easing: "cubic-bezier(.1,.7,.4,1)" }, { transform: `translate(${dx * .7}px,${-de(20, 90)}px) rotate(${de(-200, 200)}deg)`, opacity: 1, offset: .35, easing: "ease-in-out" }, { transform: `translate(${dx}px,${w * .4}px) rotate(${de(-500, 500)}deg)`, opacity: 0 }], { duration: de(900, 1700) }).then(() => p.remove());
    }, k * 110);
    await bouger(t, [0, -1, .8, -.5, 1, 0].map((x, k) => ({ transform: `translate(${c + x * d}px,${k % 2 ? -w * .05 : 0}px) rotate(${x * 7}deg)` })), { duration: ms, easing: "linear" });
    t.remove(); bruit("corps", { volume: .6 });
    F.a.b.style.visibility = F.b.b.style.visibility = "";
  }
  // Le gris n'a plus rien à boire. Il lui reste le joint du voisin.
  async function vol() {
    const F = face("gris", ["clin", "tete", "choque", "rire", "joint", "rage"], "roux", ["tete", "clin", "nu", "rage", "parle"]); if (!F) return false;
    const { a: gris, b: roux, l } = F;
    gris.changer("tete");
    await attendre(700); roux.changer("clin");
    gris.dit(unDe(["J'ai arrêté de boire. J'suis à sec.", "Y a plus de pastis. Faut bien vivre.", "Il dort. Regardez-moi ce gros joint."]), 2000);
    await attendre(2100);
    gris.dit("[il fait celui qui s'étire]", 1500);
    await bouger(gris.b, [{ transform: "none" }, { transform: `translateX(${l * .16}px) rotate(5deg)`, offset: .4 }, { transform: `translateX(${l * .15}px) rotate(5deg)`, offset: .6 }, { transform: `translateX(${l * .4}px) rotate(10deg)` }], { duration: 1900, easing: "ease-in-out" });
    // Hop.
    gris.changer("joint"); roux.changer("nu"); bruit("pousse", { volume: .7, vitesse: 1.4 }, () => sonner([420, 640], .05, "triangle", .1));
    await bouger(gris.b, [{ transform: `translateX(${l * .4}px) rotate(10deg)` }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,1.4,.5,1)" });
    await attendre(1100);
    roux.dit(unDe(["Il est où, mon gros joint ?", "J'ai plus de goût dans la bouche.", "Y avait un truc, là. Un gros truc."]), 1900);
    await attendre(1000);
    const r = gris.b.getBoundingClientRect(), s = document.createElement("div"); s.className = "mouille"; F.e.append(s);
    Feu.souffler(s, L(), F.bas, r.x + l * .5, r.y - F.y + F.h * .55, { taille: l / 260, vx: -l * .55, vy: l * .1, debit: 24, dure: 1 }); bruit("souffle", { volume: .5 });
    await attendre(1000);
    gris.dit(unDe(["Quel joint ?", "J'vois pas de quoi tu parles.", "C'est une carotte."]), 1700);
    await attendre(1900);
    roux.changer("rage"); roux.dit(unDe(["T'as l'alcool. LAISSE-MOI LA WEED.", "Rends-moi mon fils.", "J't'ai tout donné. TOUT."]), 1500);
    await attendre(1400);
    await castagne(F, "bagarre-gris-roux", ["#F1E6D4", "#D98242", "#2A2522", "#CFC6B8"], 2600);
    gris.changer("choque"); roux.changer("tete");
    await attendre(700);
    roux.dit(unDe(["Chacun sa merde.", "Il est tout mouillé, maintenant.", "Voilà. À sa place."]), 1700);
    await attendre(1800);
    gris.changer("rire"); gris.dit(unDe(["J'ai eu le temps d'tirer trois lattes.", "Le clebs a deux têtes. C'est bien, hein ?", "J'recommence demain."]), 2000);
    await attendre(2100);
    await F.finir();
  }
  // Une engueulade pour rien, et ça part.
  async function bagarre() {
    const chien = Math.random() < .5, F = chien ? face("chien", ["tete", "choque", "rire"], "gris", ["tete", "rage", "rire", "choque"]) : face("gris", ["tete", "rage", "rire", "choque"], "roux", ["tete", "rage", "clin", "nu"]); if (!F) return false;
    const { a, b } = F, [un, deux, trois] = unDe(chien ? [["T'as léché mon verre.", "T'as pissé dans ma gamelle.", "Elle était meilleure."], ["Rends la cacahuète.", "Quelle cacahuète ?", "Celle que tu mâches."], ["Tu pues l'alcool.", "Tu pues le chien.", "J'suis un chien."]] : [["Pousse ton cul.", "C'est ma place depuis 1998.", "T'as quatre ans."], ["C'est à toi d'payer.", "J'ai payé la dernière fois.", "C'était en 2019."], ["T'as une tête de coussin.", "Répète ?", "De coussin. Mouillé."]]);
    await attendre(600); a.dit(un, 1500); await attendre(1650); b.dit(deux, 1500); await attendre(1650);
    a.dit(trois, 1300); await attendre(1350);
    a.changer(chien ? "choque" : "rage"); b.changer("rage"); await attendre(650);
    await castagne(F, chien ? "bagarre-chien-gris" : "bagarre-gris-roux", chien ? ["#2A2522", "#3A332E", "#F1E6D4"] : ["#F1E6D4", "#D98242", "#2A2522"], 3000);
    a.changer("choque"); b.changer(chien ? "choque" : "tete");
    await attendre(900); (chien ? b : a).dit(unDe(["[ils ne savent plus pourquoi]", "On disait quoi ?", "T'es mon meilleur pote."]), 1900);
    a.changer("rire"); if (chien) b.changer("rire");
    await attendre(2000);
    await F.finir();
  }
  // La bête qui part faire une connerie n'est plus au comptoir.
  const sortir = q => { document.body.classList.add("absent-" + q); return () => document.body.classList.remove("absent-" + q); };

  // Sa planche, de profil : sa largeur pour une porte haute de 1, ses proportions, et où ses pattes raclent, de la queue (0) à la truffe (1).
  const CLEBS = { large: .64, forme: 400 / 258, pattes: .94 };
  // Le clebs veut sortir. On lui ouvre. Il ne veut plus sortir.
  const DEHORS = ["Ouvre.", "J'vais chier sur le tapis.", "Y a un écureuil dehors. Il parle sur moi.", "Faut que j'pisse. Genre maintenant.", "Ouvre, ou j'te lèche."], FINALEMENT = ["Ah nan. Il pleut.", "Finalement nan.", "Ça caille. Ferme.", "J'sais plus pourquoi.", "Trop tard. C'est fait."];
  async function porte() {
    const n = vie, { bas, haut } = creux(rem(17)), l = haut * .6, droite = Math.random() < .5, x = droite ? L() - l - rem(.5) : rem(.5), revenir = sortir("chien");
    const p = mettre("porte", '<img src="images/porte.webp" alt=""><img class="ouverte" src="images/porte-ouverte.webp" alt="">', { left: `${x}px`, top: `${bas - haut}px`, width: `${l}px`, height: `${haut}px` });
    const loin = `translateX(${droite ? l + rem(1) : -l - rem(1)}px)`;
    await bouger(p, [{ transform: loin }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,1.3,.5,1)" });
    // Il gratte tout en bas, au milieu de la porte, le cul tourné vers la salle.
    const vers = droite ? 1 : -1, lc = haut * CLEBS.large, hd = lc / CLEBS.forme, lr = haut * .6, racle = x + l * (droite ? .76 : .24), cale = (large, point) => racle - large * (droite ? point : 1 - point), cours = async (de0, a) => {
      const c = bete("chien-court", lr, Math.sign(a - de0)); c.style.top = `${bas - lr * .75}px`; c.style.left = "0";
      await bouger(c, [{ transform: `translateX(${de0}px)` }, { transform: `translateX(${a}px)` }], { duration: Math.abs(a - de0) * 3.2, easing: "linear" }); c.remove();
    };
    const dehors = droite ? -lr * 1.1 : L() + 10, devant = cale(lr, .9);
    await cours(dehors, devant);
    if (n !== vie) return;
    const c = mettre("gratteur", "<i></i>", { left: `${cale(lc, CLEBS.pattes)}px`, top: `${bas - hd}px`, width: `${lc}px`, height: `${hd}px`, "--vers": vers });
    const dit = (txt, ms) => replique(txt, x + l / 2, bas - haut * .8, ms);
    const gratter = async (ms, vite) => {
      c.className = "gratteur gratte"; c.style.setProperty("--v", vite ? ".28s" : ".5s");
      const vrai = bruit("grattements", { volume: .9, vitesse: vite ? 1.3 : 1, boucle: ms / 1000 + .2 });
      for (const fin = Date.now() + ms; Date.now() < fin && n === vie;) {
        if (!vrai) son(() => { cri(1500, 700, .07, .1, 0, 2); cri(1300, 600, .07, .09, vite ? .1 : .18, 2); });
        // Les copeaux lui repassent par-dessus.
        for (let k = 0; k < 3; k++) {
          const e = mettre("copeau", "", { left: `${racle + de(-12, 12)}px`, top: `${bas - haut * .06}px` }), dx = -vers * de(-14, 90);
          bouger(e, [{ transform: "none", opacity: 1, easing: "cubic-bezier(.1,.6,.5,1)" }, { transform: `translate(${dx * .5}px,${-haut * de(.08, .3)}px) rotate(${de(-300, 300)}deg)`, opacity: 1, offset: .42, easing: "cubic-bezier(.5,0,.9,.6)" }, { transform: `translate(${dx}px,${haut * .055}px) rotate(${de(-600, 600)}deg)`, opacity: .2 }], { duration: de(480, 820) }).then(() => e.remove());
        }
        await attendre(vite ? 230 : 400);
      }
    };
    const supplier = async (txt, ms) => { c.className = "gratteur regarde"; bruit("gemit", { volume: .7 }, () => { cri(900, 1250, .35, .07, 0, .05); cri(1200, 800, .45, .07, .4, .05); }); dit(txt, ms); await attendre(ms); };
    await gratter(1900);
    if (n !== vie) return;
    await supplier(unDe(DEHORS), 2000);
    if (n !== vie) return;
    await gratter(1500, true);
    if (n !== vie) return;
    // La porte s'ouvre. Il pleut. Long silence.
    p.classList.add("ouvre"); c.className = "gratteur fige";
    bruit("grince", { volume: .7 }, () => cri(300, 520, .7, .07, 0, .1));
    const pluie = bruit("pluie", { volume: .7, boucle: 4 }, () => { const b = bruitContinu(2600, .05); setTimeout(() => b.couper(), 3300); return b; });
    await attendre(1300);
    if (n !== vie) return;
    await supplier(unDe(FINALEMENT), 2000);
    if (n !== vie) return;
    if (pluie) pluie.couper(.1);
    p.classList.remove("ouvre"); secouer(); bruit("porte", { volume: 1.2 }, () => cri(200, 50, .2, .4, 0, 1.2));
    c.remove();
    await cours(devant, dehors);
    revenir();
    await bouger(p, [{ transform: "none" }, { transform: loin }], { duration: 350, easing: "ease-in" });
    p.remove();
  }

  // Le rouquin fume à sa fenêtre, au troisième. Il lâche son joint. Il veut le rattraper. Voilà.
  const FENETRE = { x: 39.6, y: 6.1, l: 20.8, h: 15.9, corniche: 26, poubelles: 86, sortie: 80 }; // en % de immeuble.webp
  async function troisiemeEtage() {
    // Dans la plus grande place sans texte, jamais par-dessus une question.
    const n = vie, place = trou(1.1); if (place.h < rem(8)) return false;
    const { h, w, y: haut0 } = place, milieu = place.x + w / 2, revenir = sortir("roux");
    const e = mettre("dehors", `<div class="rue"><img src="images/immeuble.webp" alt=""><i class="accoude"></i><i class="gros-joint"><img src="images/gros-joint.webp" alt=""></i><i class="chute"></i></div><u></u>`, { left: `${place.x}px`, top: `${haut0}px`, width: `${w}px`, height: `${h}px` });
    const rue = e.querySelector(".rue"), ouv = e.querySelector(".accoude"), pose = k => ouv.style.setProperty("--k", k), chute = e.querySelector(".chute"), joint = e.querySelector(".gros-joint"), R = 1.25 * w, HR = R * 1.5; // l'immeuble dépasse un peu du cadre
    rue.style.cssText = `width:${R}px;height:${HR}px;left:${(w - R) / 2}px`;
    const cx = (FENETRE.x + FENETRE.l / 2) / 100 * R, cy = (FENETRE.y + FENETRE.h * .55) / 100 * HR, sol = FENETRE.poubelles / 100 * HR, corniche = FENETRE.corniche / 100 * HR, cote = R * .34, lj = R * .13, seuil = (FENETRE.y + FENETRE.h) / 100 * HR;
    // Accoudé : l'appui de la fenêtre est à 60 % de son image.
    ouv.style.cssText = `width:${cote}px;height:${cote}px;left:${cx - cote / 2}px;top:${seuil - cote * .6}px`;
    const cam = y => `translateY(${-Math.max(0, Math.min(HR - h, y - h * .5))}px)`;
    rue.style.transform = cam(cy);
    const ici = (txt, ms, haut = .16) => replique(txt, milieu, haut0 + h * haut, ms);
    // Le joint est posé par son milieu, le chat aussi.
    joint.style.cssText = `width:${lj}px;height:${lj / 3}px;left:${cx - lj / 2}px;top:${-lj / 6}px`;
    chute.style.cssText = `width:${cote}px;height:${cote}px;left:${cx - cote / 2}px;top:${-cote / 2}px`;
    const la = (x, y, r) => `translate(${x}px,${y}px) rotate(${r}deg)`;
    // Une volute de temps en temps : il est toujours allumé, lui.
    const fumee = setInterval(() => {
      if (n !== vie || !joint.isConnected) return clearInterval(fumee);
      if (joint.style.opacity !== "1") return;
      const r = joint.getBoundingClientRect(), p = rue.getBoundingClientRect(), v = document.createElement("i");
      v.className = "volute"; v.style.cssText = `left:${r.x + r.width * .5 - p.x}px;top:${r.y + r.height * .3 - p.y}px`;
      rue.append(v); setTimeout(() => v.remove(), 1500);
    }, 150);
    await bouger(e, [{ transform: "scale(.2)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 350, easing: "cubic-bezier(.2,1.5,.5,1)" });
    await attendre(450);
    if (n !== vie) return;
    bruit("souffle", { volume: .4 });
    ici(unDe(["T'inquiète, j'gère.", "Cinq grammes, une feuille. J'suis un artiste.", "C'est d'la weed médicale. J'suis malade.", "J'l'ai roulé avec ta feuille d'impôts."]), 2100);
    await attendre(2200);
    if (n !== vie) return;
    pose(1); await attendre(900);
    // Il le lâche. Le joint rebondit et s'arrête sur la corniche, juste en dessous.
    pose(2); joint.style.opacity = "1";
    const ys = corniche - lj * .13, vue = (cy + corniche) / 2;
    bouger(rue, [{ transform: cam(cy) }, { transform: cam(vue) }], { duration: 700, easing: "ease-in-out" });
    await bouger(joint, [{ transform: la(cote * .4, seuil - cote * .36, -70), easing: "cubic-bezier(.4,0,.9,.6)" }, { transform: la(cote * .16, ys, 330), offset: .5, easing: "cubic-bezier(.1,.6,.5,1)" }, { transform: la(cote * .2, ys - lj * .35, 440), offset: .68, easing: "cubic-bezier(.5,0,.9,.5)" }, { transform: la(cote * .23, ys, 548), offset: .86, easing: "ease-out" }, { transform: la(cote * .24, ys, 540) }], { duration: 850 });
    if (n !== vie) return;
    bruit("pousse", { volume: .4, vitesse: 1.5 }, () => sonner([320, 260], .04, "triangle", .08));
    await attendre(500);
    ici("Non.", 1100);
    await attendre(1200);
    if (n !== vie) return;
    // Il se penche. Le joint aussi.
    pose(3);
    ici(unDe(["Bouge pas, mon gros.", "Reste là. Papa arrive.", "Pas lui. Prenez le chien, mais pas lui."]), 1700);
    bouger(joint, [{ transform: la(cote * .24, ys, 540) }, { transform: la(cote * .24, ys - 1, 548), offset: .6 }, { transform: la(cote * .24, ys, 538), offset: .8 }, { transform: la(cote * .26, ys, 552) }], { duration: 1700, easing: "ease-in-out" });
    await attendre(1750);
    if (n !== vie) return;
    // Le joint bascule. Lui après.
    pose(4); await attendre(260); ouv.style.visibility = "hidden"; chute.style.opacity = "1";
    const hurle = bruit("chute", { volume: .8 }, () => sonner([1500, 1400, 1300, 1190, 1080, 970], .1, "sine", .06));
    const tombe = (y0, y1, r0, r1, j0, j1, ms, easing) => {
      const o = { duration: ms, easing };
      bouger(rue, [{ transform: cam(y0) }, { transform: cam(y1) }], o);
      bouger(joint, [{ transform: la(cote * j0[0], y0 + cote * j0[1], 552 + r0 * 3) }, { transform: la(cote * j1[0], y1 + cote * j1[1], 552 + r1 * 3) }], o);
      return bouger(chute, [{ transform: la(0, y0, r0) }, { transform: la(0, y1, r1) }], o);
    };
    const y1 = cy + (sol - cy) * .42, y2 = cy + (sol - cy) * .6;
    await tombe(cy, y1, 0, 150, [.26, (ys - cy) / cote], [.12, .74], 560, "cubic-bezier(.5,0,.8,.7)");
    if (n !== vie) return;
    // Au ralenti, comme au cinéma. Il l'a presque.
    e.classList.add("ralenti"); chute.getAnimations().forEach(a => { if (a.animationName) a.playbackRate = .12; });
    ici(unDe(["J'l'ai… j'l'ai…", "Presque… presque…", "Viens là, mon amour…"]), 1700, .2);
    // Son cri aussi passe au ralenti.
    if (hurle && hurle.couper) hurle.couper(.1);
    bruit("chute", { volume: .7, vitesse: .4 }); son(() => [0, .55, 1.1].forEach(t => cri(62, 48, .2, .3, t, .1)));
    await tombe(y1, y2, 150, 196, [.12, .74], [.03, .56], 1800, "linear");
    if (n !== vie) return;
    e.classList.remove("ralenti"); chute.getAnimations().forEach(a => { if (a.animationName) a.playbackRate = 1; });
    await tombe(y2, sol - cote * .25, 196, 420, [.03, .56], [0, .2], 330, "cubic-bezier(.4,0,.9,.7)");
    if (n !== vie) return;
    chute.style.opacity = joint.style.opacity = "0"; [chute, joint].forEach(x => x.getAnimations().forEach(a => { if (!a.animationName) a.cancel(); }));
    Feu.poussiere(rue, R, HR, cx, sol, R / 340);
    secouer(); sursaut(1700); vibrer([120, 40, 80]);
    enCours.forEach(b => b.couper(.05)); enCours = [];
    bruit("poubelles", { volume: 1 }, () => { cri(140, 34, .6, .5, 0, 1.4); [.12, .3, .46, .6, .72].forEach((q, k) => cri(1900 - k * 200, 900, .09, .13, q, .6)); });
    // Un long silence. Puis le joint ressort des poubelles, allumé.
    await attendre(1700);
    if (n !== vie) return;
    // La patte d'abord, le reste après.
    const rescape = document.createElement("i"), g = R * .46; rescape.className = "rescape";
    rescape.style.cssText = `width:${g}px;height:${g}px;left:${cx - g / 2}px;top:${FENETRE.poubelles / 100 * HR - g * .86}px`;
    rue.append(rescape);
    bruit("grince", { volume: .3, vitesse: 1.2 }, () => sonner([140, 120], .05, "triangle", .1));
    await bouger(rescape, [{ clipPath: "inset(0 0 14% 0)", transform: "translateY(34%)", opacity: 0 }, { opacity: 1, offset: .2 }, { clipPath: "inset(0 0 0 0)", transform: "none", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.3,.8,.4,1)" });
    await attendre(900);
    rescape.style.setProperty("--k", 1); bruit("pousse", { volume: .5 }, () => sonner([200, 170], .05, "triangle", .08));
    await attendre(500);
    ici("Ouais, il me reste encore mon gros joint.", 2800, .14);
    bruit("taffe", { volume: .5, dans: .5 });
    await attendre(1900);
    rescape.style.setProperty("--k", 2); bruit("souffle", { volume: .5 });
    await attendre(1700);
    await bouger(e, [{ transform: "none", opacity: 1 }, { transform: "scale(.2)", opacity: 0 }], { duration: 300, easing: "ease-in" });
    clearInterval(fumee); e.remove(); revenir();
  }

  // Le gris a trop bu. C'est le clebs qui prend. Il trouve ça très bien.
  async function vomi() {
    const b = document.querySelector(".clients"), r = b && b.getBoundingClientRect(), voisin = [...document.querySelectorAll('.clients [data-bete="chien"]')][0];
    if (!teteGris() || !voisin || !r.height) return false;
    const v = voisin.getBoundingClientRect(), vx = v.x + v.width / 2, sens = vx > L() * .42 ? 1 : -1;
    // Lui d'un côté, le clebs de l'autre.
    const l0 = r.height * .85, cx = Math.max(l0 * .42, Math.min(L() - l0 * .42, vx - sens * Math.max(l0 * .85, Math.min(L() * .5, rem(17)))));
    const place = vide(cx - l0 * .4, cx + l0 * .4), cote = vide(vx - v.width * .3, vx + v.width * .3), bas = Math.min(r.bottom, place.y + place.h) - place.y, h = Math.min(bas - 6, rem(19)), l = h * .8;
    if (h < rem(6) || cote.y > r.y + r.height * .5) return false;
    place.h = Math.max(bas, cote.y + cote.h - place.y);
    const revenir = sortir("gris");
    const e = mettre("malaise", `<div class="malade"><img src="images/gris-corps.webp" alt=""><div>${["clin", "tete", "choque", "rire"].map(t => `<img data-t="${t}" src="images/gris-${t}.webp" alt="">`).join("")}</div></div>`, { left: "0", right: "0", top: `${place.y}px`, height: `${place.h}px` });
    const chat = e.firstChild, tete = chat.lastChild, face = t => { chat.dataset.face = t; }, dit = (txt, ms) => replique(txt, Math.max(cx, L() * .3), place.y + rem(1.4), ms);
    chat.style.cssText = `width:${l}px;height:${h}px;left:${cx - l / 2}px;top:${bas - h}px`;
    face("tete");
    await bouger(chat, [{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 480, easing: "cubic-bezier(.2,1.2,.5,1)" });
    dit(unDe(["J'ai rien bu. J'ai mangé des glaçons.", "Ça va. J'suis très bien. J'suis au top.", "Le douzième, il était pas frais.", "J'vous aime. J'vous aime tous. Attends."]), 2000);
    await attendre(2100);
    // Il verdit. Il ravale. Une fois. Deux fois.
    chat.classList.add("vert"); face("clin"); replique("[il ravale]", Math.max(cx, L() * .3), place.y + rem(1.4), 1500);
    for (let k = 0; k < 2; k++) {
      bruit("glou", { volume: .7, vitesse: .62 }, () => cri(180, 90, .22, .2, 0, 1.2));
      await bouger(tete, [{ transform: "none" }, { transform: "translateY(-3%) scale(1.09,.97)", offset: .45 }, { transform: "none" }], { duration: 620, easing: "ease-in-out" });
      await attendre(k ? 420 : 180);
    }
    const jet = document.createElement("div"); jet.className = "mouille"; e.append(jet);
    const but = { px: cx + sens * l * .02, py: bas - h * .47, ix: vx - sens * v.width * .08, iy: Math.min(bas - 14, v.y - place.y + v.height * .3), taille: Math.max(.8, Math.min(1.7, h / 230)) };
    const vomir = ms => { face("choque"); bruit("rot", { volume: 1, vitesse: .55 }, () => cri(120, 60, ms / 1000, .4, 0, 1.4)); bruit("pluie", { volume: .55, vitesse: .7, boucle: ms / 1000 }); vibrer([60, 40, 90]); return bouger(tete, [{ transform: `rotate(${sens * 9}deg) translateX(${sens * 3}%)` }, { transform: `rotate(${sens * 13}deg) translateX(${sens * 5}%) scale(1.03)` }], { duration: 90, iterations: Math.round(ms / 90), direction: "alternate" }); };
    const V = Liquide.vomir(jet, L(), place.h, { ...but, dure: 1.6 });
    Animaux.visage("chien", "choque"); Animaux.visage("roux", "choque");
    await vomir(1700);
    tete.getAnimations().forEach(a => a.cancel()); face("clin");
    await attendre(700); dit(unDe(["Voilà. C'est fini.", "Ah. Ça va mieux.", "Pardon. Où j'en étais ?"]), 1100);
    await attendre(1250);
    // C'était pas fini.
    V.encore(.6); await vomir(700);
    tete.getAnimations().forEach(a => a.cancel()); chat.classList.remove("vert"); face("rire");
    Animaux.visage("roux", ""); Animaux.visage("chien", "rire");
    Animaux.crier("chien", unDe(["Y a des croûtons !", "C'est encore chaud !", "J'reconnais mon saucisson !", "Garçon ! La même chose !"]), 2200);
    await attendre(2300);
    dit(unDe(["J'ai refait d'la place. On remet ça ?", "Bon. Qui paye la suivante ?", "Personne a rien vu."]), 1900);
    await attendre(2000);
    Animaux.visage("chien", "");
    await Promise.all([bouger(chat, [{ transform: "none" }, { transform: "translateY(102%)" }], { duration: 420, easing: "ease-in" }), bouger(jet, [{ opacity: 1 }, { opacity: 0 }], { duration: 1100 })]);
    e.remove(); revenir();
  }

  // Le gris miaule. Sans raison. De plus en plus fort.
  function miauler(force = 1, prise = force > 3 ? "rage" : "miaou") {
    return bruit(prise, { volume: Math.min(1, .35 + force * .2) }, () => {
      const a = contexteAudio(); if (!a || a.state !== "running") return;
      const t0 = a.currentTime, d = .35 + force * .16, src = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(), v = a.createOscillator(), vg = a.createGain();
      src.type = "sawtooth"; f.type = "bandpass"; f.Q.value = 3.2;
      src.frequency.setValueAtTime(430, t0); src.frequency.linearRampToValueAtTime(690 + force * 45, t0 + d * .35); src.frequency.linearRampToValueAtTime(360, t0 + d);
      f.frequency.setValueAtTime(700, t0); f.frequency.linearRampToValueAtTime(1900, t0 + d * .4); f.frequency.linearRampToValueAtTime(650, t0 + d); // « mi-a-ou »
      v.frequency.value = 7; vg.gain.value = 9 + force * 4; v.connect(vg).connect(src.frequency);
      g.gain.setValueAtTime(.001, t0); g.gain.exponentialRampToValueAtTime(.05 + force * .06, t0 + d * .2); g.gain.setValueAtTime(.05 + force * .06, t0 + d * .65); g.gain.exponentialRampToValueAtTime(.001, t0 + d);
      src.connect(f).connect(g).connect(a.destination); src.start(t0); v.start(t0); src.stop(t0 + d + .02); v.stop(t0 + d + .02);
    });
  }
  // Où est la tête du gris en ce moment, au comptoir ou au bar.
  function teteGris() { const g = [...document.querySelectorAll('[data-bete="gris"]')].find(x => x.offsetWidth && !x.closest("#betises") && getComputedStyle(x).visibility !== "hidden" && x.getBoundingClientRect().top > 0); return g && g.getBoundingClientRect(); }
  const muetLui = () => document.getElementById("parole").className === "";
  function petitMiaou(force = .6, prise) {
    if (!teteGris()) return;
    miauler(force, prise);
    if (muetLui()) { Animaux.visage("gris", "parle"); setTimeout(() => { if (muetLui()) Animaux.visage("gris", ""); }, 350 + force * 160); }
  }
  async function miaou() {
    const n = vie, present = teteGris();
    const cris = [["[le chat miaule]", .6, 1500, "miaou-1"], ["", .9, 800, "miaou-2"], ["[il insiste]", 1.3, 2200, "miaou-3"], ["", .9, 700, "miaou-2"], ["[il n'a besoin de rien]", 1.7, 950, "miaou-1"], ["", 2, 600, "miaou-2"], ["", 2.4, 850, "miaou-1"]];
    if (present) for (const [note, force, pause, prise] of cris) {
      petitMiaou(force, prise);
      if (note) replique(note, present.x + present.width / 2, present.y + present.height * .1, 1500);
      await attendre(pause); if (n !== vie) return;
    }
    // Personne ne réagit. Il vient vous le dire en face, là où il ne cache rien.
    const place = trou(.8); if (place.h < rem(8)) return;
    const cadre = mettre("gueulard", '<div><img src="images/gris-corps.webp" alt=""><img src="images/gris-rire.webp" alt=""></div>', { left: `${place.x}px`, top: `${place.y}px`, width: `${place.w}px`, height: `${place.h}px` }), g = cadre.firstChild, revenir = sortir("gris");
    if (!miauler(4)) setTimeout(() => { if (n === vie) miauler(5); }, 900);
    vibrer([200, 80, 300]);
    await bouger(g, [{ transform: "translateY(105%)" }, { transform: "none", offset: .14, easing: "linear" }, { transform: "none", offset: .88 }, { transform: "translateY(105%)" }], { duration: 2100, easing: "cubic-bezier(.2,1.3,.4,1)" });
    cadre.remove(); revenir();
    if (n !== vie) return;
    const r = document.querySelector(".clients").getBoundingClientRect(), y = document.body.dataset.fond === "bar" ? H() * .5 : r.y + r.height * .3;
    replique("Ta gueule.", L() * .36, y, 1700);
    await attendre(1000);
    if (n !== vie) return;
    replique("Mais ta gueule.", L() * .6, y + rem(3.5), 1700);
    await attendre(2600);
    if (n !== vie) return;
    petitMiaou(.4); const r2 = teteGris(); if (r2) replique("[il recommence]", r2.x + r2.width / 2, r2.y + r2.height * .1, 1600);
    await attendre(1500);
  }

  /* ---------- Le caractère de chacun ---------- */
  // Le gris se met debout sur ses pattes arrière, vient réclamer un câlin, et se vexe.
  async function calin() {
    const n = vie, { bas, haut } = creux(rem(15)), h = Math.max(rem(9), haut), l = h * .625, vers = Math.random() < .5 ? 1 : -1, revenir = sortir("gris");
    const g = mettre("debout", "<i></i>", { width: `${l}px`, height: `${h}px`, top: `${bas - h}px`, left: "0" }), milieu = L() / 2 - l / 2, bord = vers > 0 ? -l : L();
    const pas = setInterval(() => bruit("corps", { volume: .12, vitesse: 1.9 }, () => sonner([95], .05, "sine", .09)), 330);
    await bouger(g, [{ transform: `translateX(${bord}px)` }, { transform: `translateX(${milieu + vers * de(10, 40)}px)`, offset: .8 }, { transform: `translateX(${milieu}px)` }], { duration: 2300, easing: "linear" });
    clearInterval(pas);
    if (n !== vie) return;
    g.className = "debout bras"; miauler(.8);
    replique(unDe(["Câlin.", "J't'aime. J'ai gerbé dans ta veste.", "Prends-moi dans tes bras. Maintenant.", "J'suis seul depuis onze minutes."]), L() / 2, bas - h * 1.04, 2000);
    await attendre(2100);
    if (n !== vie) return;
    const bu = Math.random();
    if (bu < .45) {
      // Personne ne bouge : il vient se frotter contre l'écran.
      g.style.opacity = "0";
      const e = mettre("frotte", '<img src="images/gris-corps.webp" alt=""><img src="images/gris-rire.webp" alt="">');
      bruit("ronron", { volume: 1, boucle: 3.1 }, () => { const b = bruitContinu(95, .22); setTimeout(() => b.couper(), 2600); });
      replique(unDe(["Bouge plus jamais.", "T'es à moi, maintenant.", "[il bave]"]), L() / 2, H() * .3, 2200);
      await bouger(e, [{ transform: "translate(-50%,100%)" }, { transform: "translate(-50%,0) scale(1.1,.96) rotate(0)", offset: .14 }, { transform: "translate(-72%,0) scale(1.12,.95) rotate(-13deg)", offset: .34 }, { transform: "translate(-28%,0) scale(1.12,.95) rotate(13deg)", offset: .54 }, { transform: "translate(-70%,0) scale(1.12,.95) rotate(-12deg)", offset: .74 }, { transform: "translate(-50%,0) rotate(0)", offset: .86 }, { transform: "translate(-50%,105%)" }], { duration: 3300, easing: "ease-in-out" });
      e.remove(); g.remove(); return revenir();
    }
    g.className = "debout vexe"; bruit("miaou-2", { volume: .6, vitesse: .75 }, () => cri(520, 260, .5, .12, 0, .1));
    replique(unDe(["OK. J'chierai à côté.", "J'm'en souviendrai cette nuit. Vers quatre heures.", "Très bien. J'vais voir ta mère.", "T'as dit non à ça."]), L() / 2, bas - h * 1.04, 2200);
    await attendre(2200);
    if (n !== vie) return;
    // Et comme il est bourré, il se vautre.
    g.className = "debout";
    await bouger(g, [{ transform: `translateX(${milieu}px) rotate(0)` }, { transform: `translateX(${milieu}px) rotate(-14deg)`, offset: .3 }, { transform: `translateX(${milieu}px) rotate(17deg)`, offset: .6 }, { transform: `translateX(${milieu + l * .3}px) translateY(${l * .1}px) rotate(92deg)` }], { duration: 1150, easing: "ease-in" });
    if (n !== vie) return;
    secouer(); bruit("corps", { volume: 1 }, () => cri(120, 40, .3, .4, 0, 1));
    await attendre(700);
    replique(unDe(["C'était voulu.", "J'dors là.", "Le sol m'a pris dans ses bras, lui.", "J'suis pas bourré. C'est la pièce."]), L() / 2, bas - h * .7, 2100);
    await attendre(2100);
    await bouger(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, composite: "add" });
    g.remove(); revenir();
  }
  // Le rouquin fume tout l'écran. On n'y voit plus rien. Un appui chasse la fumée.
  async function enfumer() {
    const n = vie, f = mettre("brouillard");
    Animaux.geste("roux", "taffe");
    await attendre(1500);
    if (n !== vie) return;
    const fumee = Feu.enfumer(f, L(), H()); bruit("souffle", { volume: 1, vitesse: .85 }, () => { const b = bruitContinu(700, .1); setTimeout(() => b.couper(), 1700); }); bruit("toux", { volume: .6, dans: 3.2 });
    await attendre(1900);
    if (n !== vie) return;
    const yeux = document.createElement("div"); yeux.className = "yeux"; yeux.innerHTML = '<img src="images/roux-tete.webp" alt="">'; f.append(yeux);
    replique(unDe(["C'est d'la bonne.", "Si vous voyez double, c'est que ça marche.", "Y a encore quelqu'un ?", "J'ai plus mes pattes.", "Respirez pas. Enfin si. Cadeau."]), L() / 2, H() * .3, 2200);
    const chasse = new Promise(ok => addEventListener("pointerdown", ok, { once: true, capture: true }));
    await Promise.race([attendre(2400), chasse]);
    if (n !== vie) return;
    bruit("souffle", { volume: .6, vitesse: 1.6 }, () => cri(260, 120, .16, .2, 0, 1.4));
    yeux.remove(); fumee.chasser();
    await fumee.fin;
    f.remove();
  }
  // Il pisse sur l'écran. Pile quand vous lisez une question.
  const JET = { x: 33.5, y: 85.5 }; // d'où part le jet, en % de roux-pisse.webp
  async function pipi() {
    const n = vie, revenir = sortir("roux"), h = Math.min(rem(12), H() * .24), l = h / 1.2, droite = Math.random() < .5, x = droite ? L() - l - rem(.6) : rem(.6);
    // Il se met debout sur la question, sinon sur une planche.
    const carte = document.querySelector("#app .carton"), rc = carte && carte.getBoundingClientRect(), dessus = !!rc && rc.top > h * .7 && rc.top < H() * .6, y = (dessus ? rc.top + 2 : H() * .3) - h * .985;
    const c = mettre(dessus ? "pisseur" : "pisseur perche", "<i></i>", { width: `${l}px`, height: `${h}px`, left: `${x}px`, top: `${y}px`, "--vers": droite ? 1 : -1 });
    await bouger(c, [{ transform: `translateX(${droite ? l * 1.3 : -l * 1.3}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,1.3,.5,1)" });
    replique(unDe(["Bougez pas.", "Vous lisiez ?", "Pardon, chef.", "Faites pas gaffe."]), L() / 2, y + h * .22, 1500);
    await attendre(1500);
    if (n !== vie) return;
    const px = x + (droite ? JET.x : 100 - JET.x) / 100 * l, py = y + JET.y / 100 * h;
    // Le jet part en arc, s'écrase sur la vitre, et tout dégouline.
    const ix = L() * (droite ? .4 : .6), iy = Math.max(py + rem(5), H() * .42);
    const e = mettre("mouille"); Liquide.pisser(e, L(), H(), { px, py, ix, iy });
    bruit("pipi", { volume: 1 }, () => { const b = bruitContinu(3400, .09); setTimeout(() => b.couper(), 2900); });
    sursaut(2000);
    await attendre(2900);
    if (n !== vie) return;
    replique(unDe(["Voilà. C'est à moi, maintenant.", "C'est pas d'la bière.", "Ça partira au lavage. Ou pas.", "J'me sens plus léger. Toi, moins."]), L() / 2, y + h * .22, 2100);
    await attendre(1900);
    await bouger(c, [{ transform: "none" }, { transform: `translateX(${droite ? l * 1.3 : -l * 1.3}px)` }], { duration: 400, easing: "ease-in" });
    c.remove(); revenir();
    await bouger(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 1300 });
    e.remove();
  }
  // Le clebs a la dalle : il réclame avec sa gamelle, puis il bouffe l'écran.
  async function dalle() {
    const n = vie, { bas } = creux(rem(10)), c = Math.min(rem(10), H() * .2), droite = Math.random() < .5, x = droite ? L() - c * 1.02 : c * .02, revenir = sortir("chien");
    const d = mettre("affame", "<i></i>", { width: `${c}px`, height: `${c}px`, left: `${x}px`, top: `${bas - c}px` }), pose = k => { d.style.setProperty("--k", k); };
    pose(0);
    await bouger(d, [{ transform: `translateY(${H() - bas + c}px)` }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,1.4,.5,1)" });
    await attendre(500);
    pose(1); bruit("gamelle", { volume: .7 }, () => sonner([1400, 900, 1300, 850], .04, "triangle", .12));
    await attendre(700);
    for (const txt of melanger(["J'ai rien mangé depuis cinq minutes.", "T'as du jambon ? Tu sens le jambon.", "J'ai fini les croquettes. Et le sac.", "Une chips. J'te rends ta chaussure.", "J'ai faim. J'dis ça, j'mords rien."]).slice(0, 2)) {
      if (n !== vie) return;
      pose(2); bruit("jappe", { volume: .8 }, () => { cri(420, 190, .13, .25, 0, .8); cri(440, 190, .13, .25, .2, .8); });
      replique(txt, L() / 2, bas - c * 1.15, 1900);
      await attendre(700); pose(1); await attendre(1300);
    }
    if (n !== vie) return;
    // Pas de réponse. Il mange ce qu'il trouve : l'écran.
    d.style.opacity = "0";
    const trous = [], cote = droite ? 1 : 0, y0 = de(.32, .5) * H();
    for (let k = 0; k < 4; k++) {
      if (n !== vie) return;
      const g = rem(5.6), y = y0 + (k % 2 ? 1 : -1) * k * rem(1.2) + k * rem(1.1), avance = rem(1.2 + (k > 1 ? 1.9 : .3)), tx = cote ? L() - avance : avance;
      const m = mettre("machoire", '<img src="images/chien-croque2.webp" alt="">', { left: `${cote ? L() - g * .55 : -g * .75}px`, top: `${y - g * .8}px`, width: `${g * 1.3}px` });
      const t0 = mettre("trou", Array.from({ length: 7 }, (_, j) => { const a = -1.5 + j * .5; return `<i style="left:${(50 + (cote ? -1 : 1) * Math.cos(a) * 42).toFixed(0)}%;top:${(50 + Math.sin(a) * 42).toFixed(0)}%"></i>`; }).join(""), { left: `${tx + (cote ? g * .3 : -g * .3)}px`, top: `${y}px`, width: `${g}px`, height: `${g}px` });
      trous.push(t0);
      bruit("croque", { volume: 1 }, () => { cri(1100, 260, .08, .3, 0, 1.6); cri(800, 200, .1, .22, .09, 1.6); }); if (k % 2) bruit("vitre", { volume: .35, vitesse: 1.2 }); secouer();
      await attendre(330); m.remove(); await attendre(140);
    }
    if (n !== vie) return;
    replique(unDe(["Ça manque de sel.", "C'est du verre. J'aime bien.", "J'ai encore faim.", "C'était cher, ça ?"]), L() / 2, H() * .3, 1900);
    bruit("rot", { volume: 1 }, () => sonner([120, 95, 80, 100, 70], .12, "sawtooth", .12));
    await attendre(2000);
    d.remove(); revenir();
    await Promise.all(trous.map(t => bouger(t, [{ transform: "translate(-50%,-50%)" }, { transform: "translate(-50%,-50%) scale(0)" }], { duration: 400, easing: "ease-in" }).then(() => t.remove())));
  }

  /* ---------- Quand ---------- */
  const TOUT = { calin, enfumer, pipi, dalle, porte, troisiemeEtage, miaou, promenade, dynamite, lustre, flambee, chope, courtJus, glissade, plafond, vomi, vol, bagarre };
  // Le chat qui pousse les bouteilles revient plus souvent que le reste.
  let avant = "", premier = true;
  const tirage = () => { if (!sac.length) sac = melanger(["calin", "enfumer", "pipi", "dalle", "promenade", "promenade", "porte", "troisiemeEtage", "miaou", ...Object.keys(TOUT).filter(k => k !== "promenade")]); if (premier) { premier = false; sac.push("bagarre", "vomi", "vol"); } if (sac.length > 1 && sac[sac.length - 1] === avant) sac.unshift(sac.pop()); return avant = sac.pop(); };
  const visible = e => e && getComputedStyle(e).visibility !== "hidden" && e.offsetParent;
  function possible() {
    if (document.hidden || calme.matches || /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) return false;
    if (/^(attends|vert|duel|reflexe|imposteur)$/.test(document.body.dataset.fond) || document.querySelector('#app [data-pose="calme"], .gros-plan')) return false;
    // Le bouton Duel est caché pendant tout ce qui est chronométré.
    return document.body.dataset.fond === "table" || [...document.querySelectorAll("#app [data-duel]")].some(visible);
  }
  async function lancer(nom) {
    occupe = true;
    const n = vie; let fait;
    try { fait = await Promise.race([TOUT[nom](), attendre(20000), new Promise(r => { finir = r; })]); } catch (e) { /* une connerie ratée ne casse pas la partie */ }
    if (n === vie) occupe = false;
    suivante = Date.now() + (fait === false ? 1000 : de(18000, 32000)); // pas la place : une autre, tout de suite
  }
  setInterval(() => {
    // Une épreuve chronométrée démarre : la connerie en cours dégage.
    if (occupe && !possible()) return balayer();
    // Entre deux conneries, le gris miaule quand même. Pour faire chier.
    if (!occupe && Date.now() - dernier > 3000 && Math.random() < .025 && possible()) petitMiaou();
    if (occupe || Date.now() < suivante || Date.now() - dernier < 4000 || !possible()) return;
    let nom = tirage();
    // Une question à l'écran, ça lui donne envie de pisser dessus.
    if (nom !== "pipi" && avant !== "pipi" && document.querySelector("#app .question, #app .carton .texte") && Math.random() < .1) nom = avant = "pipi";
    if (nom === "lustre" && document.body.dataset.fond === "bar") nom = "courtJus";
    lancer(nom);
  }, 700);
  ["pointerdown", "keydown", "scroll"].forEach(t => addEventListener(t, () => { dernier = Date.now(); }, { passive: true, capture: true }));

  // Changement d'écran : on balaie tout.
  function balayer() {
    vie++; occupe = false; dernier = Date.now();
    zone.replaceChildren();
    enCours.forEach(b => b.couper()); enCours = [];
    document.body.classList.remove("court-jus", "absent-gris", "absent-chien", "absent-roux");
    finir();
  }
  return { balayer, lancer, possible, replique, libre: () => !occupe, TOUT };
})();
