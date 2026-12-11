# บันทึกตรวจสอบข้อมูล (Fact-check log)

ตรวจเมื่อ: **9 ธ.ค. 2026** · ต้องตรวจซ้ำทั้งหมดในสัปดาห์ที่เผยแพร่ และระบุวันที่ตรวจในหน้า 2 ของเล่ม

| # | ข้อมูล | ค่าที่ตรวจพบ | แหล่งทางการ |
|---|---|---|---|
| 1 | ราคาแพ็กเกจ Claude (USD, ไม่รวมภาษี) | Free $0 · Pro $20/เดือน หรือ $17/เดือนเมื่อจ่ายรายปี ($200) · Max $100/เดือน · Ultra $200/เดือน | https://claude.com/pricing · https://claude.com/pricing/max |
| 1a | การเปลี่ยนชื่อแพ็กเกจ | "Max 20x" เปลี่ยนชื่อเป็น **Ultra** (30 ต.ค. 2026) — บทความ Help Center เก่าอาจยังใช้ชื่อเดิม | https://claude.com/changelog/ultra-plan |
| 1b | ราคาเป็นเงินบาท | **ไม่พบตัวเลข THB บนหน้าทางการ** — ราคาท้องถิ่นแสดงที่ claude.ai/upgrade หรือ App Store ห้ามใส่ตัวเลขบาทเอง ให้บอกผู้อ่านไปดูราคาในแอป | https://support.claude.com/en/articles/8325606-what-is-the-pro-plan |
| 2 | Claude Code ใช้ได้กับแพ็กเกจไหน | Pro, Max, Ultra, Team, Enterprise, Console — **Free ใช้ไม่ได้** | https://code.claude.com/docs/en/setup |
| 3 | วิธีติดตั้ง Claude Code | Native installer (แนะนำ): macOS/Linux `curl -fsSL https://claude.ai/install.sh \| bash` · Windows PowerShell `irm https://claude.ai/install.ps1 \| iex` · หรือ Claude Desktop แท็บ **Code** (ไม่ต้องติดตั้ง Node/CLI) | https://code.claude.com/docs/en/setup · https://code.claude.com/docs/en/desktop-quickstart |
| 3a | สเปก Claude Code | macOS 13+, Windows 10 1809+, RAM 4 GB+ | https://code.claude.com/docs/en/setup |
| 4 | Artifacts บน Free | ใช้ได้ทุกแพ็กเกจรวม Free | https://support.claude.com/en/articles/17153992 |
| 5 | Remotion Agent Skills | ในโปรเจกต์ Remotion: `npx remotion skills add` · นอกโปรเจกต์: `npx skills add remotion-dev/skills` · มี Claude Code plugin ทางการด้วย | https://www.remotion.dev/docs/agents/skills · https://github.com/remotion-dev/skills |
| 5a | สร้างโปรเจกต์ใหม่ | `npx create-video@latest` (มีเทมเพลต blank, hello-world, prompt-to-motion-graphics ฯลฯ) | https://www.remotion.dev/docs |
| 5b | Studio / Render | `npx remotion studio` (หรือ `npm run dev` ในเทมเพลต) · `npx remotion render <entry> <id> <output>` | https://www.remotion.dev/docs/cli/render |
| 6 | ใบอนุญาต Remotion | ฟรีสำหรับบุคคล, บริษัทแสวงกำไร **ไม่เกิน 3 คน**, องค์กรไม่แสวงกำไร — เกินกว่านั้นต้องซื้อ Company License (Creators $25/เดือน/ที่นั่ง) | https://github.com/remotion-dev/remotion/blob/main/LICENSE.md · https://www.remotion.dev/docs/license |
| 7 | สเปก Remotion | Node 16+ (v4) · **macOS 15 ขึ้นไป** · Linux glibc 2.35+ — ⚠️ เครื่อง Mac รุ่น macOS 13–14 ติดตั้ง Claude Code ได้แต่รัน Remotion ไม่ได้ ต้องเขียนเตือนในบทที่ 3 | https://www.remotion.dev/docs |
| 7a | Node.js LTS | v26 "Lithium" เป็น Latest LTS (v24, v22 ยังเป็น LTS) — แนะนำผู้อ่านติดตั้ง LTS ล่าสุดจากหน้าเว็บ | https://nodejs.org/en/about/previous-releases |
| 8 | Claude Motion | ฟีเจอร์ทางการของ Anthropic สร้างแอนิเมชันและส่งออก MP4 — **เบต้า เฉพาะ Team/Enterprise** | https://support.claude.com/en/articles/17454997-get-started-with-claude-motion |

หมายเหตุ: remotion.dev ถูกบล็อกจากเครือข่ายของเซสชันที่ตรวจ จึงตรวจจากซอร์สเอกสารใน GitHub ทางการ (`remotion-dev/remotion/packages/docs`) ซึ่งเป็นต้นฉบับเดียวกัน ควรเปิดหน้า remotion.dev ตรวจด้วยตาอีกครั้งก่อนเผยแพร่

