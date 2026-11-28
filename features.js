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
const regions={'Nord':['Saint-Denis','Sainte-Marie','Sainte-Suzanne'],'Sud':['Saint-Pierre','Le Tampon','La Plaine-des-Cafres','Saint-Joseph','Petite-Île','Saint-Louis','L’Étang-Salé','Les Avirons','Entre-Deux','Cilaos','Saint-Philippe'],'Est':['Saint-André','Bras-Panon','Saint-Benoît','Sainte-Rose','Salazie','La Plaine-des-Palmistes'],'Ouest':['Saint-Paul','Le Port','La Possession','Trois-Bassins','Saint-Leu']};
const known=[
{name:"Noor-e-Islam",town:"Saint-Denis",quartier:"Centre-Ville",address:"Centre-Ville, Saint-Denis, La Réunion",mapQuery:"Noor-e-Islam, Centre-Ville, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Montreuil",town:"Saint-Denis",quartier:"Montreuil",address:"Montreuil, Saint-Denis, La Réunion",mapQuery:"Ibadat Khana Montreuil, Montreuil, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Yassine",town:"Saint-Denis",quartier:"Mazagran",address:"Mazagran, Saint-Denis, La Réunion",mapQuery:"Ibadat Khana Yassine, Mazagran, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Bilal",town:"Saint-Denis",quartier:"Barachois",address:"Barachois, Saint-Denis, La Réunion",mapQuery:"Ibadat Khana Bilal, Barachois, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana La source",town:"Saint-Denis",quartier:"La Source",address:"La Source, Saint-Denis, La Réunion",mapQuery:"Ibadat Khana La source, La Source, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Petite ile",town:"Saint-Denis",quartier:"Petite-ile",address:"Petite-ile, Saint-Denis, La Réunion",mapQuery:"Ibadat Khana Petite ile, Petite-ile, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Al Madinah",town:"Saint-Denis",quartier:"Lataniers",address:"Lataniers, Saint-Denis, La Réunion",mapQuery:"Al Madinah, Lataniers, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Baitoul-Hamd",town:"Saint-Denis",quartier:"Moufia",address:"Moufia, Saint-Denis, La Réunion",mapQuery:"Baitoul-Hamd, Moufia, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Qouwwatoul Islam",town:"Saint-Denis",quartier:"Sainte-Clotilde",address:"Sainte-Clotilde, Saint-Denis, La Réunion",mapQuery:"Qouwwatoul Islam, Sainte-Clotilde, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Moussallah zakaria",town:"Saint-Denis",quartier:"Cite Ah Soune",address:"Cite Ah Soune, Saint-Denis, La Réunion",mapQuery:"Moussallah zakaria, Cite Ah Soune, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Moussallah La Montagne",town:"Saint-Denis",quartier:"La Montagne",address:"La Montagne, Saint-Denis, La Réunion",mapQuery:"Moussallah La Montagne, La Montagne, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"La Chaumiere",town:"Saint-Denis",quartier:"La Chaumiere",address:"La Chaumiere, Saint-Denis, La Réunion",mapQuery:"La Chaumiere, La Chaumiere, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"ibadat khana Havre de Paix",town:"Saint-Denis",quartier:"Sainte-Clotilde",address:"Sainte-Clotilde, Saint-Denis, La Réunion",mapQuery:"ibadat khana Havre de Paix, Sainte-Clotilde, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Centre Imam Shafi",town:"Saint-Denis",quartier:"Bas de la riviere",address:"Bas de la riviere, Saint-Denis, La Réunion",mapQuery:"Centre Imam Shafi, Bas de la riviere, Saint-Denis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Masdjid Sainte-Marie",town:"Sainte-Marie",quartier:"Centre-Ville",address:"Centre-Ville, Sainte-Marie, La Réunion",mapQuery:"Masdjid Sainte-Marie, Centre-Ville, Sainte-Marie, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Salle de priere de l'aeroport",town:"Sainte-Marie",quartier:"",address:"Sainte-Marie, La Réunion",mapQuery:"Salle de priere de l'aeroport, Sainte-Marie, La Réunion",addressNote:"Aucun quartier ni numéro d’adresse indiqué dans l’annuaire fourni."},
{name:"Bait Al-Beauséjour",town:"Sainte-Marie",quartier:"Beauséjour",address:"Beauséjour, Sainte-Marie, La Réunion",mapQuery:"Bait Al-Beauséjour, Beauséjour, Sainte-Marie, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Kheir ul masadjd",town:"Le Port",quartier:"Centre-Ville",address:"Centre-Ville, Le Port, La Réunion",mapQuery:"Kheir ul masadjd, Centre-Ville, Le Port, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Quba",town:"Le Port",quartier:"Centre-Ville",address:"Centre-Ville, Le Port, La Réunion",mapQuery:"Quba, Centre-Ville, Le Port, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Chafeite",town:"Le Port",quartier:"Centre-Ville",address:"Centre-Ville, Le Port, La Réunion",mapQuery:"Chafeite, Centre-Ville, Le Port, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Masdjid Issa ABDEREMANE",town:"Le Port",quartier:"SIDR",address:"SIDR, Le Port, La Réunion",mapQuery:"Masdjid Issa ABDEREMANE, SIDR, Le Port, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Nouroul Houda",town:"Le Port",quartier:"Rivière des Galets",address:"Rivière des Galets, Le Port, La Réunion",mapQuery:"Nouroul Houda, Rivière des Galets, Le Port, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ar-Rahman",town:"La Possession",quartier:"Zone industrielle",address:"Zone industrielle, La Possession, La Réunion",mapQuery:"Ar-Rahman, Zone industrielle, La Possession, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibaadat Khana Youssouf",town:"La Possession",quartier:"Centre-Ville",address:"Centre-Ville, La Possession, La Réunion",mapQuery:"Ibaadat Khana Youssouf, Centre-Ville, La Possession, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Baitoul khachiine",town:"Cilaos",quartier:"Centre-Ville",address:"Centre-Ville, Cilaos, La Réunion",mapQuery:"Baitoul khachiine, Centre-Ville, Cilaos, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana St Leu",town:"Saint-Leu",quartier:"Centre-Ville",address:"Centre-Ville, Saint-Leu, La Réunion",mapQuery:"Ibadat Khana St Leu, Centre-Ville, Saint-Leu, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Anwaroul Massadjd",town:"Saint-Paul",quartier:"Centre-Ville",address:"Centre-Ville, Saint-Paul, La Réunion",mapQuery:"Anwaroul Massadjd, Centre-Ville, Saint-Paul, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Fatema",town:"Saint-Paul",quartier:"L'Etang",address:"L'Etang, Saint-Paul, La Réunion",mapQuery:"Ibadat Khana Fatema, L'Etang, Saint-Paul, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Noor-e-Habibia",town:"Saint-Paul",quartier:"Plateau caillou",address:"Plateau caillou, Saint-Paul, La Réunion",mapQuery:"Ibadat Khana Noor-e-Habibia, Plateau caillou, Saint-Paul, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Moussalah Bois de Nefles",town:"Saint-Paul",quartier:"Bois de Nefle",address:"Bois de Nefle, Saint-Paul, La Réunion",mapQuery:"Moussalah Bois de Nefles, Bois de Nefle, Saint-Paul, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Moubarak",town:"Saint-Louis",quartier:"Centre-ville",address:"Centre-ville, Saint-Louis, La Réunion",mapQuery:"Moubarak, Centre-ville, Saint-Louis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Usmania",town:"Saint-Louis",quartier:"Bel air",address:"Bel air, Saint-Louis, La Réunion",mapQuery:"Usmania, Bel air, Saint-Louis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Moussallah Darouss Salam",town:"Saint-Louis",quartier:"Palissade",address:"Palissade, Saint-Louis, La Réunion",mapQuery:"Moussallah Darouss Salam, Palissade, Saint-Louis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Moussallah Souleyman",town:"Saint-Louis",quartier:"Roche maigre",address:"Roche maigre, Saint-Louis, La Réunion",mapQuery:"Moussallah Souleyman, Roche maigre, Saint-Louis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Moussalah Chafei",town:"Saint-Louis",quartier:"Le Gol",address:"Le Gol, Saint-Louis, La Réunion",mapQuery:"Moussalah Chafei, Le Gol, Saint-Louis, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Bois d'olives",town:"Saint-Pierre",quartier:"Bois d'olives",address:"Bois d'olives, Saint-Pierre, La Réunion",mapQuery:"Ibadat Khana Bois d'olives, Bois d'olives, Saint-Pierre, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Fatimah",town:"Saint-Pierre",quartier:"Joli Fond",address:"Joli Fond, Saint-Pierre, La Réunion",mapQuery:"Fatimah, Joli Fond, Saint-Pierre, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Atyaboul Massadjid",town:"Saint-Pierre",quartier:"Centre-Ville",address:"Centre-Ville, Saint-Pierre, La Réunion",mapQuery:"Atyaboul Massadjid, Centre-Ville, Saint-Pierre, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Youssouf",town:"Saint-Pierre",quartier:"La Ravine Blanche",address:"La Ravine Blanche, Saint-Pierre, La Réunion",mapQuery:"Ibadat Khana Youssouf, La Ravine Blanche, Saint-Pierre, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Hassim",town:"Saint-Pierre",quartier:"Casabona",address:"Casabona, Saint-Pierre, La Réunion",mapQuery:"Ibadat Khana Hassim, Casabona, Saint-Pierre, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Amina",town:"Saint-Pierre",quartier:"Terre-Sainte",address:"Terre-Sainte, Saint-Pierre, La Réunion",mapQuery:"Ibadat Khana Amina, Terre-Sainte, Saint-Pierre, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Masdjid Baytous Chafi",town:"Saint-Pierre",quartier:"Auchan",address:"Auchan, Saint-Pierre, La Réunion",mapQuery:"Masdjid Baytous Chafi, Auchan, Saint-Pierre, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Moussalah Anas Ibn Malik",town:"Le Tampon",quartier:"SIDR 400",address:"SIDR 400, Le Tampon, La Réunion",mapQuery:"Moussalah Anas Ibn Malik, SIDR 400, Le Tampon, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Noor-ul-islam",town:"Le Tampon",quartier:"Centre-ville",address:"Centre-ville, Le Tampon, La Réunion",mapQuery:"Noor-ul-islam, Centre-ville, Le Tampon, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Bait oul Hamd",town:"Le Tampon",quartier:"Boulevard lycee",address:"Boulevard lycee, Le Tampon, La Réunion",mapQuery:"Bait oul Hamd, Boulevard lycee, Le Tampon, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Mousallah Aabida",town:"Le Tampon",quartier:"La Chatoire",address:"La Chatoire, Le Tampon, La Réunion",mapQuery:"Mousallah Aabida, La Chatoire, Le Tampon, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Petite Ile",town:"Petite-Île",quartier:"Centre-ville",address:"Centre-ville, Petite-Île, La Réunion",mapQuery:"Ibadat Khana Petite Ile, Centre-ville, Petite-Île, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Daroul Ouloum Achrafiyah",town:"La Plaine-des-Cafres",quartier:"28eme Km",address:"28eme Km, La Plaine-des-Cafres, La Réunion",mapQuery:"Daroul Ouloum Achrafiyah, 28eme Km, La Plaine-des-Cafres, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Moussallah Adam Ibrahim",town:"La Plaine-des-Cafres",quartier:"17eme Km",address:"17eme Km, La Plaine-des-Cafres, La Réunion",mapQuery:"Moussallah Adam Ibrahim, 17eme Km, La Plaine-des-Cafres, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ahsana-ul-Masdjid",town:"Saint-André",quartier:"Centre-Ville",address:"Centre-Ville, Saint-André, La Réunion",mapQuery:"Ahsana-ul-Masdjid, Centre-Ville, Saint-André, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Cambuston",town:"Saint-André",quartier:"Cambuston",address:"Cambuston, Saint-André, La Réunion",mapQuery:"Ibadat Khana Cambuston, Cambuston, Saint-André, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana CCSA",town:"Saint-André",quartier:"",address:"Saint-André, La Réunion",mapQuery:"Ibadat Khana CCSA, Saint-André, La Réunion",addressNote:"Aucun quartier ni numéro d’adresse indiqué dans l’annuaire fourni."},
{name:"Moussallah Ashabe Soufa",town:"Saint-André",quartier:"La gare",address:"La gare, Saint-André, La Réunion",mapQuery:"Moussallah Ashabe Soufa, La gare, Saint-André, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Bani Ibrahim",town:"Saint-André",quartier:"",address:"Saint-André, La Réunion",mapQuery:"Bani Ibrahim, Saint-André, La Réunion",addressNote:"Aucun quartier ni numéro d’adresse indiqué dans l’annuaire fourni."},
{name:"Moussalah Sainte-Suzanne",town:"Sainte-Suzanne",quartier:"Centre-Ville",address:"Centre-Ville, Sainte-Suzanne, La Réunion",mapQuery:"Moussalah Sainte-Suzanne, Centre-Ville, Sainte-Suzanne, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Mounir",town:"Bras-Panon",quartier:"Centre-Ville",address:"Centre-Ville, Bras-Panon, La Réunion",mapQuery:"Ibadat Khana Mounir, Centre-Ville, Bras-Panon, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Mosquee Habibyah",town:"Saint-Benoît",quartier:"Centre-Ville",address:"Centre-Ville, Saint-Benoît, La Réunion",mapQuery:"Mosquee Habibyah, Centre-Ville, Saint-Benoît, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"ibadat khana havre de la paix",town:"Saint-Benoît",quartier:"",address:"Saint-Benoît, La Réunion",mapQuery:"ibadat khana havre de la paix, Saint-Benoît, La Réunion",addressNote:"Aucun quartier ni numéro d’adresse indiqué dans l’annuaire fourni."},
{name:"Mosquee Al It-Tihad",town:"Saint-Benoît",quartier:"ZI Bras Fuzil",address:"ZI Bras Fuzil, Saint-Benoît, La Réunion",mapQuery:"Mosquee Al It-Tihad, ZI Bras Fuzil, Saint-Benoît, La Réunion",addressNote:"Quartier indiqué dans l’annuaire fourni ; adresse exacte non renseignée."},
{name:"Ibadat Khana Daarous Salam",town:"La Plaine-des-Palmistes",quartier:"",address:"La Plaine-des-Palmistes, La Réunion",mapQuery:"Ibadat Khana Daarous Salam, La Plaine-des-Palmistes, La Réunion",addressNote:"Commune indiquée ; quartier et adresse exacte non renseignés."}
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
const wanted=norm(town);
townPlaces=known.filter(p=>norm(p.town)===wanted);
if(!townPlaces.length){
const aliases={'saint denis':'Saint-Denis','st denis':'Saint-Denis','saint denis ':'Saint-Denis'};
const canonical=aliases[wanted]||town;
townPlaces=known.filter(p=>norm(p.town)===norm(canonical));
}
renderTown();
}
function renderTown(){
const term=norm(document.getElementById('madina-search').value);
const items=townPlaces.filter(p=>norm(p.name+' '+(p.quartier||'')).includes(term));
document.getElementById('madina-status').textContent=items.length+' lieu(x) enregistré(s) affiché(s) pour '+activeTown+'.';
document.getElementById('madina-results').innerHTML=items.map((p,index)=>'<button class="mosque-row" data-place="'+index+'"><span><b>'+esc(p.name)+(p.quartier?' ('+esc(p.quartier)+')':'')+'</b></span><span class="mosque-chevron">›</span></button>').join('')||'<div class="empty">Aucun lieu de prière enregistré pour cette commune pour le moment.</div>';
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