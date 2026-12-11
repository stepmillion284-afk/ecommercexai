import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT, NAVY, YELLOW, WHITE, progress} from './shared';

const TEXT = {
  beforeLabel: 'ก่อน', afterLabel: 'หลัง',
  before: ['ตัดต่อเอง\nทีละคลิป', '2 ชั่วโมง/คลิป'],
  after: ['สั่ง Claude\nแก้ด้วยคำพูด', 'แก้ข้อความแล้ว Render ใหม่'],
};

const Side: React.FC<{bg: string; color: string; label: string; lines: string[]; align: 'left' | 'right'}> = ({bg, color, label, lines, align}) => (
  <AbsoluteFill style={{background: bg, color, padding: 70, justifyContent: 'center', alignItems: align === 'left' ? 'flex-start' : 'flex-end', textAlign: align}}>
    <div style={{position: 'absolute', top: 60, [align]: 60, fontSize: 36, fontWeight: 600, padding: '6px 26px', borderRadius: 999, border: `3px solid ${color}`}}>{label}</div>
    <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.3, whiteSpace: 'pre-line'}}>{lines[0]}</div>
    <div style={{fontSize: 34, fontWeight: 400, marginTop: 24, opacity: 0.8, maxWidth: 430}}>{lines[1]}</div>
  </AbsoluteFill>
);

export const BeforeAfter: React.FC = () => {
  const f = useCurrentFrame();
  // ขึ้นบรรทัดเองด้วย \n — เบราว์เซอร์ตัดคำไทยผิดที่ได้ (เช่น "คำ/พูด")
  // เส้นแบ่งเลื่อนจากขอบขวา (100%) มาที่กลางจอ (50%) ช่วง 1–3 วินาที
  const split = 100 - progress(f, 1, 3) * 50;
  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <Side bg="#E6E8EE" color="#4A5268" label={TEXT.beforeLabel} lines={TEXT.before} align="left" />
      <AbsoluteFill style={{clipPath: `inset(0 0 0 ${split}%)`}}>
        <Side bg={NAVY} color={WHITE} label={TEXT.afterLabel} lines={TEXT.after} align="right" />
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 0, bottom: 0, left: `${split}%`, width: 12, marginLeft: -6, background: YELLOW}} />
    </AbsoluteFill>
  );
};
