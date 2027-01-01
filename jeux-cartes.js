"use strict";

// Les jeux de cartes et de comptoir : rouge ou noir, la pyramide, Circle, le Purple, « C'est un 10, mais… », les problèmes, les vérités.

Object.assign(REPLIQUES, {
  rouge: [
    "g{n}, rouge ou noir ? Moi j'vois les deux. J'en vois même quatre.", "gRouge, comme mon pif. Noir, comme mes selles. Choisis, {n}.", "g^Mise sur l'rouge, {n} ! C'est la couleur du pinard !",
    "c{n} ! Rouge comme le jambon ! Noir comme le boudin ! J'ai faim !", "cÇa sent l'as ! Ou l'saucisson ! J'confonds !", "c{n}, si tu perds, j'finis ton verre ET ton assiette !",
    "r{n}… suis ton instinct. Nan, pas celui-là. L'autre.", "rRouge, comme mes yeux. J'dis ça, j'dis rien.", "r[taffe]J'ai vu la carte. J'l'ai oubliée. Bonne chance."
  ],
  rouge_bon: [
    "g^{n} a du cul ! Pour une fois que ça sert !", "c^Bravo {n} ! Une rondelle ! Nan, j'l'ai mangée !", "rBien vu, {n}. Maintenant, ruine quelqu'un.", "g!Il a triché ! Ou elle ! Ou moi !"
  ],
  rouge_rate: [
    "g^Dans le cul, {n} ! Bois ! J't'accompagne !", "c^Perdu ! Comme moi au marché ! Sauf que moi, j'ai bouffé !", "r^{n}, t'as l'instinct d'une huître.", "rAïe. Bois, ça cicatrise."
  ],
  pyramide: [
    "gQui c'est qui l'a ? Moi j'ai des morpions, si ça compte.", "gMentez ! Mentez tous ! J'ai fait vingt ans d'mariage comme ça !", "c{n} ! Retourne ! Retourne ! Des fois qu'y ait un steak dessous !", "cMoi j'mens jamais ! J'ai pas mangé l'rôti !",
    "rRegarde leurs mains, {n}. Le menteur transpire. Ou c'est l'alcool.", "r{n}, retourne la carte. Doucement. J'suis fragile."
  ],
  pyramide_pipeau: [
    "g{n}, tu l'crois, toi ? Moi j'crois même plus mon médecin.", "g!Ça pue l'mensonge, {n} ! Ou c'est moi ! C'est p't-être moi !", "c{n} ! Renifle-lui l'cul ! Ça ment jamais, un cul !", "c!MENTEUR ! Pardon. J'm'emballe.",
    "r{n}… il a cligné. Ou c'est moi qu'ai cligné.", "rSi tu doutes, {n}, doute à fond."
  ],
  pyramide_vrai: ["g^C'était vrai ! {n}, t'es trop con ! Bois !", "c^{n} a accusé pour rien ! Comme pour le rôti ! Enfin, l'rôti c'était moi !", "r^La confiance, {n}. C'est tout c'qui te manque. Avec le charme."],
  pyramide_menteur: ["g!Menteur ! À la gamelle ! {n}, bois !", "c^{n} ment comme moi ! La gueule pleine !", "r^{n}, tu mens comme tu baises. Vite, et mal."],
  circle: [
    "gTire, {n}. Et pète pas l'cercle. J'ai mis trois heures à voir qu'il était rond.", "g{n}, prends-en une. Le verre du milieu, c'est l'mien ? Non ? Ça va l'devenir.",
    "c{n} ! On dirait une pizza ! Prends une part !", "cLe rond ! Le rond ! Comme une rondelle ! Tire, {n} !", "rUn cercle… ça tourne. Nan, c'est moi.", "r{n}, touche avec délicatesse. Comme si c'était un joint pas sec."
  ],
  circle_carte: ["g^Ça, c'est d'la loi ! J'l'ai votée !", "gJ'ai rien compris, mais j'bois.", "cC'est quoi ? Ça s'mange ?", "c^Encore ! Encore ! On fait la même mais avec du pâté !", "rC'est la carte qui commande. Moi j'suis mou.", "r[taffe]Obéissez. C'est plus simple."],
  circle_casse: ["g!T'AS PÉTÉ L'ROND ! {n} ! C'était mon ami, ce rond !", "c^{n} a cassé la pizza ! À l'amende !", "r^{n}, t'avais un truc à faire. Un seul. C'était rond."],
  purple: [
    "gRouge, noir ou purple, {n} ? Moi j'suis purple depuis 1987.", "g{n}, tente le purple ! C'est la couleur d'mon foie !", "cPurple ! Comme l'andouille ! Allez {n}, l'andouille !", "c{n}, plus y a d'cartes, plus tu bois ! C'est beau, les maths !",
    "rPurple, {n}. C'est l'nom d'ma beuh. J'dis ça, c'est un signe.", "r{n}… le tas grossit. Ta fin aussi."
  ],
  purple_bon: ["g^Encore bon ! {n}, frotte-moi l'ventre, j'veux ta chance !", "c^Encore ! Fais gonfler l'tas ! J'adore les gros tas !", "rTranquille, {n}. Maintenant, refile la merde au suivant.", "g!Arrête-toi, {n} ! Ou pas ! J'm'en fous, j'bois pas dans c'jeu-là !"],
  purple_passe: ["g^{n} s'tire ! Lâche ! Mais malin ! Mais lâche !", "c{n} refile l'bébé ! Il est lourd ! Il est plein d'alcool !", "r{n} sait partir au bon moment. Pas comme en soirée."],
  dixmais: [
    "gUn 10 ? J'prends. Mais quoi ? M'en fous, j'prends.", "g{n}, sois honnête. On t'a déjà vu repartir avec pire.", "cMoi, si ça a un frigo, c'est un 10 !", "c{n}, note ! Moi j'note à l'odeur !",
    "r{n}, réfléchis pas trop. T'as jamais réfléchi avant d'coucher.", "rMoi, c'est un 10 si ça parle pas l'matin.", "r^{n}, à ton âge, on négocie plus."
  ],
  dixmais_note: ["g!{n} a zéro dignité. Bienvenue au club.", "g^Avec autant ? {n}, t'es une benne !", "cMoi j'aurais mis 10 ! Y a un jambon ? Y a pas d'jambon ? 10 quand même !", "r{n}… on t'juge. En silence. Presque.", "r^{n}, t'as l'exigence d'une chatte en chaleur."],
  problemes: [
    "g{n}, moi dans c'cas-là, j'fais l'mort. Ça marche avec les huissiers.", "gT'es dans la merde, {n}. Bois un coup, tu y verras double. Ça fera deux solutions.", "g^{n} ! Nie tout ! Même ton prénom !",
    "c{n} ! Mange les preuves ! Moi j'mange toujours les preuves !", "cUn problème ? Y a un os ? Où ça, un os ?", "c{n}, cours ! Et si ça court après, mords !",
    "r{n}… t'as essayé d'rien faire ? Moi j'fais rien. Ça finit par passer.", "r[taffe]J'ai eu l'même problème, {n}. J'ai déménagé.", "rAccuse le chat. Nan. Pas celui-là."
  ],
  problemes_galere: [
    "g!Ah, ça pue, {n} ! Et pour une fois, c'est pas moi !", "g^Encore pire ! J'adore ! On dirait mon divorce !", "c!Oh là là {n} ! C'est la fourrière, ça !", "c^Ça s'complique ! Comme une saucisse sous plastique !",
    "r{n}, à ta place, j'sauterais. J'suis déjà tombé du troisième, on s'y fait.", "rPlus tu parles, {n}, plus tu creuses. Continue."
  ],
  problemes_bon: ["g^{n} ment comme un sénateur ! J'suis fier !", "c^J'ai tout cru ! Mais moi j'crois aussi qu'la balle est partie !", "rC'est passé, {n}. J'sais pas comment. Eux non plus.", "g!{n}, t'as d'jà fait ça ! C'est sûr ! T'as d'l'entraînement !"],
  problemes_rate: ["g^{n}, même bourré j'mens mieux ! Et j'suis bourré !", "c^{n} finit à la niche ! Pousse-toi, c'est ma niche !", "r^{n}, t'avais qu'à fermer ta gueule. C'était gratuit.", "g!Au trou ! Et moi j'garde ton verre !"],
  franc_intro: ["g^Moi j'dis toujours la vérité ! Après, j'm'en souviens plus !", "cMoi j'vous aime tous ! Surtout çui qu'a l'saucisson !", "rLa vérité, ça fait mal. Comme tomber du troisième. En plus long."],
  franc: [
    "g{n}, vas-y ! Vide ton sac ! Moi j'vide mon verre !", "g^Allez {n} ! Chiale pas ! Enfin si, chiale, c'est beau !", "gMoi on m'a dit la vérité une fois. J'ai changé d'bar.",
    "c{n} ! Dis-lui ! Dis-lui pour l'fromage ! Y a pas d'fromage ? Dis-lui quand même !", "cMoi j'dis la vérité avec le cul ! J'remue, c'est oui !", "c{n}, j't'écoute ! Et j'mâche !",
    "rDans les yeux, {n}. Si t'arrives à les garder ouverts.", "r[taffe]{n}… parle doucement. Le silence après, c'est l'meilleur moment.", "rMoi j'sais déjà tout, {n}. J'ai pissé dans vos placards."
  ],
  franc_appris: ["g!Ooooh ! Il savait pas ! Ou elle ! Moi non plus ! J'suis bouleversé !", "g^Ça, {n}, ça méritait un câlin ! Ou une baffe ! J'fais les deux !", "c!Quoi ?! Depuis l'début ?! Et personne m'a rien dit ?!", "c^{n} a craché l'morceau ! Il est où, l'morceau ?", "rVoilà, {n}. Ça fait du bien. Ça fait mal, mais bien.", "rBelle ambiance. Continuez, j'roule."],
  franc_reponse: ["g!Droit d'réponse ! Ça va chier, {n} !", "c^{n} mord aussi ! J'suis fier !", "r{n} avait gardé ça au chaud. Comme ma litière."],
  franc_su: ["g{n}, même moi j'le savais. Et j'écoute jamais.", "c^{n}, c'est pas une vérité, ça ! C'est d'la pâtée d'hier !", "r{n}, scoop : l'eau ça mouille. Bois."],
  franc_fuite: ["g!{n} s'dégonfle ! J'veux savoir, moi ! J'dormirai pas !", "c^{n} a la queue entre les pattes ! J'connais, c'est confortable !", "r{n} garde ça pour lui. Ou pour elle. On saura, j'ai l'temps."],
  franc_chaise: ["g!Tous sur {n} ! Avec amour ! Et un peu d'haine !", "c{n}, bouge pas ! Moi quand on m'entoure, c'est l'véto !", "r{n}… respire. C'est qu'des mots. Le pire, c'est quand ils s'taisent."]
});

