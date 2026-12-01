(()=> {
const nav=document.getElementById('navigation');
const content=document.getElementById('page-content');
if(!nav||!content)return;
const roles=['Élève','Parent','Enseignant','Administration','Directeur','Super administrateur'];
const classes=['Classe 1','Classe 2','Classe 3','Classe 4','Classe 5','Classe 6','Classe 7','Classe 8','Classe 9','Classe Hafez'];
const quizData=[
{title:'Les piliers de l’islam',level:'Débutant',questions:[
['Combien y a-t-il de piliers de l’islam ?',['3','5','6'],1,'Les cinq piliers sont la profession de foi, la prière, la zakat, le jeûne de Ramadan et le pèlerinage pour qui en a la capacité.'],
['Quel mois est consacré au jeûne obligatoire ?',['Muharram','Ramadan','Chawwal'],1,'Le jeûne obligatoire a lieu pendant le mois de Ramadan.'],
['Combien de prières quotidiennes obligatoires y a-t-il ?',['3','4','5'],2,'Il y a cinq prières quotidiennes obligatoires.'],
['Comment s’appelle le pèlerinage à La Mecque ?',['Hajj','Hijra','Adhan'],0,'Le grand pèlerinage à La Mecque est le Hajj.'],
['Quelle aumône obligatoire fait partie des piliers ?',['Sadaqa','Zakat','Fidya'],1,'La zakat est l’aumône obligatoire sous certaines conditions.']]},
{title:'Découvrir le Coran',level:'Débutant',questions:[
['Combien de sourates compte le Coran ?',['99','110','114'],2,'Le Coran compte 114 sourates.'],
['Quelle est la première sourate du Coran ?',['Al-Fatiha','Al-Baqara','An-Nas'],0,'Al-Fatiha ouvre le Coran.'],
['Quelle est la dernière sourate du Coran ?',['Al-Falaq','An-Nas','Al-Ikhlas'],1,'An-Nas est la 114e et dernière sourate.'],
['Dans quelle langue le Coran a-t-il été révélé ?',['Arabe','Français','Hébreu'],0,'Le Coran a été révélé en langue arabe.'],
['Quelle sourate est la plus longue ?',['Al-Kawthar','Ya-Sin','Al-Baqara'],2,'Al-Baqara est la sourate la plus longue.']]},
{title:'Les prophètes',level:'Intermédiaire',questions:[
['Quel prophète a construit l’arche ?',['Moussa','Nouh','Youssouf'],1,'Le prophète Nouh (Noé) a construit l’arche sur ordre d’Allah.'],
['Quel prophète a reçu la Torah ?',['Moussa','Issa','Ibrahim'],0,'La Torah a été révélée au prophète Moussa.'],
['Quel prophète est connu pour avoir interprété les rêves ?',['Younous','Youssouf','Ayoub'],1,'Le prophète Youssouf est connu pour l’interprétation des rêves.'],
['Quel prophète a été avalé par un grand poisson ?',['Younous','Soulayman','Haroun'],0,'Le prophète Younous a été avalé par un grand poisson.'],
['Quel prophète a reçu l’Évangile (Injil) ?',['Dawoud','Issa','Moussa'],1,'L’Injil a été révélé au prophète Issa.']]},
{title:'La vie du Prophète ﷺ',level:'Intermédiaire',questions:[
['Dans quelle ville le Prophète Muhammad ﷺ est-il né ?',['Médine','La Mecque','Taïf'],1,'Le Prophète Muhammad ﷺ est né à La Mecque.'],
['Comment s’appelle l’émigration vers Médine ?',['Hijra','Hajj','Isra'],0,'La Hijra désigne l’émigration du Prophète et des musulmans vers Médine.'],
['Quel était le nom de la mère du Prophète ﷺ ?',['Khadija','Amina','Aïcha'],1,'Sa mère était Amina bint Wahb.'],
['Dans quelle grotte eut lieu la première révélation ?',['Thawr','Hira','Uhud'],1,'La première révélation eut lieu dans la grotte de Hira.'],
['Quel ange transmit la révélation ?',['Mikail','Israfil','Jibril'],2,'L’ange Jibril (Gabriel) transmit la révélation.']]},
{title:'La prière et la purification',level:'Débutant',questions:[
['Comment s’appelle l’appel à la prière ?',['Iqama','Adhan','Khutba'],1,'L’Adhan annonce l’entrée de l’heure de prière.'],
['Quelle purification précède généralement la prière ?',['Woudou','Tawaf','Saï'],0,'Le woudou est l’ablution rituelle.'],
['Vers quelle direction les musulmans prient-ils ?',['Jérusalem','La Kaaba','Le mont Arafat'],1,'Les musulmans se tournent vers la Kaaba à La Mecque.'],
['Quelle prière vient après le coucher du soleil ?',['Fajr','Asr','Maghrib'],2,'Maghrib est la prière du coucher du soleil.'],
['Combien de rak‘at obligatoires comporte la prière du Fajr ?',['2','3','4'],0,'La prière obligatoire du Fajr comporte deux rak‘at.']]},
{title:'Comportement et bonnes actions',level:'Débutant',questions:[
['Quelle attitude est recommandée envers les parents ?',['Le respect et la bonté','L’indifférence','La moquerie'],0,'L’islam enseigne la bonté et le respect envers les parents.'],
['Que faire lorsqu’on fait une erreur ?',['La cacher toujours','Reconnaître son erreur et demander pardon','Accuser quelqu’un'],1,'Reconnaître ses erreurs et demander pardon aide à progresser.'],
['Quelle qualité consiste à dire la vérité ?',['Sabr','Sidq','Shukr'],1,'Sidq signifie la véracité.'],
['Comment traiter ses voisins ?',['Avec bienveillance','Avec mépris','Sans jamais les saluer'],0,'La bienveillance envers les voisins fait partie du bon comportement.'],
['Que signifie Sabr ?',['Gratitude','Patience','Pardon'],1,'Sabr signifie la patience et la persévérance.']]},
{title:'Histoire et lieux importants',level:'Avancé',questions:[
['Dans quelle ville se trouve la Kaaba ?',['Médine','La Mecque','Jérusalem'],1,'La Kaaba se trouve dans la Mosquée sacrée à La Mecque.'],
['Quel est le nom de la mosquée de Médine ?',['Al-Masjid an-Nabawi','Al-Aqsa','Al-Haram'],0,'Al-Masjid an-Nabawi est la mosquée du Prophète à Médine.'],
['Quelle mosquée est associée au voyage nocturne ?',['Al-Aqsa','Quba','Al-Haram'],0,'Al-Masjid al-Aqsa est mentionnée dans le récit du voyage nocturne.'],
['Comment s’appelle la première communauté musulmane de Médine qui accueillit les émigrés ?',['Ansar','Quraysh','Tabi‘un'],0,'Les Ansar sont les habitants de Médine qui accueillirent les Muhajirun.'],
['Quelle bataille eut lieu après l’Hégire en l’an 2 ?',['Badr','Uhud','Hunayn'],0,'La bataille de Badr eut lieu en l’an 2 de l’Hégire.']]},
{title:'Les bases du vocabulaire arabe',level:'Intermédiaire',questions:[
['Que signifie « Salam » ?',['Paix','Livre','Prière'],0,'Salam signifie paix.'],
['Que signifie « Shukran » ?',['Bonjour','Merci','Au revoir'],1,'Shukran signifie merci.'],
['Que signifie « Bismillah » ?',['Au nom d’Allah','Louange à Allah','Allah est grand'],0,'Bismillah signifie au nom d’Allah.'],
['Que signifie « Alhamdulillah » ?',['Gloire à Allah','Louange à Allah','Pardon'],1,'Alhamdulillah signifie louange à Allah.'],
['Que signifie « Astaghfirullah » ?',['Je demande pardon à Allah','Je remercie Allah','Allah est le plus grand'],0,'Astaghfirullah est une demande de pardon à Allah.']]}
,
{title:'Histoires des prophètes · Ibrahim et Moussa',level:'Intermédiaire',questions:[
['Que les gens ont-ils préparé pour le prophète Ibrahim ?',['Un grand bateau','Un feu','Une maison'],1,'Ils ont préparé un feu contre Ibrahim. Allah a ordonné au feu d’être fraîcheur et paix pour lui. Coran, sourate Al-Anbiya, 21:68-69.'],
['Que s’est-il passé lorsque Moussa a jeté son bâton ?',['Il est devenu un serpent visible','Il est devenu un arbre','Il a disparu dans le sable'],0,'Le bâton est devenu un serpent manifeste. Coran, sourate Al-Araf, 7:107.'],
['Quel signe Allah a-t-Il donné à Moussa avec sa main ?',['Elle est devenue lumineuse','Elle est devenue invisible','Elle s’est transformée en pierre'],0,'Sa main est ressortie blanche et lumineuse, sans maladie. Coran, sourate Al-Araf, 7:108.'],
['Quel lien familial Ibrahim avait-il avec Ismaïl ?',['C’était son frère','C’était son fils','C’était son oncle'],1,'Ismaïl est le fils d’Ibrahim. Le récit de l’épreuve du sacrifice est évoqué dans la sourate As-Saffat, 37:102-107.'],
['Quel peuple Moussa a-t-il appelé à adorer Allah ?',['Le peuple de Pharaon','Le peuple de Saba','Le peuple de Thamoud'],0,'Moussa a été envoyé à Pharaon et à son peuple. Voir notamment Coran, sourate Al-Araf, 7:103.']]},
{title:'Histoires des prophètes · Youssouf et Younous',level:'Intermédiaire',questions:[
['Que voit Youssouf dans son rêve lorsqu’il est jeune ?',['Onze étoiles, le soleil et la lune','Un grand bateau et une montagne','Un jardin et une rivière'],0,'Youssouf raconte avoir vu onze étoiles, le soleil et la lune se prosterner devant lui. Coran, sourate Youssouf, 12:4.'],
['Dans quel endroit Youssouf a-t-il été emprisonné ?',['Dans une prison','Dans une grotte','Dans un palais fermé'],0,'Le récit de Youssouf comprend son séjour en prison et ses échanges avec deux compagnons. Coran, sourate Youssouf, 12:36.'],
['Quel animal marin a avalé Younous ?',['Un grand poisson','Un crocodile','Une baleine nommée dans le verset'],0,'Le Coran raconte que le grand poisson l’a englouti. Coran, sourate As-Saffat, 37:142.'],
['Que fait Younous dans les ténèbres ?',['Il invoque Allah','Il construit une maison','Il appelle son peuple à bord d’un navire'],0,'Younous invoque Allah et reconnaît qu’il a été parmi les injustes. Coran, sourate Al-Anbiya, 21:87.'],
['Que fait Allah après l’invocation de Younous ?',['Il le délivre de son angoisse','Il le transforme en oiseau','Il le fait rester dans le poisson'],0,'Allah répond à son invocation et le délivre de son angoisse. Coran, sourate Al-Anbiya, 21:88.']]},
{title:'Histoires des prophètes · Nouh, Soulayman et Ayoub',level:'Intermédiaire',questions:[
['Que construit le prophète Nouh sur l’ordre d’Allah ?',['Une arche','Un palais','Un minaret'],0,'Allah lui ordonne de construire l’arche sous Sa révélation. Coran, sourate Houd, 11:37.'],
['Quel animal Soulayman entend-il dans la vallée ?',['Une fourmi','Une abeille','Une gazelle'],0,'Soulayman entend une fourmi avertir les autres fourmis. Coran, sourate An-Naml, 27:18-19.'],
['Comment Soulayman réagit-il aux paroles de la fourmi ?',['Il sourit et remercie Allah','Il se met en colère','Il quitte immédiatement la vallée'],0,'Il sourit à ses paroles et demande à Allah de lui inspirer la gratitude. Coran, sourate An-Naml, 27:19.'],
['Quelle épreuve touche le prophète Ayoub ?',['Une grande souffrance','Une longue traversée en bateau','La perte de son royaume au profit de son frère'],0,'Ayoub invoque Allah au sujet de la souffrance qui le touche. Coran, sourate Al-Anbiya, 21:83.'],
['Comment Allah répond-Il à l’invocation d’Ayoub ?',['Il éloigne son mal et lui rend sa famille','Il lui demande de quitter son pays','Il le charge de construire une arche'],0,'Allah répond à son invocation et éloigne le mal qui le touchait. Coran, sourate Al-Anbiya, 21:84.']]}
,
{title:'Ramadan et le jeûne',level:'Débutant',questions:[
['Quel est le mois du jeûne obligatoire ?',['Rajab','Ramadan','Chawwal'],1,'Le jeûne obligatoire a lieu pendant le mois de Ramadan.'],
['Quel repas prend-on avant l’aube ?',['Iftar','Souhour','Walima'],1,'Le souhour est le repas pris avant l’aube.'],
['À quel moment rompt-on le jeûne ?',['Au coucher du soleil','À midi','Après Fajr'],0,'Le jeûne du jour se termine au coucher du soleil, à l’entrée de Maghrib.'],
['Quelle prière nocturne est particulièrement pratiquée pendant Ramadan ?',['Tarawih','Duha','Janaza'],0,'La prière de Tarawih est une prière nocturne associée à Ramadan.'],
['Quelle nuit est décrite comme meilleure que mille mois ?',['Laylat al-Qadr','La nuit du vendredi','La nuit du Mi’raj'],0,'Laylat al-Qadr est décrite comme meilleure que mille mois dans la sourate Al-Qadr.']] }
];
let currentQuiz=0,index=0,score=0,answered=false;
function page(key,title,html){document.getElementById('page-title').textContent=title;document.getElementById('crumb').textContent=title;content.innerHTML=html;document.querySelectorAll('.nav-item[data-page],.nav-item[data-school-page]').forEach(b=>b.classList.toggle('active',(b.dataset.page||b.dataset.schoolPage)===key));}
function adminPage(section='overview'){
if(window.madinaProfile?.role!=='super_admin'){page('admin','Accès réservé','<div class="card"><h3>Accès réservé</h3><p>Cette rubrique est réservée au Super administrateur.</p></div>');return;}
const sections=[
['overview','Vue générale','▦'],['accounts','Comptes & accès','♙'],['students','Élèves & familles','♧'],['teachers','Enseignants','✎'],['classes','Classes & Hafez','▤'],['school','Vie scolaire','✓'],['content','Contenus du site','۞'],['settings','Apparence & langues','⚙'],['maintenance','Site & maintenance','⏻'],['security','Sécurité & historique','◇']
];
const active=sections.find(s=>s[0]===section)||sections[0];
let panel='';
if(section==='overview')panel=`
<div class="admin-stats"><article class="card"><span class="admin-kicker">STRUCTURE</span><strong id="admin-stat-classes">…</strong><p>Classes enregistrées</p></article><article class="card"><span class="admin-kicker">PROFILS</span><strong id="admin-stat-profiles">…</strong><p>Comptes enregistrés</p></article><article class="card"><span class="admin-kicker">ACCÈS</span><strong>Protégé</strong><p>Connexion Super administrateur</p></article></div>
<div class="grid admin-grid"><article class="card"><h3>Gestion des comptes</h3><p>Préparer les accès des élèves, parents, enseignants et équipes administratives.</p><button class="primary" data-admin-go="accounts">＋ Créer un compte</button></article><article class="card"><h3>Organisation des classes</h3><p>Retrouver les neuf classes et la classe Hafez.</p><button class="primary" data-admin-go="classes">Gérer les classes</button></article><article class="card"><h3>Contenus pédagogiques</h3><p>Organiser le Coran, les Douas, les Kalimas, les cours et les quiz.</p><button class="primary" data-admin-go="content">Gérer les contenus</button></article></div>
<div class="notice admin-note"><b>Administration active :</b> invitations de comptes, rôles, affectations de classes, liens parents-enfants, notes, sanctions, présences et messagerie sont reliés à la base sécurisée. Les professeurs accèdent uniquement aux classes qui leur sont attribuées.</div>`;
if(section==='accounts')panel=`<div class="card"><div class="admin-head"><div><h3>Comptes & autorisations</h3><p>Crée les accès individuels et attribue le bon rôle à chaque membre.</p></div><span class="pill">Super administrateur</span></div><form id="admin-invite-form" class="teacher-form-grid"><label>Nom complet<input class="field" name="full_name" required maxlength="120" placeholder="Nom et prénom"></label><label id="admin-account-email-wrap">Adresse e-mail<input class="field" type="email" name="email" placeholder="professeur@exemple.fr"></label><label>Identifiant de connexion<input class="field" name="username" required maxlength="60" pattern="[A-Za-z0-9._\\-]{3,60}" placeholder="prenom.nom"><small>Utilisé pour se connecter sans adresse e-mail.</small></label><label>Rôle<select class="field" name="role" id="admin-account-role"><option value="enseignant">Enseignant</option><option value="eleve">Élève</option><option value="parent">Parent</option><option value="administration">Administration</option><option value="directeur">Directeur</option></select></label><label id="admin-account-password-wrap" class="teacher-full" hidden>Mot de passe provisoire<input class="field" type="password" name="password" minlength="8" autocomplete="new-password" placeholder="Au moins 8 caractères"><small>À remettre directement à la personne. Elle pourra se connecter avec son identifiant.</small></label><div class="teacher-full"><button class="primary" type="submit">Créer le compte</button><span id="admin-invite-status" class="teacher-status" role="status">Élèves et parents : identifiant + mot de passe, sans e-mail. Personnel : invitation par e-mail.</span></div></form><hr><h3>Comptes existants et rôles</h3><div id="admin-accounts-list" class="admin-assignment-list"><p class="muted">Chargement des comptes…</p></div></div>`;
if(section==='students')panel=`<div class="card"><h3>Affecter les élèves à une classe</h3><p>Choisis un compte élève existant et associe-le à sa classe. Les professeurs affectés à cette classe pourront ensuite saisir ses notes et son suivi.</p><div id="admin-student-assignments"><div class="empty">Chargement des élèves et classes…</div></div><hr><h3>Lier un parent à son enfant</h3><p>Cette liaison permet au parent de consulter le suivi de son enfant et de communiquer avec ses enseignants.</p><div id="admin-parent-links"><div class="empty">Chargement des familles…</div></div><div class="notice">Les comptes élèves doivent d’abord être créés par l’administration. Les affectations sont protégées par les droits Super administrateur.</div></div>`;
if(section==='teachers')panel=`<div class="card"><h3>Affecter les enseignants à leurs classes</h3><p>Associe chaque compte enseignant aux classes dont il est responsable. Il verra uniquement ces classes dans son espace enseignant.</p><div id="admin-teacher-assignments"><div class="empty">Chargement des enseignants et classes…</div></div><div class="notice">Les comptes enseignants doivent d’abord être créés par l’administration. Les affectations sont protégées par les droits Super administrateur.</div></div>`;
if(section==='classes')panel=`<div class="card"><h3>Organisation des classes</h3><p>Appuie directement sur une classe pour afficher ses élèves et en ajouter de nouveaux.</p><div id="admin-class-grid" class="admin-class-grid"><p class="muted">Chargement des classes…</p></div><section id="admin-class-roster" class="admin-class-roster" aria-live="polite"><div class="notice">Choisis une classe pour gérer ses élèves.</div></section></div>`;
if(section==='school')panel=`<div class="admin-module-grid"><article class="card"><h3>Notes & bulletins</h3><p>Saisie des notes, coefficients, évaluations et appréciations dans l’espace enseignant.</p><span class="pill">Connecté</span></article><article class="card"><h3>Présences & retards</h3><p>Enregistrement des présences, absences et minutes de retard par classe.</p><span class="pill">Connecté</span></article><article class="card"><h3>Sanctions</h3><p>Motif, date, durée, commentaire et possibilité de justification par les parents.</p><span class="pill">Connecté</span></article><article class="card"><h3>Devoirs & cours</h3><p>Publication des leçons et consignes par les enseignants, visibles dans Cours & devoirs.</p><span class="pill">Connecté</span></article><article class="card"><h3>Emploi du temps</h3><p>Classes, salles, horaires et changements.</p><span class="pill">À connecter</span></article><article class="card"><h3>Messagerie</h3><p>Conversations privées entre les membres autorisés, avec actualisation en direct.</p><span class="pill">Connecté</span></article></div>`;
if(section==='content')panel=`<div class="admin-module-grid">${[['Coran','114 sourates, traductions, récitateurs et lecteur intégré'],['Douas','Catégories, arabe, translittération, traduction et audio'],['Six Kalimas','Textes, variantes, écoute et mémorisation'],['Quiz & exercices','Questions, niveaux, corrections et progression'],['Annuaire des mosquées','Régions, communes, coordonnées et fiches'],['Documents','Ressources, téléchargements et droits d’accès']].map(x=>`<article class="card"><h3>${x[0]}</h3><p>${x[1]}</p><span class="pill">À configurer</span></article>`).join('')}</div>`;
if(section==='settings')panel=`<div class="card"><h3>Apparence & langues</h3><div class="admin-setting"><div><b>Identité visuelle</b><p>Vert profond, blanc et doré — identité Madrassah Al Madina.</p></div><span class="pill">Thème actuel</span></div><div class="admin-setting"><div><b>Langues prévues</b><p>Français par défaut, arabe avec affichage RTL, anglais et autres langues.</p></div><span class="pill">À configurer</span></div><div class="admin-setting"><div><b>Notifications</b><p>Rappels, annonces, changements de cours et alertes aux parents.</p></div><span class="pill">À connecter</span></div><div class="notice">Les modifications de paramètres seront enregistrées après raccordement des réglages à la base de données.</div></div>`;
if(section==='maintenance')panel=`<div class="card"><h3>Mode maintenance</h3><p>Par défaut, seul le Super administrateur peut entrer lorsque le site est fermé. Tu peux autoriser d’autres profils pendant la maintenance.</p><div id="maintenance-admin-status" class="notice">Chargement de l’état du site…</div><form id="maintenance-admin-form"><label class="admin-maintenance-toggle"><input id="maintenance-enabled" type="checkbox"><span><b>Activer le mode maintenance</b><small>Les personnes non autorisées verront « Site en travaux ».</small></span></label><fieldset class="maintenance-role-picker"><legend>Qui peut accéder au site pendant la maintenance ?</legend><label><input type="checkbox" value="administration" data-maintenance-role> Administration</label><label><input type="checkbox" value="directeur" data-maintenance-role> Directeur</label><label><input type="checkbox" value="enseignant" data-maintenance-role> Enseignants</label><label><input type="checkbox" value="eleve" data-maintenance-role> Élèves</label><label><input type="checkbox" value="parent" data-maintenance-role> Parents</label><small>Le Super administrateur garde toujours l’accès et ne peut pas être retiré.</small></fieldset><label for="maintenance-message">Message affiché aux visiteurs</label><textarea id="maintenance-message" class="field" rows="3" maxlength="400">Notre site est temporairement en maintenance. Nous revenons très bientôt.</textarea><button class="primary" id="maintenance-save" type="submit">Enregistrer les réglages</button></form><p class="muted">Les autorisations sont enregistrées dans la base de données et vérifiées à chaque connexion.</p></div>`;
if(section==='security')panel=`<div class="card"><div class="admin-head"><div><h3>Analyse de sécurité du site</h3><p>Inspecte les fichiers web chargés et recherche quelques signatures de code potentiellement dangereuses.</p></div><span class="pill">Analyse locale</span></div><div class="notice">Cette vérification examine les fichiers HTML, JavaScript et CSS accessibles du site. Ce n’est pas un antivirus complet : elle ne peut pas analyser les appareils des visiteurs ni garantir l’absence de virus.</div><button class="primary" type="button" id="security-scan-button">🔎 Lancer l’analyse</button><div id="security-scan-status" class="notice" role="status" aria-live="polite">Aucune analyse lancée.</div><div id="security-scan-results" class="admin-assignment-list" aria-live="polite"></div><hr><h3>Protections du compte</h3><div class="admin-module-grid"><article class="card"><h3>Permissions</h3><p>Les accès aux fonctions sensibles doivent être vérifiés côté serveur.</p></article><article class="card"><h3>Comptes</h3><p>Utilise un mot de passe unique et vérifie régulièrement les comptes inconnus.</p></article></div></div>`;
page('admin','Super administrateur',`<div class="admin-title-row"><div><span class="admin-eyebrow">ESPACE PRIVILÉGIÉ</span><h2 class="section-title">Administration de Madrassah Al Madina</h2><p class="section-sub">Pilote la plateforme depuis un espace central.</p></div><div class="admin-title-actions"><button type="button" class="primary" data-admin-go="accounts">＋ Créer un compte</button><span class="admin-crown">✦ SUPER ADMIN</span></div></div><section class="admin-mode-switch card"><div><b>Tester les espaces</b><p>Ouvre un aperçu de chaque espace sans modifier ton compte Super Admin.</p></div><div class="admin-mode-buttons">${[["Élève","Élève"],["Parent","Parent"],["Enseignant","Enseignant"],["Administration","Administration"],["Directeur","Directeur"]].map(([previewRole,label])=>`<button type="button" class="action" data-admin-preview="${previewRole}">Mode ${label}</button>`).join("")}</div></section><div class="admin-layout"><aside class="admin-menu">${sections.map(s=>`<button class="${s[0]===active[0]?'selected':''}" data-admin-go="${s[0]}"><span>${s[2]}</span>${s[1]}</button>`).join('')}</aside><section class="admin-panel"><div class="admin-panel-heading"><div><span class="admin-eyebrow">CENTRE DE CONTRÔLE</span><h3>${active[1]}</h3></div><span class="pill">Madrassah Al Madina</span></div>${panel}</section></div>`);
content.querySelectorAll('[data-admin-go]').forEach(b=>b.addEventListener('click',()=>adminPage(b.dataset.adminGo)));
content.querySelectorAll('[data-admin-preview]').forEach(b=>b.addEventListener('click',()=>openAdminPreview(b.dataset.adminPreview)));
if(section==='overview')wireAdminOverview();
if(section==='classes')wireAdminClassManager();
if(section==='maintenance')wireAdminMaintenance();
if(section==='security')wireAdminSecurityScan();
if(section==='accounts')wireAdminAccounts();
if(section==='teachers')loadAdminClassAssignments('teachers');
if(section==='students'){loadAdminClassAssignments('students');wireAdminParentLinks();}
}

async function wireAdminMaintenance(){
 const db=window.madinaSupabase,form=content.querySelector('#maintenance-admin-form'),status=content.querySelector('#maintenance-admin-status');if(!form||!status)return;
 if(!db){status.textContent='Connexion à la base de données indisponible.';return;}
 const enabled=form.querySelector('#maintenance-enabled'),message=form.querySelector('#maintenance-message'),save=form.querySelector('#maintenance-save'),roleChecks=[...form.querySelectorAll('[data-maintenance-role]')];
 const {data,error}=await db.from('site_settings').select('maintenance_enabled,maintenance_message,maintenance_allowed_roles').eq('id',true).maybeSingle();
 if(error||!data){status.textContent='Impossible de lire le réglage. Vérifie les droits Supabase.';return;}
 enabled.checked=!!data.maintenance_enabled;message.value=data.maintenance_message||'';const allowed=Array.isArray(data.maintenance_allowed_roles)?data.maintenance_allowed_roles:['super_admin'];
 roleChecks.forEach(input=>input.checked=allowed.includes(input.value));status.textContent=enabled.checked?'Le site est actuellement en maintenance.':'Le site est actuellement ouvert.';
 form.addEventListener('submit',async event=>{event.preventDefault();save.disabled=true;save.textContent='Enregistrement…';status.textContent='Enregistrement du réglage…';
  const roles=['super_admin',...roleChecks.filter(input=>input.checked).map(input=>input.value)];
  const {error:updateError}=await db.from('site_settings').update({maintenance_enabled:enabled.checked,maintenance_message:message.value.trim()||'Notre site est temporairement en maintenance. Nous revenons très bientôt.',maintenance_allowed_roles:roles,updated_at:new Date().toISOString()}).eq('id',true);
  save.disabled=false;save.textContent='Enregistrer les réglages';
  if(updateError){status.textContent='Échec de l’enregistrement : '+updateError.message;return;}
  status.textContent=enabled.checked?'Maintenance activée. Accès autorisé : '+roles.join(', ')+'.':'Maintenance désactivée. Le site est de nouveau ouvert.';
 });
}

function openAdminPreview(role){
 window.madinaAdminPreviewActive=true;
 if(role==='Enseignant'){teacherPage('grades');return;}
 rolePage(role);
}
function addAdminPreviewBar(role){
 if(!window.madinaAdminPreviewActive)return;
 content.querySelector('.admin-preview-bar')?.remove();
 const bar=document.createElement('div');
 bar.className='admin-preview-bar notice';
 bar.innerHTML='<div><b>Mode aperçu : '+escapeTeacher(role)+'</b><p>Tu restes connecté en Super administrateur. Les données et autorisations serveur ne sont pas remplacées par celles d’un vrai compte '+escapeTeacher(role.toLowerCase())+'.</p></div><button type="button" class="primary" data-return-admin>↩ Revenir à l’administration</button>';
 bar.querySelector('[data-return-admin]').addEventListener('click',()=>{window.madinaAdminPreviewActive=false;adminPage();});
 content.prepend(bar);
}
window.madinaAddAdminPreviewBar=()=>addAdminPreviewBar('Espace sélectionné');
function rolePage(role='Élève'){
if(role==='Super administrateur'){if(window.madinaProfile?.role!=='super_admin'){page('spaces','Espaces de la madrassah','<div class="card"><h3>Accès réservé</h3><p>Tu ne disposes pas des autorisations Super administrateur.</p></div>');return;}adminPage();return;}
const data={
'Élève':'<h3>Mon espace élève</h3><p>Coran, Douas, six Kalimas, leçons, quiz, devoirs, emploi du temps, notes et présences.</p>',
'Parent':'<h3>Espace parents</h3><p>Suivi des enfants liés au compte : notes, devoirs, emploi du temps, absences, retards et communications.</p>',
'Enseignant':'<h3>Espace enseignant</h3><p>Classes, cours, devoirs, notes, présences et échanges avec les familles autorisées.</p>',
'Administration':'<h3>Espace administration</h3><p>Inscriptions, élèves, familles, documents, absences, retards et annonces selon les permissions.</p>',
'Directeur':'<h3>Espace directeur</h3><p>Vue d’ensemble de la madrassah, des équipes, des classes et du suivi scolaire.</p>'
};
const shortcuts={
'Élève':[['📖 Coran virtuel','quran'],['Douas & Kalimas','duas'],['Apprendre l’arabe · Classe 1','class1'],['Quiz & apprentissage','quizzes'],['Cours & devoirs','courses'],['Présences & suivi','attendance'],['Messagerie','messages']],
'Parent':[['Tableau de bord','dashboard'],['Suivi scolaire','attendance'],['Messagerie avec les professeurs','messages'],['Cours & devoirs','courses']],
'Administration':[['Tableau de bord','dashboard'],['Messagerie','messages'],['Suivi scolaire','attendance']],
'Directeur':[['Tableau de bord','dashboard'],['Espace enseignant · toutes les classes','__teacher'],['Notes','__teacher-grades'],['Leçons','__teacher-lessons'],['Sanctions','__teacher-sanctions'],['Présences & retards','__teacher-attendance'],['Assistant pédagogique IA','__teacher-assistant'],['Messagerie','messages']]
};
const links=shortcuts[role]||[];
page('spaces','Espaces de la madrassah',`<div class="card"><label for="role-select">Choisir un espace à prévisualiser</label><select id="role-select" class="field">${roles.filter(r=>r!=='Super administrateur').map(r=>'<option '+(r===role?'selected':'')+'>'+r+'</option>').join('')}</select><div class="role-preview-description">${data[role]||''}</div><h3>Accès rapides de cet espace</h3><div class="role-preview-links">${links.map(([label,key])=>'<button type="button" class="action" data-preview-page="'+key+'">'+label+'</button>').join('')}</div><p class="notice">Aperçu uniquement : ton compte conserve les droits Super administrateur. Pour vérifier les vraies restrictions Supabase d’un élève ou d’un parent, il faut ouvrir une session avec un compte de test de ce rôle.</p></div>`);
document.getElementById('role-select').onchange=e=>rolePage(e.target.value);
content.querySelectorAll('[data-preview-page]').forEach(button=>button.addEventListener('click',()=>{
 const key=button.dataset.previewPage;
 if(key==='__teacher'||key.startsWith('__teacher-')){const tab=key==='__teacher'?'grades':key.replace('__teacher-','');teacherPage(tab);return;}
 window.madinaShowPage?.(key);
 if(window.madinaAdminPreviewActive)addAdminPreviewBar(role);
}));
if(window.madinaAdminPreviewActive)addAdminPreviewBar(role);
}function quizPage(){
let p={};try{p=JSON.parse(localStorage.getItem('madinaQuizProgress')||'{}')}catch(e){}
page('quizzes','Quiz & apprentissage',`<h2 class="section-title">Quiz & apprentissage</h2><p class="section-sub">Révise et teste tes connaissances.</p><div class="grid">${quizData.map((q,i)=>'<article class="card"><h3>'+q.title+'</h3><p>'+q.questions.length+' questions · correction immédiate</p><p>Meilleur résultat : '+(p[i]?.best??'—')+'</p><button class="primary" data-quiz="'+i+'">Commencer</button></article>').join('')}</div><div class="card" id="quiz-stage" style="margin-top:18px"><h3>Mon parcours</h3><p>Choisis un quiz pour commencer.</p></div>`);
content.querySelectorAll('[data-quiz]').forEach(b=>b.onclick=()=>startQuiz(Number(b.dataset.quiz)));
}
function startQuiz(i){currentQuiz=i;index=0;score=0;answered=false;renderQuestion();}
function renderQuestion(){
const item=quizData[currentQuiz].questions[index],stage=document.getElementById('quiz-stage');
stage.innerHTML='<div class="quiz-head"><span class="pill">'+quizData[currentQuiz].title+'</span><span>Question '+(index+1)+' / '+quizData[currentQuiz].questions.length+'</span></div><h3>'+item[0]+'</h3><div class="quiz-options">'+item[1].map((a,i)=>'<button class="action quiz-option" data-answer="'+i+'">'+a+'</button>').join('')+'</div><div id="quiz-feedback" class="quiz-feedback"></div><button id="quiz-next" class="primary" disabled>'+(index===quizData[currentQuiz].questions.length-1?'Voir mon résultat':'Question suivante')+'</button>';
stage.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const ok=Number(b.dataset.answer)===item[2];if(ok)score++;stage.querySelectorAll('[data-answer]').forEach(x=>{x.disabled=true;if(Number(x.dataset.answer)===item[2])x.classList.add('correct');else if(x===b)x.classList.add('wrong');});document.getElementById('quiz-feedback').textContent=(ok?'Bonne réponse ! ':'Pas tout à fait. ')+item[3];document.getElementById('quiz-next').disabled=false;});
document.getElementById('quiz-next').onclick=()=>{if(index<quizData[currentQuiz].questions.length-1){index++;answered=false;renderQuestion();}else{const p=JSON.parse(localStorage.getItem('madinaQuizProgress')||'{}');p[currentQuiz]={best:Math.max(p[currentQuiz]?.best||0,score),last:score};localStorage.setItem('madinaQuizProgress',JSON.stringify(p));stage.innerHTML='<h3>Quiz terminé !</h3><div class="stat">'+score+' / '+quizData[currentQuiz].questions.length+'</div><button class="primary" id="again">Recommencer</button>';document.getElementById('again').onclick=()=>startQuiz(currentQuiz);}};
}
async function accountPage(){
 const profile=window.madinaProfile||{},db=window.madinaSupabase;
 if(profile.role!=='super_admin'){
  page('account','Mon compte',`<section class="card"><h3>Mon adresse e-mail</h3><p class="section-sub">Une adresse vérifiée permet de récupérer ton mot de passe si tu l’oublies.</p><label for="account-contact-email">Adresse e-mail enregistrée</label><input class="field" id="account-contact-email" type="email" value="${escapeTeacher(profile.contact_email||'')}" readonly><p class="notice">Si l’administration vient d’ajouter ton adresse, appuie sur le bouton pour recevoir un e-mail de vérification. Elle ne sera utilisable pour récupérer ton mot de passe qu’après confirmation.</p><button class="primary" id="account-verify-email" type="button" ${profile.contact_email?'':'disabled'}>Envoyer le lien de vérification</button><p id="account-email-status" class="teacher-status" role="status"></p></section>`);
  const verify=document.getElementById('account-verify-email'),status=document.getElementById('account-email-status');
  verify?.addEventListener('click',async()=>{
   verify.disabled=true;status.textContent='Envoi de la demande de vérification…';
   try{
    const {data:{user},error:userError}=await db.auth.getUser();if(userError||!user)throw userError||new Error('Session introuvable.');
    const email=String(profile.contact_email||'').trim().toLowerCase();if(!email)throw new Error('Aucune adresse e-mail enregistrée. Contacte l’administration.');
    if(user.email?.toLowerCase()===email&&user.email_confirmed_at){status.textContent='Cette adresse est déjà vérifiée.';return;}
    const {error}=await db.auth.updateUser({email});if(error)throw error;
    status.textContent='Demande envoyée. Ouvre ta boîte mail et clique sur le lien de confirmation pour associer cette adresse à ton compte.';
   }catch(error){status.textContent='Impossible de lancer la vérification : '+(error?.message||String(error));}
   finally{verify.disabled=false;}
  });
  return;
 }
 page('account','Mon compte',`<div class="card"><div class="admin-head"><div><h3>${escapeTeacher(profile.full_name||profile.username||'Administrateur')}</h3><p>Compte Super administrateur · Vue de l’organisation des classes</p></div><span class="pill">Mon compte</span></div><div class="admin-module-grid"><article class="card"><h3>Élèves et classes</h3><p>Consulte les élèves affectés à chaque classe et ajoute ou retire leurs affectations.</p><button class="primary" id="account-manage-students">Gérer les élèves</button></article><article class="card"><h3>Enseignants</h3><p>Vérifie quels professeurs sont responsables de chaque classe.</p><button class="primary" id="account-manage-teachers">Gérer les professeurs</button></article></div><section class="card"><h3>Qui est dans chaque classe ?</h3><label for="account-class-select">Choisir une classe</label><select class="field" id="account-class-select"><option value="">Chargement des classes…</option></select><div id="account-class-roster" class="admin-assignment-list"><p class="muted">Chargement des élèves et des professeurs…</p></div></section></div>`);
 document.getElementById('account-manage-students')?.addEventListener('click',()=>adminPage('students'));
 document.getElementById('account-manage-teachers')?.addEventListener('click',()=>adminPage('teachers'));
 const select=document.getElementById('account-class-select'),box=document.getElementById('account-class-roster');
 if(!db){box.textContent='Base de données indisponible.';return;}
 const [classesResult,membersResult]=await Promise.all([db.from('classes').select('id,name,sort_order').order('sort_order'),db.from('class_memberships').select('id,class_id,membership_role,profiles(full_name,username)').order('membership_role')]);
 if(classesResult.error||membersResult.error){box.textContent='Impossible de charger les listes. Vérifie les droits de la base de données.';return;}
 const classes=classesResult.data||[],members=membersResult.data||[];
 select.innerHTML=classes.map(c=>'<option value="'+escapeTeacher(c.id)+'">'+escapeTeacher(c.name)+'</option>').join('');
 const renderRoster=()=>{const chosen=select.value,rows=members.filter(m=>m.class_id===chosen),students=rows.filter(m=>['student','eleve'].includes(m.membership_role)),teachers=rows.filter(m=>['teacher','enseignant','professeur'].includes(m.membership_role)),name=m=>escapeTeacher(m.profiles?.full_name||m.profiles?.username||'Compte sans nom');
 box.innerHTML='<div class="admin-setting"><div><b>Professeurs ('+teachers.length+')</b><p>'+(teachers.length?teachers.map(name).join(' · '):'Aucun professeur affecté pour le moment.')+'</p></div></div><div class="admin-setting"><div><b>Élèves ('+students.length+')</b><p>'+(students.length?students.map(name).join(' · '):'Aucun élève affecté pour le moment.')+'</p></div></div>';};
 select.addEventListener('change',renderRoster);if(classes.length)renderRoster();else box.textContent='Aucune classe enregistrée.';
}
// Navigation déléguée : fonctionne aussi lorsque le texte ou l’icône du bouton est cliqué.
document.addEventListener('click',event=>{
 const button=event.target.closest('#navigation [data-school-page]');
 if(!button||button.disabled||button.hidden)return;
 event.preventDefault();
 const action=button.dataset.schoolPage;
 try{
  if(action==='admin'){if(String(window.madinaProfile?.role||'').toLowerCase()==='directeur')rolePage('Directeur');else adminPage();}
  else if(action==='account')accountPage().catch(error=>{console.error('[Madrassah] Ouverture de Mon compte impossible:',error);page('account','Mon compte','<div class="card notice">Impossible d’ouvrir Mon compte. Réessaie après actualisation.</div>');});
  else if(action==='spaces')rolePage('Super administrateur');
  else if(action==='quizzes')quizPage();
 }catch(error){
  console.error('[Madrassah] Navigation école impossible:',action,error);
  page(action,'Erreur','<div class="card notice">Une erreur empêche cette rubrique de s’ouvrir. Consulte la console ou contacte le Super administrateur.</div>');
 }
});



