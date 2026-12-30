# J&J

*Dans un quart d'heure tu vomis.*

Mini-jeux d'apéro dans un bar : chaque jeu est une bouteille. Dix se débloquent, les quinze jeux des animaux sont ouverts d'entrée. Duels et mode par équipes toujours ouverts. Sur PC, ouvrir `index.html` d'un double-clic.

- `contenu.js` : toutes les questions, actions, gages et règles. C'est ici qu'on en ajoute.
- `repliques.js` : tout ce que disent les trois animaux. `animaux.js` : leurs gestes et leurs voix.
- `jeux-*.js` et `jeux-*.css` : les quinze jeux avec les animaux.
- `ambiance.js` : les conneries qui arrivent quand personne ne touche l'écran.
- `app.js` : les autres jeux et les déblocages. `style.css` : l'apparence. `images/` : le bar, l'enseigne, les bouteilles et les animaux.
- `sw.js` : la copie hors ligne. Après chaque modification mise en ligne, changer `VERSION` ; toute nouvelle image doit être ajoutée à `FICHIERS`.

Les prénoms et la progression restent sur l'appareil. Rien n'est envoyé.
Polices : Righteous et Outfit (licence SIL Open Font License). Les marques d'alcool appartiennent à leurs propriétaires ; les étiquettes sont redessinées, pas copiées.

`source-3d/` : les modèles des images, à relancer avec Blender 4.5, par exemple `animaux.py`. Le logo est dans `logo.html`. L'appli n'en a pas besoin.
