// แก้ข้อความ สี และรูปสินค้าได้ที่ไฟล์นี้ไฟล์เดียว
// รูปสินค้าวางไว้ในโฟลเดอร์ public/ แล้วใส่ชื่อไฟล์ที่ช่อง image
export type Product = {
  image: string;
  hook: string;
  name: string;
  tagline: string;
  points: string[];
  price: string;
  priceNote: string;
  cta: string;
};

export const COLORS = {bg: '#FFF4E6', ink: '#16302B', accent: '#FF6B4A', accent2: '#0F766E'};

export const EBOOK: Product = {
  image: 'product.png',
  hook: 'มีรูปสินค้า\nแต่ยังไม่มีคลิป?',
  name: 'E-book AI Motion Graphic',
  tagline: 'คู่มือสร้างคลิปเคลื่อนไหวด้วย Claude',
  points: ['ทำตามได้ทีละขั้น', 'Prompt พร้อมคัดลอก', 'ไฟล์ตัวอย่างครบชุด'],
  price: 'ฟรี',
  priceNote: 'ดาวน์โหลดได้เลย',
  cta: 'รับที่เพจ การตลาดไม่มโน',
};

// สินค้าตัวที่ 2 — ใช้สาธิตการเปลี่ยนสินค้าโดยใช้เทมเพลตเดิม
export const FILEPACK: Product = {
  image: 'product-2.png',
  hook: 'อยากเห็นตัวอย่าง\nก่อนลงมือทำ?',
  name: 'ชุดไฟล์ประกอบ',
  tagline: 'แถมมากับ E-book AI Motion Graphic',
  points: ['คลิป MP4 ตัวอย่าง', 'โค้ดทุกโปรเจกต์', 'แม่แบบ Storyboard'],
  price: 'ฟรี',
  priceNote: 'มากับ E-book',
  cta: 'รับที่เพจ การตลาดไม่มโน',
};

// สินค้าตัวที่ 3–4 — สินค้าสมมติ ชื่อ "ครัวสมมติ" ไม่มีอยู่จริง รูปเป็นภาพวาด ใช้สาธิตการเปลี่ยนสินค้าเท่านั้น
export const DEMO_FOOD: Product = {
  image: 'product-food.png',
  hook: 'ผัดอะไรก็อร่อย\nถ้ามีกระปุกนี้',
  name: 'น้ำพริกเผา ครัวสมมติ',
  tagline: 'กระปุก 200 กรัม',
  points: ['เผ็ดกลาง', 'ใช้ผัดหรือคลุกข้าว', 'ส่งทั่วประเทศ'],
  price: '89.-',
  priceNote: 'สินค้าและราคาสมมติ',
  cta: 'ทักแชตสั่งได้เลย',
};

export const DEMO_KITCHEN: Product = {
  image: 'product-kitchen.png',
  hook: 'กระทะใบเดียว\nทำได้ทุกเมนู',
  name: 'กระทะเหล็ก ครัวสมมติ',
  tagline: 'ขนาด 26 ซม. ด้ามไม้',
  points: ['ใช้กับเตาแก๊ส', 'ด้ามไม้จับถนัด', 'ส่งทั่วประเทศ'],
  price: '590.-',
  priceNote: 'สินค้าและราคาสมมติ',
  cta: 'ทักแชตสั่งได้เลย',
};
