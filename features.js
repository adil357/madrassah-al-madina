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
{name:'Masdjid Sainte-Marie',town:'Sainte-Marie',address:'Centre-Ville'},
{name:"Salle de prière de l'aéroport",town:'Sainte-Marie',address:"Aeroport Roland-Garros"},
{name:'Bait Al-Beauséjour',town:'Sainte-Marie',address:'Beausejour'},
{name:'Mousallah Sainte-Suzanne',town:'Sainte-Suzanne',address:'Rue de la Cayenne',times:[['Fadjr','04:20'],['Zohr','12:45'],['Joumm.','13:00'],['Assr','16:35'],['Icha','20:10']],updated:'25/11/2026'}
];
root.innerHTML='<div class="mosque-directory">'+
'<div class="mosque-intro"><h2 class="section-title">Mosquées de La Réunion</h2><p class="section-sub">Choisis un secteur, puis une commune pour découvrir les lieux de prière.</p></div>'+
'<section class="mosque-island-card"><div class="mosque-island-heading"><b>La Réunion</b><span>Choisis une région</span></div>'+
'<svg class="mosque-island" viewBox="0 0 600 520" role="img" aria-label="Illustration interactive de La Réunion divisée en quatre secteurs"><defs><clipPath id="madina-island-clip"><path d="M170 58 C205 28 244 35 278 54 C324 61 378 65 421 91 C465 118 482 159 478 201 C489 240 520 280 550 307 C565 326 548 365 539 401 C536 437 548 461 518 478 C472 506 405 500 352 486 C296 470 245 450 203 424 C165 402 137 373 111 342 C81 306 65 275 54 238 C40 205 52 183 82 176 C104 167 105 129 107 99 C130 105 153 89 170 58Z"/></clipPath></defs>'+
'<path class="mosque-island-base" d="M170 58 C205 28 244 35 278 54 C324 61 378 65 421 91 C465 118 482 159 478 201 C489 240 520 280 550 307 C565 326 548 365 539 401 C536 437 548 461 518 478 C472 506 405 500 352 486 C296 470 245 450 203 424 C165 402 137 373 111 342 C81 306 65 275 54 238 C40 205 52 183 82 176 C104 167 105 129 107 99 C130 105 153 89 170 58Z"/>'+
'<g clip-path="url(#madina-island-clip)"><path class="mosque-region-part" data-region="Nord" d="M80 20H470L430 220H282C225 210 170 150 80 20Z"/><path class="mosque-region-part" data-region="Ouest" d="M10 100L190 175L282 220L177 318L90 410L10 350Z"/><path class="mosque-region-part" data-region="Est" d="M430 80L600 30V390L540 378L282 220Z"/><path class="mosque-region-part" data-region="Sud" d="M90 410L177 318L282 220L540 378L600 540H70Z"/>'+
'<path class="mosque-region-line" d="M190 42C211 125 228 190 282 220C327 246 397 206 427 88"/><path class="mosque-region-line" d="M282 220C270 265 220 310 177 318L95 405"/><path class="mosque-region-line" d="M282 220C338 279 420 350 540 378"/></g>'+
'<path class="mosque-island-outline" d="M170 58 C205 28 244 35 278 54 C324 61 378 65 421 91 C465 118 482 159 478 201 C489 240 520 280 550 307 C565 326 548 365 539 401 C536 437 548 461 518 478 C472 506 405 500 352 486 C296 470 245 450 203 424 C165 402 137 373 111 342 C81 306 65 275 54 238 C40 205 52 183 82 176 C104 167 105 129 107 99 C130 105 153 89 170 58Z"/>'+
'<g class="mosque-region-label" data-region="Nord"><text x="290" y="130">Nord</text></g><g class="mosque-region-label" data-region="Ouest"><text x="120" y="255">Ouest</text></g><g class="mosque-region-label" data-region="Est"><text x="420" y="270">Est</text></g><g class="mosque-region-label" data-region="Sud"><text x="325" y="415">Sud</text></g></svg>'+'<p class="mosque-map-note">Appuie sur Nord, Sud, Est ou Ouest</p></section>'+
'<section id="madina-cities" class="mosque-panel" hidden><div class="mosque-panel-heading"><div><h3 id="madina-region-title"></h3><p>Choisis une commune</p></div><button id="madina-back-island" class="action">Retour</button></div><div id="madina-city-list" class="mosque-city-list"></div></section>'+
'<section id="madina-list" class="mosque-panel" hidden><div class="mosque-panel-heading"><div><h3 id="madina-town-title"></h3><p id="madina-town-subtitle">Lieux de prière</p></div><button id="madina-back-cities" class="action">Retour aux communes</button></div><input id="madina-search" class="field mosque-search" placeholder="Rechercher une mosquée"><p id="madina-status" class="mosque-map-note">Chargement…</p><div id="madina-results" class="mosque-results"></div></section>'+
'<section id="madina-detail" class="mosque-panel mosque-detail" hidden><div class="mosque-panel-heading"><div><span class="mosque-kicker">INFORMATIONS</span><h3 id="madina-detail-name"></h3></div><button id="madina-close-detail" class="action">Fermer</button></div><p id="madina-detail-address"></p><div id="madina-prayer-times"></div></section>'+
'<p class="map-note">Les informations peuvent être incomplètes. Les lieux confirmés dans l’annuaire sont affichés en priorité.</p></div>';
let activeTown='',townPlaces=[];
const norm=v=>(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const citiesPanel=document.getElementById('madina-cities'),listPanel=document.getElementById('madina-list'),detailPanel=document.getElementById('madina-detail');
function showRegion(region){
listPanel.hidden=true;detailPanel.hidden=true;citiesPanel.hidden=false;
document.getElementById('madina-region-title').textContent='Communes du secteur '+region;
document.getElementById('madina-city-list').innerHTML=regions[region].map(city=>'<button class="mosque-city" data-city="'+esc(city)+'"><span>'+esc(city)+'</span><small>Voir les mosquées →</small></button>').join('');
document.querySelectorAll('.mosque-region-part,.mosque-region-label').forEach(el=>el.classList.toggle('active',el.dataset.region===region));
document.querySelectorAll('[data-city]').forEach(btn=>btn.addEventListener('click',()=>showTown(btn.dataset.city)));
}
async function showTown(town){
activeTown=town;detailPanel.hidden=true;citiesPanel.hidden=true;listPanel.hidden=false;
document.getElementById('madina-town-title').textContent='Mosquées de '+town;
document.getElementById('madina-town-subtitle').textContent='Lieux de prière de la commune';
document.getElementById('madina-status').textContent='Recherche des mosquées…';
document.getElementById('madina-results').innerHTML='';document.getElementById('madina-search').value='';
townPlaces=known.filter(p=>norm(p.town)===norm(town));
const query='[out:json][timeout:25];area["name"="'+town+'"]["boundary"="administrative"]->.a;(node(area.a)["amenity"="place_of_worship"]["religion"~"muslim|islam"];way(area.a)["amenity"="place_of_worship"]["religion"~"muslim|islam"];relation(area.a)["amenity"="place_of_worship"]["religion"~"muslim|islam"];);out center tags;';
for(const endpoint of ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){
try{const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(query)});if(!response.ok)continue;const data=await response.json();const extra=data.elements.map(e=>{const t=e.tags||{};return{name:t.name||t['name:fr']||'Mosquée sans nom',town:town,address:[t['addr:housenumber'],t['addr:street'],t['addr:postcode'],t['addr:city']||town].filter(Boolean).join(' ')};});extra.forEach(p=>{if(!townPlaces.some(k=>norm(k.name)===norm(p.name)))townPlaces.push(p);});break;}catch(e){}
}
if(activeTown!==town)return;renderTown();
}
function renderTown(){
const term=norm(document.getElementById('madina-search').value);
const items=townPlaces.filter(p=>norm(p.name+' '+p.address).includes(term));
document.getElementById('madina-status').textContent=items.length+' lieu(x) affiché(s) pour '+activeTown+'.';
document.getElementById('madina-results').innerHTML=items.map((p,index)=>'<button class="mosque-row" data-place="'+index+'"><span><b>'+esc(p.name)+'</b><small>'+esc(p.address||p.town)+'</small></span><span class="mosque-chevron">›</span></button>').join('')||'<div class="empty">Aucune mosquée référencée pour cette commune pour le moment.</div>';
document.querySelectorAll('[data-place]').forEach(btn=>btn.addEventListener('click',()=>showPlace(items[Number(btn.dataset.place)])));
}
function showPlace(place){
detailPanel.hidden=false;document.getElementById('madina-detail-name').textContent=place.name;document.getElementById('madina-detail-address').textContent=place.address||place.town;
document.getElementById('madina-prayer-times').innerHTML=place.times?'<div class="mosque-prayer-card"><b>Horaires de prière</b><div class="mosque-prayer-times">'+place.times.map(t=>'<span><b>'+esc(t[0])+'</b><small>'+esc(t[1])+'</small></span>').join('')+'</div><p class="mosque-prayer-source">Mise à jour : '+esc(place.updated)+'</p></div>':'';
detailPanel.scrollIntoView({behavior:'smooth',block:'nearest'});
}
document.querySelectorAll('.mosque-region-part,.mosque-region-label').forEach(el=>el.addEventListener('click',()=>showRegion(el.dataset.region)));
document.getElementById('madina-back-island').addEventListener('click',()=>{citiesPanel.hidden=true;document.querySelectorAll('.mosque-region-part,.mosque-region-label').forEach(el=>el.classList.remove('active'));});
document.getElementById('madina-back-cities').addEventListener('click',()=>{listPanel.hidden=true;detailPanel.hidden=true;citiesPanel.hidden=false;});
document.getElementById('madina-close-detail').addEventListener('click',()=>detailPanel.hidden=true);
document.getElementById('madina-search').addEventListener('input',renderTown);
}
const content=document.getElementById('page-content');
if(content)new MutationObserver(()=>{const title=document.getElementById('page-title')?.textContent;if(title==='Coran'&&!content.dataset.liveQuran){content.dataset.liveQuran='1';quran();}else if(title!=='Coran')delete content.dataset.liveQuran;if(title==='Mosquées de La Réunion'&&!content.dataset.liveMap){content.dataset.liveMap='1';mosques();}else if(title!=='Mosquées de La Réunion')delete content.dataset.liveMap;}).observe(content,{childList:true});
})();