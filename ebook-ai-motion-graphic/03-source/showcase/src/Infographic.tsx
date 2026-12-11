import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT, ease} from './kit';

// Animated Infographic — กราฟแท่ง + ตัวเลขนับขึ้น + โดนัท
// ตัวเลขจริง: วัดจากคลิป Workshop 1 (1080×1920, 10 วินาที, H.264) ดูบทที่ 6
const BG = '#1A1040';
const PINK = '#FF4D8D';
const LIME = '#C6F432';
const DATA = [
  {label: 'Render ปกติ', value: 0.78, color: '#8B7BFF'},
  {label: 'ย่อขนาดครึ่งหนึ่ง', value: 0.43, color: PINK},
  {label: 'บีบอัดเพิ่ม (crf 28)', value: 0.29, color: LIME},
];
const MAX = 0.78;

export const Infographic: React.FC = () => {
  const f = useCurrentFrame();
  const title = ease(f, 0, 0.6);
  const donut = ease(f, 4, 5.2);
  const R = 120;
  const C = 2 * Math.PI * R;
  const saved = 1 - 0.29 / 0.78; // 0.628
  return (
    <AbsoluteFill style={{background: BG, fontFamily: FONT, color: '#fff', padding: 80}}>
      <div style={{fontSize: 34, fontWeight: 600, color: LIME, letterSpacing: 3, opacity: title}}>INFOGRAPHIC</div>
      <div style={{fontSize: 64, fontWeight: 800, lineHeight: 1.2, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        คลิป 10 วินาที<br />ไฟล์ใหญ่แค่ไหน?
      </div>

      <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 20}}>
        {DATA.map((d, i) => {
          const p = ease(f, 0.9 + i * 0.6, 2 + i * 0.6);
          return (
            <div key={d.label}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, fontWeight: 600, opacity: ease(f, 0.8 + i * 0.6, 1.1 + i * 0.6)}}>
                <span>{d.label}</span>
                <span style={{fontWeight: 800, color: d.color}}>{(d.value * p).toFixed(2)} MB</span>
              </div>
              <div style={{height: 40, background: 'rgba(255,255,255,.1)', borderRadius: 23, marginTop: 8, overflow: 'hidden'}}>
                <div style={{height: '100%', width: `${(d.value / MAX) * 100 * p}%`, background: d.color, borderRadius: 23}} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{position: 'absolute', left: 80, right: 80, bottom: 50, display: 'flex', alignItems: 'center', gap: 44, opacity: ease(f, 3.8, 4.3)}}>
        <svg width={250} height={250} viewBox="0 0 300 300">
          <circle cx={150} cy={150} r={R} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={36} />
          <circle cx={150} cy={150} r={R} fill="none" stroke={LIME} strokeWidth={36} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - saved * donut)} transform="rotate(-90 150 150)" />
          <text x={150} y={168} textAnchor="middle" fill="#fff" fontSize={64} fontWeight={800} fontFamily={FONT}>{Math.round(interpolate(donut, [0, 1], [0, saved * 100]))}%</text>
        </svg>
        <div>
          <div style={{fontSize: 52, fontWeight: 800, color: LIME, lineHeight: 1.2}}>เล็กลงได้ถึง 63%</div>
          <div style={{fontSize: 30, opacity: 0.8, marginTop: 10}}>วัดจากคลิป Workshop 1<br />1080×1920 · H.264</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
