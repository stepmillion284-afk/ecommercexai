#!/bin/bash
# สร้างชุดไฟล์แจกผู้อ่าน: Prompt + โค้ด + แม่แบบ + วิดีโอ
cd "$(dirname "$0")/.." && rm -f 08-dist/ai-motion-graphic-files.zip
zip -rq 08-dist/ai-motion-graphic-files.zip 02-prompts 03-source 04-templates/prompt-template.md 04-templates/storyboard-template.md 06-video \
  -x '*/node_modules/*' '*/out/*' '*/.DS_Store'
ls -lh 08-dist/ai-motion-graphic-files.zip
