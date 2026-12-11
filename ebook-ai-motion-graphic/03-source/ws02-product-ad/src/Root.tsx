import {Composition} from 'remotion';
import {ProductAd} from './ProductAd';
import {EBOOK, FILEPACK} from './brand';

const base = {width: 1080, height: 1920, fps: 30, durationInFrames: 360};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ProductAd" component={ProductAd} {...base} defaultProps={{product: EBOOK}} />
    {/* สินค้าตัวที่ 2 ใช้เทมเพลตเดิม เปลี่ยนแค่ข้อมูลใน brand.ts */}
    <Composition id="ProductAd2" component={ProductAd} {...base} defaultProps={{product: FILEPACK}} />
  </>
);
