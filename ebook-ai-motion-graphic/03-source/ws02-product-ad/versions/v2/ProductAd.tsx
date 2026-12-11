import '@fontsource/prompt/400.css';
import '@fontsource/prompt/600.css';
import '@fontsource/prompt/800.css';
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {COLORS, Product} from './brand';

const FONT = "'Prompt', sans-serif";
const sec = (s: number) => Math.round(s * 30);
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [sec(a), sec(b)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});

// คลิปโฆษณาสินค้า 12 วินาที: Hook → เปิดตัวสินค้า → 3 จุดขาย → ราคา + CTA
export const ProductAd: React.FC<{product: Product; music?: boolean}> = ({product, music = true}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const hookOut = ease(f, 2.2, 2.7);
  const imgIn = spring({frame: f - sec(2.5), fps, config: {damping: 13, stiffness: 90}});
  const toSide = ease(f, 5.3, 6);   // รูปย่อและขยับขึ้นเพื่อเปิดที่ให้จุดขาย
  const toEnd = ease(f, 8.8, 9.4);  // เข้าฉากราคา
  const scale = interpolate(toSide, [0, 1], [1, 0.62]) * interpolate(toEnd, [0, 1], [1, 0.9]);
  const y = interpolate(toSide, [0, 1], [0, -330]);
  const price = spring({frame: f - sec(9.3), fps, config: {damping: 9}});
  const cta = ease(f, 10, 10.5);
  const pulse = 1 + Math.sin(f / 5) * 0.025 * cta;
  const volume = interpolate(f, [0, 10, durationInFrames - 45, durationInFrames], [0, 0.6, 0.6, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: COLORS.bg, fontFamily: FONT, color: COLORS.ink, overflow: 'hidden'}}>
      {music && <Audio src={staticFile('music.wav')} volume={volume} />}
      {/* วงกลมตกแต่งพื้นหลัง */}
      <div style={{position: 'absolute', width: 1300, height: 1300, borderRadius: '50%', background: COLORS.accent, opacity: 0.14, left: -300, top: 500 + Math.sin(f / 40) * 30}} />
      <div style={{position: 'absolute', width: 700, height: 700, borderRadius: '50%', background: COLORS.accent2, opacity: 0.12, right: -250, top: 120 - Math.sin(f / 50) * 30}} />

      {/* ฉาก 1: Hook */}
      <AbsoluteFill style={{justifyContent: 'center', padding: '0 90px', opacity: 1 - hookOut, transform: `translateY(${-hookOut * 80}px)`}}>
        {product.hook.split('\n').map((l, i) => {
          const s = spring({frame: f - 4 - i * 10, fps, config: {damping: 13}});
          return <div key={l} style={{fontSize: 124, fontWeight: 800, lineHeight: 1.2, color: i ? COLORS.accent : COLORS.ink, opacity: s, transform: `translateY(${(1 - s) * 70}px)`}}>{l}</div>;
        })}
      </AbsoluteFill>

      {/* รูปสินค้า: อยู่ตั้งแต่ฉาก 2 ถึงจบ */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: f < sec(2.5) ? 0 : 1}}>
        <div style={{transform: `translateY(${y + (1 - imgIn) * 1400}px) scale(${scale}) rotate(${(1 - imgIn) * 14 - 3 + Math.sin(f / 30) * 1}deg)`, borderRadius: 28, overflow: 'hidden', boxShadow: '0 50px 110px rgba(22,48,43,.35)', border: '10px solid #fff'}}>
          <Img src={staticFile(product.image)} style={{width: 640, display: 'block'}} />
        </div>
      </AbsoluteFill>

      {/* ฉาก 2: ชื่อสินค้า */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 170, textAlign: 'center', opacity: ease(f, 3, 3.5) * (1 - toSide)}}>
        <div style={{fontSize: 40, fontWeight: 800, color: COLORS.accent2, letterSpacing: 4}}>แนะนำ</div>
        <div style={{fontSize: 68, fontWeight: 800, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{product.name}</div>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, bottom: 230, textAlign: 'center', fontSize: 46, fontWeight: 600, opacity: ease(f, 3.6, 4.1) * (1 - toSide)}}>{product.tagline}</div>

      {/* ฉาก 3: จุดขาย 3 ข้อ */}
      <div style={{position: 'absolute', left: 90, right: 90, top: 1090, display: 'flex', flexDirection: 'column', gap: 30, opacity: 1 - toEnd}}>
        {product.points.map((p, i) => {
          const s = spring({frame: f - sec(6 + i * 0.7), fps, config: {damping: 12}});
          return (
            <div key={p} style={{display: 'flex', alignItems: 'center', gap: 30, background: '#fff', borderRadius: 999, padding: '22px 44px', boxShadow: '0 14px 34px rgba(22,48,43,.12)', opacity: s, transform: `translateX(${(1 - s) * -300}px)`}}>
              <div style={{width: 70, height: 70, borderRadius: '50%', background: COLORS.accent2, color: '#fff', fontSize: 44, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>✓</div>
              <div style={{fontSize: 58, fontWeight: 800}}>{p}</div>
            </div>
          );
        })}
      </div>

      {/* ฉาก 4: ราคา + CTA */}
      <div style={{position: 'absolute', right: 70, top: 830, width: 300, height: 300, borderRadius: '50%', background: COLORS.accent, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${price}) rotate(8deg)`, boxShadow: '0 24px 50px rgba(255,107,74,.45)'}}>
        <div style={{fontSize: 120, fontWeight: 800, lineHeight: 1}}>{product.price}</div>
        <div style={{fontSize: 30, fontWeight: 600}}>{product.priceNote}</div>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1180, textAlign: 'center', opacity: toEnd}}>
        <div style={{fontSize: 68, fontWeight: 800, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{product.name}</div>
        <div style={{display: 'inline-block', marginTop: 50, background: COLORS.ink, color: '#fff', fontSize: 56, fontWeight: 800, padding: '30px 60px', borderRadius: 999, opacity: cta, transform: `scale(${pulse})`}}>{product.cta}</div>
      </div>
    </AbsoluteFill>
  );
};
