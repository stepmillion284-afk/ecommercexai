import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, NAVY_DEEP, YELLOW, WHITE, sec} from './shared';

const TEXT = {launched: 'เปิดตัวแล้ว!', name: 'ชื่อสินค้า/บริการ'};
const R = 230;
const C = 2 * Math.PI * R;

export const Countdown: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inCount = f < sec(3);
  const idx = Math.floor(f / fps); // 0,1,2
  const local = f - idx * fps;
  const ring = interpolate(local, [0, fps], [0, 1], {extrapolateRight: 'clamp'});
  const pop = spring({frame: local, fps, config: {damping: 12}});
  const out = interpolate(local, [fps - 6, fps], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const reveal = spring({frame: f - sec(3), fps, config: {damping: 9}});
  const sub = spring({frame: f - sec(3.5), fps, config: {damping: 15}});

  return (
    <AbsoluteFill style={{background: NAVY_DEEP, fontFamily: FONT, alignItems: 'center', justifyContent: 'center', color: WHITE}}>
      {inCount ? (
        <div style={{position: 'relative', width: 560, height: 560, opacity: out}}>
          <svg width={560} height={560} style={{position: 'absolute', transform: 'rotate(-90deg)'}}>
            <circle cx={280} cy={280} r={R} stroke="rgba(255,255,255,.15)" strokeWidth={18} fill="none" />
            <circle cx={280} cy={280} r={R} stroke={YELLOW} strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} />
          </svg>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 300, fontWeight: 800, transform: `scale(${0.5 + pop * 0.5})`}}>
            {3 - idx}
          </div>
        </div>
      ) : (
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 140, fontWeight: 800, color: YELLOW, transform: `scale(${reveal})`}}>{TEXT.launched}</div>
          <div style={{fontSize: 64, fontWeight: 600, marginTop: 40, opacity: sub, transform: `translateY(${(1 - sub) * 40}px)`}}>{TEXT.name}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};
