# J&J

*Dans un quart d'heure tu vomis.*

Mini-jeux d'apéro dans un bar : chaque jeu est une bouteille. Hardcore et les quinze jeux des animaux sont ouverts d'entrée, les autres se débloquent en jouant. Duels et mode par équipes toujours ouverts. Sur PC, ouvrir `index.html` d'un double-clic.

- `contenu.js` : toutes les questions, actions, gages et règles. C'est ici qu'on en ajoute.
- `repliques.js` : tout ce que disent les trois animaux. `animaux.js` : leurs gestes et leurs voix.
- `jeux-*.js` et `jeux-*.css` : les quinze jeux avec les animaux.
- `ambiance.js` : les conneries qui arrivent quand personne ne touche l'écran.
- `brouhaha.js` : le bar plein de monde, en fond (`sons/brouhaha.mp3`). Il baisse quand une bête parle, il monte quand quelqu'un boit. Au menu, le bouton du son a trois positions : « Son allumé », « Sans brouhaha », « Son coupé ».
- `app.js` : les autres jeux et les déblocages. `style.css` : l'apparence. `images/` : le bar, l'enseigne, les bouteilles et les animaux.
- `sw.js` : la copie hors ligne. Après chaque modification mise en ligne, changer `VERSION` ; toute nouvelle image doit être ajoutée à `FICHIERS`.

Les prénoms et la progression restent sur l'appareil. Rien n'est envoyé.
Brouhaha : le bar La Taverne, à Strasbourg, un soir de mars 2014, enregistré par tchilaviek (radio aporee, domaine public) : https://archive.org/details/aporee_22139_25706. Coupé en boucle et remis à niveau.
Polices : Righteous et Outfit (licence SIL Open Font License). Les marques d'alcool et leurs logos appartiennent à leurs propriétaires ; l'appli n'a aucun lien avec elles. Les bouteilles sont des images 3D refaites d'après les vraies, sans aucune photo. Logos venus de Wikimedia Commons : Corona, Heineken, Ballantine's, Baileys et Campari (domaine public), Leffe (AB InBev, mis en ligne par Lourencoarriaga, CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0, recadré et posé sur une bouteille en 3D). Ricard, Malibu, Get 27, Absolut et Hennessy : lettres retracées d'après des photos. Les autres sont redessinées.

`source-3d/` : les modèles des images, à relancer avec Blender 4.5, par exemple `animaux.py`. Le logo est dans `logo.html`. L'appli n'en a pas besoin.
