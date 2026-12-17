# AI Motion Graphic — คู่มือสร้างคลิปเคลื่อนไหวด้วย Claude ฉบับมือใหม่

ผู้จัดทำ: การตลาดไม่มโน / Stepmillion · Phase 1: E-book แจกฟรี (ทดสอบตลาด + เก็บ Feedback)
สถานะ: **ฉบับที่ 1 (35 หน้า)** — ครบ 8 บท + แบบสอบถาม · Workshop 1 ทำจริงครบ · Workshop 2–5 จะเพิ่มทีละบทในฉบับอัปเดต

👉 เปิดดูก่อน: `08-dist/book.pdf` (35 หน้า) · ชุดไฟล์แจกผู้อ่าน `08-dist/ai-motion-graphic-files.zip` · ปก `08-dist/cover.png`

## โครงสร้างโฟลเดอร์
ทุกชิ้นแยกไฟล์ เพื่อนำไปทำฉบับเต็ม คอร์ส หรือ Digital Product ต่อได้โดยไม่ต้องเริ่มใหม่

```
00-plan/          แผนงาน: สารบัญละเอียด, แผนรายหน้า, Fact-check, รายการภาพหน้าจอ, แบบสอบถาม
01-manuscript/    ต้นฉบับเนื้อหาเป็นข้อความล้วน (Markdown) แยกรายบท
02-prompts/       Prompt ที่ใช้จริง แยกตาม Workshop (คัดลอกได้)
03-source/        โปรเจกต์ Remotion ของแต่ละ Workshop + โค้ดทุกเวอร์ชัน (versions/v1, v2, v3)
04-templates/     ระบบดีไซน์ E-book (CSS + ฟอนต์), แม่แบบ Prompt, แม่แบบ Storyboard
05-assets/        เฟรมจากวิดีโอจริง, ภาพหน้าจอจริง, โลโก้
06-video/         ไฟล์ MP4 ผลลัพธ์ (ทุกเวอร์ชัน + ฉบับสุดท้าย)
07-layout/        เลย์เอาต์หน้าหนังสือ (HTML) + สคริปต์ Build เป็น PDF
08-dist/          ไฟล์ส่งออก: PDF, PNG ปก, PNG รายหน้า
```

## คำสั่งที่ใช้
```bash
# Workshop 1: เปิด Studio / Render
cd 03-source/ws01-text-animation && npm install
npx remotion studio
npx remotion render TextAnimation out/ws01-text-animation.mp4

# Build หนังสือ → 08-dist/ (ต้องมี Playwright)
python3 07-layout/make-examples.py   # สร้าง QR คลิปตัวอย่างจาก 00-plan/examples.json (ต้องมี pip install segno)
NODE_PATH=$(npm root -g) node 07-layout/build.js book.html

# 10 Bonus Prompt + คลิปทดสอบ: Render ทั้งหมด
cd 03-source/bonus-prompts && npm install && node render-all.mjs

# ทำชุดไฟล์แจกผู้อ่านใหม่
bash 08-dist/make-zip.sh
```

