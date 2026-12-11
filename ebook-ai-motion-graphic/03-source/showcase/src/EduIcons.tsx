import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, ease, sec} from './kit';

// Educational Motion Graphic — สอน 1 เรื่องด้วยไอคอนและการ์ด
const TEAL = '#0E7C7B';
const DARK = '#12343B';
const CREAM = '#FFF8E7';
const CORAL = '#FF6B5B';

const ITEMS = [
  {ratio: '9:16', w: 90, h: 160, name: 'แนวตั้ง', use: 'Reels · TikTok · Shorts'},
  {ratio: '1:1', w: 140, h: 140, name: 'จัตุรัส', use: 'โพสต์ในฟีด'},
  {ratio: '16:9', w: 180, h: 101, name: 'แนวนอน', use: 'YouTube · งานนำเสนอ'},
];

const FrameIcon: React.FC<{w: number; h: number; draw: number}> = ({w, h, draw}) => {
  const per = 2 * (w + h);
  return (
    <svg width={290} height={250} viewBox="0 0 220 190">
      <rect x={(220 - w) / 2} y={(190 - h) / 2} width={w} height={h} rx={12} fill="rgba(255,255,255,.14)" stroke="#fff" strokeWidth={8} strokeDasharray={per} strokeDashoffset={per * (1 - draw)} />
      <polygon points="100,80 100,110 126,95" fill={CORAL} opacity={draw} />
    </svg>
  );
};

export const EduIcons: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const head = ease(f, 0, 0.6);
  const end = ease(f, 6.3, 6.9);
  return (
    <AbsoluteFill style={{background: CREAM, fontFamily: FONT, padding: '200px 70px'}}>
      <div style={{alignSelf: 'flex-start', background: CORAL, color: '#fff', fontSize: 36, fontWeight: 800, padding: '8px 30px', borderRadius: 999, transform: `scale(${spring({frame: f, fps, config: {damping: 11}})})`}}>รู้ไว้ก่อนทำคลิป</div>
      <div style={{fontSize: 104, fontWeight: 800, color: DARK, lineHeight: 1.15, marginTop: 26, opacity: head, transform: `translateX(${(1 - head) * -60}px)`}}>
        3 สัดส่วนวิดีโอ<br />ที่ใช้บ่อยที่สุด
      </div>

      <div style={{marginTop: 70, display: 'flex', flexDirection: 'column', gap: 40}}>
        {ITEMS.map((it, i) => {
          const at = 1 + i * 1.5;
          const s = spring({frame: f - sec(at), fps, config: {damping: 14}});
          const draw = ease(f, at + 0.2, at + 1);
          return (
            <div key={it.ratio} style={{background: i === 1 ? DARK : TEAL, borderRadius: 40, padding: '30px 46px', display: 'flex', alignItems: 'center', gap: 36, color: '#fff', opacity: s, transform: `translateX(${(1 - s) * 400}px)`}}>
              <FrameIcon w={it.w} h={it.h} draw={draw} />
              <div>
                <div style={{fontSize: 120, fontWeight: 800, lineHeight: 1.1}}>{it.ratio}</div>
                <div style={{fontSize: 52, fontWeight: 600}}>{it.name}</div>
                <div style={{fontSize: 40, opacity: 0.85}}>{it.use}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{position: 'absolute', left: 80, right: 80, bottom: 130, textAlign: 'center', fontSize: 54, fontWeight: 800, color: CORAL, opacity: end, transform: `translateY(${(1 - end) * 30}px)`}}>
        เลือกสัดส่วนก่อนเขียน Prompt
      </div>
    </AbsoluteFill>
  );
};
