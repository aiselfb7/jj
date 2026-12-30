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
    const b = e.firstChild; b.textContent = texte;
    // Jamais coupé au bord : on rapetisse, puis on pousse.
    const place = L() - rem(1.2), l = b.offsetWidth * 1.12, z = Math.min(1, place / l), d = l * z / 2 + rem(.4);
    if (z < 1) b.style.fontSize = `${parseFloat(getComputedStyle(b).fontSize) * z}px`;
    e.style.left = `${Math.max(d, Math.min(L() - d, x))}px`;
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
    chat.remove(); revenir();
  }
  // Le clebs traverse à fond avec son sauciflard. Sauf que c'est un bâton de dynamite.
  async function dynamite() {
    const vers = Math.random() < .5 ? 1 : -1, l = Math.min(rem(10), L() * .42), n = vie, chien = bete("chien-court", l, vers), revenir = sortir("chien");
    chien.style.top = `${H() - l * .75 - rem(.6)}px`; chien.style.left = "0";
    chien.insertAdjacentHTML("beforeend", `<span class="meche">${"<i></i>".repeat(5)}</span>`);
    son(() => { for (let k = 0; k < 7; k++) sonner([2600 + hasard(900)], .02, "square", .015 + k * .001); });
    const mors = setInterval(() => son(() => sonner([180, 140], .03, "square", .03)), 190);
    await bouger(chien, [{ transform: `translateX(${vers > 0 ? -l : L()}px)` }, { transform: `translateX(${vers > 0 ? L() + 10 : -l - 10}px)` }], { duration: 2300, easing: "linear" });
    clearInterval(mors); chien.remove(); setTimeout(revenir, 900);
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

  // Une place libre : entre la carte et les boutons s'il y a du vide, sinon en bas de l'écran.
  function creux(voulu) {
    const c = document.querySelector("#app .carton"), a = document.querySelector("#app > .actions"), rc = c && c.getBoundingClientRect(), ra = a && a.getBoundingClientRect();
    if (rc && ra && ra.top - rc.bottom > rem(9)) return { bas: ra.top - 4, haut: Math.min(voulu, ra.top - rc.bottom - 8) };
    return { bas: H() - 4, haut: Math.min(voulu, H() * .36) };
  }
  // La bête qui part faire une connerie n'est plus au comptoir.
  const sortir = q => { document.body.classList.add("absent-" + q); return () => document.body.classList.remove("absent-" + q); };

  // Sa planche, de profil : sa largeur pour une porte haute de 1, ses proportions, et où ses pattes raclent, de la queue (0) à la truffe (1).
  const CLEBS = { large: .64, forme: 400 / 258, pattes: .94 };
  // Le clebs veut sortir. On lui ouvre. Il ne veut plus sortir.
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
    const dit = (txt, ms) => mot(txt, x + l / 2, bas - haut * .74, ms);
    const gratter = async (ms, vite) => {
      c.className = "gratteur gratte"; c.style.setProperty("--v", vite ? ".28s" : ".5s");
      for (const fin = Date.now() + ms; Date.now() < fin && n === vie;) {
        son(() => { cri(1500, 700, .07, .1, 0, 2); cri(1300, 600, .07, .09, vite ? .1 : .18, 2); });
        // Les copeaux lui repassent par-dessus.
        for (let k = 0; k < 3; k++) {
          const e = mettre("copeau", "", { left: `${racle + de(-12, 12)}px`, top: `${bas - haut * .06}px` }), dx = -vers * de(-14, 90);
          bouger(e, [{ transform: "none", opacity: 1, easing: "cubic-bezier(.1,.6,.5,1)" }, { transform: `translate(${dx * .5}px,${-haut * de(.08, .3)}px) rotate(${de(-300, 300)}deg)`, opacity: 1, offset: .42, easing: "cubic-bezier(.5,0,.9,.6)" }, { transform: `translate(${dx}px,${haut * .055}px) rotate(${de(-600, 600)}deg)`, opacity: .2 }], { duration: de(480, 820) }).then(() => e.remove());
        }
        await attendre(vite ? 230 : 400);
      }
    };
    const supplier = async (txt, ms) => { c.className = "gratteur regarde"; son(() => { cri(900, 1250, .35, .07, 0, .05); cri(1200, 800, .45, .07, .4, .05); }); dit(txt, ms); await attendre(ms); };
    dit("GRAT GRAT", 1000);
    await gratter(1900);
    if (n !== vie) return;
    await supplier(unDe(["OUVRE !", "J'VEUX PISSER !", "SORTEZ-MOI DE LÀ !", "Y A UN ÉCUREUIL !"]), 1300);
    if (n !== vie) return;
    dit("GRAT GRAT GRAT", 1000);
    await gratter(1500, true);
    if (n !== vie) return;
    // La porte s'ouvre. Il pleut. Long silence.
    p.classList.add("ouvre"); c.className = "gratteur fige";
    son(() => { cri(300, 520, .7, .07, 0, .1); const b = bruitContinu(2600, .05); setTimeout(() => b.couper(), 1500); });
    await attendre(1300);
    if (n !== vie) return;
    await supplier(unDe(["NAN MAIS IL PLEUT", "FINALEMENT NAN", "ÇA CAILLE, FERME !", "J'AI OUBLIÉ POURQUOI"]), 1300);
    if (n !== vie) return;
    p.classList.remove("ouvre"); dit("VLAN !", 700); secouer(); son(() => cri(200, 50, .2, .4, 0, 1.2));
    c.remove();
    await cours(devant, dehors);
    revenir();
    await bouger(p, [{ transform: "none" }, { transform: loin }], { duration: 350, easing: "ease-in" });
    p.remove();
  }

  // Le rouquin fume à sa fenêtre, au troisième. Plus pour longtemps.
  const FENETRE = { x: 39.6, y: 6.1, l: 20.8, h: 15.9, poubelles: 86 }; // en % de immeuble.webp
  async function troisiemeEtage() {
    const n = vie, w = Math.min(L() * .7, rem(18)), place = creux(w * 1.2), h = Math.max(rem(11), place.haut), revenir = sortir("roux");
    const e = mettre("dehors", `<div class="rue"><img src="images/immeuble.webp" alt=""><span class="ouverture">${Animaux.html("roux")}</span><i class="chute"></i></div><u></u>`, { left: `${(L() - w) / 2}px`, top: `${place.bas - h}px`, width: `${w}px`, height: `${h}px` });
    const rue = e.querySelector(".rue"), ouv = e.querySelector(".ouverture"), chute = e.querySelector(".chute"), R = 1.25 * w, HR = R * 1.5; // l'immeuble dépasse un peu du cadre
    rue.style.cssText = `width:${R}px;height:${HR}px;left:${(w - R) / 2}px`;
    ouv.style.cssText = `left:${FENETRE.x}%;top:${FENETRE.y}%;width:${FENETRE.l}%;height:${FENETRE.h}%`;
    const cx = (FENETRE.x + FENETRE.l / 2) / 100 * R, cy = (FENETRE.y + FENETRE.h * .55) / 100 * HR, sol = FENETRE.poubelles / 100 * HR, cote = R * .34;
    const cam = y => `translateY(${-Math.max(0, Math.min(HR - h, y - h * .5))}px)`;
    rue.style.transform = cam(cy);
    const ici = (txt, ms, haut = .25) => mot(txt, L() / 2, place.bas - h * (1 - haut), ms);
    await bouger(e, [{ transform: "scale(.2)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 350, easing: "cubic-bezier(.2,1.5,.5,1)" });
    await attendre(600);
    if (n !== vie) return;
    ici(unDe(["T'inquiète, j'gère", "Belle vue…", "J'plane"]), 1200, .2);
    ouv.classList.add("penche");
    await attendre(1500);
    if (n !== vie) return;
    ici("OUPS", 600, .2); son(() => sonner([700, 500], .09, "square", .06));
    await attendre(350);
    ouv.classList.add("vide");
    chute.style.cssText = `width:${cote}px;height:${cote}px;left:${cx - cote / 2}px;top:${cy - cote / 2}px;opacity:1`;
    son(() => { sonner([1500, 1400, 1300, 1190, 1080, 970, 860, 750, 640, 530, 430, 340], .115, "sine", .07); cri(900, 300, 1.35, .13, 0, .15); });
    ["3e", "2e", "1er"].forEach((etage, k) => setTimeout(() => { if (n === vie) ici(k === 1 ? "AAAAAAAH !" : etage, 480, .3); }, [60, 560, 980][k]));
    const D = 1400, pesanteur = { duration: D, easing: "cubic-bezier(.42,0,.9,.62)" };
    bouger(rue, [{ transform: cam(cy) }, { transform: cam(sol) }], pesanteur);
    await bouger(chute, [{ transform: "none" }, { transform: `translateY(${sol - cy - cote * .25}px) rotate(420deg)` }], pesanteur);
    if (n !== vie) return;
    chute.style.opacity = "0"; chute.getAnimations().forEach(a => a.cancel()); 
    const pf = document.createElement("b"); pf.className = "poussiere"; pf.innerHTML = "<i></i>".repeat(9); pf.style.cssText = `left:${cx}px;top:${sol}px`;
    [...pf.children].forEach((i, k) => i.setAttribute("style", `--x:${((k - 4) * 1.5).toFixed(1)}rem;--y:${(-1.5 - Math.random() * 3).toFixed(1)}rem;animation-delay:${(Math.random() * .12).toFixed(2)}s`));
    rue.append(pf);
    ici("BADABOUM !", 1200, .42); secouer(); sursaut(1700); vibrer([120, 40, 80]);
    son(() => { cri(140, 34, .6, .5, 0, 1.4); [.12, .3, .46, .6, .72].forEach((q, k) => cri(1900 - k * 200, 900, .09, .13, q, .6)); });
    await attendre(1500);
    if (n !== vie) return;
    ici(unDe(["…même pas mal", "…plus que huit vies", "…j'ai toujours ma clope", "…j'le refais"]), 1700, .4);
    await attendre(1800);
    if (n !== vie) return;
    await bouger(e, [{ transform: "none", opacity: 1 }, { transform: "scale(.2)", opacity: 0 }], { duration: 300, easing: "ease-in" });
    e.remove(); revenir();
  }

  // Le gris miaule. Sans raison. De plus en plus fort.
  function miauler(force = 1) {
    son(() => {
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
  function petitMiaou(txt = unDe(["miaou.", "Miaou ?", "miaaaou.", "Mraou."]), taille = 1, force = .6) {
    const r = teteGris(); if (!r) return;
    miauler(force);
    if (muetLui()) { Animaux.visage("gris", "parle"); setTimeout(() => { if (muetLui()) Animaux.visage("gris", ""); }, 350 + force * 160); }
    const e = mettre("miaou", "<b></b>", { left: `${Math.max(rem(.7 + 2.6 * taille), Math.min(L() - rem(.7 + 2.6 * taille), r.x + r.width / 2 + de(-20, 20)))}px`, top: `${r.y + r.height * .5}px`, "--t": taille, "--a": `${de(-14, 14)}deg` });
    e.firstChild.textContent = txt; setTimeout(() => e.remove(), 1300);
  }
  async function miaou() {
    const n = vie, present = teteGris();
    const cris = [["miaou.", 1, .6, 900], ["Miaou.", 1.15, .9, 700], ["MIAOU.", 1.4, 1.3, 600], ["Miaou ?", 1.2, .9, 450], ["MIAOU !", 1.7, 1.7, 420], ["MIAOU !", 1.9, 2, 380], ["MIAOUUU !", 2.1, 2.4, 500]];
    if (present) for (const [txt, taille, force, pause] of cris) { petitMiaou(txt, taille, force); await attendre(pause); if (n !== vie) return; }
    // Personne ne réagit. Il vient vous le dire en face.
    const g = mettre("gueulard", '<img src="images/gris-corps.webp" alt=""><img src="images/gris-rire.webp" alt=""><b>MIAAAOUUU !</b>'), revenir = sortir("gris");
    miauler(4); setTimeout(() => { if (n === vie) miauler(5); }, 900); vibrer([200, 80, 300]);
    await bouger(g, [{ transform: "translate(-50%,105%)" }, { transform: "translate(-50%,0)", offset: .14, easing: "linear" }, { transform: "translate(-50%,0)", offset: .88 }, { transform: "translate(-50%,105%)" }], { duration: 2100, easing: "cubic-bezier(.2,1.3,.4,1)" });
    g.remove(); revenir();
    if (n !== vie) return;
    const r = document.querySelector(".clients").getBoundingClientRect(), y = document.body.dataset.fond === "bar" ? H() * .5 : r.y + r.height * .3;
    mot("TA GUEULE !", L() * .36, y, 1300); son(() => cri(330, 200, .3, .2, 0, .8));
    await attendre(350);
    mot("MAIS TA GUEULE !", L() * .56, y + rem(3.5), 1300); son(() => cri(190, 110, .4, .22, 0, .9));
    await attendre(2300);
    if (n !== vie) return;
    petitMiaou("…miaou.", .9, .4);
    await attendre(1000);
  }

  /* ---------- Le caractère de chacun ---------- */
  // Le gris se met debout sur ses pattes arrière, vient réclamer un câlin, et se vexe.
  const coeurs = (x, y, k = 7) => { for (let i = 0; i < k; i++) { const c = mettre("coeur", "♥", { left: `${x + de(-50, 50)}px`, top: `${y}px`, "font-size": `${de(1.1, 2.6)}rem` }); bouger(c, [{ transform: "translate(-50%,0) scale(.2)", opacity: 0 }, { transform: `translate(${de(-60, 60)}%,${de(-60, -90)}px) scale(1)`, opacity: 1, offset: .35 }, { transform: `translate(${de(-120, 120)}%,${de(-150, -230)}px) rotate(${de(-40, 40)}deg)`, opacity: 0 }], { duration: de(1200, 2100), delay: i * 110, easing: "ease-out" }).then(() => c.remove()); } };
  async function calin() {
    const n = vie, { bas, haut } = creux(rem(15)), h = Math.max(rem(9), haut), l = h * .625, vers = Math.random() < .5 ? 1 : -1, revenir = sortir("gris");
    const g = mettre("debout", "<i></i>", { width: `${l}px`, height: `${h}px`, top: `${bas - h}px`, left: "0" }), milieu = L() / 2 - l / 2, bord = vers > 0 ? -l : L();
    const pas = setInterval(() => son(() => sonner([95], .05, "sine", .09)), 330);
    await bouger(g, [{ transform: `translateX(${bord}px)` }, { transform: `translateX(${milieu + vers * de(10, 40)}px)`, offset: .8 }, { transform: `translateX(${milieu}px)` }], { duration: 2300, easing: "linear" });
    clearInterval(pas);
    if (n !== vie) return;
    g.className = "debout bras"; miauler(.8);
    mot(unDe(["CÂLIN ?", "PRENDS-MOI", "J'T'AIME, TOI", "UN BISOU ?"]), L() / 2, bas - h * 1.02, 1500);
    await attendre(1600);
    if (n !== vie) return;
    const bu = Math.random();
    if (bu < .45) {
      // Personne ne bouge : il vient se frotter contre l'écran.
      g.style.opacity = "0";
      const e = mettre("frotte", '<img src="images/gris-corps.webp" alt=""><img src="images/gris-rire.webp" alt="">');
      son(() => { const b = bruitContinu(95, .22); setTimeout(() => b.couper(), 2600); });
      coeurs(L() * .5, H() * .55, 14); mot("RRRRRONRON", L() / 2, H() * .3, 1900);
      await bouger(e, [{ transform: "translate(-50%,100%)" }, { transform: "translate(-50%,0) scale(1.1,.96) rotate(0)", offset: .14 }, { transform: "translate(-72%,0) scale(1.12,.95) rotate(-13deg)", offset: .34 }, { transform: "translate(-28%,0) scale(1.12,.95) rotate(13deg)", offset: .54 }, { transform: "translate(-70%,0) scale(1.12,.95) rotate(-12deg)", offset: .74 }, { transform: "translate(-50%,0) rotate(0)", offset: .86 }, { transform: "translate(-50%,105%)" }], { duration: 3300, easing: "ease-in-out" });
      e.remove(); g.remove(); return revenir();
    }
    g.className = "debout vexe"; son(() => cri(520, 260, .5, .12, 0, .1));
    mot(unDe(["TU M'IGNORES ?!", "ALLÔ ? J'SUIS LÀ !", "OK. J'AI COMPRIS.", "PERSONNE M'AIME"]), L() / 2, bas - h * 1.02, 1700);
    await attendre(1700);
    if (n !== vie) return;
    // Et comme il est bourré, il se vautre.
    g.className = "debout"; son(() => sonner([600, 520, 640, 480, 380, 260], .1, "sine", .08));
    await bouger(g, [{ transform: `translateX(${milieu}px) rotate(0)` }, { transform: `translateX(${milieu}px) rotate(-14deg)`, offset: .3 }, { transform: `translateX(${milieu}px) rotate(17deg)`, offset: .6 }, { transform: `translateX(${milieu + l * .3}px) translateY(${l * .1}px) rotate(92deg)` }], { duration: 1150, easing: "ease-in" });
    if (n !== vie) return;
    mot("BOUM", L() / 2 + l * .5, bas - h * .5, 800); secouer(); son(() => cri(120, 40, .3, .4, 0, 1));
    await attendre(700);
    mot(unDe(["…hic", "…c'est qui l'plafond ?", "…j'dors là"]), L() / 2, bas - h * .7, 1500);
    await attendre(1500);
    await bouger(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, composite: "add" });
    g.remove(); revenir();
  }
  // Le rouquin fume tout l'écran. On n'y voit plus rien. Un appui chasse la fumée.
  async function enfumer() {
    const n = vie, f = mettre("brouillard", Array.from({ length: 26 }, (_, k) => `<i style="left:${de(-15, 100).toFixed(0)}%;top:${(100 - k * 4.6 + de(-8, 8)).toFixed(0)}%;--s:${de(1, 1.9).toFixed(2)};--d:${(k * .045).toFixed(2)}s;--t:${de(3, 6).toFixed(1)}s"></i>`).join("") + "<u></u>");
    Animaux.geste("roux", "taffe");
    await attendre(1500);
    if (n !== vie) return;
    f.classList.add("monte"); son(() => { const b = bruitContinu(700, .1); setTimeout(() => b.couper(), 1700); }); mot("PFFFFFFFFFFF", L() / 2, H() * .55, 1600);
    await attendre(1900);
    if (n !== vie) return;
    const yeux = document.createElement("div"); yeux.className = "yeux"; yeux.innerHTML = '<img src="images/roux-tete.webp" alt="">'; f.append(yeux);
    mot(unDe(["ON VOIT PLUS RIEN", "C'EST MOI, LÀ ?", "Y A QUELQU'UN ?", "J'AI PERDU MES PATTES"]), L() / 2, H() * .3, 1800);
    const chasse = new Promise(ok => addEventListener("pointerdown", ok, { once: true, capture: true }));
    await Promise.race([attendre(2400), chasse]);
    if (n !== vie) return;
    son(() => cri(260, 120, .16, .2, 0, 1.4)); mot("KOF KOF", L() / 2, H() * .62, 900);
    await bouger(f, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateX(30%) scale(1.2)" }], { duration: 1100, easing: "ease-in" });
    f.remove();
  }
  // Il pisse sur l'écran. Pile quand vous lisez une question.
  const JET = { x: 36.5, y: 84.3 }; // d'où part le jet, en % de roux-pisse.webp
  async function pipi() {
    const n = vie, revenir = sortir("roux"), h = Math.min(rem(12), H() * .24), l = h / 1.2, droite = Math.random() < .5, x = droite ? L() - l - rem(.6) : rem(.6);
    // Il se met debout sur la question, sinon sur une planche.
    const carte = document.querySelector("#app .carton"), rc = carte && carte.getBoundingClientRect(), dessus = !!rc && rc.top > h * .7 && rc.top < H() * .6, y = (dessus ? rc.top + 2 : H() * .3) - h * .985;
    const c = mettre(dessus ? "pisseur" : "pisseur perche", "<i></i>", { width: `${l}px`, height: `${h}px`, left: `${x}px`, top: `${y}px`, "--vers": droite ? 1 : -1 });
    await bouger(c, [{ transform: `translateX(${droite ? l * 1.3 : -l * 1.3}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,1.3,.5,1)" });
    mot(unDe(["Bougez pas.", "Ça urge.", "Pardon, chef."]), L() / 2, y + h * .22, 1000);
    await attendre(950);
    if (n !== vie) return;
    const px = x + (droite ? JET.x : 100 - JET.x) / 100 * l, py = y + JET.y / 100 * h, sens = droite ? -1 : 1;
    // Le jet part en arc, s'écrase sur la vitre, et tout dégouline.
    const ix = L() * (droite ? .4 : .6), iy = Math.max(py + rem(5), H() * .42);
    const e = mettre("jaune", `<svg width="${L()}" height="${H()}"><path class="arc" d="M${px} ${py}Q${px + (ix - px) * .55 + sens * 20} ${py - rem(1.5)} ${ix} ${iy}"/><path class="reflet" d="M${px} ${py}Q${px + (ix - px) * .55 + sens * 20} ${py - rem(1.5)} ${ix} ${iy}"/></svg>` + Array.from({ length: 11 }, (_, k) => `<i style="left:${(ix + (k - 5) * de(12, 20)).toFixed(0)}px;top:${(iy - 8 + Math.abs(k - 5) * de(-3, 7)).toFixed(0)}px;--w:${de(.7, 1.9).toFixed(2)}rem;--l:${(H() - iy) * de(.35, 1.05)}px;--d:${(.15 + Math.random() * .9).toFixed(2)}s"></i>`).join("") + `<b style="left:${ix}px;top:${iy}px"></b>`);
    son(() => { const b = bruitContinu(3400, .09); setTimeout(() => b.couper(), 2900); }); mot("PSSSSSSSS", ix, iy - rem(4), 2300);
    sursaut(2000);
    await attendre(2900);
    if (n !== vie) return;
    e.classList.add("fini");
    mot(unDe(["Voilà. C'est marqué.", "C'est à moi, ici.", "C'est pas d'la bière.", "Ça va mieux."]), L() / 2, y + h * .22, 1700);
    await attendre(1300);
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
    pose(1); son(() => sonner([1400, 900, 1300, 850], .04, "triangle", .12)); mot("KLONG", x + c / 2, bas - c * .5, 600);
    await attendre(700);
    for (const txt of melanger(["J'AI FAIM", "À BOUFFER !", "UNE CHIPS ?", "J'AI RIEN MANGÉ (depuis 5 min)", "T'AS DU JAMBON ?", "Y RESTE DU PÂTÉ ?"]).slice(0, 2)) {
      if (n !== vie) return;
      pose(2); son(() => { cri(420, 190, .13, .25, 0, .8); cri(440, 190, .13, .25, .2, .8); });
      mot(txt, L() / 2, bas - c * 1.15, 1150);
      await attendre(500); pose(1); await attendre(750);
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
      son(() => { cri(1100, 260, .08, .3, 0, 1.6); cri(800, 200, .1, .22, .09, 1.6); }); mot("CROC", cote ? L() - rem(8) : rem(8), y - rem(1.5), 420); secouer();
      await attendre(330); m.remove(); await attendre(140);
    }
    if (n !== vie) return;
    mot(unDe(["MIAM, L'ÉCRAN", "ÇA MANQUE DE SEL", "J'AI ENCORE FAIM", "Y A PAS D'SAUCE ?"]), L() / 2, H() * .3, 1600);
    son(() => { const p = [120, 95, 80, 100, 70]; sonner(p, .12, "sawtooth", .12); });
    await attendre(1700);
    d.remove(); revenir();
    await Promise.all(trous.map(t => bouger(t, [{ transform: "translate(-50%,-50%)" }, { transform: "translate(-50%,-50%) scale(0)" }], { duration: 400, easing: "ease-in" }).then(() => t.remove())));
  }

  /* ---------- Quand ---------- */
  const TOUT = { calin, enfumer, pipi, dalle, porte, troisiemeEtage, miaou, promenade, dynamite, lustre, couteaux, flambee, chope, courtJus, glissade, plafond };
  // Le chat qui pousse les bouteilles revient plus souvent que le reste.
  let avant = "";
  const tirage = () => { if (!sac.length) sac = melanger(["calin", "enfumer", "pipi", "dalle", "promenade", "promenade", "porte", "troisiemeEtage", "miaou", ...Object.keys(TOUT).filter(k => k !== "promenade")]); if (sac.length > 1 && sac[sac.length - 1] === avant) sac.unshift(sac.pop()); return avant = sac.pop(); };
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
    try { await Promise.race([TOUT[nom](), attendre(20000)]); } catch (e) { /* une connerie ratée ne casse pas la partie */ }
    if (n === vie) occupe = false;
    suivante = Date.now() + de(3000, 7000);
  }
  setInterval(() => {
    // Entre deux conneries, le gris miaule quand même. Pour faire chier.
    if (!occupe && Date.now() - dernier > 3000 && Math.random() < .07 && possible()) petitMiaou();
    if (occupe || Date.now() < suivante || Date.now() - dernier < 4000 || !possible()) return;
    let nom = tirage();
    // Une question à l'écran, ça lui donne envie de pisser dessus.
    if (nom !== "pipi" && avant !== "pipi" && document.querySelector("#app .question, #app .carton .texte") && Math.random() < .1) nom = avant = "pipi";
    if (nom === "lustre" && document.body.dataset.fond === "bar") nom = "couteaux";
    lancer(nom);
  }, 700);
  ["pointerdown", "keydown", "scroll"].forEach(t => addEventListener(t, () => { dernier = Date.now(); }, { passive: true, capture: true }));

  // Changement d'écran : on balaie tout.
  function balayer() {
    vie++; occupe = false; dernier = Date.now();
    zone.replaceChildren();
    document.body.classList.remove("court-jus", "absent-gris", "absent-chien", "absent-roux");
  }
  return { balayer, lancer, possible, TOUT };
})();
