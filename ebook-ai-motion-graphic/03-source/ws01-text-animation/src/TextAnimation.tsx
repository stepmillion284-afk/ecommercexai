import '@fontsource/prompt/400.css';
import '@fontsource/prompt/600.css';
import '@fontsource/prompt/800.css';
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS, COPY, FONT, SAFE, SCENES} from './brand';

// ตัดข้อความไทยเป็น "ตัวอักษรที่มองเห็น" (grapheme) เพื่อไม่ให้สระ/วรรณยุกต์หลุดจากพยัญชนะ
const graphemes = (text: string): string[] =>
  Array.from(new Intl.Segmenter('th', {granularity: 'grapheme'}).segment(text), (s) => s.segment);

const fadeOut = (frame: number, duration: number, length = 10) =>
  interpolate(frame, [duration - length, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/* ---------- ฉาก 1: Hook ---------- */
const HookScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const subIn = spring({frame: frame - 22, fps, config: {damping: 14}});
  const bar = interpolate(frame, [30, 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: fadeOut(frame, duration)}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1.15}}>
        {COPY.hookWords.map((word, i) => {
          const s = spring({frame: frame - i * 8, fps, config: {damping: 10, stiffness: 160}});
          return (
            <span
              key={word}
              style={{
                fontSize: 150,
                fontWeight: 800,
                color: COLORS.text,
                display: 'inline-block',
                transform: `translateY(${(1 - s) * 80}px) scale(${0.6 + s * 0.4})`,
                opacity: s,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
      <div style={{position: 'relative', marginTop: 44, opacity: subIn, transform: `translateY(${(1 - subIn) * 40}px)`}}>
        <div
          style={{
            position: 'absolute',
            left: -16,
            right: -16,
            bottom: -14,
            height: 22,
            background: COLORS.accent,
            transformOrigin: 'left center',
            transform: `scaleX(${bar})`,
            borderRadius: 6,
          }}
        />
        <span style={{position: 'relative', fontSize: 92, fontWeight: 600, color: COLORS.text}}>{COPY.hookSub}</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- ฉาก 2: กล่องแชตพิมพ์ดีด ---------- */
const ChatScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const chars = graphemes(COPY.chat);

  const boxIn = spring({frame, fps, config: {damping: 16}});
  const typed = Math.floor(interpolate(frame, [12, 60], [0, chars.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const cursorOn = Math.floor(frame / 8) % 2 === 0;

  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: fadeOut(frame, duration)}}>
      <div
        style={{
          width: 1080 - SAFE.side * 2,
          background: COLORS.chatBubble,
          borderRadius: 40,
          padding: '56px 60px',
          boxShadow: '0 40px 80px rgba(0,0,0,0.35)',
          transform: `scale(${0.85 + boxIn * 0.15})`,
          opacity: boxIn,
        }}
      >
        <div style={{fontSize: 34, fontWeight: 600, color: '#8A93A8', marginBottom: 18}}>พิมพ์ข้อความ…</div>
        <div style={{fontSize: 84, fontWeight: 800, color: COLORS.chatText, minHeight: 120}}>
          {chars.slice(0, typed).join('')}
          <span style={{display: 'inline-block', width: 8, height: 90, marginLeft: 6, verticalAlign: 'middle', background: COLORS.accent, opacity: cursorOn ? 1 : 0}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- ฉาก 3: รายการ ---------- */
const ListScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const titleIn = spring({frame, fps, config: {damping: 14}});

  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: `0 ${SAFE.side + 20}px`, opacity: fadeOut(frame, duration)}}>
      <div style={{fontSize: 64, fontWeight: 600, color: COLORS.accent, opacity: titleIn, marginBottom: 40}}>{COPY.listTitle}</div>
      {COPY.list.map((item, i) => {
        const s = spring({frame: frame - 14 - i * 10, fps, config: {damping: 15}});
        return (
          <div
            key={item}
            style={{
              fontSize: 84,
              fontWeight: 800,
              color: COLORS.text,
              lineHeight: 1.5,
              whiteSpace: 'nowrap',
              opacity: s,
              transform: `translateX(${(1 - s) * -120}px)`,
              display: 'flex',
              alignItems: 'center',
              gap: 36,
            }}
          >
            <span style={{width: 34, height: 34, borderRadius: '50%', background: COLORS.accent, flexShrink: 0}} />
            {item}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- ฉาก 4: CTA ---------- */
const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const badge = spring({frame, fps, config: {damping: 8, stiffness: 180}});
  const rest = spring({frame: frame - 10, fps, config: {damping: 16}});

  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
      <div
        style={{
          background: COLORS.accent,
          color: COLORS.bgBottom,
          fontSize: 140,
          fontWeight: 800,
          padding: '10px 70px 22px',
          borderRadius: 32,
          transform: `scale(${badge}) rotate(${(1 - badge) * -8}deg)`,
        }}
      >
        {COPY.badge}
      </div>
      <div style={{opacity: rest, transform: `translateY(${(1 - rest) * 30}px)`}}>
        <div style={{fontSize: 70, fontWeight: 800, color: COLORS.text, marginTop: 56}}>{COPY.title}</div>
        <div style={{fontSize: 44, fontWeight: 400, color: COLORS.textSoft, marginTop: 24}}>{COPY.page}</div>
        <div style={{fontSize: 36, fontWeight: 400, color: COLORS.accent, marginTop: 40}}>{COPY.ctaNote}</div>
      </div>
    </AbsoluteFill>
  );
};

export const TextAnimation: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.bgTop} 0%, ${COLORS.bgBottom} 100%)`,
        fontFamily: FONT,
        paddingTop: SAFE.top,
        paddingBottom: SAFE.bottom,
      }}
    >
      <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.duration}>
        <HookScene duration={SCENES.hook.duration} />
      </Sequence>
      <Sequence from={SCENES.chat.from} durationInFrames={SCENES.chat.duration}>
        <ChatScene duration={SCENES.chat.duration} />
      </Sequence>
      <Sequence from={SCENES.list.from} durationInFrames={SCENES.list.duration}>
        <ListScene duration={SCENES.list.duration} />
      </Sequence>
      <Sequence from={SCENES.cta.from} durationInFrames={SCENES.cta.duration}>
        <CtaScene />
      </Sequence>
    </AbsoluteFill>
  );
};
