# Système de design du portfolio

`main.css` est le seul point d'entrée chargé par les neuf pages HTML.
Les chemins des imports sont relatifs à cette feuille : aucun outil de
compilation, CDN, framework ou téléchargement de police n'est nécessaire.

## Organisation

```text
css/
├── main.css
├── settings/
│   └── variables.css
├── generic/
│   └── reset.css
├── base/
│   ├── elements.css
│   ├── typography.css
│   └── accessibility.css
├── layout/
│   ├── shell.css
│   ├── grids.css
│   └── editorial.css
├── components/
│   ├── navigation.css
│   ├── sidebar.css
│   ├── buttons.css
│   ├── cards.css
│   ├── technical-content.css
│   ├── badges.css
│   ├── forms.css
│   ├── skills.css
│   ├── experience.css
│   ├── name-intro.css
│   ├── section-navigation.css
│   ├── about-cards.css
│   ├── disclosures.css
│   ├── project-lab.css
│   └── info-bubbles.css
├── pages/
│   ├── home.css
│   ├── about.css
│   ├── collections.css
│   ├── contact.css
│   └── project.css
└── utilities/
    ├── print.css
    └── page-transitions.css
```

## Identité visuelle

- Fond ivoire `#f7f8f2`, surfaces blanches et texte anthracite `#202b26`.
- Vert profond `#235d46` pour les actions, liens et éléments de marque.
- Terracotta `#a54932` pour les détails graphiques et le focus clavier.
- Texte secondaire `#59665d`, bordures de contrôles `#788576`.
- Titres : Trebuchet MS ; texte : Segoe UI ; code : Consolas.
  Chaque famille possède des alternatives système explicites.
- Tailles fluides avec `clamp()`, espacements fondés sur un pas de 4 px.

Les couleurs de texte utilisées sur leurs fonds prévus dépassent 4,5:1.
Les bordures de contrôle dépassent 3:1 sur fond blanc. Ces vérifications
ne constituent pas une certification de conformité de l'ensemble du site.

## Réutilisation

- `.button`, `.button--secondary`, `.text-link` : actions et liens.
- `.actions` : groupe d'actions qui revient à la ligne sur petit écran.
- `.project-grid` + `.project-card` : collection de projets.
- `.project-preview` : illustration décorative d'une carte.
- `.project-tags`, `.status` : technologies et disponibilité.
- `.skills-grid` + `.skill-category` : domaines de compétences.
- `.experience-card` : expérience avec repère chronologique.
- `.contact-layout`, `.contact-form`, `.contact-details` : contact.
- `.reading-page`, `.project-detail` : lecture de contenus longs.
- `.eyebrow`, `.lead`, `.section-heading` : hiérarchie éditoriale.
- `.project-lab` : aperçu interactif des trois projets sur l'accueil.
- `.info-bubble` : information dépliable avec `details` et `summary`.
- `.about-intro`, `.about-profile` : introduction et fiche de profil.
- `.about-layout`, `.section-nav` : contenu accompagné d'un sommaire.
- `.about-card`, `.about-principles`, `.about-interest` : blocs du parcours.
- `.page-intro`, `.page-note` : introduction et synthèse des pages.
- `.content-layout`, `.content-body` : sommaire et contenu structuré.
- `.skill-detail`, `.experience-detail` : informations dépliables.
- `.case-intro`, `.case-body` : introduction illustrée et étude de cas.

Les couches CSS suivent l'ordre settings, reset, base, layout,
components, pages, utilities. Ajouter un composant dans son propre fichier,
puis l'importer dans `main.css` avec la couche correspondante.
Les variables globales se modifient dans `settings/variables.css`.
Les cinq variables `--transition-*` sont réservées au rideau de navigation.
Elles sont indépendantes des couleurs de fond, de texte et des composants.

## Adaptation et accessibilité

La base correspond aux petits écrans. À 44 rem, les grilles passent à
deux colonnes. À 64 rem, la navigation occupe une colonne fixe à droite.
À 80 rem, les projets passent à trois colonnes et l'accueil à deux colonnes.
Sur mobile,
un bouton latéral ouvre le volet natif `details`. La navigation fonctionne
sans JavaScript. Les pages de lecture restent limitées en largeur.

Les liens d'évitement, le focus visible, la préférence de réduction des
mouvements, les couleurs forcées et l'impression sont pris en compte.
Les blocs de code longs possèdent leur propre défilement horizontal.
Le formulaire reste désactivé jusqu'à l'intégration de son API.

Pour examiner le site, lancer `python3 -m http.server 8000` à la racine,
puis ouvrir `http://localhost:8000`. Les imports CSS nécessitent de servir
également les sous-dossiers de `css/`.
