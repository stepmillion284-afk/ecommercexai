import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, progress, sec} from './shared';

// ทดสอบบทที่ 4.8: ใช้ภาพอ้างอิง (public/reference.jpg) กำหนดสไตล์
// สิ่งที่ยึดจากภาพ: พื้นสีส้มเรียบ ตัวอักษรหนามากสีขาว คำเล็กสีดำ วางเหลื่อมระดับ ไม่มีเงา ไม่มีกรอบ
const ORANGE = '#FF5A1F';
const INK = '#111111';
const TEXT = {shop: 'ร้านของคุณ', big: ['ลด', '20%'], product: 'สินค้าขายดีทุกชิ้น', date: 'วันนี้ – 31 ธ.ค.'};

export const RefPromo: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const shop = progress(f, 0, 0.8);
  const w = (i: number) => spring({frame: f - sec(1 + i * 0.35), fps, config: {damping: 11, stiffness: 150}});
  const product = progress(f, 3, 3.8);
  const date = progress(f, 4.5, 5.2);
  return (
    <AbsoluteFill style={{background: ORANGE, fontFamily: FONT, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontSize: 96, fontWeight: 800, color: INK, opacity: shop, transform: `translateY(${(1 - shop) * -50}px)`}}>{TEXT.shop}</div>
      <div style={{display: 'flex', alignItems: 'flex-start', gap: 28, marginTop: 40, color: '#fff', fontWeight: 800, lineHeight: 1.1}}>
        <div style={{fontSize: 220, transform: `translateY(${(1 - w(0)) * 200}px)`, opacity: Math.min(1, w(0))}}>{TEXT.big[0]}</div>
        <div style={{fontSize: 220, marginTop: 80, transform: `translateY(${(1 - w(1)) * 200}px)`, opacity: Math.min(1, w(1))}}>{TEXT.big[1]}</div>
      </div>
      <div style={{fontSize: 80, fontWeight: 800, color: INK, marginTop: 70, opacity: product, transform: `translateX(${(1 - product) * -80}px)`}}>{TEXT.product}</div>
      <div style={{fontSize: 56, fontWeight: 600, color: '#fff', marginTop: 30, opacity: date}}>{TEXT.date}</div>
    </AbsoluteFill>
  );
};
