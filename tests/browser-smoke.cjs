const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(root, '.' + pathname);
  if (!file.startsWith(root + path.sep) && file !== path.join(root, 'index.html')) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    if (path.basename(file) === 'index.html') {\n      data = Buffer.from(data.toString('utf8').replace(/\\s*<script src=\"https:\\/\\/cdn\\.jsdelivr\\.net\\/npm\\/@supabase\\/supabase-js[^\"]*\"><\\/script>/g, '').replace(/\\s*<script src=\"auth\\.js[^\"]*\"><\\/script>/g, ''));\n    }\n    res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(4173, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.stack || error.message));
  await page.route('**/auth.js*', route => route.fulfill({ status: 200, contentType: 'text/javascript', body: '/* auth bypassed only in isolated UI test */' }));
  await page.route('**/supabase-js**', route => route.fulfill({ status: 200, contentType: 'text/javascript', body: '/* Supabase bypassed only in isolated UI test */' }));
  await page.route('https://api.aladhan.com/**', route => route.fulfill({
    status: 200, contentType: 'application/json',
    body: JSON.stringify({ code: 200, data: { timings: { Fajr:'04:30', Dhuhr:'12:00', Asr:'15:15', Maghrib:'18:20', Isha:'19:30', Sunrise:'05:45', SolarNoon:'12:00', Sunset:'18:20' } } })
  }));
  await page.route('https://api.alquran.cloud/**', route => {
    const url = new URL(route.request().url());
    let data;
    if (url.pathname.endsWith('/surah')) {
      data = Array.from({length:114}, (_,i)=>({number:i+1,englishName:'Surah '+(i+1),name:'سورة',numberOfAyahs:7,revelationType:'Meccan'}));
    } else if (url.pathname.includes('/page/')) {
      data = [
        {edition:{identifier:'quran-uthmani'},ayahs:[{numberInSurah:1,text:'بِسْمِ اللَّهِ',surah:{number:1}}]},
        {edition:{identifier:'fr.hamidullah'},ayahs:[{numberInSurah:1,text:'Au nom d’Allah',surah:{number:1}}]}
      ];
    } else {
      data = [
        {edition:{identifier:'quran-uthmani'},ayahs:[{numberInSurah:1,text:'بِسْمِ اللَّهِ'}]},
        {edition:{identifier:'fr.hamidullah'},ayahs:[{numberInSurah:1,text:'Au nom d’Allah'}]}
      ];
    }
    return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({code:200,data})});
  });

  try {
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
    await page.evaluate(() => { document.documentElement.dataset.auth = 'app'; });
    await page.locator('.app-shell').waitFor({ state: 'visible' });
    await page.getByText('Bienvenue à la Madrassah').waitFor();
    const pages = ['dashboard','quran','duas','courses','timetable','attendance','messages','documents','enrollment','mosques','qibla','settings'];
    for (const key of pages) {
      await page.locator('button[data-page="' + key + '"]').click();
      await page.waitForFunction(expected => document.getElementById('page-title')?.textContent === expected,
        key === 'dashboard' ? 'Tableau de bord' :
        key === 'quran' ? 'Coran virtuel' :
        key === 'duas' ? 'Douas & Kalimas' :
        key === 'courses' ? 'Cours & devoirs' :
        key === 'timetable' ? 'Emploi du temps' :
        key === 'attendance' ? 'Présences & retards' :
        key === 'messages' ? 'Messagerie' :
        key === 'documents' ? 'Documents' :
        key === 'enrollment' ? 'Inscriptions' :
        key === 'mosques' ? 'Mosquées de La Réunion' :
        key === 'qibla' ? 'Direction de la Qibla' : 'Paramètres');
    }
    await page.locator('button[data-page="dashboard"]').click();
    await page.locator('[data-open-quran]').click();
    await page.getByText('Le Coran virtuel').waitFor();
    if (errors.length) throw new Error('Browser JavaScript errors:\n' + errors.join('\n---\n'));
    console.log('PASS: dashboard visible; all 12 menu destinations open; dashboard Quran shortcut works; no uncaught browser errors.');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
