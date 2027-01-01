# J&J

*Dans un quart d'heure tu vomis.*

Mini-jeux d'apéro dans un bar : chaque jeu est une bouteille. Tout est ouvert dès le départ, rien à débloquer. Sur PC, ouvrir `index.html` d'un double-clic.

- `contenu.js` : toutes les questions, actions, gages et règles. C'est ici qu'on en ajoute.
- `repliques.js` : tout ce que disent les trois animaux. `animaux.js` : leurs gestes et leurs bulles (elles ne parlent pas, tout est écrit).
- `jeux-*.js` et `jeux-*.css` : les quinze jeux avec les animaux.
- `jeux-cartes.js` et `jeux-cartes.css` : rouge ou noir, la pyramide, Circle, le Purple, « C'est un 10 mais » et le jeu des problèmes (listes `problemes` et `galeres` de `contenu.js`) et les vérités (listes `franc_*`).
- `jeux-duels.js` et `jeux-duels.css` : l'écran coupé en deux, les duels d'adresse et les épreuves par équipes. Sur un PC, un joueur a la touche A, l'autre la touche P.
- `ambiance.js` : les conneries qui arrivent quand personne ne touche l'écran.
- `brouhaha.js` : le bar plein de monde, en fond (`sons/brouhaha.mp3`). Il monte quand quelqu'un boit.
- `musique.js` : le jazz en fond (`sons/jazz-*.mp3`). Au menu, le bouton du son a cinq positions : « Son allumé », « Sans brouhaha », « Sans musique », « Bruitages seuls », « Son coupé ».
- `bruits.js` : les vrais bruits (`sons/`), enregistrés : verre, miaulements, rots, explosion… Tant qu'un bruit n'est pas chargé, l'appli garde l'ancien, fabriqué.
- `feu.js` : le feu, la fumée et la poussière, peints en direct.
- `liquide.js` : la pisse et la bière qui coulent sur la vitre.
- `app.js` : les autres jeux. `style.css` : l'apparence. `images/` : la salle, le mobilier, l'enseigne, les bouteilles et les animaux.
- `sw.js` : la copie hors ligne. Après chaque modification mise en ligne, changer `VERSION` ; toute nouvelle image doit être ajoutée à `FICHIERS`.

Les prénoms et les gorgées restent sur l'appareil. Rien n'est envoyé.
Brouhaha : le bar La Taverne, à Strasbourg, un soir de mars 2014, enregistré par tchilaviek (radio aporee, domaine public) : https://archive.org/details/aporee_22139_25706. Coupé en boucle et remis à niveau.
Musique : « Deadly Roulette », « Hard Boiled », « I Knew a Guy » et « Walking Along », de Kevin MacLeod (https://incompetech.com), sous licence Creative Commons Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/). Silences de fin coupés, volume égalisé, fichiers allégés. La licence oblige à garder cette mention, ici et sur la page des prénoms de l'appli.
Bruits : tous dans le domaine public (CC0). La plupart viennent de Freesound, par le jeu FSD50K (https://zenodo.org/records/4060432), le reste des bandes de cinéma de l'USC sur archive.org. La liste, son par son, est dans `sons/credits.txt`.
Décor : modèles 3D faits pour l'appli, avec des textures et des lumières du domaine public (CC0) de Poly Haven (https://polyhaven.com).
Polices : Abril Fatface et Outfit (licence SIL Open Font License). Les marques d'alcool et leurs logos appartiennent à leurs propriétaires ; l'appli n'a aucun lien avec elles. Les bouteilles sont des images 3D refaites d'après les vraies, sans aucune photo. Logos venus de Wikimedia Commons : Corona, Heineken, Ballantine's, Baileys, Campari et Duvel (domaine public d'après Commons), Leffe (AB InBev, mis en ligne par Lourencoarriaga, CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0, recadré et posé sur une bouteille en 3D). Ricard, Malibu, Get 27, Absolut et Hennessy : lettres retracées d'après des photos. Les autres sont redessinées.

`source-3d/` : les modèles des images, à relancer avec Blender 4.5, par exemple `animaux.py`. Le logo est dans `logo.html`. L'appli n'en a pas besoin.
