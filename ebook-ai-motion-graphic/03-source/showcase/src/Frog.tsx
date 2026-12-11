import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, ease, sec} from './kit';

// เล่าเรื่องด้วยภาพประกอบ: วงจรชีวิตกบ 5 ระยะ — ภาพทั้งหมดวาดด้วย SVG ในโค้ด
const STAGES = [
  {name: 'ไข่กบ', desc: 'แม่กบวางไข่เป็นกลุ่มในน้ำ'},
  {name: 'ลูกอ๊อด', desc: 'ฟักออกมา มีหาง หายใจด้วยเหงือก'},
  {name: 'งอกขา', desc: 'ขาหลังงอกก่อน แล้วตามด้วยขาหน้า'},
  {name: 'ลูกกบ', desc: 'หางค่อย ๆ หดสั้น เริ่มขึ้นจากน้ำ'},
  {name: 'กบโตเต็มวัย', desc: 'หายใจด้วยปอดและผิวหนัง กระโดดได้ไกล'},
];
const INTRO = 1.6;
const PER = 2.3;
const G1 = '#5BC236';
const G2 = '#3E9B22';
const BELLY = '#E9F7B8';

const Eggs: React.FC<{f: number}> = ({f}) => (
  <g>
    {[[-110, -30], [0, -70], [110, -30], [-60, 50], [60, 50], [0, 0], [-150, 40], [150, 40]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y + Math.sin(f / 14 + i) * 8})`}>
        <circle r={56} fill="rgba(255,255,255,.55)" stroke="rgba(255,255,255,.9)" strokeWidth={4} />
        <circle r={20} fill="#2B2B3A" />
        <circle cx={-16} cy={-20} r={9} fill="rgba(255,255,255,.8)" />
      </g>
    ))}
  </g>
);

// ลูกอ๊อด: legs = 0 (ไม่มีขา), 1 (ขาหลัง), 2 (ขาหลัง+หน้า)
const Tadpole: React.FC<{f: number; legs: number}> = ({f, legs}) => {
  const w = Math.sin(f / 4) * 34;
  return (
    <g>
      <path d={`M90 0 C 170 ${w}, 230 ${-w}, 320 ${w * 0.8}`} stroke="#2F6F5E" strokeWidth={46} strokeLinecap="round" fill="none" />
      <path d={`M90 0 C 170 ${w}, 230 ${-w}, 320 ${w * 0.8}`} stroke="#3F8F78" strokeWidth={20} strokeLinecap="round" fill="none" />
      {legs >= 1 && <><path d="M40 70 q40 50 90 40" stroke="#2F6F5E" strokeWidth={22} strokeLinecap="round" fill="none" /><path d="M40 -70 q40 -50 90 -40" stroke="#2F6F5E" strokeWidth={22} strokeLinecap="round" fill="none" /></>}
      {legs >= 2 && <><path d="M-70 78 q-30 40 -70 34" stroke="#2F6F5E" strokeWidth={18} strokeLinecap="round" fill="none" /><path d="M-70 -78 q-30 -40 -70 -34" stroke="#2F6F5E" strokeWidth={18} strokeLinecap="round" fill="none" /></>}
      <ellipse rx={130} ry={92} fill="#2F6F5E" />
      <ellipse cx={-10} cy={20} rx={90} ry={50} fill="#3F8F78" />
      <circle cx={-70} cy={-28} r={22} fill="#fff" /><circle cx={-76} cy={-28} r={11} fill="#1B1B25" />
      <path d="M-112 24 q22 18 44 4" stroke="#1B1B25" strokeWidth={6} strokeLinecap="round" fill="none" />
    </g>
  );
};

const Frog: React.FC<{tail?: boolean; scale?: number}> = ({tail, scale = 1}) => (
  <g transform={`scale(${scale})`}>
    {tail && <path d="M0 110 q10 70 70 80" stroke={G2} strokeWidth={34} strokeLinecap="round" fill="none" />}
    <ellipse cx={-150} cy={90} rx={90} ry={48} fill={G2} transform="rotate(-24 -150 90)" />
    <ellipse cx={150} cy={90} rx={90} ry={48} fill={G2} transform="rotate(24 150 90)" />
    <ellipse cx={-190} cy={140} rx={62} ry={20} fill={G2} /><ellipse cx={190} cy={140} rx={62} ry={20} fill={G2} />
    <ellipse cy={30} rx={170} ry={130} fill={G1} />
    <ellipse cy={66} rx={112} ry={84} fill={BELLY} />
    <circle cx={-84} cy={-96} r={62} fill={G1} /><circle cx={84} cy={-96} r={62} fill={G1} />
    <circle cx={-84} cy={-100} r={40} fill="#fff" /><circle cx={84} cy={-100} r={40} fill="#fff" />
    <circle cx={-78} cy={-98} r={20} fill="#1B1B25" /><circle cx={90} cy={-98} r={20} fill="#1B1B25" />
    <circle cx={-70} cy={-106} r={7} fill="#fff" /><circle cx={98} cy={-106} r={7} fill="#fff" />
    <path d="M-70 -18 q70 56 140 0" stroke="#2A5E14" strokeWidth={9} strokeLinecap="round" fill="none" />
    <ellipse cx={-118} cy={-6} rx={22} ry={13} fill="#FF9BB0" opacity={0.7} /><ellipse cx={118} cy={-6} rx={22} ry={13} fill="#FF9BB0" opacity={0.7} />
    <path d="M-80 120 v44 m-22 0 h44" stroke={G2} strokeWidth={22} strokeLinecap="round" /><path d="M80 120 v44 m-22 0 h44" stroke={G2} strokeWidth={22} strokeLinecap="round" />
  </g>
);

const Lily: React.FC<{x: number; y: number; r: number; flower?: boolean}> = ({x, y, r, flower}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={r} ry={r * 0.34} fill="#2FA36B" />
    <path d={`M0 0 L${r} ${-r * 0.12} L${r} ${r * 0.12} Z`} fill="#3BC4D8" />
    <ellipse rx={r * 0.7} ry={r * 0.2} fill="#46BF84" opacity={0.6} />
    {flower && [-50, -25, 0, 25, 50].map((a) => <ellipse key={a} cx={-r * 0.3} cy={-34} rx={16} ry={44} fill={a === 0 ? '#FF8FB1' : '#FFB3C9'} transform={`rotate(${a} ${-r * 0.3} 0)`} />)}
  </g>
);

export const FrogStory: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const stage = Math.max(0, Math.min(4, Math.floor((t - INTRO) / PER)));
  const local = t - INTRO - stage * PER; // วินาทีในระยะนั้น
  const lf = Math.round(local * fps);
  const intro = t < INTRO;
  const enter = spring({frame: lf, fps, config: {damping: 14}});
  const swim = interpolate(local, [0, PER], [260, -260]);
  const hop = spring({frame: lf - 6, fps, config: {damping: 8, stiffness: 120}});
  const end = ease(f, INTRO + PER * 5 - 0.9, INTRO + PER * 5 - 0.3);

  return (
    <AbsoluteFill style={{fontFamily: FONT, background: 'linear-gradient(#BFF0E4 0%, #E9FBD8 42%, #3BC4D8 42.2%, #1E8FB5 100%)'}}>
      {/* ฉากหลัง: ดวงอาทิตย์ เนินเขา กก และผิวน้ำ */}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={860} cy={250} r={120} fill="#FFE27A" />
        <circle cx={860} cy={250} r={170 + Math.sin(f / 20) * 12} fill="#FFE27A" opacity={0.3} />
        <ellipse cx={200} cy={830} rx={520} ry={150} fill="#8FD46B" /><ellipse cx={900} cy={840} rx={460} ry={120} fill="#6FC156" />
        {[70, 130, 960, 1020].map((x, i) => (
          <g key={x} transform={`rotate(${Math.sin(f / 26 + i) * 3} ${x} 830)`}><rect x={x - 6} y={560} width={12} height={280} fill="#3E8F3A" /><rect x={x - 17} y={540} width={34} height={110} rx={17} fill="#8A5A2B" /></g>
        ))}
        {[0, 1, 2].map((i) => <path key={i} d={`M${-200 + ((f * 2 + i * 480) % 1500)} ${900 + i * 300} q60 -18 120 0 t120 0`} stroke="rgba(255,255,255,.4)" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        <Lily x={190} y={1660} r={170} flower /><Lily x={930} y={1560} r={130} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={160 + i * 250} cy={1800 - ((f * 3 + i * 170) % 700)} r={10 + i * 3} fill="none" stroke="rgba(255,255,255,.5)" strokeWidth={4} />)}
      </svg>

      {/* ตัวละครตามระยะ */}
      {!intro && (
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          {stage === 0 && <g transform={`translate(540 1230) scale(${enter})`}><Eggs f={f} /></g>}
          {stage === 1 && <g transform={`translate(${540 + swim} ${1230 + Math.sin(f / 9) * 30})`}><Tadpole f={f} legs={0} /></g>}
          {stage === 2 && <g transform={`translate(${540 + swim * 0.6} ${1230 + Math.sin(f / 9) * 24}) scale(1.15)`}><Tadpole f={f} legs={local > 1.1 ? 2 : 1} /></g>}
          {stage === 3 && <><Lily x={540} y={1420} r={300} /><g transform={`translate(540 ${1270 - enter * 30})`}><Frog tail scale={0.8 * enter} /></g></>}
          {stage === 4 && <><Lily x={540} y={1470} r={360} /><g transform={`translate(540 ${1270 - Math.sin(Math.min(1, hop) * Math.PI) * 330 + (1 - Math.min(1, hop)) * 0})`}><Frog scale={1.25} /></g></>}
        </svg>
      )}

      {/* ชื่อเรื่อง */}
      {intro && (
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 330}}>
          <div style={{fontSize: 46, fontWeight: 800, color: '#1E8FB5', background: '#fff', padding: '6px 34px', borderRadius: 999, transform: `scale(${spring({frame: f, fps, config: {damping: 11}})})`}}>เรื่องเล่าจากบึงน้ำ</div>
          <div style={{fontSize: 128, fontWeight: 800, color: '#1F5B2C', textAlign: 'center', lineHeight: 1.15, marginTop: 20, opacity: ease(f, 0.2, 0.7)}}>การเติบโต<br />ของลูกกบ</div>
        </AbsoluteFill>
      )}

      {/* ป้ายระยะ */}
      {!intro && (
        <div style={{position: 'absolute', top: 190, left: 70, right: 70, background: '#fff', borderRadius: 44, padding: '34px 46px', boxShadow: '0 20px 50px rgba(20,80,90,.18)', opacity: enter, transform: `translateY(${(1 - enter) * -60}px)`}}>
          <div style={{fontSize: 38, fontWeight: 800, color: '#FF7A59'}}>ระยะที่ {stage + 1} จาก 5</div>
          <div style={{fontSize: 104, fontWeight: 800, color: '#1F5B2C', lineHeight: 1.15}}>{STAGES[stage].name}</div>
          <div style={{fontSize: 44, color: '#3B5B45'}}>{STAGES[stage].desc}</div>
        </div>
      )}

      {/* จุดบอกความคืบหน้า */}
      <div style={{position: 'absolute', top: 110, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18, opacity: intro ? 0 : 1}}>
        {STAGES.map((s, i) => <div key={s.name} style={{width: i === stage ? 90 : 30, height: 30, borderRadius: 15, background: i <= stage ? '#FF7A59' : 'rgba(255,255,255,.8)'}} />)}
      </div>

      <div style={{position: 'absolute', bottom: 150, left: 0, right: 0, textAlign: 'center', fontSize: 62, fontWeight: 800, color: '#fff', textShadow: '0 6px 20px rgba(0,60,80,.5)', opacity: end, transform: `translateY(${(1 - end) * 30}px)`}}>ทุกการเติบโต ต้องใช้เวลา</div>
    </AbsoluteFill>
  );
};
