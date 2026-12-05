# Madrassah Al Madina

Plateforme numérique de la Madrassah Al Madina. Le site est publié sur GitHub Pages et utilise Supabase pour l'authentification, les profils et les données scolaires.

## Fonctionnalités présentes dans le code

- **Comptes et rôles** : connexion par identifiant, espaces élève, parent, enseignant, administration, directeur et super administrateur. Le rôle Testeur est un compte enseignant marqué par le statut dédié `is_tester`, avec accès élargi aux classes.
- **Création de comptes** : formulaire individuel et importation groupée jusqu'à 1 500 comptes, avec identifiant, mot de passe et rôle. L'e-mail est facultatif pour les élèves et parents et requis pour le personnel.
- **Coran** : lecteur des 114 sourates, texte arabe et traduction française du sens (Muhammad Hamidullah), navigation par sourate, réglage de police et de taille, répétition et téléchargement du passage consulté.
- **Quiz et apprentissage** : thèmes et questions avec correction immédiate ; les meilleurs scores sont conservés localement sur l'appareil.
- **Espace enseignant** : notes sur 20, leçons, sanctions/observations, présences, absences et retards.
- **Suivi élève / parent** : consultation des leçons publiées, notes, présences et sanctions ; justifications parentales.
- **Relations familiales et documents** : association parent-enfant, dépôt de documents familiaux et ressources publiées par l'équipe.
- **Messagerie** : conversations directes entre contacts autorisés.
- **Mosquées** : annuaire classé par région et commune à La Réunion.
- **Horaires de prière et Qibla** : horaires généraux de Saint-Denis et direction de la Qibla calculée avec la position de l'appareil.
- **Application installable** : PWA, vérification automatique des mises à jour, guide d'installation Android et cache des pages/ressources déjà consultées.

## Données et autorisations

Les tables de données scolaires du schéma public ont RLS activé. Les règles limitent l'accès selon le rôle, les classes affectées et les liens parent-enfant. Les documents familiaux et les ressources scolaires utilisent des buckets Storage privés.

Les profils et affectations doivent être créés avant que les listes d'élèves et de classes puissent être renseignées. Les horaires individuels et les dates officielles de rentrée doivent être fournis par la madrassah : ils ne sont pas inventés dans le site.

## Vérifications automatisées et limites connues

- Les workflows GitHub vérifient la syntaxe JavaScript, le parcours navigateur simulé et le fonctionnement public de la page de connexion.
- Le dernier audit public a réussi avec 2 contrôles et 0 échec, mais les secrets de compte de test n'étaient pas configurés : les espaces après connexion n'ont donc pas été testés avec de vrais comptes.
- Les tests navigateur utilisent une base Supabase simulée pour certains scénarios. Ils ne remplacent pas les essais réels sur un téléphone Android/iPhone ni les vérifications par chaque type de compte.
- Les tests hors connexion doivent être confirmés sur les appareils réels.
- Les protections de mot de passe compromis et quelques avertissements de performance Supabase restent à examiner dans le tableau de bord.

## Sources externes

- AlQuran Cloud API : https://alquran.cloud/api
- Conditions et crédits AlQuran Cloud : https://alquran.cloud/terms-and-conditions
- Traduction française : Muhammad Hamidullah (crédit affiché dans le lecteur).
- OpenStreetMap : https://www.openstreetmap.org/copyright
- Leaflet : https://leafletjs.com/
