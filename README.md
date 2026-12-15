# Le Studio — site Web
<img width="1350" height="606" alt="image" src="https://github.com/user-attachments/assets/ad6d713e-a402-4366-8373-d21d1465074c" />


Site vitrine de **Le Studio**, un studio indépendant de jeux d’aventure basé à Montréal. Le site présente son univers, ses jeux et ses nouvelles.

## Pages

- **Accueil** (`index.html`) : carrousel de jeux et présentation du studio.
- **Jeux** (`jeux.html`) : galerie des jeux, avec une page de présentation par jeu (`jeu.html?id=0`, par exemple).
- **Studio** (`studio.html`) : présentation de l’équipe et de son approche.
- **Nouvelles** (`nouvelles.html`) : annonces et nouvelles du studio.
- **Contact** (`contact.html`) : formulaire d’infolettre de démonstration.

Les jeux présentés sont *Les Marées d’ambre*, *Veilleuse*, *Le Dernier Cartographe* et *Sel et Suie*. Leurs visuels sont dessinés en JavaScript sur des éléments `<canvas>`.

## Lancer le site en local

Aucune installation ni compilation n’est nécessaire. Depuis la racine du dépôt, démarrez un serveur HTTP, par exemple avec Python :

```bash
python3 -m http.server 8000
```

Puis ouvrez <http://localhost:8000> dans votre navigateur.

## Technologies

- HTML statique
- CSS (`style.css`)
- JavaScript natif (`site.js`), notamment Canvas et `requestAnimationFrame`

Les polices Young Serif et Instrument Sans sont chargées depuis Google Fonts ; une connexion Internet est nécessaire pour les récupérer.

## À noter

Le formulaire de la page Contact est une démonstration côté navigateur : il n’envoie ni ne conserve les adresses courriel. Les liens Discord, Steam et YouTube du pied de page sont également des liens à configurer.
