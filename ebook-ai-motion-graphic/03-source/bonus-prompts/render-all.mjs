// Render ทุก Composition เป็น MP4 แล้วดึงเฟรมตัวอย่างด้วย ffmpeg
// ใช้งาน: node render-all.mjs   (ตั้ง REMOTION_BROWSER=/path/to/chrome ถ้าต้องการกำหนดเบราว์เซอร์เอง)
import {execSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';

const JOBS = [
  ['Promo', 'p01-promotion', [0.6, 1.6, 3.6, 5.6]],
  ['Countdown', 'p02-countdown', [0.5, 1.5, 2.5, 4.5]],
  ['BeforeAfter', 'p03-before-after', [0.5, 1.8, 2.5, 4.5]],
  ['HowTo', 'p04-howto', [1.3, 2.3, 3.3, 5]],
  ['Stats', 'p05-stats', [0.9, 1.5, 2.2, 4.5]],
  ['Intro', 'p06-intro', [0.5, 1.8, 3.2, 4.5]],
  ['Quote', 'p07-quote', [0.5, 1.8, 3.4, 5.5]],
  ['LiveAnnounce', 'p08-live', [0.6, 1.5, 2.8, 5]],
  ['Features', 'p09-feature', [0.6, 2.4, 3.6, 5.5]],
  ['LowerThird', 'p10-lower-third', [0.7, 1.2, 3, 5.4]],
  ['Vague', 'ch04-vague', [2]],
];
const video = '../../06-video/bonus';
const frames = '../../05-assets/frames/bonus';
mkdirSync(video, {recursive: true});
mkdirSync(frames, {recursive: true});
const browser = process.env.REMOTION_BROWSER ? ` --browser-executable=${process.env.REMOTION_BROWSER}` : '';
const only = process.argv.slice(2);

for (const [id, slug, times] of JOBS) {
  if (only.length && !only.includes(id)) continue;
  const out = `${video}/${slug}.mp4`;
  execSync(`npx remotion render src/index.ts ${id} ${out}${browser} --log=error`, {stdio: 'inherit'});
  for (const t of times) {
    execSync(`ffmpeg -v error -y -ss ${t} -i ${out} -frames:v 1 -vf scale=540:-1 -q:v 3 ${frames}/${slug}-t${t}.jpg`);
  }
  console.log('✓', id);
}