## สิ่งที่ทดสอบจริงแล้ว (Workshop 1)
- Remotion 4.0.549, React 18, Node 22 — Render สำเร็จ 3 เวอร์ชัน (H.264, 1080×1920, 30 fps, 10 วิ, ~0.8 MB)
- ฟอนต์ Prompt ผ่าน `@fontsource/prompt` แสดงภาษาไทยถูกต้อง
- `Intl.Segmenter('th', {granularity:'grapheme'})` ตัดอักษรไทยถูกต้องในเอฟเฟกต์พิมพ์ดีด
- ทดสอบบน Linux (คลาวด์) — **ยังไม่ได้ทดสอบบน macOS / Windows ของผู้อ่าน** ต้องทดสอบก่อนเผยแพร่

## เพิ่มเติม 11 ธ.ค. 2026 — การทดสอบจริงระหว่างผลิตฉบับที่ 1
- `npx create-video@latest --yes --blank my-video` และ `npx remotion skills add` รันผ่าน (ผลลัพธ์จริงใน `05-assets/terminal/`)
- ตัวเลือก Render ที่อ้างในบทที่ 6 (`--crf`, `--scale`, `--frames`, `--codec=gif`) ทดสอบกับคลิป WS1 ผ่านทุกตัว ตัวเลขขนาดไฟล์ในเล่มคือค่าที่วัดได้
- Prompt ทุกตัวในเล่ม Render ผ่านบน Linux (Remotion 4.0.549) — **ยังไม่ได้ทดสอบบน macOS/Windows**
- ภาพหน้าจอ claude.com/pricing, claude.com/download, code.claude.com/docs, nodejs.org ถ่ายจริง 11 ธ.ค. 2026
- หมายเหตุ: โค้ดของ Prompt ในเล่มเขียนในเซสชันผลิตนี้ ไม่ได้มาจากการพิมพ์ Prompt ในแอป Claude Desktop ของผู้อ่านจริง ผลของผู้อ่านจะต่างในรายละเอียด (เล่มแจ้งไว้ในบทที่ 8)


## ตรวจเพิ่ม 11 ธ.ค. 2026 (เวอร์ชัน 1.1)
แหล่ง: code.claude.com/docs/en/desktop-quickstart, /desktop, /model-config
- แท็บ Code อยู่บนสุดของแถบด้านข้าง ใช้ได้กับ Pro, Max, Ultra, Team, Enterprise · แอป Desktop มี Claude Code ในตัว
- เริ่มเซสชัน: แถวใต้ช่องพิมพ์ → ตัวเลือกสภาพแวดล้อม → รายการบนสุดในกลุ่ม Local → ตัวเลือกโฟลเดอร์ → Open folder…
- โหมดขออนุญาต: Manual (ถามก่อนแก้ไฟล์/รันคำสั่ง), Accept edits, Auto, Plan → "ขออนุญาตก่อนเสมอ" ไม่ถูกต้อง
- Model: Sonnet (งานเบาขอบเขตชัด), Opus (จุดเริ่มต้นที่แนะนำสำหรับงานซับซ้อน), Haiku (งานง่าย) · Effort อยู่ในเมนู Model
- วงแหวน usage อยู่ในแถวใต้ช่องพิมพ์ โควตาใช้ร่วมกันทุกช่องทางของ Claude Code
- แนบไฟล์/ภาพ: ปุ่ม + ข้างช่องพิมพ์ หรือลากวาง
- อัปเดตแอป: Claude → Check for Updates… (macOS) / Help → Check for Updates… (Windows)
- ไม่พบเอกสารยืนยันปุ่มย้อนกลับที่คืนได้ทุกอย่าง → เล่มแนะนำให้สำรองโฟลเดอร์
- ลิงก์ที่ตอบ HTTP 200 จากเครือข่ายผู้จัดทำ: claude.com/download, claude.com/pricing, nodejs.org/en/download, support.claude.com, code.claude.com/docs (+ /en/desktop-quickstart)
- ตรวจไม่ได้จากเครือข่ายผู้จัดทำ: claude.ai และ claude.ai/upgrade (403 สำหรับบอต), remotion.dev/docs, remotion.dev/license, remotion.dev/showcase (ถูกบล็อก) — ต้องเปิดตรวจด้วยเบราว์เซอร์จริงก่อนเผยแพร่
- กดปุ่ม Render ใน Remotion Studio บนเครื่องทดสอบ: ล้มเหลว (ENOTFOUND remotion.media — เครือข่ายบล็อกการดาวน์โหลดเบราว์เซอร์) ไม่ใช่ผลทดสอบผ่าน
- วิธีเช็กเครื่อง (Windows About / About This Mac / Storage) เขียนจากความรู้ทั่วไป ไม่ได้ตรวจกับเอกสาร Microsoft / Apple และไม่ได้ทดสอบบนเครื่องจริง
