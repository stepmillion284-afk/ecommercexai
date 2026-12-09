// แก้สี ฟอนต์ และข้อความทั้งหมดได้ที่ไฟล์นี้ไฟล์เดียว
export const VIDEO = {width: 1080, height: 1920, fps: 30, seconds: 10};

export const COLORS = {
  bgTop: '#1B2A4E',
  bgBottom: '#0F1830',
  accent: '#FFC20E',
  text: '#FFFFFF',
  textSoft: 'rgba(255,255,255,0.72)',
  chatBubble: '#FFFFFF',
  chatText: '#1B2A4E',
};

export const FONT = "'Prompt', sans-serif";

export const SAFE = {top: 200, bottom: 200, side: 80};

export const COPY = {
  hookWords: ['ทำคลิป', 'เคลื่อนไหว'],
  hookSub: 'ไม่ต้องเป็นนักตัดต่อ',
  chat: 'แค่พิมพ์สั่ง Claude',
  listTitle: 'ทำได้หลายแบบ',
  list: ['ตัวหนังสือเคลื่อนไหว', 'โฆษณาสินค้า', 'อินโฟกราฟิก'],
  badge: 'แจกฟรี',
  title: 'E-book AI Motion Graphic',
  page: 'การตลาดไม่มโน',
  ctaNote: 'ลิงก์รับฟรีอยู่ในคอมเมนต์',
};

// จังหวะเวลาของแต่ละฉาก (หน่วยเป็นเฟรม, 30 เฟรม = 1 วินาที)
export const SCENES = {
  hook: {from: 0, duration: 60},
  chat: {from: 60, duration: 90},
  list: {from: 150, duration: 90},
  cta: {from: 240, duration: 60},
};