/* ---------- Outils ---------- */

const estRouge = k => "♥♦".includes(k.c);
const SIGNES = { "♠": "Pique", "♥": "Cœur", "♦": "Carreau", "♣": "Trèfle" };
// « un 7 », « un valet », « une dame »
const diteCarte = v => DITES[v] || "un " + v;
// Une petite carte ; sans carte, son dos.
const mini = (k, genre = "") => k ? `<i class="mini ${estRouge(k) ? "rouge" : ""} ${genre}" role="img" aria-label="${FIGURES[k.v] || k.v} ${SIGNES[k.c]}"><b>${FIGURES[k.v] || k.v}</b><s>${k.c}\uFE0E</s></i>` : `<i class="mini dos ${genre}" aria-hidden="true"></i>`;
const bruitCarte = () => { cri(2600, 900, .05, .16, 0, 2); cri(420, 160, .05, .2, .09, 1.4); };
const deux = (a, b) => `<div class="paire">${a}${b}</div>`;
const unSeul = c => c.size ? bouton("ok", "Dans sa gueule") : `<p class="note">Touche un prénom.</p>`;

/* ---------- Rouge ou noir ---------- */

// Quatre questions, une par tour de table. Bon : tu distribues. Faux : tu bois. Le tarif monte à chaque question.
const QUESTIONS_ROUGE = [
  () => ["Rouge ou noir ?", deux(bouton("r", "Rouge", "rouge"), bouton("n", "Noir", "noir"))],
  m => [`Plus haut ou plus bas que ${diteCarte(m[0].v)} ?`, deux(bouton("h", "Plus haut"), bouton("b", "Plus bas"))],
  m => { const [a, b] = [m[0].v, m[1].v].sort((x, y) => x - y); return [a === b ? `Encore ${diteCarte(a)}, ou autre chose ?` : `Entre ${diteCarte(a)} et ${diteCarte(b)}, ou dehors ?`, deux(bouton("d", a === b ? "Encore" : "Entre les deux"), bouton("x", a === b ? "Autre chose" : "Dehors"))]; },
  () => ["Quel signe ?", deux(bouton("♥", "Cœur", "rouge"), bouton("♠", "Pique", "noir")) + deux(bouton("♦", "Carreau", "rouge"), bouton("♣", "Trèfle", "noir"))]
];
// Renvoie « bon », « faux » ou « poteau » (pile la même valeur : on paie double).
function jugerRouge(m, v) {
  const k = m[m.length - 1], dire = oui => oui ? "bon" : "faux";
  if (m.length === 1) return dire(estRouge(k) === (v === "r"));
  if (m.length === 2) return k.v === m[0].v ? "poteau" : dire(k.v > m[0].v === (v === "h"));
  if (m.length === 4) return dire(k.c === v);
  const [a, b] = [m[0].v, m[1].v].sort((x, y) => x - y);
  if (a === b) return dire((k.v === a) === (v === "d"));
  return k.v === a || k.v === b ? "poteau" : dire((k.v > a && k.v < b) === (v === "d"));
}
async function jouerRouge() {
  let cartes = jeuDeCartes();
  const mains = etat.joueurs.map(() => []), rangee = (m, neuve) => `<div class="rangee">${[0, 1, 2, 3].map(k => m[k] ? mini(m[k], neuve && k === m.length - 1 ? "neuve" : "") : `<i class="mini vide">${k + 1}</i>`).join("")}</div>`;
  for (let debut = true; ; debut = false) {
    const i = actif(), m = mains[i];
    if (m.length === 4) m.length = 0;
    if (!cartes.length) cartes = jeuDeCartes();
    const n = m.length + 1, [question, boutons] = QUESTIONS_ROUGE[m.length](m);
    const v = await ecran("rouge", page("rouge", "", `${cible(i)}${rangee(m)}<h2 class="moyen">${question}</h2><p class="texte">Bon, tu distribues ${gorgees(n)}. Faux, tu ${n > 1 ? "les" : "la"} bois.</p>`, boutons), { dit: { scene: "rouge", i, debut: true, sec: !debut && Math.random() < .4 } });
    m.push(cartes.pop());
    bruitCarte();
    const r = jugerRouge(m, v), bon = r === "bon";
    await ecran("rouge", page("rouge", cible(i), `${rangee(m, true)}<h2 class="grand">${bon ? (n === 4 ? "Quatre sur quatre, bâtard" : "Bien vu, gros cul") : r === "poteau" ? "Le poteau, c'est double" : "Dans le cul"}</h2>`,
      bouton("ok", bon ? `Je distribue ${gorgees(n)}` : `Je bois ${gorgees(r === "poteau" ? n * 2 : n)}`)), { attente: 500, dit: { scene: bon ? "rouge_bon" : "rouge_rate", i } });
    if (bon) await offrir(i, n, "rouge"); else await boire([i], r === "poteau" ? n * 2 : n, r === "poteau" ? "Pile sur le poteau" : "Mauvaise pioche");
    await finTour();
  }
}

