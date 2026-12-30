"use strict";

// Deux jeux tenus par les trois bêtes : le PMU et le tribunal.
// {b} : la bête dont on parle, {t} : celle qui est en tête, {d} : la dernière.

Object.assign(CONTENU, {
  // PMU : le commentateur, quand il se passe rien de spécial
  pmuCourse: [
    "{t} est devant, et il pue la victoire ! Et le reste !", "{t} mène ! Quelqu'un a mis un truc dans sa gamelle !", "{d} est à la traîne comme une vieille chaussette !",
    "Quel spectacle de merde, mesdames et messieurs !", "J'ai vu des enterrements plus rapides !", "{t} allonge la patte ! Quelle foulée de cochon !",
    "{d} s'arrête pour dire bonjour ? Mais cours, connard !", "Ça se bouscule ! Ça se renifle le cul ! C'est beau, le sport !", "{t} en tête, poussé par un pet gigantesque !",
    "{d} est dernier, comme au lit !", "Le public est debout ! Enfin, ceux qui y arrivent encore !", "{t} accélère ! {d} réfléchit à sa vie !",
    "Oh la vache, que c'est lent ! Oh la vache, que c'est moche !", "{d} demande si c'est encore loin !", "{t} court comme s'il avait oublié d'éteindre le gaz !"
  ],
  pmuDepart: ["ET C'EST PARTI ! Enfin, à peu près !", "ILS SONT LÂCHÉS ! Ils sont complètement lâchés !", "PARTEZ ! Bougez vos gros culs !", "ET ÇA DÉMARRE ! Le premier arrivé picole !"],
  pmuFin: [
    "Dernière ligne droite ! J'me pisse dessus !", "{t} touche au but ! {d} pousse au cul !", "Ça va se jouer à un poil de couille !", "Mais POUSSEZ, bordel ! POUSSEZ !", "{t} ouvre déjà la bouche pour la bouteille !"
  ],
  pmu_gris_boit: ["Le gris s'arrête au stand ! Il refait le plein !", "Le gris boit ! EN PLEINE COURSE ! Quel pro !", "Pause apéro pour le gris ! Il est 18 heures quelque part !", "Le gris trinque avec un piquet !"],
  pmu_gris_tombe: ["LE GRIS SE VAUTRE ! Oh la gamelle ! Le verre est sauf !", "Le gris embrasse le bitume ! Avec la langue !", "Le gris est par terre ! Personne est surpris !"],
  pmu_gris_fonce: ["Le gris a vu une bouteille ! IL VOLE !", "On a crié « tournée générale » ! LE GRIS DÉCOLLE !", "Le gris trace ! Il croit que le bar ferme !"],
  pmu_chien_croque: ["Le clebs s'arrête bouffer son sauciflard ! MAIS NON !", "Casse-croûte pour le clebs ! Avec la peau, ce porc !", "Le clebs mâche ! Il s'en bat les couilles, il en a plus !", "Le clebs a faim ! Le clebs a TOUJOURS faim !"],
  pmu_chien_tourne: ["Le clebs court après sa queue ! Il l'a pas reconnue !", "Le clebs tourne en rond ! Comme ta vie !", "Demi-tour du clebs ! Il a senti son propre cul !"],
  pmu_chien_fonce: ["Le clebs a senti du JAMBON ! Tous aux abris !", "Quelqu'un a ouvert une terrine ! LE CLEBS EXPLOSE !", "Le clebs a vu le facteur ! IL VA LE BOUFFER !"],
  pmu_roux_taffe: ["Le rouquin tire une taffe ! Il plane, mais il avance pas !", "Le rouquin s'enfume ! On voit plus la piste !", "Pause pétard ! Le rouquin contemple un caillou !", "Le rouquin souffle ! Les deux autres rigolent sans raison !"],
  pmu_roux_assis: ["Le rouquin s'assoit. Comme ça. EN PLEINE COURSE.", "Le rouquin fait une sieste ! Réveillez cette larve !", "Le rouquin s'arrête ! Il a oublié qu'il courait !"],
  pmu_roux_fonce: ["Le rouquin a entendu LES FLICS ! Y a plus personne !", "Une sirène ! Le rouquin bat le record du monde !", "Le rouquin a vu un gyrophare ! IL TRACE SA MÈRE !"],
  pmuTous: ["Vous aviez tous misé sur le même canasson. Bande de moutons. Personne boit.", "Tout le monde a gagné. C'est chiant, le bonheur. Personne boit."],

  // Le tribunal : « T'es accusé d'… »
  accusations: [
    "avoir pété dans un ascenseur et accusé une mamie", "avoir pissé dans l'évier en jurant que c'était de l'eau tiède", "avoir couché avec quelqu'un juste pour son chauffage", "avoir roulé une pelle à un kebab, et insisté",
    "avoir bouché les chiottes de ta belle-mère et signé le livre d'or", "avoir simulé un orgasme tellement fort que le voisin a applaudi", "avoir reniflé ton slip en disant « ça passe »", "avoir bu l'eau des saucisses par curiosité",
    "avoir dit « je t'aime » à un distributeur de clopes", "avoir vomi dans un sac à main et rendu le sac", "avoir gardé tes chaussettes pendant l'amour. Et ta doudoune", "avoir liké une photo de 2013 et changé de pays",
    "avoir fini tous les fonds de verre à un enterrement", "avoir dragué le DJ pour qu'il passe Patrick Sébastien", "avoir essuyé un truc louche avec la serviette des invités", "avoir envoyé une photo de ton cul au syndic",
    "avoir pris une douche de déo pendant six jours", "avoir fait semblant de dormir pour pas aller chercher le PQ", "avoir pleuré devant un film de cul parce que l'histoire était belle", "avoir léché un couvercle de yaourt qui était pas à toi",
    "avoir pissé contre une voiture. De police. Avec les flics dedans", "avoir ramené quelqu'un chez toi et lui avoir montré ta collection de timbres", "avoir chié dans les bois et t'être essuyé avec des orties", "avoir volé un nain de jardin et dormi avec",
    "avoir appelé ton patron « bébé » en pleine réunion", "avoir eu un fou rire pendant une minute de silence", "avoir caché du vomi sous un tapis persan", "avoir crié ton propre prénom au lit",
    "avoir mis « bon coup » dans les compétences de ton CV", "avoir bu du parfum en croyant à une dégustation", "avoir largué quelqu'un par SMS pendant qu'il était aux chiottes", "avoir demandé un reçu après un coup d'un soir",
    "avoir fait l'amour en regardant le score du match", "avoir tenu quarante secondes et demandé une note", "avoir roté dans la bouche de quelqu'un en plein baiser", "avoir dansé collé-serré avec un portemanteau toute la nuit",
    "avoir prétendu être chirurgien pour coucher, et fait un malaise devant un pansement", "avoir mangé un sandwich trouvé dans un taxi", "avoir utilisé la brosse à dents d'un pote pour nettoyer autre chose", "avoir été viré d'un sauna pour « ambiance pesante »",
    "avoir écrit à ton ex « tu dors ? » 47 fois de suite", "avoir bouffé la terrine du chien et demandé la recette", "avoir pété si fort que l'alarme s'est déclenchée", "avoir raconté ta vie sexuelle à un taxi muet",
    "avoir planqué un suçon sous du fond de teint orange fluo", "avoir pissé dans la piscine. Depuis le plongeoir", "avoir confondu le bénitier et la fontaine à punch", "avoir dit « on reste amis » en plein milieu",
    "avoir commandé un sextoy avec la carte de ton père", "avoir signé ton contrat de travail avec une bite", "avoir ronflé pendant l'amour. T'étais au-dessus", "avoir fait croire que t'étais allergique à la vaisselle",
    "avoir mis un doigt dans le gâteau de mariage, puis accusé le curé", "avoir enlevé ton froc à un karaoké pour un euro", "avoir couru à poil dans un couloir d'hôtel et perdu la clé", "avoir pris un vent par une appli de météo",
    "avoir fait un bras d'honneur à un feu rouge pendant dix minutes", "avoir bu le shooter d'un inconnu et trinqué avec lui après", "avoir gagné un concours de t-shirt mouillé où t'étais le seul inscrit", "avoir tenté d'ouvrir une bière avec ta fesse gauche",
    "avoir été vu en train de négocier avec un lampadaire", "avoir laissé un pourboire en capotes périmées", "avoir utilisé un bon de réduction à un premier rencard", "avoir remis le même slip en disant « c'est vintage »"
  ],
  // Les peines : une petite honte, puis n gorgées
  peines: [
    { t: "Demande pardon à ta chaise pour tout ce que ton cul lui a fait subir.", n: 3 }, { t: "Fais le tour de la table en te dandinant comme un pingouin qui a chié dans son froc.", n: 2 },
    { t: "Dis « je suis une grosse merde, mais une merde sympa », la main sur le cœur.", n: 2 }, { t: "Fais un baisemain à tout le monde. Oui, même à celui qui pue.", n: 3 },
    { t: "Mets-toi au coin, face au mur, pendant dix secondes. Réfléchis à ta vie.", n: 3 }, { t: "Chante « Au clair de la lune » en pleurnichant.", n: 2 },
    { t: "Aboie trois fois pour le procureur. Il adore ça.", n: 2 }, { t: "Fais une déclaration d'amour à ton verre avant de le vider.", n: 4 },
    { t: "Tout le monde te fait « ouuuh » pendant cinq secondes. Tu salues bien bas.", n: 3 }, { t: "Avoue une vraie saloperie. Une petite, on veut pas appeler les flics.", n: 2 },
    { t: "Fais cinq pompes, ou cinq bruits de pompe. Le tribunal est fatigué.", n: 3 }, { t: "Garde la langue tirée pendant dix secondes, l'air digne.", n: 2 },
    { t: "Danse la victoire de quelqu'un qui vient de perdre un procès.", n: 2 }, { t: "Fais une bise à la bouteille la plus proche. Sans la langue, y a du monde.", n: 3 },
    { t: "Remercie chaque juré en l'appelant « Votre Grandeur ».", n: 3 }, { t: "Miaule ton nom de famille.", n: 2 },
    { t: "Raconte ton dernier râteau en une phrase. Une seule, ça suffira.", n: 3 }, { t: "Fais la statue de la Honte pendant dix secondes. Le groupe la contemple.", n: 2 },
    { t: "Donne une vraie qualité à la personne qui te gonfle le plus ici.", n: 4 }, { t: "Reste debout jusqu'au prochain procès. Ton cul est confisqué.", n: 2 },
    { t: "Imite ton propre cri quand tu te cognes le petit orteil. Trois fois.", n: 2 }, { t: "Lèche ton coude. T'y arrives pas ? Voilà, c'est ça, la peine.", n: 3 },
    { t: "Dis « j'ai menti » avec trois accents différents.", n: 2 }, { t: "Mets une chaussure sur la table. Elle témoigne contre toi.", n: 3 },
    { t: "Laisse le groupe te trouver un surnom de taulard. Tu le gardes ce soir.", n: 4 }, { t: "Fais semblant de sortir de vingt ans de prison et de découvrir un téléphone.", n: 2 },
    { t: "Sers à boire à tout le monde en disant « pardon, maître ».", n: 3 }, { t: "Renifle ton aisselle et donne-lui une note sur 10, honnêtement.", n: 3 },
    { t: "Fais ton bruit de moteur le plus sexy pendant cinq secondes.", n: 2 }, { t: "Dis merci au juge, au procureur, et à ta mère de t'avoir raté.", n: 4 },
    { t: "Twerke cinq secondes contre la porte. Elle a rien demandé non plus.", n: 3 }, { t: "Pose la tête sur la table et dis « j'ai honte » jusqu'à ce qu'on te croie.", n: 2 }
  ]
});

