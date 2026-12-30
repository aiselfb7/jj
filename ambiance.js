"use strict";

// Le bordel ambiant : dès que personne ne touche l'écran, il se passe une connerie dans le bar.
// Rien ici ne bloque un bouton, et rien n'arrive pendant une épreuve chronométrée ou un secret.
window.Ambiance = (() => {
  const zone = document.createElement("div");
  zone.id = "betises"; zone.setAttribute("aria-hidden", "true");
  document.body.append(zone);
  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  let dernier = Date.now(), suivante = Date.now() + 4000, occupe = false, vie = 0, sac = [];

  /* ---------- Outils ---------- */
  const L = () => innerWidth, H = () => innerHeight, rem = n => n * parseFloat(getComputedStyle(document.documentElement).fontSize);
  const de = (a, b) => a + Math.random() * (b - a), unDe = t => t[hasard(t.length)];
  const son = f => { if (!etat.muet) f(); };
  const attendre = ms => new Promise(r => setTimeout(r, ms));
  function mettre(classe, html = "", style = {}) {
    const e = document.createElement("div");
    e.className = classe; e.innerHTML = html;
    for (const k in style) e.style.setProperty(k, style[k]);
    zone.append(e);
    return e;
  }
  const bouger = (e, etapes, options) => e.animate(etapes, { fill: "both", ...options }).finished.catch(() => {});
  function mot(texte, x, y, ms = 1100) {
    const e = mettre("mot-bd", "<b></b>", { left: `${Math.max(rem(4.5), Math.min(L() - rem(4.5), x))}px`, top: `${Math.max(rem(3), y)}px` });
    e.firstChild.textContent = texte;
    setTimeout(() => e.remove(), ms);
  }
  function secouer() { document.body.classList.add("secousse"); setTimeout(() => document.body.classList.remove("secousse"), 500); }
  const tetes = e => ["gris", "chien", "roux"].forEach(q => Animaux.visage(q, e));
  // Tout le monde sursaute, puis se calme (sauf si quelqu'un parle).
  function sursaut(ms = 1300) { if (document.getElementById("parole").className) return; tetes("choque"); setTimeout(() => { if (!document.getElementById("parole").className) tetes(""); }, ms); }

  /* ---------- La casse ---------- */
  const VERRES = ["#9FE3C0", "#FFC66B", "#BFE6FF", "#7BD98F", "#FFB0D2"];
  function briser(x, y, teinte = unDe(VERRES)) {
    son(() => { cri(2600, 420, .16, .16, 0, 1.6); sonner([4200, 3100, 5200, 3600, 4700], .035, "triangle", .05); });
    mot(unDe(["CRAC !", "BLING !", "CHTAC !", "OUPS !"]), x, y - rem(3.4), 900);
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
  async function promenade() {
    const q = Math.random() < .6 ? "gris" : "roux", vers = Math.random() < .5 ? 1 : -1, bord = rebord(), l = Math.min(rem(9.5), L() * .4), n = vie;
    let cibles;
    if (bord.vraies.length) cibles = melanger([...bord.vraies]).slice(0, 2).map(b => ({ b, img: b.querySelector("img").src, r: b.getBoundingClientRect() }));
    else {
      const h = Math.min(rem(5.2), H() * .1), w = h * .42, noms = melanger(JEUX.map(j => j.flacon)).slice(0, 2);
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
      mot(unDe(["?", "Hop.", "Nan ?", "Tiens."]), x + l * (vers > 0 ? .8 : .2), bord.y - l * .8, 900);
      await attendre(750);
      if (n !== vie) return;
      c.b.style.opacity = "0";
      son(() => sonner([300, 240], .05, "square", .05));
      tomber(c.img, c.r, vers, Math.min(H() - rem(1.4), bord.y + Math.max(rem(9), H() * .32))).then(sursaut);
      if (bord.vraies.length) setTimeout(() => { c.b.style.opacity = ""; if (c.b.isConnected) c.b.animate([{ transform: "translateY(12%) scale(.2)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.3,1.6,.5,1)" }); }, 4200);
      else c.b.remove();
      await attendre(420);
      chat.classList.remove("arret", "patte");
      chat.firstChild.style.backgroundImage = `url(images/${q}-marche.webp)`;
    }
    await aller(vers > 0 ? L() + 10 : -l - 10);
    chat.remove();
  }
  // Le clebs traverse à fond avec son sauciflard. Sauf que c'est un bâton de dynamite.
  async function dynamite() {
    const vers = Math.random() < .5 ? 1 : -1, l = Math.min(rem(10), L() * .42), n = vie, chien = bete("chien-court", l, vers);
    chien.style.top = `${H() - l * .75 - rem(.6)}px`; chien.style.left = "0";
    chien.insertAdjacentHTML("beforeend", `<span class="meche">${"<i></i>".repeat(5)}</span>`);
    son(() => { for (let k = 0; k < 7; k++) sonner([2600 + hasard(900)], .02, "square", .015 + k * .001); });
    const mors = setInterval(() => son(() => sonner([180, 140], .03, "square", .03)), 190);
    await bouger(chien, [{ transform: `translateX(${vers > 0 ? -l : L()}px)` }, { transform: `translateX(${vers > 0 ? L() + 10 : -l - 10}px)` }], { duration: 2300, easing: "linear" });
    clearInterval(mors); chien.remove();
    if (n !== vie) return;
    await attendre(550);
    if (n !== vie) return;
    const x = vers > 0 ? L() : 0;
    const pics = (n, a, b) => Array.from({ length: n * 2 }, (_, k) => { const d = k % 2 ? b * de(.85, 1.1) : a * de(.8, 1.1), w = k / n * Math.PI; return `${(Math.cos(w) * d).toFixed(0)},${(Math.sin(w) * d).toFixed(0)}`; }).join(" ");
    const b = mettre("explosion", `${"<i></i>".repeat(8)}<svg viewBox="-100 -100 200 200"><polygon points="${pics(14, 98, 62)}" fill="#FF3D1C"/><polygon points="${pics(13, 76, 46)}" fill="#FF9D2E"/><polygon points="${pics(11, 54, 30)}" fill="#FFE14A"/><polygon points="${pics(9, 32, 17)}" fill="#fff"/></svg>`, { left: `${x}px`, top: `${H() * .8}px` });
    son(() => { cri(160, 32, .9, .5, 0, 1.6); cri(70, 28, 1.2, .5, .05, .8); });
    mot("BOUM !", x + (vers > 0 ? -1 : 1) * rem(6), H() * .66, 1300);
    secouer(); sursaut(1800); vibrer(120);
    await attendre(1500);
    b.remove();
    Animaux.crier("chien", unDe(["C'ÉTAIT PAS DU PORC", "ENCORE !", "J'ENTENDS PLUS"]), 1700);
  }
  // Le lustre se décroche, pend au bout de son fil et remonte.
  async function lustre() {
    const p = document.querySelector("#bar .pendule");
    son(() => sonner([900, 200, 1100, 180], .05, "square", .04));
    const r = p.querySelector("svg").getBoundingClientRect();
    etincelles(r.x + r.width / 2, r.y + r.height * .4);
    setTimeout(() => { son(() => { cri(500, 70, .4, .3, 0, 1); sonner([90, 60], .1, "sawtooth", .2); }); mot("CLANG !", L() / 2, H() * .24); secouer(); sursaut(); }, 480);
    await bouger(p, [{ transform: "rotate(0)" }, { transform: "translateY(9.500rem) rotate(4deg)", offset: .13, easing: "ease-out" }, { transform: "translateY(7rem) rotate(-15deg)", offset: .24 }, { transform: "translateY(8.500rem) rotate(13deg)", offset: .38 }, { transform: "translateY(8rem) rotate(-9deg)", offset: .52 }, { transform: "translateY(8.200rem) rotate(5deg)", offset: .66 }, { transform: "translateY(8rem) rotate(0)", offset: .78 }, { transform: "translateY(0) rotate(0)" }], { duration: 3800, fill: "none" });
  }
  function etincelles(x, y, n = 14) {
    for (let k = 0; k < n; k++) {
      const e = mettre("etincelle", "", { left: `${x}px`, top: `${y}px` }), a = de(0, 6.28), d = de(25, 90);
      bouger(e, [{ transform: `rotate(${a}rad) translateX(0) scale(1)`, opacity: 1 }, { transform: `rotate(${a}rad) translateX(${d}px) scale(.3)`, opacity: 0 }], { duration: de(300, 750), delay: hasard(250), easing: "ease-out" }).then(() => e.remove());
    }
  }
  // Des couteaux viennent se planter dans le décor. Pas de panique.
  const COUTEAU = `<svg viewBox="0 0 160 34"><path d="M4 17Q38 3 98 6L98 27Q40 31 4 17z" fill="#DDE6F5"/><path d="M4 17Q40 18 98 18L98 27Q40 31 4 17z" fill="#94A3C4"/><path d="M98 2h8v29h-8z" fill="#E0B95A"/><path d="M106 7h42q8 0 8 10t-8 10h-42z" fill="#3A1626"/><path d="M106 7h42q5 0 7 4h-49z" fill="#6B2C46"/><g fill="#E0B95A"><circle cx="118" cy="17" r="2.500"/><circle cx="133" cy="17" r="2.500"/></g></svg>`;
  async function couteaux() {
    const c = document.querySelector("#app .carton, #app .comptoir"), r = c ? c.getBoundingClientRect() : { x: 20, right: L() - 20, top: H() * .3, bottom: H() * .8 }, n = vie, tous = [];
    const lances = 2 + hasard(2);
    for (let k = 0; k < lances; k++) {
      const gauche = Math.random() < .5, y = de(Math.max(rem(6), r.top + 10), Math.min(H() - rem(4), r.bottom - 20)), w = rem(6.5);
      // La pointe se plante dans le bord, le manche dépasse vers l'intérieur.
      const e = mettre("couteau", COUTEAU, { left: `${gauche ? Math.max(0, r.x - rem(1)) : Math.min(L(), r.right + rem(1)) - w}px`, top: `${y}px`, width: `${w}px`, "--sens": gauche ? 1 : -1 });
      const angle = de(-14, 14);
      tous.push(e);
      son(() => sonner([700, 1000, 1400], .04, "sine", .03));
      await bouger(e.firstChild, [{ transform: `translateX(${L()}px) rotate(1080deg)` }, { transform: `translateX(0) rotate(${angle}deg)` }], { duration: 330, easing: "linear" });
      if (n !== vie) return;
      son(() => { cri(900, 120, .09, .3, 0, 1.2); sonner([210, 190, 205, 195, 200], .04, "triangle", .06); });
      mot("TCHAK !", gauche ? r.x + rem(4) : r.right - rem(4), y - rem(1.5), 700);
      e.firstChild.animate([{ transform: `rotate(${angle - 5}deg)` }, { transform: `rotate(${angle + 5}deg)` }, { transform: `rotate(${angle}deg)` }], { duration: 120, iterations: 5 });
      if (!k) sursaut(1700);
      await attendre(de(260, 620));
    }
    await attendre(1500);
    await Promise.all(tous.map(e => bouger(e, [{ transform: `scaleX(var(--sens))`, opacity: 1 }, { transform: `translateY(${H()}px) scaleX(var(--sens)) rotate(70deg)`, opacity: 1 }], { duration: 700, delay: hasard(300), easing: "cubic-bezier(.6,0,.9,.6)" }).then(() => e.remove())));
  }
  // Quelqu'un a renversé du rhum près d'une clope.
  async function flambee() {
    const f = mettre("flambee", Array.from({ length: 22 }, (_, k) => `<i style="left:${k * 4.8 - 2}%;--h:${de(5, 11).toFixed(1)}rem;--t:${de(.35, .7).toFixed(2)}s;--d:${(Math.abs(k - 11) * .045).toFixed(2)}s"></i>`).join(""));
    son(() => { const b = bruitContinu(420, .09); setTimeout(() => b.couper(), 2300); });
    mot("FWOUUUSH !", L() / 2, H() * .7, 1300);
    sursaut(2200);
    await attendre(2300);
    // L'extincteur.
    const mousse = mettre("extincteur", Array.from({ length: 16 }, () => `<i style="left:${hasard(100)}%;--t:${de(.7, 1.5).toFixed(2)}s;--e:${de(1, 2.2).toFixed(2)}"></i>`).join(""));
    son(() => { const b = bruitContinu(3200, .07); setTimeout(() => b.couper(), 800); });
    mot("PSCHHHT", L() / 2, H() * .8, 1000);
    f.classList.add("eteint");
    await attendre(1500);
    f.remove(); mousse.remove();
  }
  // Une chope balancée du fond de la salle finit dans l'écran.
  async function chope() {
    const x = de(.25, .75) * L(), y = de(.3, .68) * H(), n = vie;
    const v = mettre("chope", `<svg viewBox="0 0 90 100"><path d="M64 34h12q12 0 12 14v14q0 14-12 14H64" fill="none" stroke="#DDEBFF" stroke-width="8"/><path d="M8 18h60l-4 78H12z" fill="#FFB52E" stroke="#DDEBFF" stroke-width="5"/><path d="M4 22Q4 6 18 9Q26-2 38 5Q52-2 58 9Q74 6 72 22Q62 32 52 25Q38 34 26 26Q12 32 4 22z" fill="#FFF8E8"/><path d="M22 40l2 46M38 42v46M53 40l-2 46" stroke="#fff" stroke-width="4" opacity=".45"/></svg>`, { left: `${x}px`, top: `${y}px` });
    son(() => sonner([300, 420, 600, 850], .1, "sine", .05));
    await bouger(v, [{ transform: `translate(-50%,-50%) translate(${de(-60, 60)}px,-120px) scale(.12) rotate(0)`, opacity: .4 }, { transform: "translate(-50%,-50%) scale(1.9) rotate(600deg)", opacity: 1 }], { duration: 620, easing: "cubic-bezier(.5,0,.9,.5)" });
    v.remove();
    if (n !== vie) return;
    const traits = Array.from({ length: 13 }, (_, k) => { const a = k / 13 * 6.28 + de(-.15, .15); let d = 0, p = "M100 100"; for (let s = 0; s < 4; s++) { d += de(14, 32); p += `L${(100 + Math.cos(a + de(-.13, .13)) * d).toFixed(1)} ${(100 + Math.sin(a + de(-.13, .13)) * d).toFixed(1)}`; } return p; });
    const f = mettre("fele", `<svg viewBox="0 0 200 200"><g fill="none" stroke="#fff" stroke-width="1.300" opacity=".95"><path d="${traits.join("")}"/><path opacity=".6" d="M78 92L88 78L108 76L122 88L124 106L112 121L92 122L79 110zM56 92L74 60L108 52L140 72L148 106L128 140L92 148L62 124z"/></g><circle cx="100" cy="100" r="7" fill="#fff" opacity=".8"/></svg><i></i><i></i><i></i><i></i><i></i>`, { left: `${x}px`, top: `${y}px` });
    [...f.querySelectorAll("i")].forEach(i => { i.style.cssText = `left:${de(20, 80)}%;--l:${de(5, 13).toFixed(1)}rem;--w:${de(.35, .8).toFixed(2)}rem;animation-delay:${de(0, .4).toFixed(2)}s`; });
    briser(x, y, "#FFC24A"); secouer(); vibrer(60);
    Animaux.crier(unDe(["gris", "chien", "roux"]), unDe(["MA BIÈRE !", "C'EST PAS MOI", "RATÉ !", "TOURNÉE !"]), 1500);
    await attendre(3200);
    await bouger(f, [{ opacity: 1 }, { opacity: 0 }], { duration: 700 });
    f.remove();
  }
  // Le néon fait des siennes. Trois baisses lentes, pas de stroboscope.
  async function courtJus() {
    const x = de(.1, .9) * L();
    document.body.classList.add("court-jus");
    for (let k = 0; k < 3; k++) { etincelles(x, rem(3), 10); son(() => sonner([120, 90, 130], .05, "sawtooth", .05)); await attendre(620); }
    mot("BZZZT", x, rem(5), 900);
    sursaut();
    await attendre(500);
    document.body.classList.remove("court-jus");
  }
  // Une bête s'écrase contre l'écran et glisse en griffant tout.
  async function glissade() {
    const q = unDe(["gris", "roux", "chien"]), x = de(.3, .7) * L();
    const e = mettre("glisse", `<img src="images/${q}-corps.webp" alt=""><img src="images/${q}-choque.webp" alt="">`, { left: `${x}px` }), l = e.offsetWidth;
    const g = mettre("griffures", "<i></i><i></i><i></i><u></u><i></i><i></i><i></i>", { left: `${x}px`, width: `${l * .8}px` });
    son(() => cri(300, 90, .12, .3, 0, 1)); mot("SPLOTCH", x, H() * .2, 800); vibrer(50);
    await bouger(e, [{ transform: "translate(-50%,-105%) scale(.8)" }, { transform: "translate(-50%,6vh) scale(1.12,.95)", offset: .5, easing: "ease-out" }, { transform: "translate(-50%,4vh) scale(1)" }], { duration: 420, easing: "ease-in" });
    await attendre(500);
    if (!e.isConnected) return;
    son(() => { for (let k = 0; k < 4; k++) cri(2100, 1500, .4, .05, k * .42, .3); });
    mot("SCRRRRRR", x, H() * .3, 1500);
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
    son(() => sonner([260, 210, 170], .12, "sine", .05));
    await bouger(e, [{ transform: "translate(-50%,-100%) rotate(180deg)" }, { transform: "translate(-50%,-18%) rotate(176deg)", offset: .8 }, { transform: "translate(-50%,-24%) rotate(181deg)" }], { duration: 1100, easing: "cubic-bezier(.3,1.2,.5,1)" });
    await Animaux.geste("roux", "taffe");
    await bouger(e, [{ transform: "translate(-50%,-24%) rotate(181deg)" }, { transform: "translate(-50%,-110%) rotate(180deg)" }], { duration: 500, easing: "ease-in" });
    e.remove();
  }

  /* ---------- Quand ---------- */
  const TOUT = { promenade, dynamite, lustre, couteaux, flambee, chope, courtJus, glissade, plafond };
  // Le chat qui pousse les bouteilles revient plus souvent que le reste.
  let avant = "";
  const tirage = () => { if (!sac.length) sac = melanger(["promenade", "promenade", "promenade", ...Object.keys(TOUT).filter(k => k !== "promenade")]); if (sac.length > 1 && sac[sac.length - 1] === avant) sac.unshift(sac.pop()); return avant = sac.pop(); };
  const visible = e => e && getComputedStyle(e).visibility !== "hidden" && e.offsetParent;
  function possible() {
    if (document.hidden || calme.matches || /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) return false;
    if (/^(attends|vert|duel|reflexe|imposteur)$/.test(document.body.dataset.fond) || document.querySelector('#app [data-pose="calme"], .gros-plan')) return false;
    // Le bouton Duel est caché pendant tout ce qui est chronométré.
    return document.body.dataset.fond === "table" || [...document.querySelectorAll("#app [data-duel]")].some(visible);
  }
  async function lancer(nom) {
    occupe = true;
    const n = vie;
    try { await Promise.race([TOUT[nom](), attendre(14000)]); } catch (e) { /* une connerie ratée ne casse pas la partie */ }
    if (n === vie) occupe = false;
    suivante = Date.now() + de(3000, 7000);
  }
  setInterval(() => {
    if (occupe || Date.now() < suivante || Date.now() - dernier < 4000 || !possible()) return;
    let nom = tirage();
    if (nom === "lustre" && document.body.dataset.fond === "bar") nom = "couteaux";
    lancer(nom);
  }, 700);
  ["pointerdown", "keydown", "scroll"].forEach(t => addEventListener(t, () => { dernier = Date.now(); }, { passive: true, capture: true }));

  // Changement d'écran : on balaie tout.
  function balayer() {
    vie++; occupe = false; dernier = Date.now();
    zone.replaceChildren();
    document.body.classList.remove("court-jus");
  }
  return { balayer, lancer, possible, TOUT };
})();
