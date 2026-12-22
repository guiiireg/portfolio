# Interface : icônes, code, diagrammes et images

## Génération HTML

Le plugin `scripts/interface-plugin.mjs` s'exécute avec Vite en développement
et en production, avant le traitement des chemins des assets.
Il transforme les éléments ciblés avec parse5 en conservant le reste du document.
Les bibliothèques d'interface sont des dépendances de développement : leur moteur
n'est pas envoyé au navigateur.

- Lucide remplace les flèches, le menu, la fermeture et les indicateurs de bulles
  par les cinq icônes sélectionnées. Elles restent décoratives, avec
  `aria-hidden="true"` ; le libellé de chaque action reste visible.
- Shiki colore les blocs `pre[data-language="shellscript"]` des études de cas.
  Seuls le langage shell et le thème GitHub Light sont chargés. Les blocs
  peuvent recevoir le focus pour permettre le défilement au clavier.
- Les illustrations des trois projets deviennent des éléments `picture` avec
  AVIF, repli WebP, `srcset` et `sizes`. Les textes alternatifs, le chargement
  différé des cartes et la priorité des couvertures sont conservés.

## Évaluation de GSAP

GSAP n'est pas nécessaire pour les effets présents : déplacement du nom,
rideau de navigation, apparitions au défilement et panneaux d'information.
Les modules existants utilisent Web Animations, CSS et IntersectionObserver,
avec arrêt des animations et prise en compte de `prefers-reduced-motion`.
Aucun besoin actuel de chronologie complexe, de morphing SVG ou de scènes
liées au défilement ne justifie une dépendance supplémentaire.
Réévaluer ce choix si l'une de ces interactions est effectivement ajoutée.

## Diagrammes Mermaid

Les trois sources sont dans `assets/diagrams/*.mmd`. Le diagramme Code Quest
reprend la référence fournie : Angular, sécurité, présentation, métier,
évaluation, persistance, base de données et observabilité.
Exon Bot et Resume as Code illustrent les responsabilités décrites dans leurs pages.

`npm run assets:diagrams` produit les SVG dans `assets/diagrams/generated/`.
Les sources téléchargeables restent dans `assets/diagrams/`. Mermaid effectue
ce rendu sous Node.js, sans navigateur.
Les SVG contiennent un titre et une description accessibles. Chaque étude de cas
présente un aperçu et un lien vers le SVG complet dans un nouvel onglet.
Avec JavaScript, ce lien ouvre un lecteur dans la page à 100 % de la taille
du SVG. Les boutons permettent de zoomer de 10 % à 300 %, de revenir à
100 % ou d'afficher la vue d'ensemble. Le déplacement utilise le glisser
à la souris, le défilement tactile ou les flèches du clavier. Dans la zone
du diagramme, les touches +, - et 0 commandent le zoom. Échap ferme le lecteur
et le focus revient au lien d'origine. Le lien SVG reste disponible sans JavaScript.
Les descriptions textuelles de l'architecture restent disponibles dans les pages.
Les pages utilisent des chemins relatifs vers ces assets. Vite conserve les
chemins des SVG et publie les sources Mermaid au build. Aucun dossier `public`
n’est nécessaire ; les pages HTML restent dans `pages/`, avec l’accueil à la racine.
`npm run check:diagrams` vérifie les liens des sources et de `dist/`, ainsi que
la lecture des SVG, sans lancer de navigateur. Il fait partie de `npm run check`.
Les fichiers générés sont exclus du reformatage, pas leurs scripts de génération.

## Images

`npm run assets:images` conserve les originaux dans `assets/images/projects/`
et génère les variantes dans `generated/` : 480, 960 et 1440 pixels,
en WebP (qualité 78) et AVIF (qualité 55), sans agrandissement.
Les dimensions déclarées réservent l'espace de l'image avant son chargement.
Les tailles indiquées au navigateur distinguent les cartes des couvertures.

Les trois sources totalisent 5 259 931 octets. À 1440 pixels, les trois variantes
WebP totalisent 145 530 octets et les AVIF 101 733 octets, soit environ 97 % et
98 % de réduction respectivement. Le navigateur choisit une seule variante
par illustration selon le format pris en charge, l'écran et sa densité.

`npm run assets:generate` régénère diagrammes et images. Cette commande précède
`npm run dev` et `npm run build`. Les sorties restent versionnées, comme `dist/`.
`npm run check` valide les sources puis reconstruit les pages et leurs assets.

## Documentation des bibliothèques

- [Lucide](https://lucide.dev/guide/lucide)
- [Shiki](https://shiki.style/guide/install)
- [Mermaid](https://mermaid.js.org/config/usage)
- [Sharp](https://sharp.pixelplumbing.com/api-output/)
