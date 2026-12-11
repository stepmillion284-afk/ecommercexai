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
    out = '<div class="exbox"><div class="t">สแกนดูตัวอย่างจากครีเอเตอร์อื่น <span>ลิงก์ไปยังโพสต์ต้นฉบับของเจ้าของผลงาน ใช้เป็นแรงบันดาลใจ ไม่ใช่ผลงานของเล่มนี้</span></div><div class="exrow">' + ''.join(cards) + '</div></div>\n'
    open(os.path.join(root, f'07-layout/parts/_examples-{page}.html'), 'w', encoding='utf8').write(out)
    print(page, len(items), 'รายการ')

# QR สำหรับลิงก์ของเจ้าของโปรเจกต์ (00-plan/links.json) — สร้างเฉพาะรายการที่กรอกแล้ว
links = json.load(open(os.path.join(root, '00-plan/links.json'), encoding='utf8'))
for k, url in links.items():
    if k.startswith('_') or not url:
        continue
    segno.make(url, error='m').save(os.path.join(root, '05-assets/qr', f'link-{k}.png'), scale=12, border=2, dark='#0F1830')
    print('link', k)
