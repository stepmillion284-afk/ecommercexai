import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, ease, sec} from './kit';

// คติธรรมสอนใจ: ฉากรุ่งอรุณ ภูเขา ดอกบัวบาน และข้อความทีละบรรทัด — ภาพทั้งหมดวาดด้วย SVG ในโค้ด
// พุทธภาษิต: อตฺตา หิ อตฺตโน นาโถ (ธรรมบท) — ตนแลเป็นที่พึ่งแห่งตน
export const Dhamma: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sun = ease(f, 0, 3.2);
  const bloom = spring({frame: f - sec(1.2), fps, config: {damping: 18, stiffness: 40}});
  const petals = [-72, -48, -24, 0, 24, 48, 72];
  const line = (at: number) => {
    const o = ease(f, at, at + 0.7);
    return {opacity: o, transform: `translateY(${(1 - o) * 40}px)`};
  };
  return (
    <AbsoluteFill style={{fontFamily: FONT, background: `linear-gradient(#2B1B5A 0%, #6B2F7A ${30 - sun * 8}%, #F2735C ${58 - sun * 6}%, #FFC46B 74%, #FFE6B0 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {/* ดาวจาง ๆ ตอนต้น */}
        {[[120, 180], [330, 90], [560, 220], [800, 120], [960, 300], [220, 380], [700, 420]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={4 + (i % 3)} fill="#fff" opacity={(1 - sun) * (0.5 + 0.5 * Math.sin(f / 8 + i))} />
        ))}
        {/* ดวงอาทิตย์และแสง */}
        <g transform={`translate(540 ${1230 - sun * 210})`}>
          {[0, 1, 2].map((i) => <circle key={i} r={190 + i * 90 + Math.sin(f / 18 + i) * 14} fill="#FFE9A8" opacity={0.16 - i * 0.04} />)}
          <circle r={170} fill="#FFF1C2" />
          {Array.from({length: 12}).map((_, i) => (
            <rect key={i} x={-5} y={-420} width={10} height={170} rx={5} fill="#FFF1C2" opacity={0.35 * sun} transform={`rotate(${i * 30 + f / 6})`} />
          ))}
        </g>
        {/* ภูเขา 3 ชั้น */}
        <path d="M0 1240 L210 980 L400 1170 L640 930 L860 1150 L1080 1010 V1920 H0Z" fill="#7A3B79" />
        <path d="M0 1340 L180 1160 L420 1330 L700 1120 L900 1280 L1080 1190 V1920 H0Z" fill="#4E2A6B" />
        <path d="M0 1470 Q270 1370 540 1450 T1080 1420 V1920 H0Z" fill="#2B1B5A" />
        {/* ผิวน้ำและเงาสะท้อน */}
        <rect y={1560} width={1080} height={360} fill="#23164C" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={540 - (260 - i * 40) / 2 + Math.sin(f / 12 + i) * 16} y={1590 + i * 34} width={260 - i * 40} height={10} rx={5} fill="#FFC46B" opacity={0.55 * sun} />
        ))}
        {/* ดอกบัวบาน */}
        <g transform="translate(540 1700)">
          <ellipse cx={-190} cy={40} rx={170} ry={40} fill="#1F7A5C" /><ellipse cx={200} cy={52} rx={150} ry={34} fill="#18694F" />
          {petals.map((a, i) => (
            <ellipse key={a} cx={0} cy={-120} rx={i === 3 ? 44 : 40} ry={130} fill={i % 2 ? '#FF9EC0' : '#FFC2D8'} stroke="#F06C9B" strokeWidth={3} transform={`rotate(${a * bloom} 0 0)`} />
          ))}
          <ellipse cy={-8} rx={54} ry={22} fill="#FFD25E" />
        </g>
        {/* ละอองแสงลอยขึ้น */}
        {Array.from({length: 14}).map((_, i) => {
          const y = 1750 - ((f * (1.2 + (i % 4) * 0.5) + i * 130) % 1500);
          return <circle key={i} cx={80 + ((i * 197) % 920) + Math.sin(f / 20 + i) * 20} cy={y} r={5 + (i % 3) * 2} fill="#FFF1C2" opacity={0.5 * sun} />;
        })}
      </svg>

      <AbsoluteFill style={{alignItems: 'center', paddingTop: 170, color: '#fff', textAlign: 'center'}}>
        <div style={{fontSize: 40, fontWeight: 600, letterSpacing: 8, color: '#FFE6B0', ...line(0.6)}}>คติธรรมสอนใจ</div>
        <div style={{width: 120 * ease(f, 0.9, 1.5), height: 6, background: '#FFC46B', borderRadius: 3, margin: '26px 0 40px'}} />
        <div style={{fontSize: 136, fontWeight: 800, lineHeight: 1.15, textShadow: '0 10px 40px rgba(43,27,90,.6)', ...line(2.4)}}>ตนแล</div>
        <div style={{fontSize: 136, fontWeight: 800, lineHeight: 1.15, textShadow: '0 10px 40px rgba(43,27,90,.6)', ...line(3.4)}}>เป็นที่พึ่ง</div>
        <div style={{fontSize: 136, fontWeight: 800, lineHeight: 1.15, color: '#FFE27A', textShadow: '0 10px 40px rgba(43,27,90,.6)', ...line(4.4)}}>แห่งตน</div>
        <div style={{fontSize: 44, marginTop: 30, fontWeight: 600, textShadow: "0 4px 18px rgba(43,27,90,.9)", ...line(6)}}>อตฺตา หิ อตฺตโน นาโถ</div>
        <div style={{fontSize: 34, marginTop: 14, color: "#FFE6B0", background: "rgba(43,27,90,.6)", padding: "6px 30px", borderRadius: 999, ...line(6.6)}}>พุทธภาษิต · ธรรมบท</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