Object.assign(REPLIQUES, {
  pmu_mises: [
    "gMisez sur moi, j'ai déjà la gueule dans la ligne. D'arrivée.", "g^J'cours mieux bourré. Donc j'suis favori !", "gParie sur moi, {x}. Si tu mises sur l'clebs, j'te parle plus.",
    "cMisez sur moi ! Accrochez une merguez à l'arrivée, vous allez voir !", "cJ'ai mangé trois assiettes de pâtes ! Sucres lents ! J'suis un athlète !", "c^{x}, mise sur moi ! Sinon j'bouffe tes pompes ! Avec les lacets !",
    "rMisez pas sur moi. J'ai déjà envie de m'asseoir.", "rCourir… volontairement ? Sans les flics derrière ?", "r^J'suis coté à cent contre un. C'est généreux."
  ],
  pmu_fin: [
    "g^Aboulez la bouteille ! J'ai pas couru pour la gloire !", "g!C'est fini ? On courait ? J'croyais qu'on fuyait !", "g{x}, t'as même pas crié mon nom. J't'écoutais, tu sais.",
    "c^Encore ! Mais ravitaillement d'abord ! Un jambon-beurre, vite !", "c!C'est pas juste ! Y avait une frite sur la piste ! J'ai freiné !", "c^{x} a tout perdu ! Bois ! Et file-moi tes chips, t'es ruiné !",
    "rAttendez… y avait une course ?", "r^Le vrai gagnant, c'est celui qu'a pas transpiré.", "r{x}, j'ai marqué ton ticket. Au jet. C'est officiel."
  ],
  proces_accuse: [
    "gSilence ! J'suis juge ! REGARDEZ-MOI, J'AI UN MARTEAU !", "g^La cour est debout ! Pas moi, j'peux plus !", "g{n}, t'es accusé d'm'avoir ignoré. Et du truc sur l'papier, aussi.",
    "cCOUPABLE ! Et qu'il rende aussi l'pâté en croûte !", "c!Objection ! C'est moi qui la fais ? Tant pis, OBJECTION !", "c^{n} a pas la conscience tranquille ! Il a des miettes partout !",
    "rMon client est innocent… C'est lequel, mon client ?", "rJe plaide… attends, j'cherche mon feu.", "r^{n}, j'suis ton avocat. T'es dans la merde, frère."
  ],
  proces_aveu: [
    "gUn aveu ? Déjà ? Fait chier, j'avais mis la robe.", "g^{n} avoue ! C'est beau ! Viens dans mes bras ! Et bois !", "cC'est tout ? J'avais prévu un procès long ! Avec buffet !", "c^{n} a avoué ! À table ! On fête ça avec sa part à lui !", "rBien joué {n}. J'avais rien préparé, de toute façon.", "r^La défense se repose. Longtemps."
  ],
  proces_coupable: [
    "gCOUPABLE ! Hic ! Au trou ! Enfin, au goulot !", "g^La justice est aveugle. Et ronde comme une queue de pelle !", "gCoupable ! Mais j'viendrai t'voir au parloir. J'miaulerai.",
    "c^COUPABLE ! Au pain sec, {n} ! Enfin, l'pain, j'le garde !", "c!J'ai gagné ! C'est la première fois ! SAUCISSON !", "c^{n} est cuit, Votre Honneur ! J'le veux avec des pommes sautées !",
    "rDésolé {n}. J'ai dormi pendant ma plaidoirie.", "r^On a perdu ? Ah. On était contre qui ?", "r{n}, la facture, c'est douze grammes et un coussin."
  ],
  proces_innocent: [
    "g!Innocent ? {n} ? J'ai dû boire de travers.", "gRelâchez-le. Il a des genoux d'innocent, j'ai vérifié.", "c!INNOCENT ? Et mon quatre-quarts, il s'est mangé tout seul ?", "cJ'fais appel ! Et j'ai mangé l'dossier ! Fallait pas l'beurrer !", "r^On a GAGNÉ ? Comment j'ai fait ça ?", "r!J'suis bon, en fait. Faut que j'fume avant chaque procès."
  ]
});

