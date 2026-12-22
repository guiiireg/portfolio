# Animation d'accueil

`home.js` est chargé uniquement par `index.html`. Il décide si l'introduction
peut être jouée, puis importe `animations/name-intro.js`.

Le nom apparaît au centre pendant 400 ms, puis rejoint la position réelle
du titre en 850 ms. Le fond s'efface pendant le déplacement. Le véritable
`h1` reste dans le document et sa copie animée est masquée aux lecteurs d'écran.

## Mémorisation

- La clé `portfolio:name-intro:v1` est enregistrée dans `sessionStorage`.
- Revenir à l'accueil dans le même onglet ne rejoue pas l'animation.
- Un rechargement normal ou forcé rejoue l'animation.
- Une navigation dans l'historique ou vers une ancre l'ignore.

Le rechargement forcé ne supprime pas `sessionStorage`. La relance repose
sur le type de navigation `reload`, commun aux deux formes de rechargement.
Aucun cache réseau ni service worker n'est ajouté pour cette animation.

## Accessibilité et repli

La réduction des mouvements désactive l'introduction. Une interaction,
un redimensionnement ou un changement de page l'interrompt immédiatement.
La navigation au clavier conserve son comportement normal.

Sans JavaScript, sans stockage disponible ou si le module échoue, l'accueil
reste accessible. Un délai de secours de trois secondes garantit le retour
du contenu même si le chargement du module reste bloqué.

## Navigation latérale et transitions

`site.js` est chargé sur les neuf pages avec `blocking="render"` pour
initialiser le menu et les transitions avant le premier affichage.
Il maintient le menu droit ouvert
sur ordinateur et utilise le volet natif `details` sur mobile. Échap ferme
le volet et replace le focus sur son bouton. Cliquer hors du volet ou
sur un lien le referme également.

Le module `navigation/page-transitions.js` couvre la fenêtre avec un
rideau de cinq bandes opaques avant de suivre le lien. Le document suivant
est révélé par le même balayage de droite à gauche. Le menu est également
recouvert pendant l'animation, sans changer de position dans la page.
Le module `animations/page-curtain.js` décale chaque bande de 40 ms ;
le balayage dure 520 ms, suivi d'une pause de 80 ms avant la navigation.
Le rideau reste opaque pendant le chargement de la destination.
Les couleurs forêt, sauge, miel, rose terre et mauve sont réservées à
cette transition et ne changent pas la palette générale du site.
Une clé temporaire `portfolio:page-curtain:v2` dans `sessionStorage`
relie la sortie à l'arrivée, puis est supprimée. Le retour dans
l'historique déclenche également une révélation colorée.
Échap permet d'interrompre le balayage, sans bloquer la navigation.
Les liens externes, les ancres, les téléchargements et les raccourcis
pour ouvrir un onglet conservent leur comportement normal.

La réduction des mouvements désactive les transitions. Les pages restent
accessibles sans JavaScript, avec leurs liens HTML habituels.

## Accueil interactif

`pages/home.js` initialise les interactions propres à l'accueil.
`components/info-bubbles.js` enrichit les éléments natifs `details` :
une seule bulle ouverte, fermeture au clic extérieur, avec Échap ou en
quittant la bulle au clavier. Échap replace le focus sur le bouton.
Les informations restent consultables sans JavaScript.

`pages/home-motion.js` utilise `components/scroll-reveal.js`, qui attend
la fin de l'introduction et du rideau de navigation avant d'observer les
cartes de projets et le bandeau de contact.
Seuls les éléments initialement hors écran apparaissent au défilement,
une fois chacun. Les éléments déjà visibles restent immobiles.
La préférence de réduction des mouvements désactive ces animations.

## Page À propos

`pages/about.js` réutilise le même contrôleur d'apparition au défilement.
Les animations ne masquent jamais le contenu en CSS et restent facultatives.
`components/section-navigation.js` suit la rubrique visible avec
`IntersectionObserver` et met à jour `aria-current="location"` dans le sommaire.
Les liens d'ancrage restent natifs, utilisables sans JavaScript.
Le suivi s'adapte au redimensionnement, au bas de page et au retour dans
l'historique, sans gestionnaire de défilement continu.

## Autres pages

`site.js` initialise `pages/content.js` sur les pages autres que l'accueil
et la présentation personnelle. Ce module réutilise les mêmes apparitions,
le sommaire actif et les informations dépliables, sans dupliquer leur logique.
Les compétences et les missions utilisent des éléments `details` natifs.

`components/copy-buttons.js` ajoute la copie explicite de l'adresse de contact.
Le résultat est annoncé dans une zone `role="status"`. Si le presse-papiers
n'est pas disponible, l'adresse reste visible et le lien courriel fonctionne.
Le formulaire reste préparé pour son API future, sans envoi simulé.
