// Build: HTML layout → PDF + PNG ต่อหน้า (ใช้ Playwright/Chromium)
// ใช้งาน: node 07-layout/build.js [ชื่อไฟล์ html ใน 07-layout]  (ค่าเริ่มต้น review-sample.html)
const {chromium} = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const name = process.argv[2] || 'review-sample.html';
  const src = path.resolve(__dirname, name);
  const base = path.basename(name, '.html');
  const dist = path.resolve(__dirname, '../08-dist');
  const pngDir = path.join(dist, `${base}-pages`);
  fs.mkdirSync(pngDir, {recursive: true});

  const browser = await chromium.launch();
  const page = await browser.newPage({viewport: {width: 794, height: 1123}, deviceScaleFactor: 2});
  await page.goto('file://' + src, {waitUntil: 'networkidle'});
  await page.evaluate(() => document.fonts.ready);

  await page.pdf({path: path.join(dist, `${base}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true});

  const sections = await page.$$('section.page');
  for (let i = 0; i < sections.length; i++) {
    const id = await sections[i].getAttribute('id');
    await sections[i].screenshot({path: path.join(pngDir, `${String(i + 1).padStart(2, '0')}-${id}.png`)});
  }
  const cover = await page.$('#cover');
  if (cover) await cover.screenshot({path: path.join(dist, 'cover.png')});
  console.log(`PDF: ${base}.pdf · ${sections.length} pages`);
  await browser.close();
})();