Object.assign(DIALOGUES, {
  proces_defense: [
    ["gLa parole est à la défense. Réveillez-la.", "rVotre Honneur… mon client a une mère. Voilà. J'ai fini.", "c!C'est nul ! Coupable !"],
    ["rMon client pouvait pas faire ça. Il est trop con.", "c^Alors là, j'suis d'accord avec la défense !", "g{n}, défends-toi. Un bisou au juge, ça aide. J'suis le juge."],
    ["cVotre Honneur, regardez cette tête de veau. Et passez la vinaigrette.", "r!Objection ! C'est… j'avais un truc… nan, c'est parti.", "g^{n}, bonne chance avec ça !"],
    ["g{n}, t'as trente secondes. Dis que j'suis beau, déjà.", "rDis que t'étais avec moi. J'me souviendrai pas du contraire.", "c!Il souffle les réponses au témoin !"],
    ["rJ'appelle à la barre… une pizza.", "c!SAUCISSON-FROMAGE !", "gAccordé. {n}, défends-toi en attendant le livreur."],
    ["cT'étais où, la nuit où l'gigot a disparu ? RÉPONDS !", "rLa flaque sur la preuve, Votre Honneur, c'est moi. Le reste, lui.", "g^Circonstance atténuante ! Vas-y {n}, j't'écoute d'un œil."],
    ["gAccusé, levez-vous. Si vous pouvez.", "r{n}, pleure. Ou fais l'mort, comme moi. Ça marche.", "c^Moi, quand il pleure, j'lui lèche la tronche !"],
    ["c!J'ai des preuves ! J'les ai mangées !", "rPlus d'preuves, Votre Honneur. J'les ai roulées.", "g{n}, parle, ou j'miaule jusqu'au verdict."]
  ]
});

