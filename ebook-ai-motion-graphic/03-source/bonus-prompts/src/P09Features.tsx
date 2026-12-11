import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, NAVY, YELLOW, WHITE, progress, sec} from './shared';

const TEXT = {
  product: ['E-book', 'AI Motion', 'Graphic'],
  features: ['Prompt คัดลอกได้', 'มีไฟล์ MP4 ตัวอย่าง', 'แจกฟรี'],
  cta: 'ดาวน์โหลดฟรีที่เพจ การตลาดไม่มโน',
};
// ตำแหน่งป้าย (x, y) และจุดเกาะบนการ์ด
const SPOTS = [
  {x: 70, y: 470, ax: 330, ay: 760},
  {x: 470, y: 1180, ax: 750, ay: 1080},
  {x: 70, y: 1400, ax: 330, ay: 1260},
];

export const Features: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const card = spring({frame: f, fps, config: {damping: 14}});
  const cta = progress(f, 4.5, 5.2);

  return (
    <AbsoluteFill style={{background: '#F3F4F8', fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 330, top: 700, width: 420, height: 600, borderRadius: 28, background: NAVY, color: WHITE, padding: 44, transform: `scale(${card})`, boxShadow: '0 40px 80px rgba(27,42,78,.35)'}}>
        <div style={{width: 80, height: 12, background: YELLOW, borderRadius: 6, marginBottom: 30}} />
        {TEXT.product.map((l) => <div key={l} style={{fontSize: 64, fontWeight: 800, lineHeight: 1.15}}>{l}</div>)}
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {SPOTS.map((s, i) => {
          const p = progress(f, 1.5 + i, 2.1 + i);
          const lx = s.x + 240;
          const ly = s.y + 60;
          return <line key={i} x1={s.ax} y1={s.ay} x2={s.ax + (lx - s.ax) * p} y2={s.ay + (ly - s.ay) * p} stroke={NAVY} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />;
        })}
      </svg>
      {TEXT.features.map((t, i) => {
        const s = spring({frame: f - sec(1.8 + i), fps, config: {damping: 11}});
        return (
          <div key={t} style={{position: 'absolute', left: SPOTS[i].x, top: SPOTS[i].y, background: YELLOW, color: NAVY, fontSize: 50, fontWeight: 800, padding: '26px 40px', borderRadius: 24, transform: `scale(${s})`, boxShadow: '0 16px 30px rgba(0,0,0,.12)'}}>
            {t}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 200, display: 'flex', justifyContent: 'center', opacity: cta, transform: `translateY(${(1 - cta) * 40}px)`}}>
        <div style={{background: NAVY, color: WHITE, fontSize: 46, fontWeight: 600, padding: '24px 50px', borderRadius: 999}}>{TEXT.cta}</div>
      </div>
    </AbsoluteFill>
  );
};
