# Activation de l’Assistant islamique IA

L’espace « Assistant islamique IA » est intégré au site et son Edge Function Supabase est déployée.

## Activer les réponses

1. Ouvrir le tableau de bord Supabase du projet `iyrofoduznxebjvweebr`.
2. Aller dans **Edge Functions → Secrets**.
3. Ajouter le secret `OPENAI_API_KEY` avec une clé API OpenAI valide.
4. Ne jamais placer cette clé dans `app.js`, `index.html`, `auth.js` ou un fichier public du dépôt GitHub.

La clé API OpenAI et sa facturation sont distinctes d’un abonnement ChatGPT. Consulter la facturation API avant activation.

## Comportement prévu

- Utilisation réservée aux comptes connectés de la madrassah.
- Réponses en français ou en arabe.
- Recherche web intégrée avec affichage des liens sources.
- Sources prioritaires : Quran.com, Sunnah.com, Dorar.net et institutions reconnues.
- L’assistant doit signaler les références non vérifiées, ne pas inventer de hadiths/versets et orienter les questions de fatwa personnelle vers un imam ou un enseignant qualifié.
- L’historique de la conversation n’est pas enregistré dans le compte : il reste dans la page ouverte.

## Modèle et recherche

La fonction utilise l’API Responses d’OpenAI avec recherche web (`web_search`). Documentation : https://developers.openai.com/api/docs/guides/tools-web-search
