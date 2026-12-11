// Build: HTML layout → PDF + PNG ต่อหน้า (ใช้ Playwright/Chromium)
// ใช้งาน: node 07-layout/build.js [ไฟล์ html ใน 07-layout]   ค่าเริ่มต้น book.html
//
// รองรับในไฟล์ html:
//   <!--include:parts/xx.html-->   รวมไฟล์ย่อย
//   {{H:ซ้าย|ขวา}}                 หัวกระดาษ
//   {{F:ข้อความ}}                  ท้ายกระดาษ + เลขหน้าอัตโนมัติ
//   <span class="pg" data-ref="id">  เลขหน้าสารบัญ เติมจากตำแหน่งจริงของ section#id
const {chromium} = require('playwright');
const path = require('path');
const fs = require('fs');

const LINKS = JSON.parse(fs.readFileSync(path.join(__dirname, '../00-plan/links.json'), 'utf8'));
// {{SHOT:S06|คำอธิบาย|สูง mm}} → ภาพหน้าจอจริงจากเจ้าของโปรเจกต์ (05-assets/screenshots/owner/S06.png)
// ถ้ายังไม่มีไฟล์ จะแสดงกรอบแดงพร้อมรหัสภาพ เพื่อไม่ต้องสร้างภาพปลอม
const SHOT_MISSING = [];
function shot(_, id, desc, h) {
  const f = path.join(__dirname, '..', '05-assets', 'screenshots', 'owner', id + '.png');
  if (fs.existsSync(f)) return `<figure class="owner-shot"><div class="shot"><img src="../05-assets/screenshots/owner/${id}.png" alt=""></div><figcaption><b>ภาพ ${id}</b>${desc}</figcaption></figure>`;
  SHOT_MISSING.push(id);
  return `<div class="todo shot-todo" style="height:${h}mm"><b>รอภาพหน้าจอจริง ${id}</b><span>${desc}</span></div>`;
}
// {{QR:key|หัวข้อ|คำอธิบาย}} → การ์ด QR + ลิงก์กดได้ ถ้ายังไม่มี URL แสดงกล่องรอลิงก์ (นับเป็น Placeholder)
const qr = (_, key, title, desc) => {
  const url = LINKS[key];
  if (!url) return `<div class="todo qr-todo"><b>${title}</b><span>รอลิงก์จากผู้จัดทำ</span></div>`;
  return `<a class="qrcard" href="${url}"><img src="../05-assets/qr/link-${key}.png" alt="QR"><span><b>${title}</b>${desc}<u>${url.replace(/^https?:\/\/(www\.)?/, '')}</u></span></a>`;
};

const expand = (html, dir) =>
  html
    .replace(/<!--include:(.+?)-->/g, (_, f) => expand(fs.readFileSync(path.join(dir, f), 'utf8'), dir))
    .replace(/\{\{QR:(.*?)\|(.*?)\|(.*?)\}\}/g, qr)
    .replace(/\{\{SHOT:(.*?)\|(.*?)\|(.*?)\}\}/g, shot)
    .replace(/\{\{H:(.*?)\|(.*?)\}\}/g, '<div class="run-head"><span>$1</span><span>$2</span></div>')
    .replace(/\{\{F:(.*?)\}\}/g, '<div class="folio"><span class="brand"><img src="../05-assets/logo-transparent-navy.png" alt="การตลาดไม่มโน">$1</span><span class="num"></span></div>');

// แถบ Workflow บนหัวทุกหน้า: บอกภาพรวมทั้งเล่มและตำแหน่งปัจจุบัน
const STAGES = ['รู้จัก', 'สมัคร Claude', 'ติดตั้ง', 'เขียน Prompt', 'Workshop', 'แก้ไข & Export', 'ประยุกต์ใช้', 'Bonus'];
const WS_STEPS = ['โจทย์', 'Storyboard', 'Prompt', 'ดูผล & สั่งแก้', 'Render MP4'];
const WS_PAGE = {brief: 1, prep: 1, board: 2, prompt: 3, run: 4, rev1: 4, rev2: 4, fix: 4, between: 4, audio: 4, render: 5, swap: 5};
const road = (html) =>
  html.replace(/(<section class="page" id="([^"]+)">\s*)<div class="run-head">.*?<\/div>/g, (m, open, id) => {
    const ch = id.match(/^ch(\d)/);
    const ws = id.match(/^ws(\d)-(\w+)/);
    const cur = ch ? +ch[1] : ws ? 5 : 0;
    if (!cur) return m;
    const chips = STAGES.map((t, i) => `<a href="#ch${i + 1}" class="${i + 1 < cur ? 'done' : i + 1 === cur ? 'on' : ''}"><i>${i + 1}</i>${t}</a>`).join('');
    let sub = '';
    if (ws) {
      const st = WS_PAGE[ws[2]] || 0;
      sub = `<div class="road-ws"><b>Workshop ${ws[1]}</b>` + WS_STEPS.map((t, i) => `<span class="${i + 1 < st ? 'done' : i + 1 === st ? 'on' : ''}"><i>${i + 1}</i>${t}</span>`).join('<em>→</em>') + '</div>';
    }
    return `${open}<div class="road${ws ? ' has-ws' : ''}"><div class="road-main">${chips}</div>${sub}</div>`;
  });

