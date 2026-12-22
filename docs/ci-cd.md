# CI/CD et actualisation GitHub

Le workflow `.github/workflows/portfolio.yml` utilise Node.js 24 et le verrou npm.

## Validation des changements

Chaque push et pull request exécute `npm ci`, Commitlint sur le dernier commit
proposé et `npm run check` : formatage, lint JS/CSS/HTML, build, contrôle des
liens des diagrammes et validation de l'instantané GitHub.
Le job de validation dispose uniquement de `contents: read`.

## Actualisation à 08:00

Le cron `0 8 * * *` utilise `timezone: Europe/Paris`, avec changement d'heure
saisonnier. Le workflow planifié lit la branche par défaut, actuellement `main`.
Un lancement manuel est possible depuis Actions sur cette même branche.

Le job quotidien :

1. Vérifie le dernier message de commit.
2. Exécute `npm run github:refresh` avec le `GITHUB_TOKEN` automatique.
3. Récupère les étoiles, forks, dernier push, langages et dernier commit
   de `code-quest`, `exon-bot` et `CV`, soit neuf appels REST.
4. Remplace `assets/data/github.json` seulement après réussite de tous les appels.
5. Exécute `npm run check` puis indexe l'instantané et `dist/`.
6. Vérifie moins de 100 lignes modifiées avec `npm run check:staged-size`.
7. Publie un commit conventionnel au nom de `github-actions[bot]`.

Seul ce job possède `contents: write`. Les règles de la branche doivent autoriser
les mises à jour du bot. Un push concurrent provoque un échec plutôt qu'un écrasement.
Les hooks locaux sont remplacés par les commandes explicites dans la CI.
Les commits utilisant `GITHUB_TOKEN` ne relancent pas le workflow de push.

L'instantané est un JSON généré compact pour respecter la taille des commits
quotidiens. Son schéma et ses valeurs sont vérifiés par `npm run check:github`.
Il est inclus dans le bundle de l'accueil, sans jeton ni donnée privée.
Les builds ordinaires utilisent cet instantané versionné sans accès réseau GitHub.

## Déploiement Vercel

Le dépôt conserve son hébergement Vercel existant. Le workflow publie les sources
et le build validés. Pour demander explicitement un déploiement après la mise à jour :

1. Dans le projet Vercel, créer un Deploy Hook ciblant la branche `main`.
2. Enregistrer son URL dans le secret Actions `VERCEL_DEPLOY_HOOK` du dépôt.
3. Le workflow appelle ce hook après un push quotidien réussi.

Sans ce secret, l'étape du hook est ignorée ; la publication Git reste exécutée.
L'intégration Git Vercel peut continuer à gérer ses déploiements habituels.
Le hook reste dans les secrets Actions et ne passe jamais dans le bundle client.

## Activation et exécution locale

Le workflow planifié devient actif une fois le fichier présent sur `main`.
GitHub peut retarder un horaire planifié lorsque ses runners sont chargés.

```bash
npm run github:refresh
npm run check
```

La commande de collecte fonctionne aussi sans jeton pour ces dépôts publics,
sous réserve des limites anonymes de GitHub. Le serveur local n'utilise aucun secret.

## Références

- [Planification et fuseaux horaires](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#onschedule)
- [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token)
- [Vercel Deploy Hooks](https://vercel.com/docs/deploy-hooks)
