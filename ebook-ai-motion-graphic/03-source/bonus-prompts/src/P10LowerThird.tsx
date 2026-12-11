import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT, NAVY, YELLOW, WHITE, progress, sec} from './shared';

const TEXT = {name: 'ชื่อผู้พูด', role: 'ผู้ก่อตั้ง · การตลาดไม่มโน'};

export const LowerThird: React.FC<{transparent?: boolean}> = ({transparent = false}) => {
  const f = useCurrentFrame();
  const bar = progress(f, 0.3, 0.9);
  const box = progress(f, 0.6, 1.3);
  const text = progress(f, 1.1, 1.7);
  const exit = interpolate(f, [sec(5), sec(5.8)], [0, -1100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: transparent ? 'transparent' : 'linear-gradient(135deg, #3A3F4B, #22262E)', fontFamily: FONT}}>
      {!transparent && <div style={{position: 'absolute', left: 100, top: 60, color: 'rgba(255,255,255,.35)', fontSize: 34}}>(พื้นที่วิดีโอ)</div>}
      <div style={{position: 'absolute', left: 100, bottom: 130, transform: `translateX(${exit}px)`}}>
        <div style={{width: 22, height: 190, background: YELLOW, position: 'absolute', left: 0, top: 0, transform: `scaleY(${bar})`, transformOrigin: 'bottom'}} />
        <div style={{marginLeft: 22, background: NAVY, height: 190, width: 900 * box, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 50}}>
          <div style={{fontSize: 70, fontWeight: 800, color: WHITE, whiteSpace: 'nowrap', opacity: text, transform: `translateX(${(1 - text) * -40}px)`}}>{TEXT.name}</div>
          <div style={{fontSize: 38, fontWeight: 400, color: YELLOW, whiteSpace: 'nowrap', opacity: text}}>{TEXT.role}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
