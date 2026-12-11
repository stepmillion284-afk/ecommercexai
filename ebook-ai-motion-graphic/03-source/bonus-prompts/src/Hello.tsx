import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

// Prompt ทดสอบระบบ (บทที่ 3.6)
export const Hello: React.FC = () => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 30], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#1B2A4E', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{color: '#fff', fontSize: 180, fontWeight: 700, opacity, fontFamily: 'Prompt, sans-serif'}}>สวัสดี</div>
    </AbsoluteFill>
  );
};
