import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT, NAVY, YELLOW, WHITE, progress} from './shared';

const TEXT = {
  title: 'ในหนังสือเล่มนี้มี',
  stats: [
    {value: 33, unit: 'หน้า'},
    {value: 10, unit: 'Prompt พร้อมใช้'},
    {value: 1, unit: 'Workshop ทำจริง'},
  ],
};

export const Stats: React.FC = () => {
  const f = useCurrentFrame();
  const title = progress(f, 0, 0.6);
  return (
    <AbsoluteFill style={{background: NAVY, fontFamily: FONT, color: WHITE, padding: '110px 120px'}}>
      <div style={{fontSize: 56, fontWeight: 600, opacity: title}}>{TEXT.title}</div>
      <div style={{marginTop: 50, display: 'flex', flexDirection: 'column', gap: 34}}>
        {TEXT.stats.map((s, i) => {
          const start = 0.6 + i * 0.4;
          const p = progress(f, start, start + 1.5);
          const appear = progress(f, start, start + 0.3);
          return (
            <div key={s.unit} style={{display: 'flex', alignItems: 'baseline', gap: 36, opacity: appear, borderBottom: '2px solid rgba(255,255,255,.15)', paddingBottom: 18}}>
              <div style={{fontSize: 170, fontWeight: 800, color: YELLOW, minWidth: 250, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{Math.round(p * s.value)}</div>
              <div style={{fontSize: 54, fontWeight: 600}}>{s.unit}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
