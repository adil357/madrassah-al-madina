(()=> {
const nav=document.getElementById('navigation'),content=document.getElementById('page-content');
nav.insertAdjacentHTML('beforeend','<button data-school-page="spaces" class="nav-item">◉ <span>Espaces</span></button><button data-school-page="quizzes" class="nav-item">✦ <span>Quiz & apprentissage</span></button>');
const roles=['Élève','Parent','Enseignant','Administration','Directeur','Super administrateur'];
const classes=['Classe 1','Classe 2','Classe 3','Classe 4','Classe 5','Classe 6','Classe 7','Classe 8','Classe 9','Classe Hafez'];
const quizData=[
{level:'Tous',title:'Les bases de l’islam',questions:[['Combien y a-t-il de piliers de l’islam ?', ['3','5','6'],1,'Il y a cinq piliers de l’islam.'],['Combien de sourates compte le Coran ?', ['99','110','114'],2,'Le Coran compte 114 sourates.'],['Quelle est la première sourate du Coran ?', ['Al-Fatiha','Al-Baqara','An-Nas'],0,'Al-Fatiha est la première sourate.']]},
{level:'Tous',title:'Le Coran',questions:[['Dans quelle langue le Coran a-t-il été révélé ?', ['Arabe','Français','Anglais'],0,'Le Coran a été révélé en arabe.'],['Quelle sourate est appelée « la Mère du Livre » ?', ['Al-Ikhlas','Al-Fatiha','Al-Kawthar'],1,'Al-Fatiha est connue sous ce nom.']]},
{level:'Tous',title:'Les six Kalimas',questions:[['Combien de Kalimas sont étudiées dans ce parcours ?', ['4','5','6'],2,'Le parcours présente les six Kalimas.'],['Quel est le nom de la première Kalima ?', ['Tayyibah','Tawheed','Astaghfar'],0,'La première est Kalima Tayyibah.']]},
{level:'Hafez',title:'Révision Hafez',questions:[['Combien de sourates contient le Coran ?', ['114','100','99'],0,'Le Coran contient 114 sourates.'],['Quelle sourate ouvre le Coran ?', ['Al-Falaq','Al-Fatiha','An-Nas'],1,'Al-Fatiha ouvre le Coran.']]}
];
let currentQuiz=null,index=0,score=0,answered=false;
const progress=()=>{try{return JSON.parse(localStorage.getItem('madinaQuizProgress')||'{}')}catch(e){return {}}};
function page(key,title,html){document.getElementById('page-title').textContent=title;document.getElementById('crumb').textContent=title;content.innerHTML=html;document.querySelectorAll('.nav-item[data-page],.nav-item[data-school-page]').forEach(b=>b.classList.toggle('active',(b.dataset.page||b.dataset.schoolPage)===key));}
function rolePage(role='Élève'){
const isParent=role==='Parent',isStudent=role==='Élève',isHafez=role==='Hafez';
page('spaces','Espaces de la madrassah',`<h2 class="section-title">Espaces de la madrassah</h2><p class="section-sub">Chaque compte voit uniquement les rubriques autorisées par son rôle.</p><div class="card"><label for="role-select">Aperçu du type d’espace</label><select id="role-select" class="field">${roles.map(r=>'<option '+(r===role?'selected':'')+'>'+r+'</option>').join('')}</select><div id="role-body"></div></div>`);
const sel=document.getElementById('role-select');sel.onchange=()=>rolePage(sel.value);
const body=document.getElementById('role-body');
const childPanel='<h3>Espace de mon enfant</h3><label>Choisir un enfant lié au compte parent</label><select class="field" id="child-select"><option>Enfant 1 — Classe 3 (exemple)</option><option>Enfant 2 — Classe 6 (exemple)</option><option>Enfant 3 — Classe Hafez (exemple)</option></select><div class="grid"><article class="card"><h3>Tableau de bord élève</h3><p>Le parent consulte l’espace de son enfant avec les mêmes rubriques autorisées : cours, devoirs, notes, emploi du temps, présence et progression.</p></article><article class="card"><h3>Suivi familial</h3><p>Notes, moyennes, absences, retards, sanctions, justificatifs et messages concernant l’enfant.</p></article></div>';
const data={
'Élève':'<h3>Mon espace élève</h3><label>Ma classe</label><select class="field">'+classes.map(c=>'<option>'+c+'</option>').join('')+'</select><div class="grid"><article class="card"><h3>Apprendre</h3><p>Coran, Douas, six Kalimas, leçons et quiz adaptés au niveau.</p></article><article class="card"><h3>Vie scolaire</h3><p>Devoirs, cours, emploi du temps, notes et présences.</p></article><article class="card"><h3>Progression</h3><p>Points, séries de jours, trophées et résultats des quiz.</p></article></div>',
'Parent':childPanel,
'Enseignant':'<h3>Espace enseignant</h3><p>Gérer ses classes, publier cours et devoirs, saisir les notes, suivre les présences et retards, consulter les familles des élèves concernés et communiquer avec les parents.</p><div class="notice">Les modifications réelles seront enregistrées dans la base de données sécurisée après création du serveur.</div>',
'Administration':'<h3>Espace administration</h3><p>Gérer les inscriptions, élèves, familles, classes, documents, absences, retards, sanctions et annonces selon les permissions attribuées.</p>',
'Directeur':'<h3>Espace directeur</h3><p>Vue d’ensemble de la madrassah : classes 1 à 9, classe Hafez, équipes, suivi scolaire, annonces, statistiques et gestion des accès administratifs.</p>',
'Super administrateur':'<h3>Espace super administrateur</h3><p>Configuration complète de la plateforme : comptes, rôles, permissions, classes, contenus pédagogiques, apparence, langues, paramètres et journal d’activité. Cet espace doit être réservé au compte super administrateur.</p>'
};
body.innerHTML=data[role]||data['Élève'];
}
function quizPage(){
const p=progress();page('quizzes','Quiz & apprentissage',`<h2 class="section-title">Quiz & apprentissage</h2><p class="section-sub">Leçons courtes, questions, mémorisation, corrections et progression.</p><div class="grid">${quizData.map((q,i)=>'<article class="card"><span class="pill">'+(q.level==='Hafez'?'Classe Hafez':'Tous niveaux')+'</span><h3>'+q.title+'</h3><p>'+q.questions.length+' questions · correction immédiate</p><p>Meilleur résultat : '+(p[i]?.best??'—')+'</p><button class="primary" data-quiz="'+i+'">Commencer</button></article>').join('')}</div><div class="card" id="quiz-stage" style="margin-top:18px"><h3>Mon parcours</h3><p>Choisis un quiz pour commencer. Les résultats de cette démonstration sont conservés sur cet appareil.</p><p>À terme : niveaux, chapitres, exercices de mémoire, séries de jours, points, récompenses et trophées.</p></div>`);
content.querySelectorAll('[data-quiz]').forEach(b=>b.onclick=()=>startQuiz(Number(b.dataset.quiz)));
}
function startQuiz(i){currentQuiz=i;index=0;score=0;answered=false;renderQuestion();}
function renderQuestion(){
const q=quizData[currentQuiz],item=q.questions[index],stage=document.getElementById('quiz-stage');
stage.innerHTML='<div class="quiz-head"><span class="pill">'+q.title+'</span><span>Question '+(index+1)+' / '+q.questions.length+'</span></div><h3>'+item[0]+'</h3><div class="quiz-options">'+item[1].map((a,i)=>'<button class="action quiz-option" data-answer="'+i+'">'+a+'</button>').join('')+'</div><div id="quiz-feedback" class="quiz-feedback"></div><button id="quiz-next" class="primary" disabled>'+(index===q.questions.length-1?'Voir mon résultat':'Question suivante')+'</button>';
stage.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const ok=Number(b.dataset.answer)===item[2];if(ok)score++;stage.querySelectorAll('[data-answer]').forEach(x=>{x.disabled=true;if(Number(x.dataset.answer)===item[2])x.classList.add('correct');else if(x===b)x.classList.add('wrong');});document.getElementById('quiz-feedback').textContent=(ok?'Bonne réponse ! ':'Pas tout à fait. ')+item[3];document.getElementById('quiz-next').disabled=false;});
document.getElementById('quiz-next').onclick=()=>{if(index<q.questions.length-1){index++;answered=false;renderQuestion();}else finishQuiz();};
}
function finishQuiz(){const p=progress(),old=p[currentQuiz]?.best||0;p[currentQuiz]={best:Math.max(old,score),last:score,attempts:(p[currentQuiz]?.attempts||0)+1};localStorage.setItem('madinaQuizProgress',JSON.stringify(p));const stage=document.getElementById('quiz-stage');stage.innerHTML='<h3>Quiz terminé !</h3><div class="stat">'+score+' / '+quizData[currentQuiz].questions.length+'</div><p>'+(score===quizData[currentQuiz].questions.length?'Excellent travail !':'Continue à réviser, tu vas progresser !')+'</p><button class="primary" id="again">Recommencer</button>';document.getElementById('again').onclick=()=>startQuiz(currentQuiz);}
document.querySelectorAll('[data-school-page]').forEach(b=>b.addEventListener('click',()=>b.dataset.schoolPage==='spaces'?rolePage():quizPage()));
window.addEventListener('hashchange',()=>{});
})();