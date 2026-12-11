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