## มาตรฐานการผลิต — สถานะของฉบับที่ 1
| มาตรฐาน | สถานะ |
|---|---|
| ทุก Workshop สร้างและทดสอบจริง | WS1 ✅ Render จริง 3 เวอร์ชัน · WS2–5 ยังไม่ทำ (รอโจทย์ธุรกิจจริง ทำทีละบท) |
| Prompt ทุกตัวในเล่มทดสอบแล้ว | ✅ WS1 3 Prompt · Bonus 10 Prompt · Prompt กว้าง (บท 4) · Prompt ทดสอบ "สวัสดี" (บท 3) · Prompt ทำหลายคลิป (บท 7) — Render ผ่านทั้งหมดบน Linux |
| ภาพหน้าจอจริงพร้อมหมายเลขชี้ | ✅ 7 ภาพถ่ายจริง · ❌ ขาด 2 ภาพ (S05 หน้า 18 และ S07 หน้า 19 · ช่อง QR คลิปตัวอย่างหน้า 7 — ดู `00-plan/screenshot-shotlist.md`) |
| Storyboard + เฟรมจากวิดีโอจริง | ✅ เฟรมทั้งหมดดึงจาก MP4 จริงด้วย ffmpeg |
| MP4 ตัวอย่าง | ✅ `06-video/` (WS1 4 ไฟล์ + bonus 15 ไฟล์) |
| ห้ามภาพหน้าจอปลอม / ห้ามอ้างรายได้ | ✅ ช่องที่ไม่มีภาพจริงเป็นกล่องประสีแดง · บทที่ 7 ไม่มีตัวเลขรายได้ |
| ตรวจข้อมูลจากเอกสารทางการ | ✅ `00-plan/fact-check-log.md` (9–11 ธ.ค. 2026 — ตรวจซ้ำในสัปดาห์ที่เผยแพร่) |
| ทดสอบบน macOS / Windows | ❌ ยังไม่ได้ทดสอบ — ทุกอย่างรันบน Linux |

## ข้อค้นพบสำคัญจากการตรวจข้อมูล
- **Claude Free ใช้ Claude Code ไม่ได้** → ต้องมีอย่างน้อย Pro ($20/เดือน) · ไม่พบราคาเงินบาทบนหน้าทางการ
- **Remotion ต้องใช้ macOS 15 ขึ้นไป**
- Remotion ฟรีสำหรับบุคคล/บริษัทไม่เกิน 3 คน — เกินนั้นต้องซื้อ Company License
- remotion.dev เปิดจากเครือข่ายที่ใช้ผลิตไม่ได้ — ตรวจจาก GitHub ทางการแทน ควรเปิดหน้าเว็บตรวจซ้ำ

## งานถัดไป
1. ถ่ายภาพหน้าจอ 2 ภาพที่ขาด (ต้องใช้แอป Claude Desktop ที่เข้าสู่ระบบแล้ว)
2. ทำ Workshop 2–5 ทีละบท (ต้องมีสินค้า/หัวข้อ/ตัวเลขจริง) — ใส่เป็น `07-layout/parts/05-wsN.html` แล้วเพิ่มใน `book.html`
3. ตัดสินใจเรื่อง Google Form (ตอนนี้แบบสอบถามให้ตอบทางข้อความเพจ — ดู `00-plan/survey.md`)
4. คัดคลิปตัวอย่างจากครีเอเตอร์อื่น: ใส่ลิงก์โพสต์ต้นฉบับ + เครดิตใน `00-plan/examples.json` (ตั้ง `confirmed: true` หลังเปิดดูจริง) ระบุ `page` เป็น id ของหน้า แล้วใส่ `<!--include:parts/_examples-<page>.html-->` ในหน้านั้น
5. โลโก้ไม่มีพื้นหลัง: `05-assets/logo-transparent-navy.png` (พื้นขาว) และ `logo-transparent-white.png` (พื้นเข้ม)


## เวอร์ชัน 1.2 (11 ธ.ค. 2026)
- สรุปการแก้: `CHANGELOG.md` · แผนและสถานะรายข้อ: `REVISION_PLAN.md`
- ภาพหน้าจอที่ต้องถ่าย: `00-plan/screenshot-shotlist.md` → วางไฟล์ `S05.png`, `S07.png` ที่ `05-assets/screenshots/owner/` แล้ว build ใหม่
- ลิงก์/QR: ใส่ URL ที่ `00-plan/links.json` แล้วรัน `python3 07-layout/make-examples.py` และ build ใหม่
- ทดสอบบน Windows/macOS: `00-plan/test-checklist.md`
- โปรเจกต์ใหม่: `03-source/ws02-product-ad/` (Workshop 2) และ `03-source/showcase/` (คลิปตัวอย่างหลากสไตล์)