async function wireAdminParentLinks(){
 const box=document.getElementById('admin-parent-links'),db=window.madinaSupabase;if(!box||!db)return;
 const [parents,students,links]=await Promise.all([
  db.from('profiles').select('id,full_name,username').eq('role','parent').order('full_name'),
  db.from('profiles').select('id,full_name,username').eq('role','eleve').order('full_name'),
  db.from('parent_children').select('parent_id,child_id,profiles!parent_children_parent_id_fkey(full_name,username),child:profiles!parent_children_child_id_fkey(full_name,username)')
 ]);
 if(parents.error||students.error||links.error){box.textContent='Impossible de charger les liens parent-enfant : '+(parents.error?.message||students.error?.message||links.error?.message);return;}
 const label=p=>escapeTeacher(p.full_name||p.username||'Compte');
 box.innerHTML='<form id="admin-parent-link-form" class="teacher-form-grid"><label>Parent<select class="field" name="parent_id" required>'+ (parents.data||[]).map(p=>'<option value="'+escapeTeacher(p.id)+'">'+label(p)+'</option>').join('')+'</select></label><label>Enfant<select class="field" name="child_id" required>'+ (students.data||[]).map(p=>'<option value="'+escapeTeacher(p.id)+'">'+label(p)+'</option>').join('')+'</select></label><div class="teacher-full"><button class="primary" type="submit" '+(!(parents.data||[]).length||!(students.data||[]).length?'disabled':'')+'>Lier le parent et l’enfant</button><span id="admin-parent-link-status" class="teacher-status"></span></div></form><div class="admin-assignment-list"><h4>Liens existants</h4>'+((links.data||[]).length?links.data.map(x=>'<div class="admin-setting"><div><b>'+label(x.profiles||{})+'</b><p>Enfant : '+label(x.child||{})+'</p></div><button class="action" type="button" data-remove-parent-link="'+escapeTeacher(x.parent_id)+'" data-child="'+escapeTeacher(x.child_id)+'">Retirer</button></div>').join(''):'<p class="muted">Aucun lien parent-enfant.</p>')+'</div>';
 box.querySelector('#admin-parent-link-form')?.addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(e.currentTarget),status=box.querySelector('#admin-parent-link-status');const {error}=await db.from('parent_children').insert({parent_id:fd.get('parent_id'),child_id:fd.get('child_id')});if(error){status.textContent=error.code==='23505'?'Ce lien existe déjà.':'Erreur : '+error.message;return;}status.textContent='Lien enregistré.';wireAdminParentLinks();});
 box.querySelectorAll('[data-remove-parent-link]').forEach(b=>b.addEventListener('click',async()=>{if(!confirm('Retirer ce lien familial ?'))return;const {error}=await db.from('parent_children').delete().eq('parent_id',b.dataset.removeParentLink).eq('child_id',b.dataset.child);if(error){alert('Erreur : '+error.message);return;}wireAdminParentLinks();}));
}

