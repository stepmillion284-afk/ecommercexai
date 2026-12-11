import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, NAVY, YELLOW, WHITE, progress, sec} from './shared';

export type PromoText = {shop: string; badge: string; product: string; date: string};
const DEFAULT: PromoText = {shop: 'ร้านของคุณ', badge: 'ลด 20%', product: 'สินค้าขายดีทุกชิ้น', date: 'วันนี้ – 31 ธ.ค.'};

// ส่ง props เข้ามาเพื่อทำหลายคลิปจากเทมเพลตเดียว (บทที่ 7.2)
export const Promo: React.FC<Partial<PromoText>> = (props) => {
  const TEXT = {...DEFAULT, ...props};
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const shop = progress(f, 0, 1.2);
  const badge = spring({frame: f - sec(1), fps, config: {damping: 9, stiffness: 140}});
  const product = progress(f, 3, 4);
  const strip = progress(f, 4.5, 5.4);

  return (
    <AbsoluteFill style={{background: NAVY, fontFamily: FONT, alignItems: 'center', justifyContent: 'center', color: WHITE, paddingBottom: 120}}>
      <div style={{fontSize: 64, fontWeight: 600, opacity: shop, transform: `translateY(${(shop - 1) * 120}px)`}}>{TEXT.shop}</div>
      <div
        style={{
          marginTop: 120, width: 620, height: 620, borderRadius: '50%', background: YELLOW, color: NAVY,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 150, fontWeight: 800,
          transform: `scale(${badge}) rotate(${(1 - badge) * -40 - 6}deg)`,
          boxShadow: '0 40px 90px rgba(0,0,0,.35)',
        }}
      >
        {TEXT.badge}
      </div>
      <div style={{marginTop: 90, fontSize: 76, fontWeight: 800, opacity: product, transform: `translateY(${(1 - product) * 40}px)`}}>{TEXT.product}</div>
      <div style={{position: 'absolute', bottom: 260, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: WHITE, color: NAVY, fontSize: 52, fontWeight: 600, padding: '18px 60px', borderRadius: 999, clipPath: `inset(0 ${(1 - strip) * 100}% 0 0 round 999px)`}}>
          {TEXT.date}
        </div>
      </div>
    </AbsoluteFill>
  );
};
