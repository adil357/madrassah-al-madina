const pages={
dashboard:{title:"Tableau de bord",html:`<h2 class="section-title">Bienvenue à la Madrassah</h2><p class="section-sub">Retrouvez ici les informations principales de votre espace.</p><div class="grid"><article class="card"><h3>Mes cours</h3><div class="stat">—</div><p>Les cours et devoirs apparaîtront ici après connexion à la base de données.</p></article><article class="card"><h3>Présences</h3><div class="stat">—</div><p>Suivi des présences et retards.</p></article><article class="card"><h3>Progression Coran</h3><div class="stat">—</div><p>Suivi de la mémorisation et des révisions.</p></article><article class="card wide"><h3>Informations</h3><p class="section-sub">Garde tes coordonnées à jour et retrouve ici l’aide pour ton compte.</p><div id="parent-contact-dashboard" hidden><form id="parent-contact-form" class="grid"><label>Prénom<input class="field" name="first_name" required autocomplete="given-name"></label><label>Nom<input class="field" name="last_name" required autocomplete="family-name"></label><label>Téléphone<input class="field" name="phone" type="tel" required autocomplete="tel"></label><label>Adresse e-mail<input class="field" name="email" type="email" required autocomplete="email"></label><div class="wide"><button class="primary" type="submit">Enregistrer mes coordonnées</button><p id="parent-contact-status" class="notice" role="status">Ces coordonnées seront visibles uniquement par les professeurs des classes de tes enfants et les membres autorisés de l’administration.</p></div></form></div><div class="notice"><b>Mot de passe oublié ?</b><p>Si tu n’arrives plus à te connecter, consulte la procédure d’aide pour retrouver l’accès à ton compte.</p><button class="action" type="button" data-open-password-help>Voir la procédure</button></div></article><article class="card"><h3>Accès rapides</h3><div class="list"><div class="list-row">Coran <span class="pill">Ouvrir</span></div><div class="list-row">Documents <span class="pill">Ouvrir</span></div><div class="list-row">Messagerie <span class="pill">Ouvrir</span></div></div></article></div>`},
quran:{title:"Coran",html:`<h2 class="section-title">Le Saint Coran</h2><p class="section-sub">Lecture, écoute et mémorisation · القرآن الكريم</p><div class="quran-layout"><article class="card"><h3>Choisir une sourate</h3><div class="list" id="surah-list"><div class="list-row surah selected" data-surah="Al-Fatiha">1. Al-Fatiha <span class="pill">7 versets</span></div><div class="list-row surah" data-surah="Al-Baqara">2. Al-Baqara <span class="pill">286 versets</span></div><div class="list-row surah" data-surah="Al-Imran">3. Al-Imran <span class="pill">200 versets</span></div><div class="list-row surah" data-surah="An-Nisa">4. An-Nisa <span class="pill">176 versets</span></div></div><p>La liste complète des 114 sourates et les textes vérifiés seront intégrés avec une source autorisée.</p></article><article class="card"><div class="reader"><small id="reader-label">SOURATE 001 · AL-FATIHA</small><div class="arabic-text" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div><p>Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux.</p><div class="toolbar" style="justify-content:center"><button class="action" id="prev">‹</button><button class="primary" id="play">▶</button><button class="action" id="next">›</button></div><p>Récitateur : à configurer</p></div><p>Le lecteur audio et les téléchargements seront activés après intégration de fichiers de récitation autorisés.</p></article></div>`},
duas:{title:"Douas & Kalimas",html:`<h2 class="section-title">Douas &amp; les six Kalimas</h2><p class="section-sub">Apprendre, écouter et mémoriser.</p><div class="grid"><article class="card"><h3>Douas du quotidien</h3><p>Matin et soir, repas, sommeil, protection et prières.</p></article><article class="card"><h3>Les six Kalimas</h3><p>Tayyibah, Shahadah, Tamjeed, Tawheed, Astaghfar et Radde Kufr.</p></article><article class="card"><h3>Mode apprentissage</h3><p>Écoute, répétition, mémorisation et quiz.</p></article></div><div class="empty">Les textes, traductions, translittérations et audios seront ajoutés à partir de sources vérifiées.</div>`},
courses:{title:"Cours & devoirs",html:`<h2 class="section-title">Cours &amp; devoirs</h2><p class="section-sub">Leçons, exercices et travail à faire.</p><div class="empty">Aucun cours n'est encore connecté. Les enseignants pourront publier les leçons et devoirs dans la version avec base de données.</div>`},
timetable:{title:"Emploi du temps",html:`<h2 class="section-title">Emploi du temps</h2><p class="section-sub">Planning hebdomadaire des classes.</p><div class="empty">L'emploi du temps apparaîtra ici après configuration des classes, salles et horaires.</div>`},
attendance:{title:"Présences & retards",html:`<h2 class="section-title">Présences, absences &amp; retards</h2><p class="section-sub">Suivi scolaire et justificatifs.</p><div class="empty">Les absences, retards, sanctions, commentaires et justificatifs nécessitent des comptes sécurisés et une base de données.</div>`},
messages:{title:"Messagerie",html:`<h2 class="section-title">Messagerie</h2><p class="section-sub">Échanges et notifications au sein de la madrassah.</p><div id="madina-notifications" class="grid"><div class="empty">Chargement des notifications…</div></div><div class="empty">Les conversations privées seront ajoutées dans une prochaine étape.</div>`},
documents:{title:"Documents",html:`<h2 class="section-title">Documents</h2><p class="section-sub">Fichiers utiles et ressources pédagogiques.</p><div class="empty">Les documents téléchargeables seront classés par catégorie et accessibles selon les autorisations.</div>`},
enrollment:{title:"Inscriptions",html:`<h2 class="section-title">Espace inscriptions</h2><p class="section-sub">Préparer la rentrée à la Madrassah Al Madina.</p><div class="card"><h3>Première inscription</h3><p>La première inscription se fait directement sur place à la madrassah.</p><div class="list"><div class="list-row">Date de rentrée <span class="pill">À renseigner</span></div><div class="list-row">Documents à fournir <span class="pill">À ajouter</span></div><div class="list-row">Horaires d'accueil <span class="pill">À renseigner</span></div></div></div>`},
mosques:{title:"Mosquées de La Réunion",html:`<h2 class="section-title">Mosquées de La Réunion</h2><p class="section-sub">Un annuaire organisé par région, commune et mosquée.</p><div class="card"><div class="empty">La carte interactive et l'annuaire seront ajoutés après vérification des adresses et informations de chaque mosquée. Aucune adresse non vérifiée ne sera publiée.</div></div>`},
"password-help":{title:"En cas d’oubli de mot de passe",html:`<h2 class="section-title">En cas d’oubli de mot de passe</h2><p class="section-sub">Tous les membres peuvent demander un lien sécurisé pour choisir un nouveau mot de passe.</p><div class="card"><form id="madina-menu-recovery"><label for="madina-menu-recovery-email">Adresse e-mail du compte</label><input id="madina-menu-recovery-email" class="field" type="email" autocomplete="email" required placeholder="nom@exemple.com"><button class="primary" type="submit">Recevoir le lien de réinitialisation</button><p id="madina-menu-recovery-status" class="notice" role="status">Un lien sera envoyé à l’adresse associée au compte.</p></form></div>`},
teachers:{title:"Informations sur les professeurs",html:`<h2 class="section-title">Informations sur les professeurs</h2><p class="section-sub">Retrouve ici les coordonnées professionnelles communiquées par l’équipe pédagogique.</p><div class="card"><div class="empty">Les fiches des professeurs (nom, prénom, e-mail et téléphone) seront affichées ici dès qu’elles auront été renseignées et validées par la madrassah.</div><p class="section-sub">Seules les coordonnées autorisées à être diffusées seront publiées.</p></div>`},
settings:{title:"Paramètres",html:`<h2 class="section-title">Paramètres</h2><p class="section-sub">Préférences de l'interface.</p><div class="card"><h3>Langue</h3><p>Français par défaut. Les interfaces arabe (RTL) et anglais seront ajoutées progressivement.</p><div class="toolbar"><button class="action" data-lang="Français">Français</button><button class="action" data-lang="العربية">العربية</button><button class="action" data-lang="English">English</button></div></div>`}
};
const content=document.getElementById('page-content');
function showPage(key){const page=pages[key]||pages.dashboard;document.getElementById('page-title').textContent=page.title;document.getElementById('crumb').textContent=page.title;content.innerHTML=page.html;document.querySelectorAll('.nav-item[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===key));if(key==='quran')wireQuran();if(key==='dashboard')loadParentContactForm();if(key==='parent-contacts')loadTeacherParentContacts();if(key==='messages')loadContactNotifications();content.querySelector('[data-open-password-help]')?.addEventListener('click',()=>showPage('password-help'));}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.getElementById('logout').addEventListener('click',()=>alert('La déconnexion réelle sera disponible après la mise en place de l’authentification sécurisée.'));
document.getElementById('today').textContent=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());

async function loadParentContactForm(){
 const role=(window.madinaProfile?.role||'').toLowerCase();
 const panel=document.getElementById('parent-contact-dashboard');
 if(!panel)return;
 panel.hidden=!role.includes('parent');
 if(panel.hidden)return;
 const client=window.madinaSupabase;
 if(!client)return;
 const form=document.getElementById('parent-contact-form');
 const status=document.getElementById('parent-contact-status');
 const {data:userData}=await client.auth.getUser();
 if(!userData?.user)return;
 const {data,error}=await client.from('parent_contact_details').select('first_name,last_name,phone,email').eq('parent_id',userData.user.id).maybeSingle();
 if(error){status.textContent='Impossible de charger tes coordonnées pour le moment.';return;}
 if(data)Object.entries(data).forEach(([key,value])=>{if(form.elements[key])form.elements[key].value=value||'';});
 form.onsubmit=async event=>{
  event.preventDefault();
  const button=form.querySelector('button[type="submit"]');
  button.disabled=true;button.textContent='Enregistrement…';
  const values=Object.fromEntries(new FormData(form).entries());
  const result=await client.from('parent_contact_details').upsert({parent_id:userData.user.id,...values,updated_at:new Date().toISOString()},{onConflict:'parent_id'});
  button.disabled=false;button.textContent='Enregistrer mes coordonnées';
  status.textContent=result.error?'Enregistrement impossible. Réessaie dans un instant.':'Tes coordonnées ont été enregistrées. Les professeurs concernés seront informés.';
 };
}
async function loadTeacherParentContacts(){
 const host=document.getElementById('teacher-parent-contacts');
 if(!host)return;
 const client=window.madinaSupabase;
 if(!client){host.textContent='Connexion à la base de données indisponible.';return;}
 host.textContent='Chargement des coordonnées…';
 const results=await Promise.all([
  client.from('parent_contact_details').select('parent_id,first_name,last_name,phone,email,updated_at').order('last_name'),
  client.from('parent_contact_notifications').select('id').eq('is_read',false)
 ]);
 const contacts=results[0].data,error=results[0].error,notices=results[1].data;
 if(error){host.textContent='Impossible de charger les coordonnées. Vérifie que ton compte enseignant est bien affecté à une classe.';return;}
 if(!contacts?.length){host.innerHTML='<div class="empty">Aucune coordonnée de parent disponible pour tes classes pour le moment.</div>';return;}
 host.innerHTML=(notices?.length?'<div class="notice">'+notices.length+' nouvelle(s) notification(s) de coordonnées.</div>':'')+contacts.map(c=>'<article class="card"><h3>'+escapeContact(c.first_name)+' '+escapeContact(c.last_name)+'</h3><p>☎ '+escapeContact(c.phone)+'</p><p>✉ '+escapeContact(c.email)+'</p><small>Mis à jour : '+new Date(c.updated_at).toLocaleDateString('fr-FR')+'</small></article>').join('');
 
}

async function loadContactNotifications(){
 const host=document.getElementById('madina-notifications');if(!host)return;
 const client=window.madinaSupabase;if(!client){host.textContent='Notifications indisponibles.';return;}
 const {data:items,error}=await client.from('parent_contact_notifications').select('id,parent_id,notification_type,created_at,is_read').order('created_at',{ascending:false}).limit(30);
 if(error){host.textContent='Impossible de charger les notifications.';return;}
 if(!items?.length){host.innerHTML='<div class="empty">Aucune notification pour le moment.</div>';return;}
 const ids=[...new Set(items.map(x=>x.parent_id))];
 const {data:contacts}=await client.from('parent_contact_details').select('parent_id,first_name,last_name').in('parent_id',ids);
 const names=new Map((contacts||[]).map(x=>[x.parent_id,x.first_name+' '+x.last_name]));
 host.innerHTML=items.map(x=>'<article class="card"><b>'+(x.notification_type==='created'?'Nouvelles coordonnées parent':'Coordonnées parent modifiées')+'</b><p>'+escapeContact(names.get(x.parent_id)||'Un parent')+' a '+(x.notification_type==='created'?'renseigné':'mis à jour')+' ses coordonnées.</p><small>'+new Date(x.created_at).toLocaleString('fr-FR')+'</small>'+(x.is_read?'':' <span class="pill">Nouveau</span>')+'</article>').join('');
 const unread=items.filter(x=>!x.is_read).map(x=>x.id);if(unread.length)await client.from('parent_contact_notifications').update({is_read:true}).in('id',unread);
}
function escapeContact(value){return String(value||'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
pages['parent-contacts']={title:'Coordonnées des parents',html:'<h2 class="section-title">Coordonnées des parents</h2><p class="section-sub">Coordonnées communiquées par les parents des élèves de tes classes.</p><div id="teacher-parent-contacts" class="grid"></div>'};

function wireQuran(){document.querySelectorAll('[data-surah]').forEach(item=>item.addEventListener('click',()=>{document.querySelectorAll('[data-surah]').forEach(x=>x.classList.remove('selected'));item.classList.add('selected');document.getElementById('reader-label').textContent='SOURATE · '+item.dataset.surah.toUpperCase();}));document.getElementById('play')?.addEventListener('click',()=>alert('Le lecteur audio sera activé lorsque les récitations autorisées seront intégrées.'));document.getElementById('prev')?.addEventListener('click',()=>alert('Navigation des versets à connecter.'));document.getElementById('next')?.addEventListener('click',()=>alert('Navigation des versets à connecter.'));}
showPage('dashboard');