(async () => {
  const name = process.argv[2] || 'book.html';
  const base = path.basename(name, '.html');
  const dist = path.resolve(__dirname, '../08-dist');
  const pngDir = path.join(dist, `${base}-pages`);
  fs.rmSync(pngDir, {recursive: true, force: true});
  fs.mkdirSync(pngDir, {recursive: true});

  // รวมไฟล์ย่อยเป็นไฟล์เดียว (เก็บไว้ข้างต้นฉบับเพื่อให้ path ของรูป/CSS ถูกต้อง)
  const built = path.join(__dirname, `_${base}.built.html`);
  fs.writeFileSync(built, road(expand(fs.readFileSync(path.join(__dirname, name), 'utf8'), __dirname)));

  const browser = await chromium.launch();
  const page = await browser.newPage({viewport: {width: 794, height: 1123}, deviceScaleFactor: 2});
  await page.goto('file://' + built, {waitUntil: 'networkidle'});
  await page.evaluate(() => document.fonts.ready);

  // เติมเลขหน้าสารบัญ + ตรวจหน้าที่เนื้อหาล้น + รูปที่โหลดไม่ขึ้น
  const report = await page.evaluate(() => {
    const pages = [...document.querySelectorAll('section.page')];
    const index = Object.fromEntries(pages.map((p, i) => [p.id, i + 1]));
    const missingRef = [];
    document.querySelectorAll('[data-ref]').forEach((el) => {
      const n = index[el.dataset.ref];
      if (n) el.textContent = n; else missingRef.push(el.dataset.ref);
    });
    const overflow = pages
      .map((p, i) => {
        const limit = p.getBoundingClientRect().bottom - 14 * 3.78; // เว้นพื้นที่ท้ายกระดาษ ~14mm
        let worst = 0;
        p.querySelectorAll(':scope > *:not(.folio):not(.run-head), :scope > * *').forEach((el) => {
          if (el.closest('.folio')) return;
          const b = el.getBoundingClientRect().bottom;
          if (b - limit > worst) worst = b - limit;
        });
        return {page: i + 1, id: p.id, over: Math.round(worst / 3.78)};
      })
      .filter((x) => x.over > 0 && x.id !== 'cover' && x.id !== 'back');
    const broken = [...document.images].filter((im) => !im.naturalWidth).map((im) => im.getAttribute('src'));
    return {count: pages.length, index, overflow, broken, missingRef};
  });

  await page.pdf({path: path.join(dist, `${base}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true});

  const sections = await page.$$('section.page');
  for (let i = 0; i < sections.length; i++) {
    const id = await sections[i].getAttribute('id');
    await sections[i].screenshot({path: path.join(pngDir, `${String(i + 1).padStart(2, '0')}-${id}.png`)});
  }
  const cover = await page.$('#cover');
  if (cover) await cover.screenshot({path: path.join(dist, 'cover.png')});
  await browser.close();

  console.log(`PDF: 08-dist/${base}.pdf · ${report.count} หน้า`);
  if (report.overflow.length) console.log('⚠ เนื้อหาล้นหน้า (มม.):', JSON.stringify(report.overflow));
  if (SHOT_MISSING.length) console.log('• ช่องรอภาพหน้าจอจริง:', SHOT_MISSING.join(' '));
  if (report.broken.length) console.log('⚠ รูปโหลดไม่ขึ้น:', report.broken);
  if (report.missingRef.length) console.log('⚠ สารบัญอ้างถึง id ที่ไม่มี:', report.missingRef);
})();
