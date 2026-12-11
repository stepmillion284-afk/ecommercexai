import {Composition} from 'remotion';
import {Promo} from './P01Promo';
import {Countdown} from './P02Countdown';
import {BeforeAfter} from './P03BeforeAfter';
import {HowTo} from './P04HowTo';
import {Stats} from './P05Stats';
import {Intro} from './P06Intro';
import {Quote} from './P07Quote';
import {LiveAnnounce} from './P08Live';
import {Features} from './P09Features';
import {LowerThird} from './P10LowerThird';
import {Vague} from './Vague';
import {RefPromo} from './RefPromo';
import {Hello} from './Hello';

const V = {width: 1080, height: 1920};
const SQ = {width: 1080, height: 1080};
const H = {width: 1920, height: 1080};
const base = {fps: 30, durationInFrames: 180};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Promo" component={Promo} {...base} {...V} />
    <Composition id="Countdown" component={Countdown} {...base} {...V} />
    <Composition id="BeforeAfter" component={BeforeAfter} {...base} {...SQ} />
    <Composition id="HowTo" component={HowTo} {...base} {...V} />
    <Composition id="Stats" component={Stats} {...base} {...SQ} />
    <Composition id="Intro" component={Intro} {...base} {...H} />
    <Composition id="Quote" component={Quote} {...base} {...V} />
    <Composition id="LiveAnnounce" component={LiveAnnounce} {...base} {...V} />
    <Composition id="Features" component={Features} {...base} {...V} />
    <Composition id="LowerThird" component={LowerThird} {...base} {...H} />
    {/* พื้นหลังโปร่งใส สำหรับนำไปซ้อนบนวิดีโอจริง */}
    <Composition id="LowerThirdAlpha" component={LowerThird} {...base} {...H} defaultProps={{transparent: true}} />
    {/* ทดสอบการใช้ภาพอ้างอิง (บทที่ 4.8) */}
    <Composition id="RefPromo" component={RefPromo} {...base} {...V} />
    <Composition id="Vague" component={Vague} fps={30} durationInFrames={90} {...H} />
    <Composition id="Hello" component={Hello} fps={30} durationInFrames={90} {...V} />
    {/* บทที่ 7.2 — หลายคลิปจากเทมเพลตเดียว */}
    <Composition id="Promo1" component={Promo} {...base} {...V} defaultProps={{badge: 'ลด 10%', product: 'สมาชิกใหม่', date: 'เฉพาะสัปดาห์นี้'}} />
    <Composition id="Promo2" component={Promo} {...base} {...V} defaultProps={{badge: '1 แถม 1', product: 'เมนูแนะนำ', date: 'ทุกวันพุธ'}} />
    <Composition id="Promo3" component={Promo} {...base} {...V} defaultProps={{badge: 'ส่งฟรี', product: 'เมื่อซื้อครบ 2 ชิ้น', date: 'ถึงสิ้นเดือนนี้'}} />
  </>
);
