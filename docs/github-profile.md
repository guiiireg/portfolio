# Profil et activité GitHub

La page d'accueil contient une section dédiée au profil
[guiiireg](https://github.com/guiiireg), dont le README présente les projets,
les technologies et les moyens de contact. Le profil donne également accès
à l'historique des contributions et aux dépôts épinglés sur GitHub.

## Données affichées

Les trois dépôts sélectionnés sont `code-quest`, `exon-bot` et `CV`.
Chaque carte possède un lien HTML permanent vers son dépôt et affiche,
lorsque GitHub répond, les étoiles, les forks et la date du dernier push.
Les zéros reçus de l'API sont affichés comme tels ; aucune statistique
n'est déduite des événements publics ou remplacée par une valeur fictive.

Le panneau des langages agrège les octets retournés par l'API pour ces trois
dépôts uniquement. Il présente les cinq langages principaux et regroupe les
suivants sous « Autres ». Cette mesure décrit la répartition du code.
Les contributions, séries d'activité et dépôts épinglés se consultent via
le lien direct vers le profil, sans estimation locale de ces indicateurs.

## Chargement et repli

- `js/components/github-api.js` interroge directement les endpoints publics
  `GET /repos/guiiireg/{repo}` et `GET /repos/guiiireg/{repo}/languages`.
- Les requêtes démarrent lorsque le bloc approche de la zone visible.
- Les résultats sont conservés dans `sessionStorage` pendant quinze minutes.
- L'horodatage affiché correspond à la plus ancienne consultation utilisée.
- Chaque requête expire après huit secondes. Aucun jeton ni cookie n'est envoyé.
- Une limite API, une erreur réseau ou un stockage indisponible conserve les liens.
- Les résultats reçus restent visibles même si un autre dépôt ne répond pas.
  La synthèse des langages attend les trois réponses pour garder le même périmètre.
- Sans JavaScript, les liens vers le profil et les dépôts sont utilisables.

Le chargement est limité à six requêtes par consultation sans cache, sans
interrogation périodique en arrière-plan. Le build ne dépend pas du réseau GitHub.
Les messages d'état utilisent une zone accessible `role="status"`.
Les noms de langages et les statistiques sont insérés comme texte, sans HTML externe.

## Références

- [README du profil](https://github.com/guiiireg/guiiireg)
- [API des dépôts](https://docs.github.com/en/rest/repos/repos)
- [API des langages](https://docs.github.com/en/rest/repos/repos#list-repository-languages)
