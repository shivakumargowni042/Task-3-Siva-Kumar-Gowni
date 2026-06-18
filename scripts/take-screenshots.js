const puppeteer = require('puppeteer-core');
const path = require('path');

const SCREENSHOTS_DIR = path.join(__dirname, '..', 'screenshots');
const HTML_PATH = 'file:///' + path.join(__dirname, '..', 'index.html').replace(/\\/g, '/');
function detectChromePath() {
  var paths = [];
  if(process.platform === 'win32'){
    paths.push('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe');
    paths.push('C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe');
    paths.push(process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe');
  } else if(process.platform === 'darwin'){
    paths.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
  } else {
    paths.push('/usr/bin/google-chrome');
    paths.push('/usr/bin/chromium-browser');
    paths.push('/usr/bin/chromium');
  }
  for(var i = 0; i < paths.length; i++){
    try { require('fs').accessSync(paths[i]); return paths[i]; }
    catch(e) { /* not found */ }
  }
  console.error('Chrome not found. Set CHROME_PATH env var or install Google Chrome.');
  process.exit(1);
}
const CHROME_PATH = process.env.CHROME_PATH || detectChromePath();

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // ── 01: Intro Animation ──
  console.log('01 — Intro animation with particle canvas...');
  await page.goto(HTML_PATH, { waitUntil: 'networkidle0' });
  // Let particles converge and logo appear (frame ~60-75 is converged + logo shown)
  await delay(3800);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '01_intro_animation.png'), fullPage: false });
  console.log('  ✔ 01_intro_animation.png');

  // Wait for intro to fully finish and landing to fade in
  await delay(5500);

  // ── 02: Landing Hero ──
  console.log('02 — Landing page hero section...');
  await page.evaluate(() => window.scrollTo(0, 0));
  await delay(1000);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '02_landing_hero.png'), fullPage: false });
  console.log('  ✔ 02_landing_hero.png');

  // ── 03: How It Works ──
  console.log('03 — How It Works steps section...');
  await page.evaluate(() => {
    document.getElementById('how').scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await delay(800);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '03_how_it_works.png'), fullPage: false });
  console.log('  ✔ 03_how_it_works.png');

  // ── 04: About Section ──
  console.log('04 — About / feature cards section...');
  await page.evaluate(() => {
    document.getElementById('about').scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await delay(800);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '04_about_section.png'), fullPage: false });
  console.log('  ✔ 04_about_section.png');

  // ── 05: Login Screen ──
  console.log('05 — Login / Sign-up modal...');
  await page.evaluate(() => {
    document.getElementById('site').classList.remove('active', 'show');
    document.getElementById('login-screen').classList.add('active');
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
  });
  await delay(1000);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '05_login_screen.png'), fullPage: false });
  console.log('  ✔ 05_login_screen.png');

  // ── 06: App Dashboard ──
  console.log('06 — Main app dashboard...');
  await page.evaluate(() => {
    localStorage.setItem('ss_user', 'John Smith');
    localStorage.setItem('ss_users', JSON.stringify([{ name: 'John Smith', email: 'john@test.com', password: 'test123' }]));
  });
  await page.goto(HTML_PATH, { waitUntil: 'networkidle0' });
  await delay(7500);
  await page.evaluate(() => { goToApp(); });
  await delay(1200);
  // Use demo button to fill skills
  await page.evaluate(() => { document.getElementById('demoBtn').click(); });
  await delay(800);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '06_app_dashboard.png'), fullPage: false });
  console.log('  ✔ 06_app_dashboard.png');

  // ── 07: Skill Autocomplete ──
  console.log('07 — Skill input with autocomplete dropdown...');
  await page.click('#skillInput');
  await delay(500);
  await page.type('#skillInput', 'Rea', { delay: 100 });
  await delay(800);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '07_skill_autocomplete.png'), fullPage: false });
  console.log('  ✔ 07_skill_autocomplete.png');

  // ── 08: Results Cards ──
  console.log('08 — Match result cards...');
  await page.evaluate(() => {
    document.getElementById('skillInput').value = '';
    document.getElementById('autocomplete').classList.remove('open');
  });
  await delay(400);
  await page.evaluate(() => {
    document.getElementById('findBtn').click();
  });
  await delay(2500);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '08_results_cards.png'), fullPage: false });
  console.log('  ✔ 08_results_cards.png');

  // ── 09: Skills Gap Chart ──
  console.log('09 — Skills gap bar chart...');
  await page.evaluate(() => {
    document.getElementById('chartSection').scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await delay(800);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '09_skills_gap_chart.png'), fullPage: false });
  console.log('  ✔ 09_skills_gap_chart.png');

  // ── 10: Market Insights ──
  console.log('10 — Job market insights and learn links...');
  await page.evaluate(() => {
    document.getElementById('marketSection').scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await delay(800);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '10_market_insights.png'), fullPage: false });
  console.log('  ✔ 10_market_insights.png');

  await browser.close();
  console.log('\nAll 10 screenshots captured successfully!');
})();