/* ---------- Le PMU ---------- */

const COUREURS = { gris: "Le gris", chien: "Le clebs", roux: "Le rouquin" };
// D'abord un long arrêt, puis un court : les mêmes durées, donc les mêmes chances pour les trois.
const PAUSES = { gris: ["tombe", "boit"], chien: ["tourne", "croque"], roux: ["assis", "taffe"] };
const DUREES = [4.6, 3];

async function jouerPMU() {
  for (;;) {
    const mises = await miser(), gagnante = await courir();
    const gagnants = etat.joueurs.map((_, i) => i).filter(i => mises[i].q === gagnante), perdants = etat.joueurs.map((_, i) => i).filter(i => !gagnants.includes(i));
    const bilan = !perdants.length ? piocher("pmuTous") : !gagnants.length ? "Personne avait misé dessus. Vous êtes nuls à chier. Tout le monde boit sa mise."
      : `${liste(gagnants.map(nom))} ${gagnants.length > 1 ? "distribuent leur" : "distribue sa"} mise. Les autres boivent la leur.`;
    await ecran("pmu", page("pmu", "", `<div class="vainqueur"><div class="or">${Animaux.html(gagnante)}</div><h2 class="grand">${COUREURS[gagnante]} gagne !</h2></div><p class="texte centre">${esc(bilan)}</p>`,
      bouton("ok", perdants.length ? "Par ici l'addition" : "Tant pis")), { attente: 600, dit: { scene: "pmu_fin", trio: true, sec: true } });
    if (perdants.length) await boireChacun(perdants.map(i => ({ i, n: mises[i].n })), "T'as misé sur un tocard");
    if (perdants.length && gagnants.length <= 2) for (const i of gagnants) await offrir(i, mises[i].n, "pmu");
    else if (perdants.length) await ecran("pmu", page("pmu", "", `<h2 class="moyen">Les gagnants se lâchent</h2><ul class="classement sans">${gagnants.map(i => `<li><span class="lui" ${teinte(i)}>${esc(nom(i))}</span> <b>donne ${mises[i].n}</b></li>`).join("")}</ul>
      <p class="texte">Chacun balance ses gorgées à qui il veut. Pas de pitié.</p>`, bouton("ok", "C'est distribué")));
    await finTour();
  }
}

