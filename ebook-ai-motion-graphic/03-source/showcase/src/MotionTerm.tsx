import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, graphemes} from './kit';

// คลิปสั้นประกอบบทที่ 4: หน้าตาของคำสั่งการเคลื่อนไหวแต่ละแบบ
export type Term = 'spring' | 'fade' | 'slide' | 'typewriter' | 'stagger';
const NAVY = '#1B2A4E';

export const MotionTerm: React.FC<{term: Term}> = ({term}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const box: React.CSSProperties = {background: NAVY, color: '#fff', fontSize: 64, fontWeight: 800, padding: '14px 44px', borderRadius: 18};
  let body: React.ReactNode = null;
  if (term === 'spring') {
    const s = spring({frame: f - 4, fps, config: {damping: 7, stiffness: 150}});
    body = <div style={{...box, transform: `scale(${s})`}}>ลด 20%</div>;
  } else if (term === 'fade') {
    body = <div style={{...box, opacity: interpolate(f, [4, 34], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>ลด 20%</div>;
  } else if (term === 'slide') {
    const y = interpolate(f, [4, 30], [260, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    body = <div style={{...box, transform: `translateY(${y}px)`}}>ลด 20%</div>;
  } else if (term === 'typewriter') {
    const g = graphemes('ส่งฟรีทั่วไทย');
    const n = Math.max(0, Math.min(g.length, Math.floor((f - 4) / 4)));
    body = <div style={{...box, minWidth: 470, textAlign: 'left'}}>{g.slice(0, n).join('')}<span style={{opacity: f % 16 < 8 ? 1 : 0, color: '#FFC20E'}}>|</span></div>;
  } else {
    body = (
      <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
        {['อร่อย', 'สะอาด', 'ส่งไว'].map((t, i) => {
          const s = spring({frame: f - 4 - i * 12, fps, config: {damping: 14}});
          return <div key={t} style={{...box, fontSize: 44, padding: '6px 36px', opacity: s, transform: `translateX(${(1 - s) * -160}px)`}}>{t}</div>;
        })}
      </div>
    );
  }
  return <AbsoluteFill style={{background: '#F3F5FA', fontFamily: FONT, alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>{body}</AbsoluteFill>;
};
