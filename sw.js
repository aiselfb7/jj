// Garde l'appli entière sur le téléphone pour qu'elle marche sans Internet.
// Après une modification, changer VERSION pour que les téléphones prennent la nouvelle version.
const VERSION = "la-tournee-27";
const FICHIERS = ["./", "ambiance.css", "ambiance.js", "animaux.js", "app.js", "brouhaha.js", "bruits.js", "contenu.js", "feu.js", "index.html", "jeux-betes.css", "jeux-betes.js", "jeux-cartes.css", "jeux-cartes.js", "jeux-chaos.css", "jeux-chaos.js", "jeux-chien.css", "jeux-chien.js", "jeux-duels.css", "jeux-duels.js", "jeux-fete.css", "jeux-fete.js", "jeux-gestes.css", "jeux-gestes.js", "jeux-gris.css", "jeux-gris.js", "jeux-roux.css", "jeux-roux.js", "liquide.js", "manifest.webmanifest", "musique.js", "repliques.js", "style.css",
  "polices/abril.woff2", "polices/outfit.woff2", "icones/180.png", "icones/192.png", "icones/512.png",
  "sons/briquet.mp3", "sons/brouhaha.mp3", "sons/chute-chat-2.mp3", "sons/chute-chat.mp3", "sons/corps.mp3", "sons/croque.mp3", "sons/etincelles.mp3", "sons/explosion.mp3", "sons/extincteur.mp3", "sons/ferraille.mp3", "sons/feu.mp3", "sons/gamelle.mp3", "sons/gemit.mp3", "sons/glou.mp3",
  "sons/grattements.mp3", "sons/griffes.mp3", "sons/grince.mp3", "sons/halete.mp3", "sons/jappe.mp3", "sons/jazz-balade.mp3", "sons/jazz-detective.mp3", "sons/jazz-roulette.mp3", "sons/jazz-type.mp3", "sons/miaou-1.mp3", "sons/miaou-2.mp3", "sons/miaou-3.mp3", "sons/miaou-rage-2.mp3", "sons/miaou-rage.mp3",
  "sons/pipi.mp3", "sons/pluie.mp3", "sons/porte.mp3", "sons/poubelles.mp3", "sons/pousse.mp3", "sons/rire.mp3", "sons/ronron.mp3", "sons/rot-2.mp3", "sons/rot.mp3", "sons/souffle.mp3", "sons/taffe.mp3", "sons/toux.mp3", "sons/verre-1.mp3", "sons/verre-2.mp3",
  "sons/vitre.mp3",
  "images/ardoise.webp", "images/b-1664.webp", "images/b-51.webp", "images/b-absolut.webp", "images/b-amour.webp", "images/b-bacardi.webp", "images/b-baileys.webp", "images/b-ballantines.webp", "images/b-campari.webp",
  "images/b-captain.webp", "images/b-clicquot.webp", "images/b-cointreau.webp", "images/b-corona.webp", "images/b-cuervo.webp", "images/b-desperados.webp", "images/b-duvel.webp", "images/b-get.webp", "images/b-heineken.webp", "images/b-hennessy.webp",
  "images/b-jack.webp", "images/b-jager.webp", "images/b-leffe.webp", "images/b-malibu.webp", "images/b-marnier.webp", "images/b-martini.webp", "images/b-passoa.webp", "images/b-poliakov.webp", "images/b-ricard.webp", "images/b-romanee.webp",
  "images/b-skyy.webp", "images/b-smirnoff.webp", "images/b-suze.webp", "images/b-villageoise.webp", "images/bagarre-chien-gris.webp", "images/bagarre-gris-roux.webp", "images/bras-gris.webp", "images/bras-roux.webp", "images/chene.webp",
  "images/chien-choque.webp", "images/chien-clin.webp", "images/chien-corps.webp", "images/chien-court.webp", "images/chien-croque1.webp", "images/chien-croque2.webp", "images/chien-gamelle.webp", "images/chien-gratte.webp", "images/chien-moque.webp",
  "images/chien-parle.webp", "images/chien-rire.webp", "images/chien-tete.webp", "images/chope.webp", "images/comptoir.webp", "images/enseigne.webp", "images/felure.webp", "images/gris-boit1.webp", "images/gris-boit2.webp",
  "images/gris-choque.webp", "images/gris-clin.webp", "images/gris-corps.webp", "images/gris-debout.webp", "images/gris-joint.webp", "images/gris-marche.webp", "images/gris-moque.webp", "images/gris-parle.webp", "images/gris-patte.webp",
  "images/gris-rage.webp", "images/gris-rire.webp", "images/gris-tete.webp", "images/gros-joint.webp", "images/immeuble.webp", "images/laiton.webp", "images/lampe.webp", "images/largevide.webp", "images/planche.webp",
  "images/porte-ouverte.webp", "images/porte.webp", "images/roux-choque.webp", "images/roux-clin.webp", "images/roux-corps.webp", "images/roux-fenetre.webp", "images/roux-marche.webp", "images/roux-moque.webp", "images/roux-nu.webp",
  "images/roux-parle.webp", "images/roux-pisse.webp", "images/roux-poubelle.webp", "images/roux-rage.webp", "images/roux-rire.webp", "images/roux-taffe1.webp", "images/roux-taffe2.webp", "images/roux-tete.webp", "images/roux-tombe.webp",
  "images/table.webp", "images/velours.webp"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k.startsWith("la-tournee-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