/* ---------- La pyramide ---------- */

const ETAGES = [5, 4, 3, 2, 1]; // de bas en haut : 1 gorgée en bas, 5 au sommet
const etageDe = n => { let e = 0; for (let reste = n; reste >= ETAGES[e]; e++) reste -= ETAGES[e]; return e + 1; };
const DOUBLE_MAX = 6; // un menteur grillé boit double, mais on tue personne
function dessinerPyramide(pyra, n, ouverte) {
  let k = 0;
  const etages = ETAGES.map((t, e) => `<div class="etage"><u>${e + 1}</u>${Array.from({ length: t }, () => { const c = k++; return c < n ? mini(pyra[c], "vue") : c === n ? mini(ouverte ? pyra[c] : null, ouverte ? "neuve" : "suivante") : mini(null); }).join("")}</div>`);
  return `<div class="pyramide">${etages.reverse().join("")}</div>`;
}
async function jouerPyramide() {
  const total = etat.joueurs.length, chacun = total <= 9 ? 4 : 3, tous = etat.joueurs.map((_, k) => k);
  for (;;) {
    const cartes = jeuDeCartes(), mains = tous.map(() => cartes.splice(0, chacun)), pyra = cartes.splice(0, 15), premier = actif();
    await ecran("pyramide", page("pyramide", "", `<h2 class="moyen">${chacun} cartes chacun, à retenir par cœur</h2><p class="texte">On retourne la pyramide carte par carte. T'as la même dans ta main ? Tu fais boire qui tu veux.</p><p class="texte">Tu l'as pas ? Mens. Si on te grille, tu bois double. Si on t'accuse à tort, c'est l'autre.</p>`, bouton("ok", "Distribuer")), { dit: { scene: "pyramide", i: premier, debut: true, sec: true } });
    for (let k = 0; k < total; k++) {
      const i = (premier + k) % total;
      await ecran("pyramide", page("pyramide", "", `${cible(i, "File le téléphone à")}<p class="texte">Les autres, regardez vos pieds.</p>`, bouton("voir", "Voir mes cartes")));
      await ecran("pyramide", page("pyramide", "Tes cartes", `<div class="rangee main">${[...mains[i]].sort((a, b) => a.v - b.v).map(c => mini(c)).join("")}</div><p class="texte">Retiens-les bien. Tu les reverras pas, et dans trois verres t'auras tout oublié.</p>`, bouton("ok", "Planquer mes cartes")), { attente: 700 });
    }
    for (let n = 0; n < 15; n++) {
      const i = actif(), dose = etageDe(n), double = Math.min(DOUBLE_MAX, dose * 2), carte = pyra[n], passes = [];
      await ecran("pyramide", page("pyramide", cible(i), dessinerPyramide(pyra, n, false), bouton("go", `Retourner pour ${gorgees(dose)}`)), { dit: { scene: "pyramide", i, sec: n % 3 > 0 } });
      bruitCarte();
      while (passes.length < total) {
        const { v, choix } = await designer("pyramide", "pyramide", dessinerPyramide(pyra, n, true), `Qui a ${diteCarte(carte.v)} ?`, { un: true, sauf: passes, actions: c => c.size ? bouton("ok", "Je l'ai. Croyez-moi.") : bouton("non", passes.length ? "Plus personne" : "Personne, bande de lâches") });
        if (v !== "ok") break;
        const a = choix[0]; passes.push(a);
        const victime = (await designer("pyramide", "pyramide", cible(a, "", `prétend avoir ${diteCarte(carte.v)}`), `Qui se prend ${gorgees(dose)} ?`, { un: true, sauf: a, actions: unSeul })).choix[0];
        const avis = await ecran("pyramide", page("pyramide", cible(victime), `<p class="texte centre">${esc(nom(a))} dit avoir ${diteCarte(carte.v)}.</p>${mini(carte, "seule")}<p class="texte centre">Si tu gueules à tort, tu bois ${gorgees(double)}.</p>`, bouton("croire", `J'y crois, je bois ${gorgees(dose)}`) + bouton("menteur", "Menteur !", "second")), { dit: { scene: "pyramide_pipeau", i: victime, x: a } });
        if (avis === "croire") { await boire([victime], dose, `De la part de ${esc(nom(a))}`); continue; }
        const preuve = mains[a].find(c => c.v === carte.v), perdant = preuve ? victime : a;
        sonner(preuve ? [523, 659, 784] : [220, 196, 165], .12);
        await ecran("pyramide", page("pyramide", cible(a), `${preuve ? mini(preuve, "seule neuve") : mini(null, "seule")}<h2 class="grand">${preuve ? "C'était vrai" : "Que du pipeau"}</h2><p class="texte centre">${preuve ? `${esc(nom(victime))}, t'accuses des honnêtes gens.` : `Y a jamais eu ${diteCarte(carte.v).replace(/^une? /, "de ").replace("de as", "d'as")} dans cette main.`}</p>`, bouton("ok", `${gorgees(double)} pour ${esc(nom(perdant))}`)), { attente: 600, dit: { scene: preuve ? "pyramide_vrai" : "pyramide_menteur", i: perdant } });
        await boire([perdant], double, preuve ? "Accusation à la con" : "Menteur grillé");
      }
      await finTour();
    }
    await ecran("pyramide", page("pyramide", "", `<h2 class="grand">Pyramide terminée</h2><p class="texte">Les pharaons sont bourrés. Celui qu'arrive encore à réciter sa main fait boire 2 gorgées à qui il veut.</p>`, bouton("ok", "On en remonte une")));
  }
}

/* ---------- Circle ---------- */

// Les 52 cartes en rond autour du verre du roi. Chacun en tire une : chaque carte a son ordre.
// Trois trous de suite et le cercle est cassé : celui qui l'a cassé boit, puis on resserre.
async function jouerCircle() {
  let cartes, rond, rois, lien, roles;
  const neuf = () => { cartes = jeuDeCartes(); rond = cartes.map(() => true); rois = 0; lien = []; roles = {}; };
  // Les binômes boivent ensemble.
  const trinquer = (qui, n, motif) => { const avec = lien.length && qui.some(k => lien.includes(k)) ? [...new Set([...qui, ...lien])] : qui; return boire(avec, n, avec.length > qui.length ? "Et le binôme trinque avec" : motif); };
  const enCours = () => { const l = [lien.length ? `${lien.map(k => esc(nom(k))).join(" et ")} boivent ensemble` : "", ...Object.entries(roles).map(([r, k]) => `${r} : ${esc(nom(k))}`)].filter(Boolean); return l.length ? `<ul class="tirages en-cours">${l.map(t => `<li>${t}</li>`).join("")}</ul>` : ""; };
  neuf();
  for (let debut = true; ; debut = false) {
    const i = actif(), total = etat.joueurs.length;
    const place = await tirerDuCercle(i, rond, rois, enCours(), debut);
    rond[place] = false;
    const carte = cartes.pop();
    let trous = 1;
    for (let k = 1; k < rond.length && !rond[(place + k) % rond.length]; k++) trous++;
    for (let k = 1; k < rond.length && !rond[(place - k + rond.length) % rond.length]; k++) trous++;
    let r = CONTENU.cercle[carte.v];
    if (carte.v === 13) { rois++; if (rois === 4) r = { nom: "Le verre du roi", regle: "Quatrième roi : le verre du milieu, c'est pour toi. Cul sec, et sans grimace.", fin: true }; else r = { ...r, nom: `${r.nom}, ${rois} sur 4` }; }
    await ecran("circle", page("circle", cible(i), `${dessinerCarte(carte).replace('class="carte', 'class="carte neuve')}<h2 class="moyen centre">${esc(r.nom)}</h2><p class="texte centre">${esc(r.regle)}</p>`, bouton("ok", r.fait || "Continuer")), { dit: { scene: "circle_carte", i } });
    if (r.role) roles[r.role] = i;
    if (r.qui === "moi") await trinquer([i], r.n);
    else if (r.qui === "tous") await boire(etat.joueurs.map((_, k) => k), r.n);
    else if (r.qui === "binome") {
      const { choix } = await designer("circle", "circle", esc(r.nom), `${esc(nom(i))}, tu te maries avec qui ?`, { un: true, sauf: i, actions: c => c.size ? bouton("ok", "Pour le pire") : `<p class="note">Touche un prénom.</p>` });
      lien = [i, choix[0]];
    } else if (r.qui) {
      const { choix } = await designer("circle", "circle", esc(r.nom), r.qui === "choix" ? `${esc(nom(i))}, tu fais boire qui ?` : r.qui === "plusieurs" ? "Qui l'a déjà fait ?" : "Qui s'est planté ?", {
        un: r.qui !== "plusieurs", sauf: r.qui === "choix" ? i : -1, actions: c => c.size ? bouton("ok", "Valider") : r.qui === "plusieurs" ? bouton("ok", "Personne, bande de mythos") : `<p class="note">Touche un prénom.</p>` });
      if (choix.length) await trinquer(choix, r.n);
    }
    if (r.fin) neuf();
    else {
      if (trous >= 3) {
        await ecran("circle", page("circle", cible(i), `<h2 class="grand">T'as cassé le cercle</h2><p class="texte centre">Trois trous de suite. On resserre les cartes, et toi tu trinques.</p>`, bouton("ok", "Pardon")), { dit: { scene: "circle_casse", i } });
        await trinquer([i], 2, "Casseur de cercle");
      }
      if (cartes.length < 6) neuf(); else if (trous >= 3) rond = cartes.map(() => true);
    }
    await finTour();
  }
}
// On glisse le doigt autour du cercle, la carte visée sort du rang, on lâche pour la tirer.
function tirerDuCercle(i, rond, rois, bas, debut) {
  const T = rond.length, attente = ecran("circle", page("circle", cible(i), `<div class="cercle" role="group" aria-label="Le cercle de cartes">${rond.map((la, k) => la ? `<i class="mini dos" data-k="${k}" style="--a:${(k / T * 360).toFixed(1)}deg"></i>` : "").join("")}
    <div class="verre-roi" data-rois="${rois}"><span></span><b>${rois ? `${rois} roi${rois > 1 ? "s" : ""} sur 4` : "Le verre du roi"}</b></div></div>${bas}`, `<p class="note">Glisse le doigt sur le cercle et lâche pour tirer une carte. Trois trous de suite, tu bois.</p>`), { dit: { scene: "circle", i, debut: true, sec: !debut && Math.random() < .4 } }), fin = repondre;
  repondre = null;
  const z = app.querySelector(".cercle"), vis = z.querySelectorAll("[data-k]");
  let doigt = null, visee = null;
  const viser = e => {
    const r = z.getBoundingClientRect(), a = Math.atan2(e.clientX - r.x - r.width / 2, -(e.clientY - r.y - r.height / 2)) / Math.PI * 180;
    let ecart = 999, b = null;
    vis.forEach(c => { const d = Math.abs(((c.dataset.k / T * 360 - a) % 360 + 540) % 360 - 180); if (d < ecart) { ecart = d; b = c; } });
    if (b === visee) return;
    if (visee) visee.classList.remove("visee");
    visee = b; b.classList.add("visee"); cri(1900, 1200, .02, .05, 0, 1.5);
  };
  z.addEventListener("pointerdown", e => { if (doigt !== null || performance.now() < pretA) return; doigt = e.pointerId; try { z.setPointerCapture(doigt); } catch (x) { /* doigt simulé */ } viser(e); });
  z.addEventListener("pointermove", e => { if (e.pointerId === doigt || doigt === null && e.pointerType === "mouse") viser(e); });
  z.addEventListener("pointerup", e => { if (e.pointerId !== doigt) return; doigt = -1; bruitCarte(); vibrer(25); visee.classList.add("tiree"); const k = +visee.dataset.k; setTimeout(() => { if (z.isConnected) fin(k); }, 260); });
  z.addEventListener("pointercancel", e => { if (e.pointerId === doigt) doigt = null; });
  z.addEventListener("touchstart", e => e.preventDefault(), { passive: false });
  return attente;
}

/* ---------- Le Purple ---------- */

const PURPLE_MIN = 3, PURPLE_MAX = 10; // trois bonnes réponses avant de passer la main ; jamais plus de dix gorgées
async function jouerPurple() {
  let cartes = jeuDeCartes(), tas = [], debut = true;
  const total = () => Math.min(PURPLE_MAX, tas.length);
  const voirTas = neuves => `<div class="tas-cartes">${tas.length ? tas.slice(-7).map((c, k, l) => mini(c, k >= l.length - neuves ? "neuve" : "")).join("") : mini(null)}</div>`;
  for (;;) {
    const i = actif();
    let serie = 0, neuves = 0;
    for (;;) {
      const reste = PURPLE_MIN - serie, v = await ecran("purple", page("purple", cible(i), `${voirTas(neuves)}
        <h2 class="moyen">${serie ? "Encore bon. La suivante ?" : "Rouge, noir ou purple ?"}</h2>
        <p class="texte">${tas.length ? `Dans le tas : <b>${gorgees(total())}</b>. ` : "Purple : deux cartes, une rouge et une noire. "}${reste > 0 ? `Encore ${reste} bonne${reste > 1 ? "s" : ""} réponse${reste > 1 ? "s" : ""} avant de pouvoir te barrer.` : "Tu peux te barrer et laisser le tas au suivant."}</p>`,
        deux(bouton("r", "Rouge", "rouge"), bouton("n", "Noir", "noir")) + bouton("p", "Purple", "purple") + (reste > 0 ? "" : bouton("passe", "Je passe la main", "second"))), { attente: 350, dit: { scene: serie ? "purple_bon" : "purple", i, debut: !serie, sec: !debut && !serie && Math.random() < .3 } });
      debut = false;
      if (v === "passe") { commenterPurple(i); break; }
      if (cartes.length < 2) cartes = jeuDeCartes();
      const tire = v === "p" ? [cartes.pop(), cartes.pop()] : [cartes.pop()], bon = v === "p" ? estRouge(tire[0]) !== estRouge(tire[1]) : estRouge(tire[0]) === (v === "r");
      tas.push(...tire); neuves = tire.length; bruitCarte();
      if (bon) { serie++; sonner([523 + serie * 60, 659 + serie * 60], .08); continue; }
      const n = total();
      sonner([220, 196, 165], .12);
      await ecran("purple", page("purple", cible(i), `${voirTas(neuves)}<h2 class="grand">${v === "p" ? "Deux pareilles, dans le cul" : estRouge(tire[0]) ? "C'était rouge" : "C'était noir"}</h2><p class="texte centre">${tas.length > PURPLE_MAX ? `${tas.length} cartes dans le tas. On s'arrête à ${PURPLE_MAX}, on veut pas d'ambulance.` : `${tas.length > 1 ? `${tas.length} cartes` : "Une carte"} dans le tas.`}</p>`, bouton("ok", `Je bois ${gorgees(n)}`)), { attente: 600, dit: { scene: "rouge_rate", i } });
      tas = [];
      await boire([i], n, "Tout le tas pour ta gueule");
      break;
    }
    await finTour();
  }
}
const commenterPurple = i => Animaux.scene("purple", { scene: "purple_passe", i });

/* ---------- C'est un 10, mais… ---------- */

// Un joueur note en douce ; les autres devinent sa note avec les doigts. Les plus à côté boivent.
async function jouerDixMais() {
  for (let debut = true; ; debut = false) {
    const i = actif(), p = piocher("dixmais"), [base, texte] = Array.isArray(p) ? p : [10, p], phrase = `C'est un ${base}, mais ${texte}.`;
    const note = await ecran("dixmais", page("dixmais", cible(i), `<h2 class="grand">C'est un ${base}, mais ${esc(texte)}.</h2><p class="texte centre">Lis à voix haute, puis planque l'écran. Maintenant, c'est un combien ?</p>`,
      `<div class="notes">${Array.from({ length: 11 }, (_, k) => `<button class="nom" data-v="${k}">${k}</button>`).join("")}</div>`), { attente: 600, dit: { scene: Math.random() < .5 || debut ? "question" : "dixmais", i, question: phrase, debut: true } });
    await ecran("dixmais", page("dixmais", "", `<h2 class="moyen">C'est un ${base}, mais ${esc(texte)}.</h2><p class="texte">${esc(nom(i))} a mis sa note. Les autres, préparez vos doigts : devinez laquelle, de 0 à 10.</p>`, bouton("go", "Lancer le décompte")), { dit: { scene: "dixmais", i } });
    await decompte("dixmais", "Montrez !");
    const { choix } = await designer("dixmais", "dixmais", `${cible(i, "", "a mis")}<p class="enorme note-dix">${note}<small>/10</small></p>`, "Qui est le plus à côté ?", {
      sauf: i, dit: { scene: "dixmais_note", i }, actions: c => c.size ? bouton("ok", "Buvez, bande de nuls") : bouton("ok", `Tout le monde a trouvé, ${esc(nom(i))} boit`, "second") });
    if (choix.length) await boire(choix, 2, "Aucune psychologie"); else await boire([i], 2, "Trop prévisible");
    await finTour();
  }
}

/* ---------- Le jeu des problèmes ---------- */

// Une galère à résoudre à l'oral, la table juge. Chaque « Sauf que » laisse moins de temps et vaut une gorgée de plus.
const TEMPS_PROBLEME = [20, 15, 12, 10];
const saufQue = t => /^[aeiouyàâéèêî]/i.test(t) ? "Sauf qu'" : "Sauf que ";
async function jouerProblemes() {
  for (let debut = true; ; debut = false) {
    const i = actif(), pile = [remplir(piocher("problemes"), i)];
    let passe = true, n = 0;
    for (;;) {
      n = pile.length;
      const sec = TEMPS_PROBLEME[n - 1], sujet = pile[n - 1], dit = n === 1 ? { scene: Math.random() < .5 || debut ? "question" : "problemes", i, question: brut(sujet), debut: true } : { scene: "problemes_galere", i };
      const corps = `${n > 1 ? `<ul class="pile">${pile.slice(0, -1).map(p => `<li>${p}</li>`).join("")}</ul>` : ""}<h2 class="${brut(sujet).length > 75 ? "moyen" : "grand"}">${sujet}</h2>
        <p class="texte">${n > 1 ? `Et là, tu dis quoi ? ${sec} secondes.` : `T'as ${sec} secondes pour t'en sortir à l'oral. Les autres jugent.`} Si ça passe pas : ${gorgees(n).replace(" ", "\u00A0")}.</p>`;
      passe = await avecChrono("problemes", "problemes", cible(i, "", n > 1 ? "s'enfonce" : "a un problème"), corps, sec, deux(bouton("oui", "Ça passe"), bouton("non", "Que dalle", "second")), dit) === "oui";
      if (!passe || n === TEMPS_PROBLEME.length) break;
      const v = await ecran("problemes", page("problemes", cible(i), `<h2 class="grand">${["OK, on y croit", "Putain, ça passe encore", "Mytho de compétition"][n - 1]}</h2><p class="texte centre">Tu te barres maintenant, ou tu tentes une couche de merde en plus pour distribuer ${gorgees(n + 1)} ?</p>`,
        bouton("encore", "Vas-y, empire") + bouton("stop", `Je me barre, je distribue ${gorgees(n)}`, "second")), { attente: 400, dit: { scene: "problemes_bon", i } });
      if (v === "stop") break;
      const suite = piocher("galeres");
      pile.push(saufQue(suite) + remplir(suite, i));
    }
    if (passe) await offrir(i, n, "problemes"); else await boire([i], n, "Personne y a cru", { dit: { scene: "problemes_rate", i } });
    await finTour();
  }
}

/* ---------- Les vérités ---------- */

// Face à face : on choisit la force de la vérité, on la dit, et c'est la personne d'en face qui juge si elle l'apprend.
const FORCES = [["drole", "Drôle", ""], ["sincere", "Sincère", "second"], ["violent", "Violente", "rouge"]]; // 1, 2 et 3 gorgées
const faceAFace = (i, x, verbe) => `${cible(i, "", verbe)}${cible(x)}`;
async function jouerVerites() {
  const ordres = etat.joueurs.map(() => []); // personne ne reprend la même tête avant d'avoir fait le tour de la table
  let tours = 0, chaises = [];
  await ecran("franc", page("franc", "", `<h2 class="grand">Ce soir, on se dit tout</h2><p class="texte">Chacun son tour, vous balancez une vérité à quelqu'un, en face, dans les yeux. Le but, c'est de lui apprendre un truc. Pas de le détruire : si ça va trop loin, tu passes, tu bois, et personne insiste.</p>`, bouton("ok", "On crache le morceau")), { dit: { scene: "franc_intro", trio: true } });
  for (;;) {
    if (etat.joueurs.length > 2 && tours && tours % (etat.joueurs.length + 1) === 0) {
      if (!chaises.length) chaises = melanger(etat.joueurs.map((_, k) => k));
      await chaiseChaude(chaises.pop());
    } else {
      const i = actif();
      if (!ordres[i].length) ordres[i] = melanger(etat.joueurs.map((_, k) => k).filter(k => k !== i));
      await direEnFace(i, ordres[i].pop());
    }
    tours++;
    await finTour();
  }
}
async function direEnFace(i, x) {
  const force = await ecran("franc", page("franc", faceAFace(i, x, "a un truc à dire à"), `<h2 class="moyen">Tu la veux comment, ta vérité ?</h2><p class="texte centre">Plus ça pique, plus ça rapporte. Et plus ça coûte si tu te dégonfles.</p>`,
    FORCES.map(([v, t, genre], k) => bouton(v, `${t}, ${gorgees(k + 1)}`, genre)).join("")), { dit: { scene: "franc", i } });
  const n = FORCES.findIndex(f => f[0] === force) + 1, sujet = remplir(piocher("franc_" + force), i, x), titre = `<h2 class="${brut(sujet).length > 75 ? "moyen" : "grand"}">${sujet}</h2>`;
  const v = await ecran("franc", page("franc", faceAFace(i, x, "dit à"), titre, bouton("dit", "C'est dit") + bouton("fuite", `J'ose pas, je bois ${gorgees(n)}`, "second")), { attente: 700, dit: { scene: "franc", i } });
  if (v === "fuite") return boire([i], n, "Ça restera sur l'estomac", { dit: { scene: "franc_fuite", i } });
  const r = await ecran("franc", page("franc", cible(x, "À toi de juger,"), `<h2 class="grand">Tu le savais ?</h2><p class="texte centre">Si tu l'apprends, ${esc(nom(i))} distribue ${gorgees(n)}. Si tu le savais déjà, ${esc(nom(i))} boit.</p>`,
    bouton("non", "Putain, je savais pas") + bouton("reponse", "Je savais pas, et je réponds", "second") + bouton("su", "Je le savais déjà", "second")), { attente: 400 });
  if (r === "su") return boire([i], 1, "Une vérité réchauffée", { dit: { scene: "franc_su", i } });
  if (r === "reponse") await ecran("franc", page("franc", faceAFace(x, i, "répond à"), `<h2 class="grand">Droit de réponse</h2><p class="texte centre">Une vérité, à chaud, aussi franche que celle que tu viens de prendre. Et après, vous trinquez.</p>`, bouton("ok", "On est quittes")), { attente: 600, dit: { scene: "franc_reponse", i: x } });
  else await ecran("franc", page("franc", cible(i), `<h2 class="grand">Ça, c'est dit</h2>`, bouton("ok", `Je distribue ${gorgees(n)}`)), { attente: 400, dit: { scene: "franc_appris", i } });
  return offrir(i, n, "franc");
}
// Une personne au milieu ; toutes les autres finissent la même phrase, et elle élit la vérité qui l'a le plus touchée.
async function chaiseChaude(x) {
  const phrase = remplir(piocher("franc_chaise"), -1, x);
  await ecran("franc", page("franc", cible(x, "", "sur la chaise"), `<h2 class="grand">${phrase}</h2><p class="texte centre">Tous les autres, un par un, vous finissez la phrase. ${esc(nom(x))} écoute et ferme sa gueule jusqu'au bout.</p>`, bouton("ok", "Tout le monde y est passé")), { attente: 900, dit: { scene: "franc_chaise", i: x } });
  const { choix } = await designer("franc", "franc", cible(x), "Laquelle t'a fait le plus d'effet ?", { un: true, sauf: x, actions: c => c.size ? bouton("ok", "Celle-là, putain") : `<p class="note">Touche un prénom.</p>` });
  return offrir(choix[0], 3, "franc");
}