// Une ligne par joueur : on touche une tête pour miser, on la retouche pour monter jusqu'à 3.
async function miser() {
  const mises = etat.joueurs.map(() => null), serre = etat.joueurs.length > 6;
  const attente = ecran("pmu", page("pmu", "", `<h2 class="moyen">Faites vos jeux</h2><p class="aide">Touche : 1 gorgée. Retouche : 2, puis 3.</p>
    <div class="mises ${serre ? "serre" : ""}">${etat.joueurs.map((j, i) => `<div class="mise"><b class="lui" ${teinte(i)}>${esc(j.nom)}</b><div class="tetes">${Object.keys(COUREURS).map(q =>
      `<button class="jeton ${q}" data-i="${i}" data-q="${q}" aria-pressed="false" aria-label="${esc(j.nom)} mise sur ${COUREURS[q].toLowerCase()}"><i></i></button>`).join("")}</div></div>`).join("")}</div>`,
    `<div class="paire" id="suite"></div>`), { dit: { scene: "pmu_mises", debut: true } });
  const suite = document.getElementById("suite");
  const maj = () => {
    app.querySelectorAll(".jeton").forEach(b => {
      const m = mises[b.dataset.i], pris = !!m && m.q === b.dataset.q;
      b.setAttribute("aria-pressed", String(pris));
      b.firstChild.textContent = pris ? m.n : "";
    });
    const reste = mises.filter(m => !m).length;
    suite.classList.toggle("paire", reste > 0);
    suite.classList.toggle("actions", !reste);
    suite.innerHTML = reste ? `<p class="note">${reste > 1 ? `Encore ${reste} mises` : "Encore une mise"}</p><button class="bouton second" id="pif">Au pif</button>` : bouton("ok", "Partez !");
    const pif = document.getElementById("pif");
    if (pif) pif.addEventListener("click", () => { mises.forEach((m, i) => { if (!m) mises[i] = { q: Object.keys(COUREURS)[hasard(3)], n: 1 + hasard(3) }; }); maj(); });
  };
  app.querySelectorAll(".jeton").forEach(b => b.addEventListener("click", () => {
    const { i, q } = b.dataset, m = mises[i];
    mises[i] = { q, n: m && m.q === q ? m.n % 3 + 1 : 1 };
    sonner([500 + mises[i].n * 160], .06);
    maj();
  }));
  maj();
  await attente;
  return mises;
}

