# Workshop 2 · Prompt 4 — เปลี่ยนสินค้าด้วยเทมเพลตเดิม

```
ใช้ ProductAd เป็นเทมเพลต ทำคลิปสินค้าตัวที่ 2 ชื่อ Composition: ProductAd2
รูปอยู่ที่ public/product-2.png เปลี่ยนเฉพาะข้อมูลสินค้าตามนี้:
- Hook: "อยากเห็นตัวอย่าง" ขึ้นบรรทัดใหม่ "ก่อนลงมือทำ?"
- ชื่อ: "ชุดไฟล์ประกอบ" · คำอธิบาย: "แถมมากับ E-book AI Motion Graphic"
- จุดขาย: "คลิป MP4 ตัวอย่าง" / "โค้ดทุกโปรเจกต์" / "แม่แบบ Storyboard"
- ราคา: "ฟรี" · หมายเหตุราคา: "มากับ E-book" · CTA เหมือนเดิม
สี ฟอนต์ จังหวะ และเพลง ใช้ของเดิมทั้งหมด
แล้ว Render เป็น out/product-ad-2.mp4
```

ผล: `06-video/ws02-product-ad-product2.mp4`

สถานะการทดสอบ: โปรเจกต์ที่ได้อยู่ที่ `03-source/ws02-product-ad/` Render ผ่านด้วยคำสั่ง Remotion บน Linux
โค้ดเขียนด้วย Claude Code ในเซสชันของผู้จัดทำ ไม่ได้พิมพ์ Prompt นี้ผ่านแอป Claude Desktop — ผลของคุณจะต่างในรายละเอียด

## ตัวอย่างเพิ่ม: สินค้าสมมติ 2 ชิ้น (v1.9)
ใช้เทมเพลตเดียวกันกับสินค้าที่จับต้องได้ 2 ประเภท "ครัวสมมติ" เป็นชื่อที่แต่งขึ้น สินค้าและราคาไม่มีอยู่จริง รูปเป็นภาพวาด
- อาหาร: Composition `ProductAdFood` → `06-video/ws02-product-ad-demo-food.mp4`
- เครื่องครัว: Composition `ProductAdKitchen` → `06-video/ws02-product-ad-demo-kitchen.mp4`
ข้อมูลสินค้าอยู่ใน `03-source/ws02-product-ad/src/brand.ts` (DEMO_FOOD, DEMO_KITCHEN) เพิ่มโดยแก้ไฟล์โดยตรง ไม่ได้ส่งผ่าน Prompt ในแอป Claude Desktop · Render ผ่านบน Linux เมื่อ 18 ธ.ค. 2026
