import {Composition} from 'remotion';
import {ProductAd} from './ProductAd';
import {EBOOK, FILEPACK, DEMO_FOOD, DEMO_KITCHEN} from './brand';

const base = {width: 1080, height: 1920, fps: 30, durationInFrames: 360};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ProductAd" component={ProductAd} {...base} defaultProps={{product: EBOOK}} />
    {/* สินค้าตัวที่ 2 ใช้เทมเพลตเดิม เปลี่ยนแค่ข้อมูลใน brand.ts */}
    <Composition id="ProductAd2" component={ProductAd} {...base} defaultProps={{product: FILEPACK}} />
    {/* สินค้าสมมติ 2 ชิ้น (อาหาร และเครื่องครัว) ใช้เทมเพลตเดิม */}
    <Composition id="ProductAdFood" component={ProductAd} {...base} defaultProps={{product: DEMO_FOOD}} />
    <Composition id="ProductAdKitchen" component={ProductAd} {...base} defaultProps={{product: DEMO_KITCHEN}} />
  </>
);
