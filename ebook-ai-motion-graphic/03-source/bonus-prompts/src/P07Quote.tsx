import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, NAVY, YELLOW, progress, sec} from './shared';

const TEXT = {words: ['Prompt', 'ที่ดี', 'เริ่มจาก', 'Storyboard', 'ที่ชัด'], author: 'การตลาดไม่มโน'};

export const Quote: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mark = spring({frame: f, fps, config: {damping: 10}});
  const line = progress(f, 4, 4.6);
  const author = progress(f, 4.4, 5.2);

  return (
    <AbsoluteFill style={{background: YELLOW, fontFamily: FONT, color: NAVY, padding: '0 100px', justifyContent: 'center'}}>
      <div style={{fontSize: 360, fontWeight: 800, lineHeight: 0.8, transform: `scale(${mark})`, transformOrigin: 'left top'}}>“</div>
      <div style={{display: 'flex', flexWrap: 'wrap', columnGap: 30, marginTop: 40}}>
        {TEXT.words.map((w, i) => {
          const s = spring({frame: f - sec(0.8 + i * 0.5), fps, config: {damping: 14}});
          return (
            <span key={w + i} style={{fontSize: 118, fontWeight: 800, lineHeight: 1.25, opacity: s, transform: `translateY(${(1 - s) * 50}px)`, display: 'inline-block'}}>{w}</span>
          );
        })}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 80}}>
        <div style={{width: 120 * line, height: 8, background: NAVY}} />
        <div style={{fontSize: 52, fontWeight: 600, opacity: author}}>{TEXT.author}</div>
      </div>
    </AbsoluteFill>
  );
};