// La course. Renvoie la bête arrivée la première.
function courir() {
  const betes = Object.keys(COUREURS);
  const attente = ecran("pmu", `${haut("pmu")}<section class="scene piste"><p class="direct" aria-live="polite">À vos marques…</p>
    <div class="couloirs">${betes.map(q => `<div class="couloir ${q}"><div class="coureur">${Animaux.html(q)}</div><img class="arrivee" src="images/b-51.webp" alt=""></div>`).join("")}</div></section>`), fin = repondre;
  repondre = null; // seule l'arrivée termine cet écran
  const direct = app.querySelector(".direct");
  // Tout le monde a le même programme, tiré au hasard : deux arrêts, un ou deux coups de folie.
  const coureurs = betes.map(q => {
    const pauses = PAUSES[q];
    const programme = [{ t: 1.6 + Math.random() * 3.4, geste: pauses[0] }, { t: 8.5 + Math.random() * 2.5, geste: pauses[1] }, { t: 7 + Math.random() * 2, geste: "fonce" }];
    if (Math.random() < .5) programme.push({ t: 11.5 + Math.random() * 2, geste: "fonce" });
    const couloir = app.querySelector(`.couloir.${q}`);
    return { q, p: 0, allure: 1, vise: 1, etat: "", jusqua: 0, programme: programme.sort((a, b) => a.t - b.t), couloir, corps: couloir.querySelector(".coureur"), bout: couloir.clientWidth - couloir.querySelector(".coureur").offsetWidth - 30 };
  });
  let temps = 0, avant = performance.now(), parole = 0, final = false, pas = 0, prevu = 0;
  const annoncer = (paquet, b) => {
    const rang = [...coureurs].sort((x, y) => y.p - x.p);
    const texte = piocher(paquet).replace(/\{(\w)\}/g, (_, k) => COUREURS[k === "t" ? rang[0].q : k === "d" ? rang[2].q : b]).replace(/([^.!?]\s)(Le (?:gris|clebs|rouquin))/g, (_, a, n) => a + n.replace("Le", "le"));
    direct.textContent = texte;
    direct.classList.remove("choc");
    void direct.offsetWidth;
    direct.classList.add("choc");
    parole = temps + 2.1;
    Animaux.seul({ q: "chien", e: "", texte }); // la voix du commentateur
  };
  const tic = () => {
    const maintenant = performance.now(), dt = Math.min(.12, (maintenant - avant) / 1000) * (final && Math.max(...coureurs.map(c => c.p)) > .93 ? .5 : 1);
    avant = maintenant;
    temps += dt;
    const moyenne = coureurs.reduce((s, c) => s + c.p, 0) / 3, tete = Math.max(...coureurs.map(c => c.p));
    if (temps > prevu) { prevu = temps + .7; coureurs.forEach(c => { c.vise = .7 + Math.random() * .6; }); }
    // Un événement à la fois, pour que le commentaire suive.
    const c0 = tete < .86 && parole - temps < .7 && coureurs.filter(c => !c.etat && c.programme[0] && c.programme[0].t <= temps).sort((a, b) => a.programme[0].t - b.programme[0].t)[0];
    if (c0) {
      const { geste } = c0.programme.shift();
      c0.etat = geste;
      c0.jusqua = temps + (geste === "fonce" ? 1.5 : DUREES[PAUSES[c0.q].indexOf(geste)]);
      c0.couloir.classList.add(geste === "fonce" ? "fonce" : "arrete");
      annoncer(`pmu_${c0.q}_${geste}`, c0.q);
      if (geste === "assis") { c0.couloir.classList.add("assis"); Animaux.visage?.(c0.q, ""); }
      else if (geste === "fonce") { Animaux.visage?.(c0.q, "choque"); sonner([330, 440, 587, 784], .07, "square", .08); }
      else {
        const g = Animaux.geste?.(c0.q, geste);
        if (geste === "tourne" && g) g.then(() => { if (c0.etat === "tourne") Animaux.geste(c0.q, geste); });
      }
    } else if (!final && tete > .84) { final = true; annoncer("pmuFin"); }
    else if (temps > parole + .5) annoncer(final ? "pmuFin" : "pmuCourse");
    coureurs.forEach(c => {
      if (c.etat && temps >= c.jusqua) { c.etat = ""; c.couloir.classList.remove("fonce", "arrete", "assis"); Animaux.visage?.(c.q, ""); }
      c.allure += (c.vise - c.allure) * Math.min(1, dt * 3);
      // Celui qui est largué est un peu aidé : ça se joue à la fin.
      const elan = c.etat === "fonce" ? 2.1 : c.etat ? 0 : c.allure * Math.max(.45, 1 + (moyenne - c.p) * (final ? 3.4 : 2.2));
      c.p = Math.min(1, c.p + dt * elan / 11.2);
      c.corps.style.transform = `translateX(${(c.p * c.bout).toFixed(1)}px)`;
    });
    if (temps > pas) { pas = temps + (final ? .16 : .24); sonner([90 + hasard(60)], .04, "square", .05); }
    const premiers = coureurs.filter(c => c.p >= 1);
    if (!premiers.length) return dans(33, tic);
    const g = premiers[hasard(premiers.length)];
    coureurs.forEach(c => c.couloir.classList.add("rendu"));
    g.couloir.classList.remove("arrete", "assis");
    g.couloir.classList.add("premier");
    const cri = `${COUREURS[g.q].toUpperCase()} GAGNE !`;
    direct.textContent = cri;
    Animaux.seul({ q: g.q, e: "rire", texte: cri });
    sonner([523, 659, 784, 1047], .11);
    if (navigator.vibrate) navigator.vibrate([120, 60, 240]);
    dans(1700, () => fin(g.q));
  };
  dans(900, () => { avant = performance.now(); annoncer("pmuDepart"); app.querySelector(".piste").classList.add("lance"); sonner([392, 392, 784], .12, "square", .12); tic(); });
  return attente;
}

