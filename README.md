# Madrassah Al Madina

Plateforme numérique de la Madrassah Al Madina. Les fonctionnalités restent intégrées au site ; les services tiers ne sont sollicités qu'en arrière-plan.

## Fonctionnalités présentes

- **Authentification** : connexion Supabase, profils et rôles (élève, parent, enseignant, administration, direction, super administrateur).
- **Coran** : lecteur des 114 sourates, texte arabe, traduction française du sens (Muhammad Hamidullah), navigation par sourate, choix de plusieurs polices arabes et réglage de taille. Le texte est chargé à la demande depuis AlQuran Cloud.
- **Quiz & apprentissage** : 8 thèmes et 40 questions avec niveaux et correction immédiate. Les meilleurs scores sont conservés localement sur l'appareil.
- **Espace enseignant** : saisie des notes sur 20, publication des leçons, sanctions/observations et enregistrement des présences, absences et retards.
- **Suivi élève / parent** : consultation des leçons publiées, notes, présences et sanctions ; formulaire de justification parentale pour une sanction.
- **Affectations** : le Super administrateur peut affecter les comptes enseignants et élèves aux classes depuis les rubriques Enseignants et Élèves.
- **Mosquées** : annuaire, recherche, filtres et données de lieux provenant d'OpenStreetMap / Overpass.
- **Horaires de prière** : horaires généraux de Saint-Denis et horaires de jama'a des mosquées renseignées.
- **Qibla** : calcul de la direction à partir de la position de l'appareil.

## Base de données et autorisations

Les tables scolaires sont protégées par Row Level Security (RLS). Les enseignants ne peuvent agir que sur les classes qui leur sont affectées ; les élèves et parents ne voient que les données autorisées pour leur compte et leurs liens familiaux. Les notes sont limitées à 0–20 et les sanctions disposent d'un espace séparé pour les justifications parentales.

Pour utiliser l'espace enseignant :
1. créer les comptes des professeurs et élèves dans le système de gestion des comptes Supabase (l'interface de création de comptes du site reste à finaliser) ;
2. attribuer le rôle `enseignant` au professeur et `eleve` à l'élève ;
3. affecter les professeurs à leurs classes dans **Super administrateur → Enseignants** ;
4. affecter les élèves à leurs classes dans **Super administrateur → Élèves**.

Les classes existent déjà dans Supabase. Les profils d'élèves et d'enseignants doivent être créés et affectés avant que les listes apparaissent dans les formulaires.

## Sources externes

- AlQuran Cloud API : https://alquran.cloud/api
- Conditions et crédits AlQuran Cloud : https://alquran.cloud/terms-and-conditions
- Muhammad Hamidullah : crédit affiché dans le lecteur pour la traduction française.
- OpenStreetMap : https://www.openstreetmap.org/copyright
- Leaflet : https://leafletjs.com/

Les textes du Coran sont affichés séparément de la traduction du sens et ne sont pas modifiés. Les services tiers peuvent être temporairement indisponibles.

## Vérifications et limites

Les fichiers JavaScript ont été contrôlés par analyse de syntaxe et les nouvelles tables Supabase ont été vérifiées avec RLS activé. Le site n'a pas encore été testé manuellement dans un navigateur avec des comptes réels de professeur, d'élève et de parent. Les fonctions d'emploi du temps, messagerie complète, notifications et création de comptes restent à finaliser.
