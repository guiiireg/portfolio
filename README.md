# Portfolio de Guireg Nael

Portfolio multipage en HTML, CSS et JavaScript, développé avec Vite.
Il présente mon parcours et trois projets : Code Quest, Exon Bot et Resume as Code.

## Installation

Prérequis : Node.js 22.22.1 ou plus récent dans la branche 22, ou Node.js 24+,
avec npm. Ces versions correspondent aux dépendances de qualité installées.

```bash
git clone https://github.com/guiiireg/portfolio.git
cd portfolio
npm ci
npm run dev
```

Le serveur démarre sur `http://localhost:5173`.
`npm ci` active également Husky via le script `prepare`.
Sur un clone existant, `npm run prepare` réactive les hooks si nécessaire.

## Commandes

| Commande                        | Utilisation                                        |
| ------------------------------- | -------------------------------------------------- |
| `npm run dev`                   | Serveur Vite avec rechargement                     |
| `npm run check`                 | Formatage, lint JavaScript/CSS/HTML et build       |
| `npm run format`                | Formater avec Prettier                             |
| `npm run lint`                  | Exécuter ESLint, Stylelint et HTML Validate        |
| `npm run lint:fix`              | Corriger les erreurs JS et CSS réparables          |
| `npm run build`                 | Générer les neuf pages dans `dist/`                |
| `npm run preview`               | Prévisualiser le build sur `http://localhost:4173` |
| `npm run lint:staged`           | Contrôler les fichiers indexés                     |
| `npm run lint:commit -- --last` | Valider le dernier message de commit               |

## Structure

```text
portfolio/
├── index.html              # Accueil
├── pages/                  # Parcours, compétences, contact et études de cas
├── assets/images/projects/ # Illustrations locales
├── css/main.css            # Entrée CSS et couches de cascade
├── css/                    # Variables, reset, bases, composants et pages
├── js/site.js              # Navigation et interactions communes
├── js/home.js              # Introduction de l'accueil
├── js/                     # Modules partagés et entrées par page
├── scripts/                # Vérification de la taille des commits
├── .husky/                 # Hooks pre-commit et commit-msg
└── dist/                   # Production générée, actuellement versionnée
```

Les détails d'architecture sont dans [css/README.md](css/README.md)
et [js/README.md](js/README.md). Les anciens points d'entrée et leurs modules
non référencés ont été supprimés ; les fichiers partagés encore utilisés restent.

## Qualité et contributions

- EditorConfig : UTF-8, LF, deux espaces et fin de ligne finale.
- Prettier : configuration existante dans `.prettierrc.json`.
- ESLint : configuration plate avec contextes navigateur et Node.js.
- Stylelint : règles standard, ordre Recess et contrôle de spécificité.
- HTML Validate : configurations recommended, document et prettier.
- `pre-commit` : lint-staged corrige et formate les sources indexées.
- Ensuite, le hook impose moins de 100 lignes ajoutées et supprimées au total.
- `commit-msg` : Commitlint impose les Conventional Commits et exclut les tirets cadratins.

Exemple : `git commit -m "fix(contact): clarify email action"`.
Les fichiers générés, les dépendances et le verrou npm ne sont pas reformatés
par lint-staged. Le verrou `package-lock.json` reste versionné pour `npm ci`.
Les hooks ne remplacent pas `npm run check`, à lancer avant de partager un changement.
Après modification des sources, régénérer et committer `dist/` séparément.

## Fonctionnement

Les pages restent navigables sans JavaScript. Les animations respectent la
réduction des mouvements. Le formulaire de contact attend son API ; les liens
courriel et LinkedIn permettent déjà de prendre contact.

## Interface et médias

Lucide fournit les icônes et Shiki colore les commandes pendant la génération HTML.
Les diagrammes Mermaid des trois projets sont générés en SVG ; celui de Code Quest
reprend le diagramme d'architecture fourni. Les illustrations utilisent des variantes
AVIF et WebP en 480, 960 et 1440 pixels. Les originaux sont conservés.

- `npm run assets:diagrams` : régénérer les diagrammes et leurs sources publiques.
- `npm run assets:images` : régénérer les images adaptatives avec Sharp.
- `npm run assets:generate` : exécuter les deux générations.

Ces générations précèdent automatiquement `dev` et `build`.
GSAP a été évalué : les animations natives existantes suffisent aux effets actuels.
Les choix, les chemins et les mesures de poids sont décrits dans
[docs/interface.md](docs/interface.md).

## Profil GitHub

L'accueil relie mon profil GitHub documenté et affiche les statistiques publiques
de Code Quest, Exon Bot et Resume as Code : étoiles, forks, dernier push et
répartition des langages. Un instantané versionné est renouvelé chaque jour à
08:00, heure de Paris, par GitHub Actions. Il inclut aussi le dernier commit.
Le navigateur utilise ce fichier, avec un repli vers l'API si la collecte date de
plus de 36 heures. Voir [docs/github-profile.md](docs/github-profile.md).

## CI/CD

Le workflow valide chaque push et pull request avec Commitlint et `npm run check`.
La tâche quotidienne collecte les données GitHub, valide le build et publie les
fichiers mis à jour avec des commits de moins de 100 lignes modifiées.
`npm run github:refresh` lance la collecte localement ; `npm run check:github`
valide l'instantané enregistré.

Le déploiement Vercel peut être demandé avec le secret Actions `VERCEL_DEPLOY_HOOK`.
La planification démarre après intégration du workflow dans `main`.
Voir [docs/ci-cd.md](docs/ci-cd.md) pour l'activation et les paramètres.
