#!/usr/bin/env python3
"""อ่าน 00-plan/examples.json → สร้าง QR (05-assets/qr/) และไฟล์ parts/_examples-<page>.html
รัน: python3 07-layout/make-examples.py  (ก่อน build.js)"""
import json, os, re, hashlib, html
import segno
root = os.path.join(os.path.dirname(__file__), '..')
data = json.load(open(os.path.join(root, '00-plan/examples.json'), encoding='utf8'))['examples']
pages = {}
for e in data:
    if e.get('confirmed'):
        pages.setdefault(e['page'], []).append(e)
for page, items in pages.items():
    cards = []
    for e in items:
        name = hashlib.md5(e['url'].encode()).hexdigest()[:10] + '.png'
        segno.make(e['url'], error='m').save(os.path.join(root, '05-assets/qr', name), scale=12, border=2, dark='#0F1830')
        short = re.sub(r'^https?://(www\.)?', '', e['url'])
        cards.append(f'<div class="ex"><img src="../05-assets/qr/{name}" alt="QR"><div><b>{html.escape(e["title"])}</b><span>{html.escape(e["what"])}</span><small>เครดิต: {html.escape(e["credit"])}</small><small class="u">{html.escape(short)}</small></div></div>')
    if len(cards) < 3:
        cards.append('<div class="todo" style="grid-column:span %d;height:19mm;font-size:8pt">รอลิงก์คลิปตัวอย่างที่คัดเลือกแล้ว (เพิ่มใน 00-plan/examples.json)</div>' % (3 - len(cards)))
    out = '<div class="exbox"><div class="t">สแกนดูตัวอย่างจากครีเอเตอร์อื่น <span>ลิงก์ไปยังโพสต์ต้นฉบับของเจ้าของผลงาน ใช้เป็นแรงบันดาลใจ ไม่ใช่ผลงานของเล่มนี้</span></div><div class="exrow">' + ''.join(cards) + '</div></div>\n'
    open(os.path.join(root, f'07-layout/parts/_examples-{page}.html'), 'w', encoding='utf8').write(out)
    print(page, len(items), 'รายการ')
