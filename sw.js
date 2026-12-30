// Garde l'appli entière sur le téléphone pour qu'elle marche sans Internet.
// Après une modification, changer VERSION pour que les téléphones prennent la nouvelle version.
const VERSION = "la-tournee-17";
const FICHIERS = ["./", "index.html", "style.css", "jeux-betes.css", "jeux-gestes.css", "jeux-chien.css", "jeux-gris.css", "jeux-roux.css", "jeux-fete.css", "jeux-chaos.css", "ambiance.css", "contenu.js", "repliques.js", "animaux.js", "jeux-betes.js", "jeux-gestes.js", "jeux-chien.js", "jeux-gris.js", "jeux-roux.js", "jeux-fete.js", "jeux-chaos.js", "ambiance.js", "brouhaha.js", "app.js", "manifest.webmanifest",
  "polices/righteous.woff2", "polices/outfit.woff2", "icones/180.png", "icones/192.png", "icones/512.png", "sons/brouhaha.mp3",
  "images/b-suze.webp", "images/b-1664.webp", "images/b-ballantines.webp", "images/b-bacardi.webp", "images/b-baileys.webp", "images/b-cointreau.webp", "images/b-campari.webp", "images/b-smirnoff.webp", "images/b-passoa.webp", "images/b-leffe.webp",
  "images/porte.webp", "images/porte-ouverte.webp", "images/chien-gratte.webp", "images/immeuble.webp", "images/roux-tombe.webp", "images/gros-joint.webp", "images/gris-debout.webp", "images/roux-pisse.webp", "images/chien-gamelle.webp",
  "images/gris-marche.webp", "images/roux-marche.webp", "images/chien-court.webp", "images/gris-patte.webp",
  "images/b-51.webp", "images/b-poliakov.webp", "images/b-villageoise.webp", "images/b-heineken.webp", "images/b-desperados.webp",
  "images/gris-boit1.webp", "images/gris-boit2.webp", "images/gris-moque.webp", "images/chien-croque1.webp", "images/chien-croque2.webp", "images/chien-moque.webp",
  "images/roux-taffe1.webp", "images/roux-taffe2.webp", "images/roux-moque.webp", "images/b-absolut.webp", "images/b-captain.webp", "images/b-corona.webp", "images/b-get.webp",
  "images/b-hennessy.webp", "images/b-jack.webp", "images/b-jager.webp", "images/b-malibu.webp",
  "images/b-ricard.webp", "images/b-skyy.webp", "images/chien-clin.webp", "images/chien-corps.webp",
  "images/chien-tete.webp", "images/chien-parle.webp", "images/chien-choque.webp", "images/chien-rire.webp", "images/comptoir.webp", "images/enseigne.webp", "images/gris-clin.webp",
  "images/gris-corps.webp", "images/gris-tete.webp", "images/gris-parle.webp", "images/gris-choque.webp", "images/gris-rire.webp", "images/largevide.webp",
  "images/roux-clin.webp", "images/roux-corps.webp", "images/roux-tete.webp", "images/roux-parle.webp", "images/roux-choque.webp", "images/roux-rire.webp"];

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