const adminRoleOptions=[['eleve','Élève'],['parent','Parent'],['enseignant','Enseignant'],['administration','Administration'],['directeur','Directeur']];
async function wireAdminSecurityScan(){
 const button=content.querySelector('#security-scan-button'),status=content.querySelector('#security-scan-status'),results=content.querySelector('#security-scan-results');
 if(!button||!status||!results)return;
 button.addEventListener('click',async()=>{
  button.disabled=true;button.textContent='Analyse en cours…';status.textContent='Inspection des fichiers du site…';results.innerHTML='';
  const findings=[],checked=[];let failed=0;
  const add=(level,title,detail)=>findings.push({level,title,detail});
  if(location.protocol!=='https:')add('warning','Connexion non sécurisée','Le site n’est pas ouvert en HTTPS.');
  const htmlResponse=await fetch(location.pathname+'?security_scan='+Date.now(),{cache:'no-store'});
  if(!htmlResponse.ok){failed++;add('warning','Page principale inaccessible','Impossible de récupérer le HTML pour inspection.');}
  else{
   const html=await htmlResponse.text();checked.push('index.html');
   if(/<iframe\b/i.test(html))add('warning','Iframe détectée','Une iframe est présente dans le HTML. Vérifie qu’elle est voulue.');
   const doc=new DOMParser().parseFromString(html,'text/html');
   const assets=[...doc.querySelectorAll('script[src],link[rel="stylesheet"][href]')].map(el=>el.getAttribute(el.tagName==='SCRIPT'?'src':'href')).filter(Boolean);
   const external=[...new Set(assets.map(src=>new URL(src,location.href)).filter(url=>url.origin!==location.origin).map(url=>url.origin))];
   external.forEach(origin=>{if(!['https://cdn.jsdelivr.net'].includes(origin))add('warning','Ressource externe à vérifier',origin);});
   for(const asset of assets){
    const url=new URL(asset,location.href);if(url.origin!==location.origin)continue;
    try{
     const response=await fetch(url.href,{cache:'no-store'});if(!response.ok){failed++;add('warning','Fichier non inspecté',url.pathname+' (HTTP '+response.status+')');continue;}
     const source=await response.text();checked.push(url.pathname);
     const signatures=[
      [/\beval\s*\(/i,'Appel à eval()','Peut exécuter du code dynamique.'],
      [/\bnew\s+Function\s*\(/i,'Constructeur Function()','Peut exécuter du code dynamique.'],
      [/document\s*\.\s*write\s*\(/i,'document.write()','Peut injecter du contenu dans la page.'],
      [/<iframe\b/i,'Balise iframe','Vérifie que cette intégration est attendue.']
     ];
     for(const [pattern,title,detail] of signatures)if(pattern.test(source))add('warning',title,url.pathname+' — '+detail);
    }catch(error){failed++;add('warning','Fichier non inspecté',url.pathname+' — '+String(error.message||error));}
   }
  }
  const unique=[...new Map(findings.map(f=>[f.title+'|'+f.detail,f])).values()];
  if(!unique.length)add('ok','Aucune signature suspecte détectée','Aucun des motifs simples recherchés n’a été trouvé dans les fichiers inspectés.');
  results.innerHTML='<div class="admin-setting"><div><b>'+checked.length+' fichier(s) inspecté(s)</b><p>'+failed+' échec(s) de lecture</p></div><span class="pill">'+(unique.some(x=>x.level==='warning')?'À vérifier':'Terminé')+'</span></div>'+unique.map(f=>'<div class="admin-setting"><div><b>'+ (f.level==='ok'?'✓ ':'⚠ ')+escapeTeacher(f.title)+'</b><p>'+escapeTeacher(f.detail)+'</p></div></div>').join('');
  status.textContent=unique.some(f=>f.level==='warning')?'Analyse terminée : certains éléments demandent une vérification manuelle.':'Analyse terminée : aucun signal suspect simple détecté.';
  button.disabled=false;button.textContent='↻ Relancer l’analyse';
 });
}
async function wireAdminOverview(){
 const db=window.madinaSupabase;if(!db)return;
 const [classes,profiles]=await Promise.all([db.from('classes').select('id'),db.from('profiles').select('id')]);
 const c=document.getElementById('admin-stat-classes'),p=document.getElementById('admin-stat-profiles');
 if(c)c.textContent=classes.error?'—':String(classes.data?.length||0);
 if(p)p.textContent=profiles.error?'—':String(profiles.data?.length||0);
}
async function wireAdminAccounts(){
 const form=content.querySelector('#admin-invite-form'),list=content.querySelector('#admin-accounts-list'),status=content.querySelector('#admin-invite-status'),db=window.madinaSupabase;
 if(!form||!list||!db)return;
 const roleField=form.querySelector('#admin-account-role'),emailWrap=form.querySelector('#admin-account-email-wrap'),emailInput=form.querySelector('[name="email"]'),passwordWrap=form.querySelector('#admin-account-password-wrap'),passwordInput=form.querySelector('[name="password"]'),submitButton=form.querySelector('button[type="submit"]');
 function syncAccountMode(){
  const noEmail=['eleve','parent'].includes(roleField.value);
  emailWrap.hidden=noEmail;emailInput.required=!noEmail;
  passwordWrap.hidden=false;passwordInput.required=true;
  const passwordLabel=passwordWrap.firstChild;
  if(passwordLabel&&passwordLabel.nodeType===Node.TEXT_NODE)passwordLabel.textContent=noEmail?'Mot de passe provisoire':'Mot de passe initial';
  submitButton.textContent='Créer le compte directement';
  status.textContent=noEmail?'Élève / Parent : identifiant et mot de passe, sans e-mail.':'Personnel : e-mail + identifiant + mot de passe. Le compte sera créé directement, sans invitation.';
 }
 roleField.addEventListener('change',syncAccountMode);syncAccountMode();
 async function render(){
  list.innerHTML='<p class="muted">Chargement…</p>';
  const {data,error}=await db.from('profiles').select('id,full_name,username,role,contact_email').order('full_name');
  if(error){list.textContent='Impossible de charger les comptes : '+error.message;return;}
  if(!data?.length){list.textContent='Aucun compte.';return;}
  list.innerHTML=data.map(p=>'<div class="admin-account-row"><div><b>'+escapeTeacher(p.full_name||p.username||'Compte')+'</b><small>'+escapeTeacher(p.username||'Identifiant')+' · '+escapeTeacher(p.contact_email||'Aucune adresse e-mail')+'</small><label>Adresse e-mail à associer<input class="field" type="email" data-account-email="'+escapeTeacher(p.id)+'" value="'+escapeTeacher(p.contact_email||'')+'" placeholder="nom@exemple.fr"></label><button class="action" data-save-account-email="'+escapeTeacher(p.id)+'" '+(p.id===window.madinaUserId?'disabled':'')+'>Enregistrer l’adresse</button><small>Le membre devra confirmer cette adresse depuis « Mon compte ».</small></div><select class="field" data-account-role="'+escapeTeacher(p.id)+'" '+(p.role==='super_admin'?'disabled':'')+'>'+(p.role==='super_admin'?'<option value="super_admin" selected>Super administrateur</option>':adminRoleOptions.map(([v,l])=>'<option value="'+v+'" '+(p.role===v?'selected':'')+'>'+l+'</option>').join(''))+'</select><button class="action" data-save-account-role="'+escapeTeacher(p.id)+'" '+(p.role==='super_admin'?'disabled':'')+'>Enregistrer le rôle</button></div>').join('');
  list.querySelectorAll('[data-save-account-email]').forEach(button=>button.addEventListener('click',async()=>{
   const userId=button.dataset.saveAccountEmail,email=list.querySelector('[data-account-email="'+userId+'"]').value.trim();
   if(!email){status.textContent='Saisis une adresse e-mail valide.';return;}
   button.disabled=true;const {data:result,error:invokeError}=await db.functions.invoke('admin-invite-user',{body:{action:'set_contact_email',user_id:userId,email}});
   button.disabled=false;if(invokeError||result?.error){status.textContent='Erreur : '+(result?.error||invokeError.message);return;}
   status.textContent=result.message||'Adresse enregistrée.';await render();
  }));
  list.querySelectorAll('[data-save-account-role]').forEach(button=>button.addEventListener('click',async()=>{
   const userId=button.dataset.saveAccountRole,role=list.querySelector('[data-account-role="'+userId+'"]').value;
   button.disabled=true;const {data:result,error:invokeError}=await db.functions.invoke('admin-invite-user',{body:{action:'set_role',user_id:userId,role}});
   button.disabled=false;if(invokeError||result?.error){status.textContent='Erreur : '+(result?.error||invokeError.message);return;}
   status.textContent='Rôle mis à jour.';await render();
  }));
 }
 if(!window.madinaAdminCreateClickBound){
  window.madinaAdminCreateClickBound=true;
  document.addEventListener('click',async event=>{
   const button=event.target.closest('#admin-invite-form button[type="submit"]');
   if(!button)return;
   window.__madinaAdminCreateClickSeen=true;
   event.preventDefault();
   const currentForm=button.closest('form');
   if(!currentForm||!currentForm.reportValidity())return;
   const currentRole=currentForm.querySelector('#admin-account-role');
   const currentPassword=currentForm.querySelector('[name="password"]');
   const currentStatus=currentForm.querySelector('#admin-invite-status');
   const currentDb=window.madinaSupabase;
   if(currentPassword.value.length<8){currentStatus.textContent='Le mot de passe doit contenir au moins 8 caractères.';return;}
   button.disabled=true;button.textContent='Création…';
   const noEmail=['eleve','parent'].includes(currentRole.value);
   currentStatus.textContent=noEmail?'Création du compte sans e-mail…':'Création directe du compte avec e-mail…';
   const fd=new FormData(currentForm),body={full_name:fd.get('full_name'),email:fd.get('email'),username:fd.get('username'),role:fd.get('role'),password:fd.get('password')};
   try{
    const {data,error}=await currentDb.functions.invoke('admin-invite-user',{body});
    if(error||data?.error){currentStatus.textContent='Création impossible : '+(data?.error||error.message);return;}
    const successMessage=data.message||'Compte créé.';
    currentForm.reset();
    const resetRole=currentForm.querySelector('#admin-account-role');
    resetRole.dispatchEvent(new Event('change',{bubbles:true}));
    await wireAdminAccounts();
    const finalStatus=currentForm.querySelector('#admin-invite-status');
    if(finalStatus)finalStatus.textContent=successMessage;
   }catch(error){
    currentStatus.textContent='Création impossible : '+String(error?.message||error);
    console.error('[Madrassah] Création de compte impossible:',error);
   }finally{
    button.disabled=false;
   }
  },true);
 }
 form.dataset.submitHandlerBound='1';
 await render();
}

async function wireMessaging(){
 const root=document.getElementById('madina-messaging');if(!root||root.dataset.ready==='1')return;root.dataset.ready='1';
 const db=window.madinaSupabase,profile=window.madinaProfile;
 if(!db||!profile){root.textContent='Connecte-toi pour utiliser la messagerie.';return;}
 const contacts=root.querySelector('#message-recipient'),conversationList=root.querySelector('#message-conversation-list'),thread=root.querySelector('#message-thread'),form=root.querySelector('#message-send-form'),input=root.querySelector('#message-body'),status=root.querySelector('#message-status'),newForm=root.querySelector('#message-new-form');
 let activeConversation=null,channel=null;
 const clean=v=>escapeTeacher(v);
 async function loadContacts(){
  const {data,error}=await db.from('profiles').select('id,full_name,username,role').neq('id',profile.id).order('full_name');
  if(error){contacts.innerHTML='<option value="">Contacts indisponibles</option>';status.textContent='Impossible de charger les contacts autorisés : '+error.message;return;}
  const role=String(profile.role||'').toLowerCase();
  const studentRoles=['eleve','élève','student'];
  const parentRoles=['parent','parents','tuteur'];
  const staffRoles=['enseignant','teacher','professeur','administration','directeur','super_admin'];
  const allowedRoles=studentRoles.includes(role)||parentRoles.includes(role)?staffRoles:null;
  const allowed=(data||[]).filter(p=>!allowedRoles||allowedRoles.includes(String(p.role||'').toLowerCase()));
  contacts.innerHTML='<option value="">Choisir un destinataire…</option>'+allowed.map(p=>'<option value="'+clean(p.id)+'">'+clean(p.full_name||p.username||'Compte')+' · '+clean(p.role)+'</option>').join('');
  if(!allowed.length)status.textContent='Aucun contact autorisé disponible pour le moment. Demande à l’administration de vérifier les comptes des professeurs.';
 }
 async function loadConversations(){
  const {data,error}=await db.from('conversation_members').select('conversation_id,conversations(id,title,created_at,created_by)').eq('user_id',profile.id).order('joined_at',{ascending:false});
  if(error){conversationList.textContent='Impossible de charger les conversations : '+error.message;return;}
  const rows=(data||[]).map(x=>x.conversations).filter(Boolean);
  conversationList.innerHTML=rows.length?rows.map(c=>'<button type="button" class="message-conversation '+(c.id===activeConversation?'selected':'')+'" data-open-conversation="'+clean(c.id)+'"><b>'+clean(c.title||'Conversation privée')+'</b><small>'+new Date(c.created_at).toLocaleDateString('fr-FR')+'</small></button>').join(''):'<p class="muted">Aucune conversation pour le moment.</p>';
  conversationList.querySelectorAll('[data-open-conversation]').forEach(b=>b.addEventListener('click',()=>openConversation(b.dataset.openConversation)));
 }
 async function loadThread(id){
  const {data,error}=await db.from('messages').select('id,body,sender_id,created_at,profiles(full_name,username)').eq('conversation_id',id).order('created_at',{ascending:true});
  if(error){thread.textContent='Impossible de charger les messages : '+error.message;return;}
  thread.innerHTML='';
  (data||[]).forEach(m=>{const article=document.createElement('article');article.className='message-bubble '+(m.sender_id===profile.id?'mine':'theirs');const who=document.createElement('b');who.textContent=m.sender_id===profile.id?'Moi':(m.profiles?.full_name||m.profiles?.username||'Membre');const body=document.createElement('p');body.textContent=m.body;const date=document.createElement('small');date.textContent=new Date(m.created_at).toLocaleString('fr-FR');article.append(who,body,date);thread.appendChild(article);});
  if(!data?.length)thread.innerHTML='<p class="muted">Écris le premier message de cette conversation.</p>';
  await db.from('conversation_members').update({last_read_at:new Date().toISOString()}).eq('conversation_id',id).eq('user_id',profile.id);
  thread.scrollTop=thread.scrollHeight;
 }
 async function openConversation(id){
  activeConversation=id;await loadConversations();form.hidden=false;form.dataset.conversationId=id;status.textContent='Conversation ouverte.';
  if(channel){await db.removeChannel(channel);channel=null;}
  await loadThread(id);
  channel=db.channel('madina-messages-'+id).on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',filter:'conversation_id=eq.'+id},()=>loadThread(id)).subscribe();
 }
 newForm.addEventListener('submit',async e=>{
  e.preventDefault();const recipient=contacts.value;if(!recipient){status.textContent='Choisis un destinataire.';return;}
  const option=contacts.selectedOptions[0],title=option.textContent.split(' · ')[0];
  const {data:conv,error}=await db.from('conversations').insert({created_by:profile.id,title,kind:'direct'}).select('id').single();
  if(error||!conv){status.textContent='Impossible de créer la conversation : '+(error?.message||'erreur inconnue');return;}
  const {error:membersError}=await db.from('conversation_members').insert([{conversation_id:conv.id,user_id:profile.id},{conversation_id:conv.id,user_id:recipient}]);
  if(membersError){status.textContent='Destinataire non autorisé : '+membersError.message;await db.from('conversations').delete().eq('id',conv.id);return;}
  await openConversation(conv.id);input.focus();
 });
 form.addEventListener('submit',async e=>{
  e.preventDefault();const body=input.value.trim(),id=form.dataset.conversationId;if(!body||!id)return;
  const button=form.querySelector('button');button.disabled=true;
  const {error}=await db.from('messages').insert({conversation_id:id,sender_id:profile.id,body});
  button.disabled=false;if(error){status.textContent='Message non envoyé : '+error.message;return;}
  input.value='';status.textContent='Message envoyé.';await loadThread(id);await loadConversations();
 });
 root.querySelector('#message-refresh').addEventListener('click',async()=>{await loadConversations();if(activeConversation)await loadThread(activeConversation);});
 await loadContacts();await loadConversations();
}
window.madinaWireMessaging=wireMessaging;

async function wireAdminClassManager(){
 const grid=document.getElementById('admin-class-grid'),roster=document.getElementById('admin-class-roster'),db=window.madinaSupabase;
 if(!grid||!roster)return;
 if(!db){grid.innerHTML='<div class="notice">La base de données n’est pas disponible.</div>';return;}
 const [classesResult,profilesResult,membersResult]=await Promise.all([
  db.from('classes').select('id,name,sort_order').order('sort_order'),
  db.from('profiles').select('id,full_name,first_name,last_name,username').in('role',['eleve','élève','student']).order('full_name'),
  db.from('class_memberships').select('id,class_id,profile_id,membership_role,profiles(full_name,first_name,last_name,username)').eq('membership_role','student')
 ]);
 if(classesResult.error||profilesResult.error||membersResult.error){
  grid.innerHTML='<div class="notice">Impossible de charger les classes ou les comptes élèves : '+escapeTeacher(classesResult.error?.message||profilesResult.error?.message||membersResult.error?.message)+'</div>';return;
 }
 const classRows=classesResult.data||[],profiles=profilesResult.data||[],members=membersResult.data||[];
 if(!classRows.length){grid.innerHTML='<div class="notice">Aucune classe n’est enregistrée dans la base.</div>';return;}
 grid.innerHTML=classRows.map((cl,i)=>'<button type="button" class="admin-class" data-manage-class="'+escapeTeacher(cl.id)+'"><span>'+String(i+1).padStart(2,'0')+'</span><b>'+escapeTeacher(cl.name)+'</b><small>'+(i===9?'Parcours de mémorisation':'Voir et ajouter les élèves')+'</small></button>').join('');
 const nameOf=p=>p.full_name||[p.first_name,p.last_name].filter(Boolean).join(' ')||p.username||'Élève';
 function renderClass(classId){
  const cl=classRows.find(x=>x.id===classId);if(!cl)return;
  grid.querySelectorAll('[data-manage-class]').forEach(btn=>btn.classList.toggle('selected',btn.dataset.manageClass===classId));
  const assigned=members.filter(m=>m.class_id===classId&&m.membership_role==='student');
  const assignedIds=new Set(assigned.map(m=>m.profile_id));
  const available=profiles.filter(p=>!assignedIds.has(p.id));
  roster.innerHTML='<div class="admin-panel-heading"><div><span class="admin-eyebrow">GESTION DES ÉLÈVES</span><h3>'+escapeTeacher(cl.name)+'</h3></div><span class="pill">'+assigned.length+' élève(s)</span></div>'+
   '<form id="admin-class-add-student" class="teacher-form-grid"><label>Ajouter un élève<select class="field" name="profile_id" required '+(!available.length?'disabled':'')+'><option value="">'+(available.length?'Choisir un élève…':'Aucun autre compte élève disponible')+'</option>'+available.map(p=>'<option value="'+escapeTeacher(p.id)+'">'+escapeTeacher(nameOf(p))+'</option>').join('')+'</select></label><div class="teacher-full"><button class="primary" type="submit" '+(!available.length?'disabled':'')+'>Ajouter à '+escapeTeacher(cl.name)+'</button><span id="admin-class-add-status" class="teacher-status" role="status">'+(!profiles.length?'Aucun compte élève créé. Crée d’abord un compte dans « Comptes & accès ».':'')+'</span></div></form>'+
   '<h4>Élèves de cette classe</h4><div class="admin-assignment-list">'+(assigned.length?assigned.map(m=>'<div class="admin-setting"><div><b>'+escapeTeacher(m.profiles?.full_name||[m.profiles?.first_name,m.profiles?.last_name].filter(Boolean).join(' ')||m.profiles?.username||'Élève')+'</b><p>'+escapeTeacher(cl.name)+'</p></div><button class="action" type="button" data-remove-class-student="'+escapeTeacher(m.id)+'">Retirer</button></div>').join(''):'<p class="muted">Aucun élève dans cette classe pour le moment.</p>')+'</div>';
  const form=roster.querySelector('#admin-class-add-student');
  form?.addEventListener('submit',async e=>{
   e.preventDefault();const button=form.querySelector('button'),status=roster.querySelector('#admin-class-add-status'),profileId=new FormData(form).get('profile_id');
   if(!profileId)return;button.disabled=true;status.textContent='Ajout en cours…';
   const {data,error}=await db.from('class_memberships').insert({profile_id:profileId,class_id:classId,membership_role:'student'}).select('id,class_id,profile_id,membership_role,profiles(full_name,first_name,last_name,username)').single();
   button.disabled=false;
   if(error){status.textContent=error.code==='23505'?'Cet élève est déjà dans cette classe.':'Impossible d’ajouter l’élève : '+error.message;return;}
   members.push(data);renderClass(classId);
  });
  roster.querySelectorAll('[data-remove-class-student]').forEach(button=>button.addEventListener('click',async()=>{
   if(!confirm('Retirer cet élève de '+cl.name+' ?'))return;
   button.disabled=true;const {error}=await db.from('class_memberships').delete().eq('id',button.dataset.removeClassStudent);
   if(error){button.disabled=false;alert('Impossible de retirer cet élève : '+error.message);return;}
   const index=members.findIndex(m=>m.id===button.dataset.removeClassStudent);if(index>=0)members.splice(index,1);renderClass(classId);
  }));
 }
 grid.querySelectorAll('[data-manage-class]').forEach(button=>button.addEventListener('click',()=>renderClass(button.dataset.manageClass)));
}
async function loadAdminClassAssignments(type){
 const box=document.getElementById(type==='teachers'?'admin-teacher-assignments':'admin-student-assignments');if(!box)return;
 const db=window.madinaSupabase;if(!db){box.innerHTML='<div class="notice">La base de données n’est pas disponible.</div>';return;}
 const isTeacher=type==='teachers',role=isTeacher?'enseignant':'eleve',membershipRole=isTeacher?'teacher':'student',label=isTeacher?'enseignant':'élève';
 const [profilesResult,classesResult,membersResult]=await Promise.all([
  db.from('profiles').select('id,full_name,username,first_name,last_name').eq('role',role).order('full_name'),
  db.from('classes').select('id,name,sort_order').order('sort_order'),
  db.from('class_memberships').select('id,class_id,profile_id,classes(name),profiles(full_name,username)').eq('membership_role',membershipRole)
 ]);
 if(profilesResult.error||classesResult.error||membersResult.error){box.innerHTML='<div class="notice">Impossible de charger les affectations. Vérifie les autorisations de la base.</div>';return;}
 const profiles=profilesResult.data||[],classes=classesResult.data||[],members=membersResult.data||[];
 const nameOf=p=>p.full_name||[p.first_name,p.last_name].filter(Boolean).join(' ')||p.username||label;
 box.innerHTML='<form id="admin-assignment-form" class="teacher-form-grid"><label>Compte '+label+'<select class="field" name="profile_id" required>'+profiles.map(p=>'<option value="'+escapeTeacher(p.id)+'">'+escapeTeacher(nameOf(p))+' · '+escapeTeacher(p.username||'')+'</option>').join('')+'</select></label><label>Classe<select class="field" name="class_id" required>'+classes.map(cl=>'<option value="'+escapeTeacher(cl.id)+'">'+escapeTeacher(cl.name)+'</option>').join('')+'</select></label><div class="teacher-full"><button class="primary" type="submit" '+(!profiles.length||!classes.length?'disabled':'')+'>Affecter à la classe</button><span id="admin-assignment-status" class="teacher-status" role="status">'+(!profiles.length?'Aucun compte '+label+' enregistré pour le moment.':'')+'</span></div></form><div class="admin-assignment-list"><h4>Affectations actuelles</h4>'+(members.length?members.map(m=>'<div class="admin-setting"><div><b>'+escapeTeacher(m.profiles?.full_name||m.profiles?.username||label)+'</b><p>'+escapeTeacher(m.classes?.name||'Classe')+'</p></div><button class="action" type="button" data-remove-membership="'+escapeTeacher(m.id)+'">Retirer</button></div>').join(''):'<p class="muted">Aucune affectation enregistrée.</p>')+'</div>';
 const form=box.querySelector('#admin-assignment-form');
 form?.addEventListener('submit',async e=>{
  e.preventDefault();const button=form.querySelector('button'),status=box.querySelector('#admin-assignment-status');button.disabled=true;status.textContent='Enregistrement…';
  const fd=new FormData(form),result=await db.from('class_memberships').insert({profile_id:fd.get('profile_id'),class_id:fd.get('class_id'),membership_role:membershipRole});
  if(result.error){status.textContent=result.error.code==='23505'?'Cette affectation existe déjà.':'Erreur : '+result.error.message;button.disabled=false;return;}
  loadAdminClassAssignments(type);
 });
 box.querySelectorAll('[data-remove-membership]').forEach(button=>button.addEventListener('click',async()=>{
  if(!confirm('Retirer cette affectation ?'))return;
  button.disabled=true;const result=await db.from('class_memberships').delete().eq('id',button.dataset.removeMembership);
  if(result.error){button.disabled=false;alert('Impossible de retirer cette affectation : '+result.error.message);return;}
  loadAdminClassAssignments(type);
 }));
}
function escapeTeacher(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
let teacherCurrentClass='',teacherCurrentTab='grades',teacherClassOptions=[];
async function teacherPage(tab='grades'){
 const profile=window.madinaProfile,db=window.madinaSupabase;
 const allowed=['enseignant','teacher','professeur','administration','directeur','super_admin'];
 if(!profile||!allowed.includes(String(profile.role||'').toLowerCase())){page('teacher','Espace enseignant','<div class="card"><h3>Accès réservé</h3><p>Cette rubrique est réservée aux enseignants et aux membres autorisés de l’administration.</p></div>');return;}
 if(!db){page('teacher','Espace enseignant','<div class="card"><h3>Connexion à la base indisponible</h3><p>Reconnecte-toi puis réessaie.</p></div>');return;}
 teacherCurrentTab=tab;
 page('teacher','Espace enseignant','<div class="card"><p>Chargement de tes classes…</p></div>');
 const admin=['administration','directeur','super_admin'].includes(String(profile.role).toLowerCase());
 let classesResult;
 if(admin) classesResult=await db.from('classes').select('id,name,sort_order').order('sort_order');
 else {
  const memberships=await db.from('class_memberships').select('class_id, classes(id,name,sort_order)').eq('profile_id',profile.id).eq('membership_role','teacher');
  if(memberships.error){page('teacher','Espace enseignant','<div class="card notice">Impossible de charger tes classes : '+escapeTeacher(memberships.error.message)+'</div>');return;}
  teacherClassOptions=(memberships.data||[]).map(x=>x.classes).filter(Boolean);
  classesResult={data:teacherClassOptions,error:null};
 }
 if(admin)teacherClassOptions=classesResult.data||[];
 if(classesResult.error){page('teacher','Espace enseignant','<div class="card notice">Erreur : '+escapeTeacher(classesResult.error.message)+'</div>');return;}
 if(!teacherCurrentClass||!teacherClassOptions.some(c=>c.id===teacherCurrentClass))teacherCurrentClass=teacherClassOptions[0]?.id||'';
 if(!teacherCurrentClass){page('teacher','Espace enseignant','<div class="card"><h3>Aucune classe affectée</h3><p>Ton compte enseignant doit être associé à une classe dans la gestion des affectations avant de pouvoir saisir des notes ou publier des leçons.</p></div>');return;}
 const className=teacherClassOptions.find(c=>c.id===teacherCurrentClass)?.name||'Classe';
 const studentsResult=await db.from('class_memberships').select('profile_id, profiles(id,full_name,first_name,last_name)').eq('class_id',teacherCurrentClass).eq('membership_role','student');
 if(studentsResult.error){page('teacher','Espace enseignant','<div class="card notice">Impossible de charger les élèves : '+escapeTeacher(studentsResult.error.message)+'</div>');return;}
 const students=(studentsResult.data||[]).map(x=>({id:x.profile_id,name:x.profiles?.full_name||[x.profiles?.first_name,x.profiles?.last_name].filter(Boolean).join(' ')||'Élève'}));
 const studentOptions=students.map(s=>'<option value="'+escapeTeacher(s.id)+'">'+escapeTeacher(s.name)+'</option>').join('');
 const tabs=[['grades','Notes'],['lessons','Leçons'],['sanctions','Sanctions'],['attendance','Présences & retards'],['calls','Appeler un parent'],['assistant','Assistant IA']];
 const tabButtons=tabs.map(t=>'<button type="button" class="action '+(tab===t[0]?'selected':'')+'" data-teacher-tab="'+t[0]+'">'+t[1]+'</button>').join('');
 let body='';
 if(tab==='calls'){
  const linksResult=students.length?await db.from('parent_children').select('parent_id,child_id,profiles!parent_children_parent_id_fkey(full_name,username)').in('child_id',students.map(s=>s.id)): {data:[],error:null};
  if(linksResult.error){body='<div class="notice">Impossible de charger les familles : '+escapeTeacher(linksResult.error.message)+'</div>';}
  else {
   const links=linksResult.data||[],parentIds=[...new Set(links.map(x=>x.parent_id))];
   const detailsResult=parentIds.length?await db.from('parent_contact_details').select('parent_id,first_name,last_name,phone').in('parent_id',parentIds):{data:[],error:null};
   if(detailsResult.error){body='<div class="notice">Impossible de charger les numéros autorisés : '+escapeTeacher(detailsResult.error.message)+'</div>';}
   else {
    const details=new Map((detailsResult.data||[]).map(x=>[x.parent_id,x]));
    body='<section class="teacher-form-card"><h3>Contacter les parents</h3><p class="muted">Les coordonnées affichées sont limitées aux familles des élèves de tes classes.</p>'+(links.length?links.map(x=>{const d=details.get(x.parent_id)||{},student=students.find(s=>s.id===x.child_id),parent=x.profiles?.full_name||x.profiles?.username||[d.first_name,d.last_name].filter(Boolean).join(' ')||'Parent',phone=String(d.phone||'').trim(),tel=phone.replace(/[^0-9+]/g,'');return '<article class="teacher-record"><b>'+escapeTeacher(parent)+'</b><p>Parent de : '+escapeTeacher(student?.name||'Élève')+'</p>'+(phone&&tel?'<p>☎ '+escapeTeacher(phone)+'</p><a class="primary" href="tel:'+escapeTeacher(tel)+'" aria-label="Appeler '+escapeTeacher(parent)+'">☎ Appeler le parent</a>':'<p class="muted">Aucun numéro de téléphone enregistré.</p>')+'</article>';}).join(''):'<div class="empty">Aucun parent lié aux élèves de cette classe.</div>')+'</section>';
   }
  }
 }
 if(tab==='assistant')body="<section class=\"teacher-form-card teacher-ai-card\"><span class=\"admin-eyebrow\">ASSISTANT PÉDAGOGIQUE</span><h3>Préparer un support avec l’IA</h3><p class=\"muted\">Crée un brouillon de leçon, un quiz ou des exercices. Le professeur relit et valide toujours avant publication.</p><form id=\"teacher-ai-form\" class=\"teacher-form-grid\"><label>Type de support<select class=\"field\" name=\"type\"><option value=\"lesson\">Fiche de leçon</option><option value=\"quiz\">Quiz avec corrigé</option><option value=\"exercise\">Exercices avec corrigé</option></select></label><label>Matière<input class=\"field\" name=\"subject\" required maxlength=\"100\" placeholder=\"Ex. : Tajwid, arabe, histoire islamique\"></label><label>Niveau de la classe<input class=\"field\" name=\"level\" maxlength=\"100\" placeholder=\"Ex. : Classe 3\"></label><label>Thème à préparer<input class=\"field\" name=\"topic\" required maxlength=\"500\" placeholder=\"Ex. : Les règles du madd\"></label><label class=\"teacher-full\">Consignes complémentaires<textarea class=\"field\" name=\"instructions\" rows=\"3\" maxlength=\"1200\" placeholder=\"Durée, objectifs, difficulté, vocabulaire…\"></textarea></label><div class=\"teacher-full\"><button class=\"primary\" type=\"submit\">✨ Générer un brouillon</button><span class=\"teacher-status\" id=\"teacher-ai-status\" role=\"status\"></span></div></form><label class=\"teacher-ai-output-label\" for=\"teacher-ai-output\">Résultat généré (modifiable)</label><textarea id=\"teacher-ai-output\" class=\"field teacher-ai-output\" rows=\"14\" placeholder=\"Le brouillon apparaîtra ici…\"></textarea><div class=\"teacher-ai-actions\"><button type=\"button\" class=\"action\" id=\"teacher-ai-use\" disabled>Utiliser comme contenu de leçon</button><span class=\"muted\">Ne saisis aucune donnée personnelle d’élève dans l’assistant.</span></div></section>";
 if(tab==='grades')body='<div class="teacher-form-card"><h3>Nouvelle note</h3><form id="teacher-grade-form" class="teacher-form-grid"><label>Élève<select class="field" name="student_id" required>'+studentOptions+'</select></label><label>Matière<input class="field" name="subject" required maxlength="80" placeholder="Ex. : Coran, arabe…"></label><label>Évaluation<input class="field" name="assessment" required maxlength="120" placeholder="Ex. : Récitation sourate Al-Mulk"></label><label>Note sur 20<input class="field" name="grade" type="number" min="0" max="20" step="0.25" required></label><label>Coefficient<input class="field" name="coefficient" type="number" min="0.25" max="20" step="0.25" value="1" required></label><label>Date<input class="field" name="graded_on" type="date" value="'+new Date().toISOString().slice(0,10)+'" required></label><label class="teacher-full">Appréciation (facultatif)<textarea class="field" name="comment" rows="2" maxlength="1000"></textarea></label><div class="teacher-full"><button class="primary" type="submit">Enregistrer la note</button><span class="teacher-status" id="teacher-grade-status" role="status"></span></div></form></div>';
 if(tab==='lessons')body='<div class="teacher-form-card"><h3>Nouvelle leçon</h3><form id="teacher-lesson-form" class="teacher-form-grid"><label>Matière<input class="field" name="subject" required maxlength="80" placeholder="Ex. : Tajwid"></label><label>Titre de la leçon<input class="field" name="title" required maxlength="160" placeholder="Titre"></label><label class="teacher-full">Contenu de la leçon<textarea class="field" name="content" rows="6" required maxlength="12000" placeholder="Écris la leçon, les consignes ou les exercices…"></textarea></label><label>Date limite (facultatif)<input class="field" name="due_date" type="date"></label><label class="teacher-checkbox"><input type="checkbox" name="published" checked> Publier immédiatement aux élèves</label><div class="teacher-full"><button class="primary" type="submit">Publier la leçon</button><span class="teacher-status" id="teacher-lesson-status" role="status"></span></div></form></div>';
 if(tab==='attendance')body='<div class="teacher-form-card"><h3>Enregistrer une présence ou un retard</h3><form id="teacher-attendance-form" class="teacher-form-grid"><label>Élève<select class="field" name="student_id" required>'+studentOptions+'</select></label><label>Statut<select class="field" name="status"><option value="present">Présent</option><option value="absent">Absent</option><option value="late">En retard</option></select></label><label>Date<input class="field" name="attendance_date" type="date" value="'+new Date().toISOString().slice(0,10)+'" required></label><label>Séance<input class="field" name="session_label" maxlength="80" value="Cours" required></label><label>Minutes de retard (si concerné)<input class="field" name="delay_minutes" type="number" min="1" max="600"></label><label class="teacher-full">Commentaire<textarea class="field" name="comment" rows="2" maxlength="1000"></textarea></label><div class="teacher-full"><button class="primary" type="submit">Enregistrer la présence</button><span class="teacher-status" id="teacher-attendance-status" role="status"></span></div></form></div>';
 if(tab==='sanctions')body='<div class="teacher-form-card"><h3>Nouvelle sanction / observation</h3><form id="teacher-sanction-form" class="teacher-form-grid"><label>Élève<select class="field" name="student_id" required>'+studentOptions+'</select></label><label>Type<select class="field" name="sanction_type"><option>Observation</option><option>Avertissement</option><option>Retenue</option><option>Exclusion temporaire</option><option>Autre</option></select></label><label class="teacher-full">Motif<input class="field" name="reason" required maxlength="300" placeholder="Motif précis et factuel"></label><label>Date<input class="field" name="sanction_date" type="date" value="'+new Date().toISOString().slice(0,10)+'" required></label><label>Durée (facultatif)<input class="field" name="duration" maxlength="80" placeholder="Ex. : 1 heure"></label><label class="teacher-full">Commentaire / mesure prise<textarea class="field" name="comment" rows="3" maxlength="1500"></textarea></label><div class="teacher-full"><button class="primary" type="submit">Enregistrer la sanction</button><span class="teacher-status" id="teacher-sanction-status" role="status"></span></div></form></div>';
 page('teacher','Espace enseignant','<div class="teacher-heading"><div><span class="admin-eyebrow">OUTILS PÉDAGOGIQUES</span><h2 class="section-title">Espace enseignant</h2><p class="section-sub">Saisie des notes, publication des leçons et suivi des élèves.</p></div><span class="pill">'+escapeTeacher(className)+'</span></div><div class="teacher-toolbar"><label>Classe<select id="teacher-class-select" class="field">'+teacherClassOptions.map(c=>'<option value="'+escapeTeacher(c.id)+'" '+(c.id===teacherCurrentClass?'selected':'')+'>'+escapeTeacher(c.name)+'</option>').join('')+'</select></label><div class="teacher-tabs">'+tabButtons+'</div></div><div class="teacher-main">'+body+'</div><div class="teacher-records" id="teacher-records"><p class="muted">Chargement des enregistrements…</p></div>');
 if(window.madinaAdminPreviewActive)addAdminPreviewBar('Enseignant');
 document.getElementById('teacher-class-select')?.addEventListener('change',e=>{teacherCurrentClass=e.target.value;teacherPage(teacherCurrentTab);});
 content.querySelectorAll('[data-teacher-tab]').forEach(b=>b.addEventListener('click',()=>teacherPage(b.dataset.teacherTab)));
 if(tab==='assistant'){
  const aiForm=document.getElementById('teacher-ai-form'),aiStatus=document.getElementById('teacher-ai-status'),aiOutput=document.getElementById('teacher-ai-output'),useButton=document.getElementById('teacher-ai-use');
  aiForm?.addEventListener('submit',async e=>{
   e.preventDefault();const fd=new FormData(aiForm),button=aiForm.querySelector('button[type=submit]');button.disabled=true;button.textContent='Préparation…';aiStatus.textContent='';aiOutput.value='';useButton.disabled=true;
   const {data,error}=await db.functions.invoke('teacher-ai-assistant',{body:{type:fd.get('type'),subject:String(fd.get('subject')||'').trim(),level:String(fd.get('level')||'').trim(),topic:String(fd.get('topic')||'').trim(),instructions:String(fd.get('instructions')||'').trim()}});
   button.disabled=false;button.textContent='✨ Générer un brouillon';
   if(error||data?.error){aiStatus.textContent=data?.error||error?.message||'Service IA indisponible.';return;}
   aiOutput.value=String(data?.output||'');useButton.disabled=!aiOutput.value.trim();aiStatus.textContent='Brouillon prêt. Relis et vérifie le contenu avant de l’utiliser.';
  });
  useButton?.addEventListener('click',async()=>{
   const output=aiOutput.value.trim();if(!output)return;const fd=new FormData(aiForm),subject=String(fd.get('subject')||'').trim(),topic=String(fd.get('topic')||'').trim();
   await teacherPage('lessons');const lessonForm=document.getElementById('teacher-lesson-form');if(!lessonForm)return;
   lessonForm.elements.subject.value=subject;lessonForm.elements.title.value=topic;lessonForm.elements.content.value=output;lessonForm.scrollIntoView({behavior:'smooth',block:'center'});
  });
  document.getElementById('teacher-records').innerHTML='<div class="notice">L’assistant prépare uniquement des brouillons pédagogiques. Il ne saisit aucune note et ne décide d’aucune sanction.</div>';return;
 }
 const formId=tab==='grades'?'teacher-grade-form':tab==='lessons'?'teacher-lesson-form':tab==='attendance'?'teacher-attendance-form':'teacher-sanction-form';
 const form=document.getElementById(formId);
 form?.addEventListener('submit',async e=>{
  e.preventDefault();const fd=new FormData(form),button=form.querySelector('button[type=submit]'),status=form.querySelector('.teacher-status');button.disabled=true;button.textContent='Enregistrement…';status.textContent='';
  const base={class_id:teacherCurrentClass,teacher_id:profile.id};
  let table,payload;
  if(tab==='grades'){table='student_grades';payload={...base,student_id:fd.get('student_id'),subject:String(fd.get('subject')).trim(),assessment:String(fd.get('assessment')).trim(),grade:Number(fd.get('grade')),coefficient:Number(fd.get('coefficient')),graded_on:fd.get('graded_on'),comment:String(fd.get('comment')||'').trim()||null};}
  if(tab==='lessons'){table='school_lessons';payload={...base,subject:String(fd.get('subject')).trim(),title:String(fd.get('title')).trim(),content:String(fd.get('content')).trim(),due_date:fd.get('due_date')||null,published:fd.get('published')==='on'};}
  if(tab==='sanctions'){table='student_sanctions';payload={...base,student_id:fd.get('student_id'),sanction_type:fd.get('sanction_type'),reason:String(fd.get('reason')).trim(),sanction_date:fd.get('sanction_date'),duration:String(fd.get('duration')||'').trim()||null,comment:String(fd.get('comment')||'').trim()||null};}
  if(tab==='attendance'){table='student_attendance';payload={...base,student_id:fd.get('student_id'),status:fd.get('status'),attendance_date:fd.get('attendance_date'),session_label:String(fd.get('session_label')).trim(),delay_minutes:fd.get('delay_minutes')?Number(fd.get('delay_minutes')):null,comment:String(fd.get('comment')||'').trim()||null};}
  const result=await db.from(table).insert(payload);
  button.disabled=false;button.textContent=tab==='grades'?'Enregistrer la note':tab==='lessons'?'Publier la leçon':tab==='attendance'?'Enregistrer la présence':'Enregistrer la sanction';
  if(result.error){status.textContent='Erreur : '+result.error.message;return;}
  status.textContent='Enregistré avec succès.';teacherPage(tab);
 });
 const recordBox=document.getElementById('teacher-records');
 const table=tab==='grades'?'student_grades':tab==='lessons'?'school_lessons':tab==='attendance'?'student_attendance':'student_sanctions';
 let query=db.from(table).select('*').eq('class_id',teacherCurrentClass).order(tab==='grades'?'graded_on':tab==='lessons'?'created_at':tab==='attendance'?'attendance_date':'sanction_date',{ascending:false}).limit(12);
 const records=await query;
 if(records.error){recordBox.innerHTML='<div class="notice">Chargement impossible : '+escapeTeacher(records.error.message)+'</div>';return;}
 const rows=records.data||[];
 if(!rows.length){recordBox.innerHTML='<div class="empty">Aucun enregistrement pour cette classe pour le moment.</div>';return;}
 if(tab==='grades')recordBox.innerHTML='<div class="card"><h3>Dernières notes</h3><div class="teacher-table-wrap"><table class="teacher-table"><thead><tr><th>Élève</th><th>Matière</th><th>Évaluation</th><th>Note</th><th>Date</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+escapeTeacher(students.find(s=>s.id===r.student_id)?.name||'Élève')+'</td><td>'+escapeTeacher(r.subject)+'</td><td>'+escapeTeacher(r.assessment)+'</td><td><b>'+escapeTeacher(r.grade)+'/20</b></td><td>'+escapeTeacher(r.graded_on)+'</td></tr>').join('')+'</tbody></table></div></div>';
 if(tab==='lessons')recordBox.innerHTML='<div class="card"><h3>Leçons publiées</h3>'+rows.map(r=>'<article class="teacher-record"><b>'+escapeTeacher(r.title)+'</b><span class="pill">'+(r.published?'Publié':'Brouillon')+'</span><p>'+escapeTeacher(r.subject)+' · '+escapeTeacher(r.created_at?.slice(0,10))+'</p><p>'+escapeTeacher(r.content).slice(0,260)+'</p></article>').join('')+'</div>';
 if(tab==='attendance')recordBox.innerHTML='<div class="card"><h3>Présences et retards</h3><div class="teacher-table-wrap"><table class="teacher-table"><thead><tr><th>Élève</th><th>Date</th><th>Séance</th><th>Statut</th><th>Retard</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+escapeTeacher(students.find(s=>s.id===r.student_id)?.name||'Élève')+'</td><td>'+escapeTeacher(r.attendance_date)+'</td><td>'+escapeTeacher(r.session_label)+'</td><td>'+escapeTeacher(r.status==='present'?'Présent':r.status==='absent'?'Absent':'En retard')+'</td><td>'+escapeTeacher(r.delay_minutes?r.delay_minutes+' min':'—')+'</td></tr>').join('')+'</tbody></table></div></div>';
 if(tab==='sanctions')recordBox.innerHTML='<div class="card"><h3>Sanctions et observations</h3>'+rows.map(r=>'<article class="teacher-record"><b>'+escapeTeacher(students.find(s=>s.id===r.student_id)?.name||'Élève')+'</b><span class="pill">'+escapeTeacher(r.sanction_type)+'</span><p>'+escapeTeacher(r.sanction_date)+' · '+escapeTeacher(r.duration||'Durée non précisée')+'</p><p><b>Motif :</b> '+escapeTeacher(r.reason)+'</p><p>'+escapeTeacher(r.comment||'')+'</p></article>').join('')+'</div>';
}

const teacherButton=nav.querySelector('[data-school-page="teacher"]');
teacherButton?.addEventListener('click',()=>{
 teacherPage('grades').catch(error=>{
  console.error('[Madrassah] Espace enseignant :',error);
  page('teacher','Espace enseignant','<div class="card notice">Une erreur empêche le chargement de ton espace enseignant. Réessaie ou contacte le Super administrateur.</div>');
 });
});
})();