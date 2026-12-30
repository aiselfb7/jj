"use strict";

// Les vrais bruits du bar : des enregistrements du domaine public, cités dans LISEZMOI.md.
// Ils se chargent en douce après l'ouverture. Tant qu'un bruit n'est pas prêt, jouer() ne renvoie rien et l'appelant garde le sien, fabriqué.
window.Bruits = (() => {
  // Un même nom peut avoir plusieurs prises : on en change à chaque fois.
  const PRISES = { verre: ["verre-1", "verre-2"], miaou: ["miaou-1", "miaou-2", "miaou-3"], rage: ["miaou-rage", "miaou-rage-2"], chute: ["chute-chat", "chute-chat-2"], rot: ["rot", "rot-2"] };
  const FICHIERS = [...Object.values(PRISES).flat(), "briquet", "corps", "couteau", "croque", "etincelles", "explosion", "extincteur", "ferraille", "feu", "gamelle", "gemit", "glou", "grattements", "griffes", "grince", "halete", "jappe", "pipi", "pluie", "porte", "poubelles", "pousse", "rire", "ronron", "souffle", "taffe", "toux", "vitre"];
  // Ceux qui tournent sans couture : le morceau à répéter, en secondes.
  const TOURS = { ronron: [.3, 2.8991], feu: [1.2, 2.2], pluie: [.2, 1.8], grattements: [.03, 1.7], halete: [.03, 1.42], etincelles: [.03, .5] };
  const prets = {}, derniere = {}, chemin = n => `sons/${n}.mp3`;
  // Ouverte d'un double-clic sur un PC, la page n'a pas le droit de lire les fichiers elle-même : une balise audio s'en charge.
  const direct = location.protocol === "file:";

  // Certains navigateurs ajoutent un blanc au début d'un mp3 : on note où le bruit commence vraiment.
  const lire = octets => new Promise((oui, non) => new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 44100).decodeAudioData(octets, son => {
    const d = son.getChannelData(0); let k = 0;
    while (k < d.length && Math.abs(d[k]) < .008) k++;
    oui({ son, debut: k < d.length ? k / son.sampleRate : 0 });
  }, non));
  async function charger() {
    const reste = [...FICHIERS];
    await Promise.all([1, 2, 3].map(async () => {
      for (let n; (n = reste.shift());) try { const r = await fetch(chemin(n)); if (r.ok) prets[n] = await lire(await r.arrayBuffer()); } catch (e) { /* celui-là restera fabriqué */ }
    }));
  }
  if (!direct) addEventListener("load", () => setTimeout(charger, 1200));

  function prise(nom) {
    const l = PRISES[nom];
    if (!l) return nom;
    const autres = l.filter(n => n !== derniere[nom]);
    return derniere[nom] = autres[Math.floor(Math.random() * autres.length)];
  }
  // volume de 0 à 1, vitesse (elle change aussi la hauteur), dans : retard en secondes, boucle : répété pendant tant de secondes.
  function jouer(nom, { volume = .8, vitesse = 1, dans = 0, boucle = 0 } = {}) {
    if (etat.muet || document.hidden) return null;
    const n = prise(nom), v = vitesse * (.96 + Math.random() * .08); // jamais deux fois pareil
    if (direct) {
      const e = new Audio(chemin(n));
      e.volume = Math.min(1, volume); e.loop = !!boucle; e.preservesPitch = false; e.playbackRate = v;
      const depart = setTimeout(() => e.play().catch(() => {}), dans * 1000), couper = () => { clearTimeout(depart); e.pause(); };
      if (boucle) setTimeout(couper, (dans + boucle) * 1000);
      return { couper };
    }
    const a = prets[n] && contexteAudio();
    if (!a || a.state !== "running") return null;
    const s = a.createBufferSource(), g = a.createGain(), t = a.currentTime + dans;
    s.buffer = prets[n].son; s.playbackRate.value = v; g.gain.setValueAtTime(volume, t);
    s.connect(g).connect(a.destination); s.start(t, prets[n].debut);
    if (boucle) {
      s.loop = true; if (TOURS[n]) [s.loopStart, s.loopEnd] = TOURS[n];
      g.gain.setTargetAtTime(0, t + boucle - .3, .1); s.stop(t + boucle);
    }
    return { couper(fondu = .2) { const u = a.currentTime; g.gain.cancelScheduledValues(u); g.gain.setTargetAtTime(0, u, fondu / 3); try { s.stop(u + fondu); } catch (e) { /* déjà fini */ } } };
  }
  return { jouer, prets: () => Object.keys(prets), FICHIERS };
})();
// Le vrai bruit, sinon celui qu'on fabrique. Rien du tout si le son est coupé.
const bruiter = (nom, reglages, repli) => etat.muet ? null : Bruits.jouer(nom, reglages) || (repli && repli()) || null;
