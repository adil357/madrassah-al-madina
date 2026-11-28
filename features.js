(() => {
const API='https://api.alquran.cloud/v1', esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let surahs=[],selected=1,map=null,markers=[];
const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);});
const loadStyle=href=>{if(!document.querySelector('link[href="'+href+'"]')){const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l);}};
async function quran(){
const root=document.getElementById('page-content');
root.innerHTML='<h2 class="section-title">Le Saint Coran</h2><p class="section-sub">114 sourates · lecture arabe, traduction française et récitations</p><div class="quran-layout"><article class="card"><h3>Choisir une sourate</h3><input id="q-search" class="field" placeholder="Rechercher une sourate"><div id="q-list" class="list">Chargement…</div></article><article class="card"><div class="reader"><small id="q-title">القرآن الكريم</small><p id="q-translation">Choisis une sourate.</p><label>Récitateur <select id="q-reciter" class="field"><option value="ar.alafasy">Mishary Alafasy</option><option value="ar.abdurrahmaansudais">Abdurrahman As-Sudais</option><option value="ar.husary">Mahmoud Khalil Al-Husary</option><option value="ar.minshawi">Mohamed Siddiq Al-Minshawi</option></select></label><audio id="q-audio" controls preload="none"></audio><a id="q-download" class="action" download>Télécharger la récitation</a></div><div id="q-verses" class="ayah-list"></div></article></div>';
try{
if(!surahs.length){const r=await fetch(API+'/surah');if(!r.ok)throw Error();surahs=(await r.json()).data;}
const list=document.getElementById('q-list'),search=document.getElementById('q-search');
const draw=()=>{const q=search.value.toLowerCase();list.innerHTML=surahs.filter(s=>(s.englishName+' '+s.name+' '+s.englishNameTranslation).toLowerCase().includes(q)).map(s=>'<button class="list-row surah" data-id="'+s.number+'"><span>'+s.number+'. '+esc(s.englishName)+'<small>'+esc(s.name)+' · '+s.numberOfAyahs+' versets</small></span><span class="pill">'+(s.revelationType==='Meccan'?'Mecquoise':'Médinoise')+'</span></button>').join('');list.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>load(Number(b.dataset.id)));};
search.oninput=draw;draw();document.getElementById('q-reciter').onchange=setAudio;await load(selected);
}catch(e){document.getElementById('q-list').textContent='Impossible de charger le Coran. Vérifie ta connexion et réessaie.';console.error(e);}
}
async function load(n){
selected=n;const s=surahs.find(x=>x.number===n);if(!s)return;
document.getElementById('q-title').textContent='SOURATE '+n+' · '+s.englishName;
const box=document.getElementById('q-verses');box.innerHTML='<div class="empty">Chargement des versets…</div>';
try{const r=await fetch(API+'/surah/'+n+'/editions/quran-uthmani,fr.hamidullah');if(!r.ok)throw Error();const d=(await r.json()).data,ar=d[0],fr=d[1];
box.innerHTML=ar.ayahs.map((a,i)=>'<article class="ayah-card"><div class="ayah-top">Verset '+a.numberInSurah+' <button class="action" data-audio="'+a.number+'">▶ Écouter</button></div><p class="ayah-ar" dir="rtl">'+esc(a.text)+'</p><p class="ayah-fr">'+esc(fr.ayahs[i]?.text||'')+'</p></article>').join('');
document.getElementById('q-translation').textContent=fr.ayahs[0]?.text||'Traduction française';
box.querySelectorAll('[data-audio]').forEach(b=>b.onclick=()=>{const au=document.getElementById('q-audio');au.src='https://cdn.islamic.network/quran/audio/128/'+document.getElementById('q-reciter').value+'/'+b.dataset.audio+'.mp3';au.play().catch(()=>{});});setAudio();
}catch(e){box.innerHTML='<div class="empty">Les versets ne sont pas disponibles actuellement. Réessaie plus tard.</div>';}
}
function setAudio(){const id=document.getElementById('q-reciter').value,url='https://cdn.islamic.network/quran/audio-surah/128/'+id+'/'+selected+'.mp3',a=document.getElementById('q-audio');a.src=url;const dl=document.getElementById('q-download');dl.href=url;dl.download='sourate-'+selected+'.mp3';}
async function mosques(){
const root=document.getElementById('page-content');
const regions={'Nord':['Saint-Denis','Sainte-Marie','Sainte-Suzanne'],'Sud':['Saint-Pierre','Le Tampon','Saint-Joseph','Petite-Île','Saint-Louis','L’Étang-Salé','Les Avirons','Entre-Deux','Cilaos','Saint-Philippe'],'Est':['Saint-André','Bras-Panon','Saint-Benoît','Sainte-Rose','Salazie','La Plaine-des-Palmistes'],'Ouest':['Saint-Paul','Le Port','La Possession','Trois-Bassins','Saint-Leu']};
const known=[
{name:'Masdjid Sainte-Marie',town:'Sainte-Marie',address:'Rue de la République, 97438 Sainte-Marie, La Réunion',mapQuery:'Mosquée de Sainte-Marie, rue de la République, Sainte-Marie, La Réunion',addressNote:'Adresse de la mosquée indiquée par l’association locale'},
{name:"Salle de prière de l'aéroport",town:'Sainte-Marie',address:'Aéroport Roland-Garros, 97438 Sainte-Marie, La Réunion',mapQuery:'Salle de prière Aéroport Roland-Garros, Sainte-Marie, La Réunion',addressNote:'Localisation dans l’aéroport ; numéro de porte non publié'},
{name:'Bait Al-Beauséjour',town:'Sainte-Marie',address:'1 impasse des Charrons, Beauséjour, 97438 Sainte-Marie, La Réunion',mapQuery:'1 impasse des Charrons, Beauséjour, Sainte-Marie, La Réunion',addressNote:'Adresse du siège de l’association Baït Al-Beauséjour'},
{name:'Mousallah Sainte-Suzanne',town:'Sainte-Suzanne',address:'Rue de la Cayenne, 97441 Sainte-Suzanne, La Réunion',mapQuery:'Moussalah Ste Suzanne, Rue de la Cayenne, Sainte-Suzanne, La Réunion',addressNote:'Rue confirmée ; numéro exact non publié',times:[['Fadjr','04:20'],['Zohr','12:45'],['Joumm.','13:00'],['Assr','16:35'],['Icha','20:10']],updated:'25/11/2026'},
{name:"Grande Mosquée Noor-e-Islam",town:'Saint-Denis',address:"111 rue du Maréchal Leclerc, 97400 Saint-Denis, La Réunion",mapQuery:"Grande Mosquée Noor-e-Islam, 111 rue du Maréchal Leclerc, Saint-Denis, La Réunion",addressNote:"Adresse confirmée par annuaires locaux et fiche d'établissement"},
{name:"Mosquée de Ste-Clotilde – Qouwatoul Islam",town:'Saint-Denis',address:"58 rue Émile Grimaud, 97490 Sainte-Clotilde, Saint-Denis, La Réunion",mapQuery:"Mosquée Qouwatoul Islam, 58 rue Emile Grimaud, Sainte-Clotilde, La Réunion",addressNote:"Sainte-Clotilde fait partie de la commune de Saint-Denis"},
{name:"Mosquée Al Madinah (Lataniers)",town:'Saint-Denis',address:"30 rue de la Lorraine, 97490 Sainte-Clotilde, Saint-Denis, La Réunion",mapQuery:"Mosquée Al Madinah, 30 rue de la Lorraine, Sainte-Clotilde, La Réunion",addressNote:"Adresse confirmée par plusieurs annuaires et liste ERP"},
{name:"Mosquée du Moufia",town:'Saint-Denis',address:"3 avenue René Cassin, 97490 Sainte-Clotilde, Saint-Denis, La Réunion",mapQuery:"Mosquée du Moufia, 3 avenue René Cassin, Sainte-Clotilde, La Réunion",addressNote:"Adresse confirmée par annuaires et association locale"},
{name:"Ibaadate Khana Bilal",town:'Saint-Denis',address:"18 rue Jules Auber, 97400 Saint-Denis, La Réunion",mapQuery:"Ibaadate Khana Bilal, 18 rue Jules Auber, Saint-Denis, La Réunion",addressNote:"Adresse confirmée par annuaires spécialisés"},
{name:"Ibadat Khana Yassine",town:'Saint-Denis',address:"Rue Mazagran, 97400 Saint-Denis, La Réunion",mapQuery:"Ibadat Khana Yassine, rue Mazagran, Saint-Denis, La Réunion",addressNote:"Rue indiquée par plusieurs annuaires ; numéro non publié"},
{name:"Centre Imam Shafi",town:'Saint-Denis',address:"70 rue de la République, 97400 Saint-Denis, La Réunion",mapQuery:"Centre Imam Shafi, 70 rue de la République, Saint-Denis, La Réunion",addressNote:"Adresse confirmée par fiche d'établissement"},
{name:"Centre Mosquée Moussalah",town:'Saint-Denis',address:"72 rue de la République, 97400 Saint-Denis, La Réunion",mapQuery:"Centre Mosquée Moussalah, 72 rue de la République, Saint-Denis, La Réunion",addressNote:"Adresse indiquée par fiche d'établissement"},
{name:"Mosquée (Ibadaat Khana Montreuil)",town:'Saint-Denis',address:"4 rue de Montreuil, 97400 Saint-Denis, La Réunion",mapQuery:"Mosquée Ibadaat Khana Montreuil, 4 rue de Montreuil, Saint-Denis, La Réunion",addressNote:"Adresse confirmée par fiche d'établissement"},
{name:"Mosquée Petite-Île",town:'Saint-Denis',address:"8 rue de la Caserne, 97400 Saint-Denis, La Réunion",mapQuery:"Mosquée Petite-Île, 8 rue de la Caserne, Saint-Denis, La Réunion",addressNote:"Adresse indiquée par annuaire spécialisé ; à confirmer localement"}
];
root.innerHTML='<div class="mosque-directory">'+
'<div class="mosque-intro"><h2 class="section-title">Mosquées de La Réunion</h2><p class="section-sub">Choisis un secteur, puis une commune pour découvrir les lieux de prière.</p></div>'+
'<section class="mosque-island-card"><div class="mosque-island-heading"><b>La Réunion</b><span>Choisis une région</span></div>'+
'<svg class="mosque-island" viewBox="0 0 600 520" role="img" aria-label="La Réunion divisée en quatre secteurs cliquables"><defs><clipPath id="madina-island-clip"><path d="M170 58 C192 28 230 22 266 42 C300 47 348 49 390 67 C438 86 468 112 480 155 C487 194 506 231 542 269 C562 291 580 311 568 345 C558 378 559 412 553 445 C546 474 502 489 455 499 C402 511 351 492 302 477 C248 460 202 437 164 410 C126 383 99 353 83 318 C69 287 48 262 36 231 C24 201 37 180 64 172 C91 163 94 125 96 94 C124 102 150 88 170 58Z"/></clipPath></defs>'+
'<path class="mosque-island-base" d="M170 58 C192 28 230 22 266 42 C300 47 348 49 390 67 C438 86 468 112 480 155 C487 194 506 231 542 269 C562 291 580 311 568 345 C558 378 559 412 553 445 C546 474 502 489 455 499 C402 511 351 492 302 477 C248 460 202 437 164 410 C126 383 99 353 83 318 C69 287 48 262 36 231 C24 201 37 180 64 172 C91 163 94 125 96 94 C124 102 150 88 170 58Z"/>'+
'<g clip-path="url(#madina-island-clip)"><path class="mosque-region-hit" data-region="Nord" d="M80 10H500L430 205C385 244 320 242 270 215C215 188 175 128 150 35Z"/><path class="mosque-region-hit" data-region="Ouest" d="M10 100L180 155L270 215C280 267 244 317 190 365L110 455L10 350Z"/><path class="mosque-region-hit" data-region="Est" d="M430 50L610 20V410L555 390C430 350 350 286 270 215Z"/><path class="mosque-region-hit" data-region="Sud" d="M110 455L190 365C235 310 254 268 270 215C350 286 430 350 555 390L610 540H50Z"/>'+
'<path class="mosque-region-line" d="M170 58 C190 124 220 187 270 215 C325 247 395 211 430 75"/><path class="mosque-region-line" d="M270 215 C285 263 240 315 190 365 L110 455"/><path class="mosque-region-line" d="M270 215 C350 286 430 350 555 390"/></g>'+
'<path class="mosque-island-outline" d="M170 58 C192 28 230 22 266 42 C300 47 348 49 390 67 C438 86 468 112 480 155 C487 194 506 231 542 269 C562 291 580 311 568 345 C558 378 559 412 553 445 C546 474 502 489 455 499 C402 511 351 492 302 477 C248 460 202 437 164 410 C126 383 99 353 83 318 C69 287 48 262 36 231 C24 201 37 180 64 172 C91 163 94 125 96 94 C124 102 150 88 170 58Z"/>'+
'<g class="mosque-region-label" data-region="Nord"><text x="290" y="130">Nord</text></g><g class="mosque-region-label" data-region="Ouest"><text x="125" y="260">Ouest</text></g><g class="mosque-region-label" data-region="Est"><text x="425" y="275">Est</text></g><g class="mosque-region-label" data-region="Sud"><text x="330" y="425">Sud</text></g></svg>'+'<p class="mosque-map-note">Appuie sur Nord, Sud, Est ou Ouest</p></section>'+
'<section id="madina-cities" class="mosque-panel" hidden><div class="mosque-panel-heading"><div><h3 id="madina-region-title"></h3><p>Choisis une commune</p></div><button id="madina-back-island" class="action">Retour</button></div><div id="madina-city-list" class="mosque-city-list"></div></section>'+
'<section id="madina-list" class="mosque-panel" hidden><div class="mosque-panel-heading"><div><h3 id="madina-town-title"></h3><p id="madina-town-subtitle">Lieux de prière</p></div><button id="madina-back-cities" class="action">Retour aux communes</button></div><input id="madina-search" class="field mosque-search" placeholder="Rechercher une mosquée"><p id="madina-status" class="mosque-map-note">Chargement…</p><div id="madina-results" class="mosque-results"></div></section>'+
'<section id="madina-detail" class="mosque-panel mosque-detail" hidden><div class="mosque-panel-heading"><div><span class="mosque-kicker">INFORMATIONS</span><h3 id="madina-detail-name"></h3></div><button id="madina-close-detail" class="action">Fermer</button></div><p id="madina-detail-address"></p><p id="madina-address-note" class="mosque-address-note"></p><div class="mosque-map-actions"><button id="madina-toggle-map" class="action" type="button">Voir la carte</button></div><div id="madina-map-wrap" class="mosque-map-wrap" hidden><iframe id="madina-map-frame" title="Carte de localisation de la mosquée" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><div id="madina-prayer-times"></div></section>'+
'<p class="map-note">Les informations peuvent être incomplètes. Les lieux confirmés dans l’annuaire sont affichés en priorité.</p></div>';
let activeTown='',townPlaces=[];
const norm=v=>(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const citiesPanel=document.getElementById('madina-cities'),listPanel=document.getElementById('madina-list'),detailPanel=document.getElementById('madina-detail');
function showRegion(region){
listPanel.hidden=true;detailPanel.hidden=true;citiesPanel.hidden=false;
document.getElementById('madina-region-title').textContent='Communes du secteur '+region;
document.getElementById('madina-city-list').innerHTML=regions[region].map(city=>'<button class="mosque-city" data-city="'+esc(city)+'"><span>'+esc(city)+'</span><small>Voir les mosquées →</small></button>').join('');
document.querySelectorAll('.mosque-region-hit,.mosque-region-label').forEach(el=>el.classList.toggle('active',el.dataset.region===region));
document.querySelectorAll('[data-city]').forEach(btn=>btn.addEventListener('click',()=>showTown(btn.dataset.city)));
}
function showTown(town){
activeTown=town;detailPanel.hidden=true;citiesPanel.hidden=true;listPanel.hidden=false;
document.getElementById('madina-town-title').textContent='Mosquées de '+town;
document.getElementById('madina-town-subtitle').textContent='Annuaire enregistré · affichage instantané';
document.getElementById('madina-results').innerHTML='';
document.getElementById('madina-search').value='';
townPlaces=known.filter(p=>norm(p.town)===norm(town));
renderTown();
}
function renderTown(){
const term=norm(document.getElementById('madina-search').value);
const items=townPlaces.filter(p=>norm(p.name+' '+p.address).includes(term));
document.getElementById('madina-status').textContent=items.length+' lieu(x) enregistré(s) affiché(s) pour '+activeTown+'.';
document.getElementById('madina-results').innerHTML=items.map((p,index)=>'<button class="mosque-row" data-place="'+index+'"><span><b>'+esc(p.name)+'</b><small>'+esc(p.address||p.town)+'</small></span><span class="mosque-chevron">›</span></button>').join('')||'<div class="empty">Aucun lieu de prière enregistré pour cette commune pour le moment.</div>';
document.querySelectorAll('[data-place]').forEach(btn=>btn.addEventListener('click',()=>showPlace(items[Number(btn.dataset.place)])));
}
function showPlace(place){
detailPanel.hidden=false;document.getElementById('madina-detail-name').textContent=place.name;document.getElementById('madina-detail-address').textContent=place.address||place.town;document.getElementById('madina-address-note').textContent=place.addressNote||'Adresse issue des données cartographiques disponibles.';
const mapWrap=document.getElementById('madina-map-wrap'),mapFrame=document.getElementById('madina-map-frame'),mapButton=document.getElementById('madina-toggle-map');
mapWrap.hidden=true;mapFrame.src='https://maps.google.com/maps?q='+encodeURIComponent(place.mapQuery||((place.address||place.town)+', La Réunion'))+'&output=embed';
mapButton.textContent='Voir la carte';mapButton.onclick=()=>{mapWrap.hidden=!mapWrap.hidden;mapButton.textContent=mapWrap.hidden?'Voir la carte':'Masquer la carte';};
document.getElementById('madina-prayer-times').innerHTML=place.times?'<div class="mosque-prayer-card"><b>Horaires de prière</b><div class="mosque-prayer-times">'+place.times.map(t=>'<span><b>'+esc(t[0])+'</b><small>'+esc(t[1])+'</small></span>').join('')+'</div><p class="mosque-prayer-source">Mise à jour : '+esc(place.updated)+'</p></div>':'';
detailPanel.scrollIntoView({behavior:'smooth',block:'nearest'});
}
document.querySelectorAll('.mosque-region-hit,.mosque-region-label').forEach(el=>el.addEventListener('click',()=>showRegion(el.dataset.region)));
document.getElementById('madina-back-island').addEventListener('click',()=>{citiesPanel.hidden=true;document.querySelectorAll('.mosque-region-hit,.mosque-region-label').forEach(el=>el.classList.remove('active'));});
document.getElementById('madina-back-cities').addEventListener('click',()=>{listPanel.hidden=true;detailPanel.hidden=true;citiesPanel.hidden=false;});
document.getElementById('madina-close-detail').addEventListener('click',()=>detailPanel.hidden=true);
document.getElementById('madina-search').addEventListener('input',renderTown);
}
const content=document.getElementById('page-content');
if(content)new MutationObserver(()=>{const title=document.getElementById('page-title')?.textContent;if(title==='Coran'&&!content.dataset.liveQuran){content.dataset.liveQuran='1';quran();}else if(title!=='Coran')delete content.dataset.liveQuran;if(title==='Mosquées de La Réunion'&&!content.dataset.liveMap){content.dataset.liveMap='1';mosques();}else if(title!=='Mosquées de La Réunion')delete content.dataset.liveMap;}).observe(content,{childList:true});
})();