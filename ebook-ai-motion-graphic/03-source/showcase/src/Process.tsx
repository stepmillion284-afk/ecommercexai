import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {FONT, ease, sec} from './kit';

// Business Explainer / Process Animation — เส้นทาง 4 ขั้น + จุดวิ่งตามเส้น + ลูกศรวนกลับ
const BG = '#F6F7FB';
const INK = '#0B1220';
const GREEN = '#16A34A';
const STEPS = [
  {t: 'พิมพ์ Prompt', d: 'บอกสิ่งที่อยากเห็น', icon: 'chat'},
  {t: 'Claude เขียนโค้ด', d: 'สร้างโปรเจกต์ให้', icon: 'code'},
  {t: 'ดูตัวอย่าง', d: 'เปิดใน Studio', icon: 'eye'},
  {t: 'Render MP4', d: 'ได้ไฟล์พร้อมโพสต์', icon: 'film'},
];
const X = [300, 740, 1180, 1620];
const Y = 470;

const Icon: React.FC<{name: string}> = ({name}) => {
  const p = {fill: 'none', stroke: '#fff', strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  if (name === 'chat') return <g {...p}><path d="M-44 -34h88v56h-52l-22 22v-22h-14z" /><path d="M-22 -8h44" /></g>;
  if (name === 'code') return <g {...p}><path d="M-18 -30l-30 30l30 30" /><path d="M18 -30l30 30l-30 30" /></g>;
  if (name === 'eye') return <g {...p}><path d="M-52 0q52 -52 104 0q-52 52 -104 0z" /><circle r={13} fill="#fff" /></g>;
  return <g {...p}><rect x={-44} y={-32} width={88} height={64} rx={8} /><path d="M-10 -14v28l24 -14z" fill="#fff" /></g>;
};

export const Process: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const title = ease(f, 0, 0.6);
  const line = ease(f, 0.8, 4.2);
  const len = X[3] - X[0];
  const dotX = interpolate(f, [sec(4.6), sec(6.6)], [X[0], X[3]], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const loop = ease(f, 5.4, 6.4);
  return (
    <AbsoluteFill style={{background: BG, fontFamily: FONT, color: INK}}>
      <div style={{position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center', opacity: title, transform: `translateY(${(1 - title) * -30}px)`}}>
        <div style={{fontSize: 34, fontWeight: 800, color: GREEN, letterSpacing: 4}}>HOW IT WORKS</div>
        <div style={{fontSize: 88, fontWeight: 800}}>จาก Prompt ถึงไฟล์ MP4 ใน 4 ขั้น</div>
      </div>

      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={X[0]} y1={Y} x2={X[3]} y2={Y} stroke="#D5DAE5" strokeWidth={10} strokeLinecap="round" />
        <line x1={X[0]} y1={Y} x2={X[0] + len * line} y2={Y} stroke={GREEN} strokeWidth={10} strokeLinecap="round" />
        {/* ลูกศรวนกลับ: ดูตัวอย่าง → พิมพ์สั่งแก้ */}
        <path d={`M${X[2]} ${Y + 300} C ${X[2] - 200} ${Y + 420}, ${X[0] + 200} ${Y + 420}, ${X[0]} ${Y + 300}`} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="1100" strokeDashoffset={1100 * (1 - loop)} strokeLinecap="round" />
        <polygon points={`${X[0] - 16},${Y + 318} ${X[0] + 16},${Y + 318} ${X[0]},${Y + 288}`} fill={INK} opacity={loop} />
        {STEPS.map((s, i) => {
          const pop = spring({frame: f - sec(0.9 + i * 1.1), fps, config: {damping: 11}});
          return (
            <g key={s.t} transform={`translate(${X[i]} ${Y}) scale(${pop})`}>
              <circle r={104} fill={i === 3 ? INK : GREEN} />
              <Icon name={s.icon} />
            </g>
          );
        })}
        <circle cx={dotX} cy={Y - 140} r={16} fill={INK} opacity={f > sec(4.6) && f < sec(6.7) ? 1 : 0} />
      </svg>

      {STEPS.map((s, i) => {
        const o = ease(f, 1.2 + i * 1.1, 1.6 + i * 1.1);
        return (
          <div key={s.t} style={{position: 'absolute', left: X[i] - 210, width: 420, top: Y + 120, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}>
            <div style={{fontSize: 26, fontWeight: 800, color: GREEN}}>ขั้นที่ {i + 1}</div>
            <div style={{fontSize: 46, fontWeight: 800}}>{s.t}</div>
            <div style={{fontSize: 30, color: '#5B6475'}}>{s.d}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: Y + 430, textAlign: 'center', fontSize: 34, fontWeight: 600, opacity: loop}}>ยังไม่ถูกใจ? พิมพ์สั่งแก้ แล้วดูใหม่</div>
    </AbsoluteFill>
  );
};
