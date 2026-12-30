"use strict";

// Le bar est plein : un vrai brouhaha tourne en fond, du premier toucher à la fin de la soirée.
// Il se fait petit quand une bête parle, et la salle s'excite quand quelqu'un boit.
window.Brouhaha = (() => {
  // Le son se répète tout seul au bout de TOUR secondes : n'importe quel morceau de cette longueur tourne sans couture.
  const FICHIER = "sons/brouhaha.mp3", DEBUT = .25, TOUR = 52.48;
  const FOND = .5, SOURDINE = .2, FETE = .9;
  const bulle = document.getElementById("parole");
  let foule = null, source = null, gain = null, balise = null, fete = 0;

  const voulu = () => !etat.muet && etat.salle && !document.hidden;
  const niveau = () => !voulu() ? 0 : bulle.className ? SOURDINE : Date.now() < fete ? FETE : FOND;

  // Décodé dès l'ouverture, pour partir au premier toucher. Un fichier absent ou illisible, et le bar est juste vide.
  // Ouverte d'un double-clic sur un PC, la page n'a pas le droit de lire le fichier elle-même : une balise audio s'en charge.
  if (location.protocol === "file:") { balise = new Audio(FICHIER); balise.loop = true; }
  else fetch(FICHIER).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))
    .then(o => new Promise((oui, non) => new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 1, 44100).decodeAudioData(o, oui, non)))
    .then(b => { foule = b; if (audio) lancer(); }).catch(() => { /* pas de son, pas de drame */ });

  // Appelé à chaque toucher : iOS n'autorise le son qu'à partir d'un geste.
  function lancer() {
    if (balise) return regler();
    const a = foule && !gain && voulu() && contexteAudio();
    if (!a) return;
    gain = a.createGain(); gain.gain.value = 0; gain.connect(a.destination);
    source = a.createBufferSource();
    source.buffer = foule; source.loop = true; source.loopStart = DEBUT; source.loopEnd = DEBUT + TOUR;
    source.connect(gain); source.start(0, DEBUT + Math.random() * TOUR); // jamais la même entrée
    regler(2.5);
  }
  // Glisse vers le volume du moment.
  function regler(duree = .8) {
    const v = niveau();
    if (balise) { balise.volume = v; if (v) balise.play().catch(() => {}); else balise.pause(); return; }
    if (!gain) return lancer();
    const t = audio.currentTime;
    gain.gain.cancelScheduledValues(t); gain.gain.setTargetAtTime(v, t, duree / 3);
    if (!v) setTimeout(vider, duree * 1000 + 300);
  }
  // Coupé pour de bon : plus rien ne tourne pour rien.
  function vider() { if (gain && !niveau()) { source.stop(); gain.disconnect(); gain = null; } }
  // La salle gueule un bon coup.
  function exciter(ms = 2600) { fete = Date.now() + ms; regler(.3); setTimeout(regler, ms + 50, 2); }

  new MutationObserver(() => regler(bulle.className ? .3 : 1.5)).observe(bulle, { attributes: true, attributeFilter: ["class"] });
  // Téléphone verrouillé ou autre appli devant : plus un bruit.
  document.addEventListener("visibilitychange", () => {
    if (balise) return regler();
    if (!audio) return;
    if (document.hidden) audio.suspend().catch(() => {});
    else { audio.resume().catch(() => {}); regler(1.5); }
  });

  return { lancer, regler, exciter, etat: () => ({ pret: !!(foule || balise), joue: !!(balise ? !balise.paused : gain && audio.state === "running" && voulu()), volume: niveau() }) };
})();
