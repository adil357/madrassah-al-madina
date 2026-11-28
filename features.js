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
root.innerHTML='<h2 class="section-title">Mosquées de La Réunion</h2><p class="section-sub">Carte interactive et annuaire des lieux référencés dans OpenStreetMap.</p><div class="card"><div class="map-tools"><input id="m-search" class="field" placeholder="Rechercher une mosquée ou une commune"><select id="m-town" class="field"><option value="">Toutes les communes</option></select><button id="m-reload" class="action">Actualiser</button></div><div id="mosque-map"></div><p id="m-status" class="map-note">Chargement des données…</p><div id="m-results" class="mosque-results"></div><p class="map-note">Les données sont contributives et peuvent être incomplètes. Signale les erreurs à l’administration.</p></div>';
try{
loadStyle('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');if(!window.L)await loadScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js');
if(map){map.remove();map=null;}map=L.map('mosque-map').setView([-21.115,55.536],9);L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{maxZoom:19,subdomains:'abcd',attribution:'&copy; OpenStreetMap &copy; CARTO'}).addTo(map);
const q='[out:json][timeout:35];(node["amenity"="place_of_worship"]["religion"~"muslim|islam"](-21.4,55.2,-20.8,55.9);way["amenity"="place_of_worship"]["religion"~"muslim|islam"](-21.4,55.2,-20.8,55.9);relation["amenity"="place_of_worship"]["religion"~"muslim|islam"](-21.4,55.2,-20.8,55.9););out center tags;';
let data=null;for(const url of ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(q)});if(r.ok){data=await r.json();break;}}catch(e){}}
if(!data)throw Error('Overpass indisponible');
window.mosquePlaces=data.elements.map(e=>{const t=e.tags||{};return {name:t.name||t['name:fr']||'Mosquée sans nom',town:t['addr:city']||t['addr:town']||t['addr:municipality']||'',address:[t['addr:housenumber'],t['addr:street'],t['addr:postcode'],t['addr:city']||t['addr:town']].filter(Boolean).join(' '),lat:e.lat??e.center?.lat,lon:e.lon??e.center?.lon};}).filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon));
const towns=[...new Set(window.mosquePlaces.map(p=>p.town).filter(Boolean))].sort();document.getElementById('m-town').innerHTML='<option value="">Toutes les communes</option>'+towns.map(t=>'<option>'+esc(t)+'</option>').join('');
const draw=()=>{const q=document.getElementById('m-search').value.toLowerCase(),town=document.getElementById('m-town').value,items=window.mosquePlaces.filter(p=>(!town||p.town===town)&&(p.name+' '+p.town+' '+p.address).toLowerCase().includes(q));markers.forEach(m=>map.removeLayer(m));markers=[];document.getElementById('m-results').innerHTML=items.map(p=>'<article class="mosque-row"><b>'+esc(p.name)+'</b><span>'+esc(p.address||p.town||'Adresse non renseignée')+'</span></article>').join('')||'<div class="empty">Aucun résultat.</div>';items.forEach(p=>markers.push(L.marker([p.lat,p.lon]).addTo(map).bindPopup('<b>'+esc(p.name)+'</b><br>'+esc(p.address||p.town))));if(markers.length)map.fitBounds(L.featureGroup(markers).getBounds().pad(.12),{maxZoom:12});};
draw();document.getElementById('m-search').oninput=draw;document.getElementById('m-town').onchange=draw;document.getElementById('m-reload').onclick=mosques;document.getElementById('m-status').textContent=window.mosquePlaces.length+' lieu(x) trouvé(s) dans OpenStreetMap. Données non exhaustives.';setTimeout(()=>map.invalidateSize(),150);
}catch(e){console.error(e);document.getElementById('m-status').textContent='La carte ou les données ne sont pas disponibles. Réessaie plus tard.';}
}
const content=document.getElementById('page-content');
if(content)new MutationObserver(()=>{const title=document.getElementById('page-title')?.textContent;if(title==='Coran'&&!content.dataset.liveQuran){content.dataset.liveQuran='1';quran();}else if(title!=='Coran')delete content.dataset.liveQuran;if(title==='Mosquées de La Réunion'&&!content.dataset.liveMap){content.dataset.liveMap='1';mosques();}else if(title!=='Mosquées de La Réunion')delete content.dataset.liveMap;}).observe(content,{childList:true});
})();