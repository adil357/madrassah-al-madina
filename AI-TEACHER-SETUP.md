# Activer l'assistant IA des enseignants

La fonction `teacher-ai-assistant` est déjà déployée dans Supabase et exige une session utilisateur valide. Elle autorise uniquement les profils enseignants et les rôles d'administration.

Pour activer la génération :
1. Ouvrir le projet Supabase `iyrofoduznxebjvweebr`.
2. Aller dans **Edge Functions → Secrets**.
3. Ajouter le secret `OPENAI_API_KEY` avec une clé API OpenAI créée sur la plateforme API OpenAI.
4. Ne jamais placer cette clé dans `auth.js`, `app.js`, le dépôt GitHub ou le navigateur.

Le modèle configuré est `gpt-4.1-mini`. L'utilisation de l'API OpenAI peut entraîner des frais distincts d'un abonnement ChatGPT ; il faut configurer un moyen de paiement et un budget/plafond côté OpenAI.

L'assistant génère uniquement des brouillons de leçons, quiz et exercices. Le professeur doit vérifier les références religieuses et valider le contenu avant publication. Ne jamais lui envoyer de nom, numéro, dossier ou autre donnée personnelle d'élève.

Sans le secret `OPENAI_API_KEY`, l'interface reste visible mais la fonction répond qu'elle n'est pas encore configurée.
