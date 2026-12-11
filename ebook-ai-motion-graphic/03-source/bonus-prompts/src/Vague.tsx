// ผลจาก Prompt กว้าง ๆ: "ทำคลิปโปรโมต E-book ให้หน่อย"
// ไม่รู้ขนาดจอ แบรนด์ ฟอนต์ เนื้อหา → ใช้ค่าตั้งต้นทั้งหมด (16:9, ฟอนต์ระบบ, ข้อความกลาง ๆ)
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export const Vague: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 30], [0, 1], {extrapolateRight: 'clamp'});
  const y = interpolate(f, [0, 30], [30, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: 'linear-gradient(135deg, #6D5DF5, #2EC5CE)', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', color: 'white'}}>
      <div style={{opacity: o, transform: `translateY(${y}px)`, textAlign: 'center'}}>
        <div style={{fontSize: 110, fontWeight: 700}}>New E-book</div>
        <div style={{fontSize: 48, marginTop: 20}}>Download now!</div>
      </div>
    </AbsoluteFill>
  );
};
