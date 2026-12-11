import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, NAVY, NAVY_DEEP, YELLOW, WHITE, sec} from './shared';

const TEXT = {title: ['สอนทำ Motion Graphic', 'ด้วย Claude'], day: 'วันพุธ', time: '20:00 น.', button: 'กดแจ้งเตือนไว้เลย'};

export const LiveAnnounce: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dot = 0.35 + 0.65 * Math.abs(Math.sin((f / fps) * Math.PI * 1.5));
  const card = spring({frame: f - sec(2.2), fps, config: {damping: 13}});
  const btnIn = spring({frame: f - sec(3.6), fps, config: {damping: 12}});
  const pulse = 1 + 0.04 * Math.sin(((f - sec(3.6)) / fps) * Math.PI * 3) * (f > sec(4.2) ? 1 : 0);

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${NAVY}, ${NAVY_DEEP})`, fontFamily: FONT, color: WHITE, alignItems: 'center', paddingTop: 280}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#E5322D', padding: '14px 40px', borderRadius: 14, fontSize: 56, fontWeight: 800, letterSpacing: 4}}>
        <span style={{width: 30, height: 30, borderRadius: '50%', background: WHITE, opacity: dot}} />
        LIVE
      </div>
      <div style={{marginTop: 90, textAlign: 'center'}}>
        {TEXT.title.map((line, i) => {
          const s = spring({frame: f - sec(0.6 + i * 0.5), fps, config: {damping: 15}});
          return <div key={line} style={{fontSize: 92, fontWeight: 800, lineHeight: 1.3, opacity: s, transform: `translateY(${(1 - s) * 60}px)`}}>{line}</div>;
        })}
      </div>
      <div style={{marginTop: 90, display: 'flex', gap: 30, perspective: 1200}}>
        {[TEXT.day, TEXT.time].map((t) => (
          <div key={t} style={{background: WHITE, color: NAVY, borderRadius: 28, padding: '36px 56px', fontSize: 72, fontWeight: 800, transform: `rotateX(${(1 - card) * 90}deg)`, opacity: interpolate(card, [0, 0.3], [0, 1], {extrapolateRight: 'clamp'})}}>{t}</div>
        ))}
      </div>
      <div style={{position: 'absolute', bottom: 280, background: YELLOW, color: NAVY, fontSize: 58, fontWeight: 800, padding: '30px 70px', borderRadius: 999, transform: `scale(${btnIn * pulse})`}}>{TEXT.button}</div>
    </AbsoluteFill>
  );
};