/* ---------- Le tribunal ---------- */

async function jouerProces() {
  for (;;) {
    const i = actif(), sobre = etat.joueurs[i].gage, accusation = `T'es accusé d'${piocher("accusations")}.`;
    const acte = `<h2 class="grand">${esc(accusation)}</h2>`;
    const v = await ecran("proces", page("proces", cible(i, "Au tribunal,"), acte,
      bouton("defense", "Me défendre : quitte ou double") + bouton("aveu", sobre ? "Plaider coupable : un gage" : "Plaider coupable : 1 gorgée", "second")),
      { attente: 500, dit: { scene: "proces_accuse", i, trio: true, question: accusation, debut: true } });
    if (v === "aveu") {
      await boire([i], 1, "Il a tout avoué", { dit: { scene: "proces_aveu", i } });
      await finTour();
      continue;
    }
    const verdict = await avecChrono("proces", "proces", cible(i, "La parole est à"), `${acte}<p class="texte">Sauve ton cul. Les autres écoutent, puis tranchent.</p>`, 30,
      `<div class="paire">${bouton("coupable", "Coupable")}${bouton("innocent", "Innocent", "second")}</div>`, { scene: "proces_defense", i, trio: true, sec: true });
    if (verdict === "innocent") {
      await ecran("proces", page("proces", cible(i), `<h2 class="stop tampon">Innocent</h2><p class="texte">Le tribunal s'est ridiculisé. T'as 3 gorgées à foutre dans la gueule de qui tu veux.</p>`,
        bouton("ok", "Je me venge")), { attente: 700, dit: { scene: "proces_innocent", i, trio: true } });
      await offrir(i, 3, "proces");
    } else {
      const peine = piocher("peines");
      sonner([196, 165, 131], .2, "sawtooth", .12);
      const p = await ecran("proces", page("proces", cible(i), `<h2 class="stop tampon">Coupable</h2><p class="peine">${esc(peine.t)}</p><p class="texte">${sobre ? "Et derrière, un gage." : `Et derrière, ${gorgees(peine.n)}.`}</p>`,
        bouton("fait", "J'ai payé ma dette") + bouton("appel", sobre ? "Pas question : juste le gage" : "Pas question : 1 gorgée de plus", "second")), { attente: 700, dit: { scene: "proces_coupable", i, trio: true } });
      await boire([i], peine.n + (p === "appel" ? 1 : 0), p === "appel" ? "Outrage au tribunal" : "La justice a soif");
    }
    await finTour();
  }
}
