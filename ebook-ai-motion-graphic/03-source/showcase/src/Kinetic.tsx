import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {FONT, ease, graphemes, sec} from './kit';

// Kinetic Typography — ตัวอักษรเป็นพระเอก ใช้ขนาด จังหวะ และสีสลับฉาก
const INK = '#111111';
const ORANGE = '#FF5A1F';
const CREAM = '#FFF3E0';

const Slam: React.FC<{text: string; at: number; size: number; color: string; rotate?: number}> = ({text, at, size, color, rotate = 0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - sec(at), fps, config: {damping: 12, stiffness: 180}});
  return (
    <div style={{fontSize: size, fontWeight: 800, color, lineHeight: 1.05, opacity: f >= sec(at) ? 1 : 0, transform: `scale(${3 - 2 * s}) rotate(${(1 - s) * rotate}deg)`, transformOrigin: 'left center'}}>
      {text}
    </div>
  );
};

const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const strike = ease(f, 1.5, 1.9);
  return (
    <AbsoluteFill style={{background: CREAM, padding: '0 90px', justifyContent: 'center'}}>
      <Slam text="ไม่ต้อง" at={0.1} size={170} color={INK} rotate={-8} />
      <Slam text="เก่ง" at={0.5} size={300} color={ORANGE} rotate={6} />
      <div style={{position: 'relative', alignSelf: 'flex-start'}}>
        <Slam text="ตัดต่อ" at={0.9} size={230} color={INK} rotate={-4} />
        <div style={{position: 'absolute', left: -20, top: '52%', height: 22, width: `${strike * 108}%`, background: ORANGE, transform: 'rotate(-4deg)'}} />
      </div>
    </AbsoluteFill>
  );
};

const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const wipe = ease(f, 0, 0.5);
  const letters = graphemes('บอกให้ชัด');
  return (
    <AbsoluteFill style={{background: CREAM}}>
      <AbsoluteFill style={{background: ORANGE, clipPath: `circle(${wipe * 150}% at 50% 62%)`}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{fontSize: 110, fontWeight: 600, color: INK, opacity: ease(f, 0.4, 0.7)}}>แค่</div>
        <div style={{display: 'flex', overflow: 'hidden', paddingTop: 40, marginTop: -20}}>
          {letters.map((g, i) => {
            const s = spring({frame: f - sec(0.7) - i * 3, fps, config: {damping: 14}});
            return (
              <span key={i} style={{fontSize: 215, fontWeight: 800, color: '#fff', display: 'inline-block', transform: `translateY(${(1 - s) * 330}px)`}}>
                {g}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SLOT = ['ขนาด', 'สี', 'ข้อความ', 'จังหวะ'];
const SceneC: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const H = 250;
  // เลื่อนทีละคำ ทุก 0.5 วินาที
  const pos = SLOT.reduce((acc, _, i) => acc + spring({frame: f - sec(0.3 + i * 0.5), fps, config: {damping: 16, stiffness: 160}}), 0) - 1;
  return (
    <AbsoluteFill style={{background: INK, justifyContent: 'center', padding: '0 90px'}}>
      <div style={{fontSize: 120, fontWeight: 600, color: CREAM}}>บอก</div>
      <div style={{height: H, overflow: 'hidden', borderBottom: `12px solid ${ORANGE}`}}>
        <div style={{transform: `translateY(${-Math.max(0, Math.min(pos, SLOT.length - 1)) * H}px)`}}>
          {SLOT.map((w) => (
            <div key={w} style={{height: H, fontSize: 200, fontWeight: 800, color: ORANGE, lineHeight: `${H}px`}}>{w}</div>
          ))}
        </div>
      </div>
      <div style={{fontSize: 120, fontWeight: 600, color: CREAM, marginTop: 20}}>ให้ครบ</div>
    </AbsoluteFill>
  );
};

const SceneD: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: f - 4, fps, config: {damping: 10}});
  const line = ease(f, 0.5, 1);
  const marquee = interpolate(f, [0, 60], [0, -420]);
  return (
    <AbsoluteFill style={{background: ORANGE, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontSize: 130, fontWeight: 600, color: INK}}>ที่เหลือ</div>
      <div style={{fontSize: 168, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', transform: `scale(${pop})`}}>Claude ทำ</div>
      <div style={{height: 18, width: 760 * line, background: INK, marginTop: 10}} />
      <div style={{position: 'absolute', bottom: 150, whiteSpace: 'nowrap', fontSize: 54, fontWeight: 800, color: INK, letterSpacing: 6, transform: `translateX(${marquee}px)`}}>
        {'AI MOTION GRAPHIC  •  '.repeat(8)}
      </div>
    </AbsoluteFill>
  );
};

export const Kinetic: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FONT}}>
    <Sequence durationInFrames={sec(2.2)}><SceneA /></Sequence>
    <Sequence from={sec(2.2)} durationInFrames={sec(2.2)}><SceneB /></Sequence>
    <Sequence from={sec(4.4)} durationInFrames={sec(2.4)}><SceneC /></Sequence>
    <Sequence from={sec(6.8)}><SceneD /></Sequence>
  </AbsoluteFill>
);
