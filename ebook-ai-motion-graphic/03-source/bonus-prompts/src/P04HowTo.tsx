import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, NAVY, NAVY_DEEP, YELLOW, WHITE, progress, sec} from './shared';

const TEXT = {title: 'ทำคลิปด้วย Claude ใน 3 ขั้น', steps: ['วาง Storyboard', 'พิมพ์ Prompt', 'Render เป็น MP4']};

export const HowTo: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const title = progress(f, 0, 0.8);
  const starts = [1, 2, 3];
  const shown = starts.filter((s) => f >= sec(s)).length;
  const bar = progress(f, 0.6, 3.4);

  return (
    <AbsoluteFill style={{background: NAVY_DEEP, fontFamily: FONT, color: WHITE, padding: '0 90px', justifyContent: 'center'}}>
      <div style={{fontSize: 70, fontWeight: 800, lineHeight: 1.25, opacity: title, transform: `translateY(${(1 - title) * 40}px)`}}>{TEXT.title}</div>
      <div style={{marginTop: 80, display: 'flex', flexDirection: 'column', gap: 40}}>
        {TEXT.steps.map((step, i) => {
          const s = spring({frame: f - sec(starts[i]), fps, config: {damping: 15}});
          return (
            <div key={step} style={{background: WHITE, color: NAVY, borderRadius: 32, padding: '44px 48px', display: 'flex', alignItems: 'center', gap: 40, opacity: s, transform: `translateX(${(1 - s) * 600}px)`}}>
              <div style={{width: 110, height: 110, borderRadius: '50%', background: YELLOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, fontWeight: 800, flexShrink: 0}}>{i + 1}</div>
              <div style={{fontSize: 60, fontWeight: 800}}>{step}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, bottom: 260}}>
        <div style={{fontSize: 34, marginBottom: 16, opacity: 0.7}}>{shown}/3</div>
        <div style={{height: 18, borderRadius: 9, background: 'rgba(255,255,255,.15)'}}>
          <div style={{height: 18, borderRadius: 9, background: YELLOW, width: `${Math.min(bar * 100, (shown / 3) * 100)}%`}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
