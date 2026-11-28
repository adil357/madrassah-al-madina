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
// Horaires de jama'a communiqués depuis les captures du 28/11/2026.
const prayerRows = `Saint-Denis~Noor-e-Islam~Centre-Ville~111, Rue Marechal Leclerc~05:00,13:15,12:50,17:15,20:30~Oui~Synchronisé avec l'écran de la mosquée
Saint-Denis~Ibadat Khana Montreuil~Montreuil~2, Rue Montreuil~05:00,13:00,12:45,17:45,20:20~Oui~Synchronisé avec l'écran de la mosquée
Saint-Denis~Ibadat Khana Yassine~Mazagran~58, Rue Mazagran~05:00,12:45,12:45,17:00,20:20~Non~27/11/2026
Saint-Denis~Ibadat Khana Bilal~Barachois~18, Rue Jules Auber~04:30,12:45,12:45,18:15,20:15~Oui~Synchronisé avec l'écran de la mosquée
Saint-Denis~Ibadat Khana La source~La Source~Rue Hubert Delisle~04:50,13:00,13:00,17:00,20:15~Non~26/11/2026
Saint-Denis~Ibadat Khana Petite ile~Petite-ile (quartier)~Avenue du Chef de Bataillon Lambert~04:45,12:45,12:55,16:15,20:20~Non~27/11/2026
Saint-Denis~Al Madinah~Lataniers~30, Rue de la Lorraine~05:00,13:00,12:50,17:00,20:30~Oui~Synchronisé avec l'écran de la mosquée
Saint-Denis~Baitoul-Hamd~Moufia~13 rue du Maine~04:50,12:45,12:35,17:45,20:30~Oui~Synchronisé avec l'écran de la mosquée
Saint-Denis~Qouwwatoul Islam~Sainte-Clotilde~58, rue Emile Grimaud~05:00,13:00,12:55,17:15,20:20~Oui~Synchronisé avec l'écran de la mosquée
Saint-Denis~Moussallah zakaria~Cite Ah Soune~20 Cite Ah Soune~04:30,12:30,12:35,17:15,20:15~Non~26/11/2026
Saint-Denis~Moussallah La Montagne~La Montagne~Chemin du Ruisseau Blanc~04:45,13:00,13:00,17:00,20:10~Oui~18/11/2026
Saint-Denis~La Chaumiere~La Chaumiere~~05:00,12:45,12:50,16:31,19:40~Non~16/11/2026
Saint-Denis~ibadat khana Havre de Paix~Sainte-Clotilde~2 rue des fruits à pain~04:30,12:30,--,15:30,20:15~Oui~Synchronisé avec l'écran de la mosquée
Saint-Denis~Centre Imam Shafi~Bas de la riviere~70 Rue de la République~04:40,13:00,12:40,16:15,20:20~Oui~Synchronisé avec l'écran de la mosquée
Sainte-Marie~Masdjid Sainte-Marie~Centre-Ville~Rue de la République~04:50,13:15,13:00,17:00,20:20~Oui~26/11/2026
Sainte-Marie~Salle de priere de l'aeroport~~Ouvert~05:21,13:15,--,17:00,20:30~Oui~31/10/2026
Sainte-Marie~Bait Al-Beauséjour~Beauséjour~405 Avenue du Beau Pays (temporaire)~05:40,13:00,--,16:30,19:30~Oui~11/08/2026
Le Port~Kheir ul masadjd~Centre-Ville~22 rue Jeanne d'arc~05:00,13:00,12:55,17:15,20:30~Oui~Synchronisé avec l'écran de la mosquée
Le Port~Quba~Centre-Ville~15 Rue Saint Paul~05:00,13:30,12:55,17:00,20:30~Non~Synchronisé avec l'écran de la mosquée
Le Port~Chafeite~Centre-Ville~4 Rue de Nimes~04:30,12:50,12:45,16:30,20:10~Oui~Synchronisé avec l'écran de la mosquée
Le Port~Masdjid Issa ABDEREMANE~SIDR~3 Rue Beauharnais~04:30,12:20,13:00,16:00,20:10~Non~27/11/2026
Le Port~Nouroul Houda~Rivière des Galets~13 Rue Jean Moulin~04:30,13:00,13:00,16:00,20:15~Non~27/11/2026
La Possession~Ar-Rahman~Zone industrielle~17 Rue Hanoi~05:00,12:55,12:55,17:30,20:30~Oui~Synchronisé avec l'écran de la mosquée
La Possession~Ibaadat Khana Youssouf~Centre-Ville~14 rue Evariste de Parny~04:45,12:45,12:45,16:30,20:10~Non~27/11/2026
Cilaos~Baitoul khachiine~Centre-Ville~~05:30,13:00,13:00,17:00,19:30~Oui~01/11/2026
Saint-Leu~Ibadat Khana St Leu~Centre-Ville~~05:00,12:50,13:00,17:15,20:00~Oui~16/11/2026
Saint-Paul~Anwaroul Massadjd~Centre-Ville~77 Rue Suffren~05:00,13:15,12:50,17:15,20:30~Oui~Synchronisé avec l'écran de la mosquée
Saint-Paul~Ibadat Khana Fatema~L'Etang~161 Avenue du front de mer~04:45,12:45,12:50,17:30,20:20~Non~23/11/2026
Saint-Paul~Ibadat Khana Noor-e-Habibia~Plateau caillou~14 Rue Paul Ferand~05:00,13:00,12:50,17:15,20:25~Non~25/11/2026
Saint-Paul~Moussalah Bois de Nefles~Bois de Nefle~53 bis, Rue Etienne Regnault~04:50,13:05,--,17:15,20:20~Non~16/11/2026
Saint-Louis~Moubarak~Centre-ville~~05:00,13:15,12:55,17:30,20:30~Oui~Synchronisé avec l'écran de la mosquée
Saint-Louis~Usmania~Bel air~~04:50,12:45,12:45,17:45,20:20~Oui~23/11/2026
Saint-Louis~Moussallah Darouss Salam~Palissade~~04:50,12:35,12:35,17:00,20:20~Non~28/11/2026
Saint-Louis~Moussallah Souleyman~Roche maigre~~04:40,12:25,12:25,17:15,20:20~Non~21/11/2026
Saint-Louis~Moussalah Chafei~Le Gol~56 Rue Prétoria~04:50,12:50,12:40,16:15,20:20~Non~28/11/2026
Saint-Pierre~Ibadat Khana Bois d'olives~Bois d'olives~31 Rue des oliviers~04:45,12:45,12:40,16:30,20:15~Non~19/11/2026
Saint-Pierre~Fatimah~Joli Fond~Chemin Chateau d'Eau~05:00,12:45,12:45,17:15,20:20~Oui~Synchronisé avec l'écran de la mosquée
Saint-Pierre~Atyaboul Massadjid~Centre-Ville~~05:00,13:00,13:00,17:15,20:30~Oui~Synchronisé avec l'écran de la mosquée
Saint-Pierre~Ibadat Khana Youssouf~La Ravine Blanche~109 rue du Four a Chaux~04:55,12:45,--,17:30,20:20~Oui~Synchronisé avec l'écran de la mosquée
Saint-Pierre~Ibadat Khana Hassim~Casabona~Chemin Casabona~04:40,12:40,12:40,17:30,20:20~Non~22/11/2026
Saint-Pierre~Ibadat Khana Amina~Terre-Sainte~26 rue du Frère Denis~05:00,12:45,12:40,17:00,20:25~Oui~27/11/2026
Saint-Pierre~Masdjid Baytous Chafi~Auchan~Rue Augustin Archambaud~04:40,12:40,12:45,16:15,20:15~Oui~25/11/2026
Le Tampon~Moussalah Anas Ibn Malik~SIDR 400~7 impasse Jean Moulin~04:45,13:00,12:40,16:55,20:20~Oui~22/11/2026
Le Tampon~Noor-ul-islam~Centre-ville~72 rue Hubert Delisle~04:55,13:15,13:00,17:30,20:30~Oui~Synchronisé avec l'écran de la mosquée
Le Tampon~Bait oul Hamd~Boulevard lycee~Rue Monseigneur Cleret de Langavant~04:45,12:45,12:40,17:30,20:20~Oui~Synchronisé avec l'écran de la mosquée
Le Tampon~Mousallah Aabida~La Chatoire~30 impasse Édouard Manès~04:50,12:45,12:45,17:00,20:25~Oui~27/11/2026
Petite-Île~Ibadat Khana Petite Ile~Centre-ville~~05:50,12:45,12:55,16:15,19:30~Non~31/07/2026
La Plaine-des-Cafres~Daroul Ouloum Achrafiyah~28eme Km~12 chemin des herbes blanches~05:00,12:45,12:45,16:45,20:45~Oui~24/10/2026
La Plaine-des-Cafres~Moussallah Adam Ibrahim~17eme Km~2 Route des Cafeiers~04:45,12:45,12:45,15:45,20:23~Oui~25/11/2026
Saint-André~Ahsana-ul-Masdjid~Centre-Ville~Avenue ile de France~05:00,13:15,12:50,17:15,20:20~Oui~Synchronisé avec l'écran de la mosquée
Saint-André~Ibadat Khana Cambuston~Cambuston~~04:50,12:50,12:45,17:00,20:15~Non~21/11/2026
Saint-André~Ibadat Khana CCSA~~Ruelle ramachetty / chemin du centre~04:30,13:00,12:45,16:00,20:10~Non~25/11/2026
Saint-André~Moussallah Ashabe Soufa~La gare~Centre commerciale Avenue de la Republique~04:50,12:45,12:40,16:30,20:10~Non~27/11/2026
Saint-André~Bani Ibrahim~~232, Rue Andropolis~05:00,13:00,13:00,17:15,20:15~Non~27/11/2026
Sainte-Suzanne~Moussalah Sainte-Suzanne~Centre-Ville~Rue de la Cayenne~04:20,12:45,13:00,16:35,20:10~Non~25/11/2026
Bras-Panon~Ibadat Khana Mounir~Centre-Ville~57 route national~05:00,13:00,12:45,17:15,20:15~Non~07/11/2026
Saint-Benoît~Mosquee Habibyah~Centre-Ville~12, Rue Louis Brunet~04:55,13:15,12:55,17:15,20:30~Oui~26/11/2026
Saint-Benoît~ibadat khana havre de la paix~~Immeuble Fragrance Rue Conardel~05:30,13:00,12:55,16:45,19:55~Non~28/10/2026
Saint-Benoît~Mosquee Al It-Tihad~ZI Bras Fuzil~6 rue des Violettes~04:30,12:40,12:50,16:00,20:15~Non~22/11/2026
La Plaine-des-Palmistes~Ibadat Khana Daarous Salam~~11 rue Arzal Adolphe~04:50,13:00,13:00,17:30,20:25~Oui~28/11/2026
Commune inconnue~Oumar-Farouq~~Rue du General Lambert~05:00,13:15,13:00,17:15,20:30~Oui~Synchronisé avec l'écran de la mosquée`.split('\n').map(line=>{const [town,name,quartier,address,times,salle,updated]=line.split('~');return {town,name,quartier,address,times:times.split(','),salle,updated};});
window.madinaMosquePrayerData = prayerRows;
if(document.getElementById('page-title')?.textContent==='Tableau de bord')window.initPrayerDashboard?.();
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
known.forEach(place=>{
 const info=prayerRows.find(row=>row.town===place.town && row.name===place.name);
 if(info){
  place.times=[['Fadjr',info.times[0]],['Zohr',info.times[1]],['Djoummah',info.times[2]],['Assr',info.times[3]],['Icha',info.times[4]]];
  place.salle=info.salle;place.updated=info.updated;
  if(info.address && info.address!=='Ouvert'){place.address=info.address+', '+place.town+', La Réunion';place.mapQuery=place.name+', '+info.address+', '+place.town+', La Réunion';place.addressNote='Adresse recopiée depuis les informations de la mosquée.';}
  else if(info.address==='Ouvert'){place.address='Adresse non indiquée (l’application affichait « Ouvert »).';place.addressNote='Adresse non communiquée.';}
  else if(info.address===''){place.address=info.quartier?info.quartier+', '+place.town+', La Réunion':place.town+', La Réunion';place.addressNote='Aucune adresse précise indiquée dans les informations reçues.';}
 }
});
const unknownMosque=prayerRows.find(row=>row.town==='Commune inconnue');
if(unknownMosque && !known.some(p=>p.name===unknownMosque.name)){
 known.push({name:unknownMosque.name,town:unknownMosque.town,quartier:'',address:unknownMosque.address+', La Réunion',mapQuery:unknownMosque.name+', '+unknownMosque.address+', La Réunion',addressNote:'Commune non identifiée ; localisation à confirmer.',times:[['Fadjr',unknownMosque.times[0]],['Zohr',unknownMosque.times[1]],['Djoummah',unknownMosque.times[2]],['Assr',unknownMosque.times[3]],['Icha',unknownMosque.times[4]]],salle:unknownMosque.salle,updated:unknownMosque.updated});
}
root.innerHTML='<div class="mosque-directory">'+
'<div class="mosque-intro"><h2 class="section-title">Mosquées de La Réunion</h2><p class="section-sub">Choisis un secteur, puis une commune pour découvrir les lieux de prière.</p></div>'+
'<section class="mosque-island-card"><div class="mosque-island-heading"><b>La Réunion</b><span>Choisis une région</span></div>'+
'<svg class="mosque-island" viewBox="0 0 600 520" role="img" aria-label="La Réunion divisée en quatre secteurs cliquables"><defs><clipPath id="madina-island-clip"><path d="M170 58 C192 28 230 22 266 42 C300 47 348 49 390 67 C438 86 468 112 480 155 C487 194 506 231 542 269 C562 291 580 311 568 345 C558 378 559 412 553 445 C546 474 502 489 455 499 C402 511 351 492 302 477 C248 460 202 437 164 410 C126 383 99 353 83 318 C69 287 48 262 36 231 C24 201 37 180 64 172 C91 163 94 125 96 94 C124 102 150 88 170 58Z"/></clipPath></defs>'+
'<path class="mosque-island-base" d="M170 58 C192 28 230 22 266 42 C300 47 348 49 390 67 C438 86 468 112 480 155 C487 194 506 231 542 269 C562 291 580 311 568 345 C558 378 559 412 553 445 C546 474 502 489 455 499 C402 511 351 492 302 477 C248 460 202 437 164 410 C126 383 99 353 83 318 C69 287 48 262 36 231 C24 201 37 180 64 172 C91 163 94 125 96 94 C124 102 150 88 170 58Z"/>'+
'<g clip-path="url(#madina-island-clip)"><path class="mosque-region-hit" data-region="Nord" d="M80 10H500L430 205C385 244 320 242 270 215C215 188 175 128 150 35Z"/><path class="mosque-region-hit" data-region="Ouest" d="M10 100L180 155L270 215C280 267 244 317 190 365L110 455L10 350Z"/><path class="mosque-region-hit" data-region="Est" d="M430 50L610 20V410L555 390C430 350 350 286 270 215Z"/><path class="mosque-region-hit" data-region="Sud" d="M110 455L190 365C235 310 254 268 270 215C350 286 430 350 555 390L610 540H50Z"/>'+
'<path class="mosque-region-line" d="M170 58 C190 124 220 187 270 215 C325 247 395 211 430 75"/><path class="mosque-region-line" d="M270 215 C285 263 240 315 190 365 L110 455"/><path class="mosque-region-line" d="M270 215 C350 286 430 350 555 390"/></g>'+
'<path class="mosque-island-outline" d="M170 58 C192 28 230 22 266 42 C300 47 348 49 390 67 C438 86 468 112 480 155 C487 194 506 231 542 269 C562 291 580 311 568 345 C558 378 559 412 553 445 C546 474 502 489 455 499 C402 511 351 492 302 477 C248 460 202 437 164 410 C126 383 99 353 83 318 C69 287 48 262 36 231 C24 201 37 180 64 172 C91 163 94 125 96 94 C124 102 150 88 170 58Z"/>'+
'<g class="mosque-region-label" data-region="Nord"><text x="290" y="130">Nord</text></g><g class="mosque-region-label" data-region="Ouest"><text x="125" y="260">Ouest</text></g><g class="mosque-region-label" data-region="Est"><text x="425" y="275">Est</text></g><g class="mosque-region-label" data-region="Sud"><text x="330" y="425">Sud</text></g></svg>'+'<p class="mosque-map-note">Appuie sur Nord, Sud, Est ou Ouest</p></section>'+
'<div class="mosque-unknown-entry"><button id="madina-unknown-town" class="action" type="button">Voir Oumar-Farouq · commune à confirmer</button></div>'+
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
document.getElementById('madina-prayer-times').innerHTML=place.times?'<div class="mosque-prayer-card"><b>Horaires de prière en groupe (jama’a)</b><div class="mosque-prayer-times">'+place.times.map(t=>'<span><b>'+esc(t[0])+'</b><small>'+esc(t[1])+'</small></span>').join('')+'</div><p class="mosque-prayer-source">Salle pour les femmes : '+esc(place.salle||'Non renseigné')+' · Dernière mise à jour : '+esc(place.updated||'Date non communiquée')+'</p></div>':'';
detailPanel.scrollIntoView({behavior:'smooth',block:'nearest'});
}
document.querySelectorAll('.mosque-region-hit,.mosque-region-label').forEach(el=>el.addEventListener('click',()=>showRegion(el.dataset.region)));
document.getElementById('madina-back-island').addEventListener('click',()=>{citiesPanel.hidden=true;document.querySelectorAll('.mosque-region-hit,.mosque-region-label').forEach(el=>el.classList.remove('active'));});
document.getElementById('madina-back-cities').addEventListener('click',()=>{listPanel.hidden=true;detailPanel.hidden=true;citiesPanel.hidden=false;});
document.getElementById('madina-close-detail').addEventListener('click',()=>detailPanel.hidden=true);
document.getElementById('madina-search').addEventListener('input',renderTown);
document.getElementById('madina-unknown-town')?.addEventListener('click',()=>showTown('Commune inconnue'));
}
const content=document.getElementById('page-content');
if(content)new MutationObserver(()=>{const title=document.getElementById('page-title')?.textContent;if(title==='Coran'&&!content.dataset.liveQuran){content.dataset.liveQuran='1';quran();}else if(title!=='Coran')delete content.dataset.liveQuran;if(title==='Mosquées de La Réunion'&&!content.dataset.liveMap){content.dataset.liveMap='1';mosques();}else if(title!=='Mosquées de La Réunion')delete content.dataset.liveMap;}).observe(content,{childList:true});
})();