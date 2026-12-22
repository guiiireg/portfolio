# Profil et activité GitHub

La page d'accueil contient une section dédiée au profil
[guiiireg](https://github.com/guiiireg), dont le README présente les projets,
les technologies et les moyens de contact. Le profil donne également accès
à l'historique des contributions et aux autres dépôts publics.

## Données affichées

Les trois dépôts sélectionnés sont `code-quest`, `exon-bot` et `CV`.
Chaque carte possède un lien HTML permanent vers son dépôt et affiche,
lorsque GitHub répond, les étoiles, les forks et la date du dernier push.
Les zéros reçus de l'API sont affichés comme tels ; aucune statistique
n'est déduite des événements publics ou remplacée par une valeur fictive.

Le panneau des langages agrège les octets retournés par l'API pour ces trois
dépôts uniquement. Il présente les cinq langages principaux et regroupe les
suivants sous « Autres ». Cette mesure décrit la répartition du code.
Le bloc retient l'option du lien vers un profil documenté, complétée par les
statistiques des trois projets sélectionnés et leur historique sur GitHub.

## Chargement et repli

- L'instantané quotidien `assets/data/github.json` alimente le bloc au chargement.
- GitHub Actions le renouvelle à 08:00, heure de Paris, avec les derniers commits,
  les langages, les étoiles, les forks et le dernier push des trois dépôts.
- Les cartes contiennent un lien vers le dernier commit collecté.
- Jusqu'à 36 heures après la collecte, aucun appel GitHub visiteur n'est nécessaire.
- Au-delà, `js/components/github-api.js` utilise les endpoints publics des dépôts
  et de leurs langages lorsque le bloc approche de la zone visible.
- Ces réponses de secours restent dans `sessionStorage` pendant quinze minutes.
- Chaque requête visiteur expire après huit secondes, sans jeton ni cookie.
- Une erreur réseau conserve le dernier instantané et sa date de mise à jour.
- Sans JavaScript, les liens vers le profil et les dépôts sont utilisables.

Le repli direct est limité à six requêtes sans cache, sans interrogation périodique.
Le build ne dépend pas du réseau GitHub. La collecte quotidienne et la publication
sont décrites dans [ci-cd.md](ci-cd.md).
Les messages d'état utilisent une zone accessible `role="status"`.
Les noms de langages et les statistiques sont insérés comme texte, sans HTML externe.

## Références

- [README du profil](https://github.com/guiiireg/guiiireg)
- [API des dépôts](https://docs.github.com/en/rest/repos/repos)
- [API des langages](https://docs.github.com/en/rest/repos/repos#list-repository-languages)
