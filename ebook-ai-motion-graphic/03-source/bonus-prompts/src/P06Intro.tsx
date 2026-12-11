import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT, NAVY, YELLOW, graphemes, progress, sec} from './shared';

const TEXT = {name: 'การตลาดไม่มโน', tagline: 'การตลาดที่ทำได้จริง'};

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const chars = graphemes(TEXT.name);
  const sweep = progress(f, 0, 1);
  const typed = Math.floor(interpolate(f, [sec(1), sec(2.6)], [0, chars.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const tag = progress(f, 3, 3.8);
  const fade = interpolate(f, [sec(5), sec(6)], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#FFFFFF', fontFamily: FONT}}>
      {/* แถบสีกวาดผ่านจอ */}
      <div style={{position: 'absolute', top: 380, height: 90, left: `${-60 + sweep * 160}%`, width: '60%', background: NAVY}} />
      <div style={{position: 'absolute', top: 600, height: 50, left: `${-80 + sweep * 180}%`, width: '45%', background: YELLOW}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: fade}}>
        <div style={{fontSize: 170, fontWeight: 800, color: NAVY}}>
          {chars.slice(0, typed).join('')}
          <span style={{opacity: 0}}>{chars.slice(typed).join('')}</span>
        </div>
        <div style={{width: 160 * tag, height: 12, background: YELLOW, borderRadius: 6, margin: '20px 0 30px'}} />
        <div style={{fontSize: 60, fontWeight: 400, color: NAVY, opacity: tag, transform: `translateY(${(1 - tag) * 30}px)`}}>{TEXT.tagline}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
