const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, webkit } = require('playwright');

const root = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(root, pathname === '/' ? 'index.html' : '.' + pathname);
  if (!file.startsWith(root + path.sep) && file !== path.join(root, 'index.html')) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    if (path.basename(file) === 'index.html') {
      data = Buffer.from(data.toString('utf8'));
    }
    res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(4173, '127.0.0.1', resolve));
  const engine = process.env.BROWSER_ENGINE === 'webkit' ? webkit : chromium;
  const browser = await engine.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.stack || error.message));
  await page.route('**/supabase-js*', route => route.fulfill({
    status: 200, contentType: 'text/javascript',
    body: `window.supabase = { createClient: () => {
      const profile = { username:'test-eleve', full_name:'Test Élève', role:'eleve' };
      return {
        auth: {
          getSession: async () => ({ data:{ session:{ user:{ id:'test-user' } } }, error:null }),
          onAuthStateChange: () => ({ data:{ subscription:{ unsubscribe(){} } } }),
          signOut: async () => ({ error:null })
        },
        from: () => {
          const query = {
            select(){ return query; }, eq(){ return query; }, order(){ return query; },
            limit(){ return query; }, in(){ return query; }, update(){ return query; },
            insert(){ return query; }, upsert(){ return query; },
            single: async () => ({ data:profile, error:null }),
            maybeSingle: async () => ({ data:null, error:null }),
            then(resolve, reject){ return Promise.resolve({ data:[], error:null }).then(resolve, reject); }
          };
          return query;
        }
      };
    } };`
  }));
  await page.route('https://api.aladhan.com/**', route => route.fulfill({
    status: 200, contentType: 'application/json',
    body: JSON.stringify({ code: 200, data: { timings: { Fajr:'04:30', Dhuhr:'12:00', Asr:'15:15', Maghrib:'18:20', Isha:'19:30', Sunrise:'05:45', SolarNoon:'12:00', Sunset:'18:20' } } })
  }));
  const requestedAudioAyahs = [];
  await page.route('https://api.alquran.cloud/**', route => {
    const url = new URL(route.request().url());
    const parts = url.pathname.split('/').filter(Boolean);
    let data;
    if (parts[1] === 'ayah') {
      requestedAudioAyahs.push(Number(parts[2]));
      data = { number:Number(parts[2]), audio:'https://audio.test/ayah.mp3' };
    } else if (url.pathname.endsWith('/surah')) {
      data = Array.from({length:114}, (_,i)=>({number:i+1,englishName:'Surah '+(i+1),name:'سورة',numberOfAyahs:7,revelationType:'Meccan'}));
    } else if (parts[1] === 'page') {
      const edition = parts[3];
      data = { number:Number(parts[2]), ayahs:[{
        number:1, numberInSurah:1, text:edition==='quran-uthmani'?'بِسْمِ اللَّهِ':'Au nom d’Allah',
        surah:{number:1,englishName:'Surah 1'}
      }]};
    } else {
      const edition = parts[4] || parts[3];
      data = [{
        edition:{identifier:'quran-uthmani'},ayahs:[{numberInSurah:1,text:'بِسْمِ اللَّهِ',surah:{number:1}}]
      },{
        edition:{identifier:'fr.hamidullah'},ayahs:[{numberInSurah:1,text:'Au nom d’Allah',surah:{number:1}}]
      }];
    }
    return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({code:200,data})});
  });

  try {
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
    await page.locator('.app-shell').waitFor({ state: 'visible', timeout: 10000 });
    await page.getByText('Bienvenue à la Madrassah').waitFor();
    const expected = {
      dashboard:'Tableau de bord', quran:'Coran virtuel', duas:'Douas & Kalimas',
      courses:'Cours & devoirs', timetable:'Emploi du temps', attendance:'Présences & retards',
      messages:'Messagerie', documents:'Documents', enrollment:'Inscriptions',
      mosques:'Mosquées de La Réunion', qibla:'Direction de la Qibla', settings:'Paramètres'
    };
    for (const [key, title] of Object.entries(expected)) {
      await page.locator('button[data-page="' + key + '"]').click();
      await page.waitForFunction(expectedTitle => document.getElementById('page-title')?.textContent === expectedTitle, title);
    }
    await page.locator('button[data-page="dashboard"]').click();
    await page.locator('[data-open-quran]').click();
    await page.getByText('Le Coran virtuel').waitFor();
    await page.locator('.quran-mushaf-page').waitFor({timeout:5000});
    if (!(await page.locator('.quran-mushaf-arabic').textContent()).includes('بِسْمِ اللَّهِ')) {
      throw new Error('Quran page did not render the Arabic verse');
    }
    const sizeSlider = page.locator('#quran-font-size');
    await sizeSlider.fill('48');
    let mushafSize = await page.locator('.quran-mushaf-arabic').evaluate(el => getComputedStyle(el).fontSize);
    if (mushafSize !== '48px') throw new Error('Arabic font size slider did not resize the full Mushaf text: ' + mushafSize);
    await page.locator('[data-quran-mode="surah"]').click();
    await page.locator('.quran-mushaf-arabic').waitFor();
    mushafSize = await page.locator('.quran-mushaf-arabic').evaluate(el => getComputedStyle(el).fontSize);
    if (mushafSize !== '48px') throw new Error('Arabic font size slider did not resize Surah mode: ' + mushafSize);
    await page.locator('[data-quran-mode="verse"]').click();
    await page.locator('.quran-arabic-verse').waitFor();
    const verseSize = await page.locator('.quran-arabic-verse').evaluate(el => getComputedStyle(el).fontSize);
    if (verseSize !== '48px') throw new Error('Arabic font size slider did not resize Verse mode: ' + verseSize);
    await page.evaluate(() => {
      const audio = document.getElementById('quran-audio');
      audio.play = function(){ setTimeout(() => this.dispatchEvent(new Event('ended')), 0); return Promise.resolve(); };
      const target = document.querySelector('.quran-arabic-verse');
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    });
    await page.locator('#quran-play-selection').click();
    await page.waitForFunction(() => document.getElementById('quran-play-selection').textContent.includes('Lire la sélection'));
    if (!requestedAudioAyahs.includes(1)) throw new Error('Selected Quran verse was not sent to audio playback');
    if (errors.length) throw new Error('Browser JavaScript errors:\n' + errors.join('\n---\n'));
    console.log('PASS: mocked Supabase session authenticates; dashboard visible; all 12 menu destinations open; dashboard Quran shortcut works; no uncaught browser errors.');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
