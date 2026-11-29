# Préparation au changement de nom GitHub

Dépôt concerné : `madrassah-al-madina`  
Compte actuel : `adil357`  
Branche de sauvegarde : `backup-avant-changement-username`

## Ce qui est déjà préparé

- Une branche de sauvegarde du code a été créée avant le changement.
- Le dépôt reste nommé `madrassah-al-madina` : seul le propriétaire GitHub changera.
- Le lien de récupération du mot de passe est maintenant calculé à partir de l'adresse réellement utilisée pour ouvrir le site. Il ne contient plus l'ancien nom `adil357`.
- Le manifeste PWA utilise des chemins relatifs (`./`), donc il suit le nouveau chemin GitHub Pages du dépôt.

## À faire juste après le changement du nom GitHub

1. Vérifier que le dépôt apparaît sous le nouveau compte : `https://github.com/NOUVEAU-NOM/madrassah-al-madina`.
2. Dans **Settings → Pages**, vérifier que la source de publication est toujours la branche `main` et que le déploiement GitHub Pages réussit.
3. Vérifier la nouvelle adresse du site : `https://NOUVEAU-NOM.github.io/madrassah-al-madina/`.
4. Dans Supabase → **Authentication → URL Configuration** :
   - remplacer le **Site URL** par la nouvelle adresse ;
   - ajouter la nouvelle adresse dans **Redirect URLs**, avec le motif `https://NOUVEAU-NOM.github.io/madrassah-al-madina/**`.
5. Tester connexion, déconnexion, récupération du mot de passe, invitation/création de compte et navigation PWA.
6. Garder l'ancien onglet ouvert jusqu'à validation complète.

## Important

- GitHub précise qu'il ne crée pas de redirection pour les sites GitHub Pages lors d'un changement de nom d'utilisateur. L'ancienne adresse Pages ne doit donc pas être considérée comme une redirection fiable.
- La branche de sauvegarde protège le code Git, mais ne sauvegarde pas la base de données Supabase, ses utilisateurs, ses paramètres Auth ni ses secrets.
- Ne pas supprimer ni renommer le dépôt pendant cette opération.
- Ne pas confirmer le changement avant d'avoir choisi et vérifié la disponibilité du nouveau nom d'utilisateur.
