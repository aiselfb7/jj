"use strict";

// Un jazz de bar enfumé, tout doux, derrière le brouhaha : quatre morceaux de Kevin MacLeod (CC BY 4.0, cités dans LISEZMOI.md et sur la page des prénoms).
window.Musique = (() => {
  const MORCEAUX = ["roulette", "detective", "type", "balade"], FORCE = .4, SILENCE = 1500;
  const chemin = n => `sons/jazz-${n}.mp3`, battre = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
  // La soirée s'ouvre toujours sur le même, puis c'est au hasard, jamais deux fois de suite le même.
  let file = [MORCEAUX[0], ...battre(MORCEAUX.slice(1))], titre = "", pret = null, charge = false, rate = 0, source = null, gain = null, balise = null;
  const voulu = () => !etat.muet && etat.musique && !document.hidden;
  function prochain() {
    if (!file.length) { file = battre(MORCEAUX); if (file[0] === titre) file.push(file.shift()); }
    return titre = file.shift();
  }

  // Un seul morceau décodé à la fois : à eux quatre, ils prendraient toute la mémoire d'un téléphone.
  async function preparer() {
    if (pret || charge || Date.now() < rate) return;
    charge = true;
    try {
      const r = await fetch(chemin(prochain())); if (!r.ok) throw r.status;
      const o = await r.arrayBuffer();
      pret = await new Promise((oui, non) => new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 1, 32000).decodeAudioData(o, oui, non));
    } catch (e) { rate = Date.now() + 20000; /* on retentera, avec un autre */ }
    charge = false;
    if (pret && audio) lancer();
  }
  // Appelé à chaque toucher : iOS n'autorise le son qu'à partir d'un geste.
  function lancer() {
    if (balise) return regler();
    if (source || !voulu()) return;
    if (!pret) return void preparer();
    const a = contexteAudio(); if (!a) return;
    const s = source = a.createBufferSource(), g = gain = a.createGain(), t = a.currentTime;
    s.buffer = pret; pret = null;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(FORCE, t + 1.5);
    s.connect(g).connect(a.destination); s.start();
    s.onended = () => { g.disconnect(); if (source === s) { source = gain = null; setTimeout(lancer, SILENCE); } };
  }
  // Après un changement de réglage : elle repart, ou elle s'éteint en douceur.
  function regler() {
    if (balise) { if (voulu()) balise.play().catch(() => {}); else balise.pause(); return; }
    if (voulu()) return lancer();
    if (!source || document.hidden) return;
    const t = audio.currentTime;
    gain.gain.cancelScheduledValues(t); gain.gain.setTargetAtTime(0, t, .15); source.stop(t + .9);
    source = gain = null;
  }

  // Ouverte d'un double-clic sur un PC, la page n'a pas le droit de lire les fichiers elle-même : une balise audio s'en charge.
  if (location.protocol === "file:") {
    balise = new Audio(chemin(prochain())); balise.volume = FORCE;
    balise.addEventListener("ended", () => setTimeout(() => { balise.src = chemin(prochain()); regler(); }, SILENCE));
  } else addEventListener("load", () => { if (!etat.muet && etat.musique) preparer(); });
  // Le brouhaha endort et réveille tout le son quand la page se cache ; ici, on relance seulement ce qui s'était fini entre-temps.
  document.addEventListener("visibilitychange", () => { if (balise || !document.hidden && audio) regler(); });

  return { lancer, regler, etat: () => ({ titre, joue: !!(balise ? !balise.paused : source && audio.state === "running" && voulu()) }) };
})();
