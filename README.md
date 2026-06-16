# Kiki Closet MVP

เว็บแคตตาล็อกสินค้า MVP สำหรับร้านเสื้อมือสองของกี้ ใช้ Next.js + Tailwind CSS และเก็บข้อมูลสินค้าเป็นไฟล์ JSON ก่อน ยังไม่มีระบบจ่ายเงินในเว็บ

## ไฟล์ที่กี้ต้องรู้

- `data/products.json` แก้สินค้า ราคา รูป ไซซ์ สถานะ และรายละเอียดสินค้า
- `data/README.md` คู่มือเพิ่มสินค้าแบบ step-by-step
- `src/config/shopConfig.ts` แก้ชื่อร้าน คำโปรย LINE IG Facebook TikTok ค่าส่ง เงื่อนไขรวมถุง และข้อความสั่งซื้อ
- `public/products/` วางรูปสินค้าที่จะใช้ในเว็บ
- `TODO.md` roadmap สำหรับ phase ถัดไป

## วิธีรันเว็บบนเครื่อง

เปิด Terminal ในโฟลเดอร์โปรเจกต์ แล้วรัน:

```bash
npm install
npm run dev
```

เปิดเว็บที่:

```text
http://localhost:3000
```

ถ้ารันอยู่แล้วและแก้ไฟล์เสร็จ ให้กลับไปดูหน้าเว็บใน browser ได้เลย บางครั้งอาจต้อง refresh หน้าเว็บ

## วิธีแก้ชื่อร้านและข้อมูลร้าน

เปิดไฟล์:

```text
src/config/shopConfig.ts
```

แก้ค่าที่ต้องการ เช่น:

```ts
shopName: "Kiki Closet",
tagline: "เสื้อผ้ามือสองคัดสภาพ ชิ้นเดียวหมดแล้วหมดเลย",
lineUrl: process.env.NEXT_PUBLIC_LINE_URL ?? "https://line.me/R/ti/p/@kikisecondhand",
instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/kikisecondhand",
shippingFeeText: "ค่าส่งเริ่มต้น 40 บาท และอาจปรับตามจำนวนชิ้น/น้ำหนัก",
```

ถ้า deploy แล้ว แนะนำให้แก้ LINE/IG ผ่าน Environment Variables ของ Vercel แทนการเขียนทับในโค้ด

## วิธีแก้ LINE / IG

สำหรับตอนรันในเครื่อง ให้สร้างไฟล์ `.env.local` แล้วใส่:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_LINE_URL=https://line.me/R/ti/p/@your-line-id
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/yourshop
NEXT_PUBLIC_FACEBOOK_URL=
NEXT_PUBLIC_TIKTOK_URL=
```

ถ้า deploy ขึ้น Vercel ให้ตั้งค่าเดียวกันในหน้า Project Settings > Environment Variables

## วิธีเพิ่มสินค้า

เปิดไฟล์:

```text
data/products.json
```

คัดลอกตัวอย่างสินค้า 1 ก้อน แล้วแก้ข้อมูล:

```json
{
  "id": "11",
  "slug": "new-product-name",
  "code": "KG-011",
  "name": "ชื่อสินค้า",
  "price": 390,
  "category": "เสื้อ",
  "size": "M",
  "bust": "38 นิ้ว",
  "length": "22 นิ้ว",
  "shoulder": "15 นิ้ว",
  "condition": "สภาพดี",
  "flaw": "ไม่พบตำหนิชัดเจน",
  "status": "available",
  "images": ["/products/kg-011-front.jpg"],
  "description": "รายละเอียดสินค้า",
  "createdAt": "2026-06-16"
}
```

ระวัง 3 อย่าง:

- `id`, `slug`, `code` ห้ามซ้ำกับสินค้าเดิม
- `price` ต้องเป็นตัวเลข ไม่ต้องใส่คำว่า บาท
- ถ้ามีสินค้าหลายชิ้น ต้องมี comma `,` คั่นระหว่างสินค้าแต่ละก้อน

## วิธีเปลี่ยนราคา

เปิด `data/products.json` แล้วหา `code` ของสินค้านั้น เช่น `KG-001`

แก้:

```json
"price": 390
```

เป็นราคาที่ต้องการ เช่น:

```json
"price": 450
```

## วิธีเปลี่ยนสถานะสินค้า

เปิด `data/products.json` แล้วแก้ field `status`

- พร้อมส่ง ใช้ `"status": "available"`
- จองแล้ว ใช้ `"status": "reserved"`
- ขายแล้ว ใช้ `"status": "sold"`

หน้าเว็บจะแสดงเป็นภาษาไทยให้อัตโนมัติ

## วิธีเปลี่ยนรูปสินค้า

1. เอารูปไปวางในโฟลเดอร์ `public/products/`
2. ตั้งชื่อไฟล์เป็นภาษาอังกฤษ เช่น `kg-001-front.jpg`
3. เปิด `data/products.json`
4. แก้ `images` ของสินค้านั้น:

```json
"images": [
  "/products/kg-001-front.jpg",
  "/products/kg-001-detail.jpg"
]
```

ถ้าต้องการใส่หลายรูป ให้เพิ่มหลายบรรทัดใน `images`

## วิธี backup ก่อนแก้ไข

ก่อนแก้เว็บรอบใหญ่ แนะนำให้ backup ด้วย Git:

```bash
git status
git add .
git commit -m "backup: before product update"
git tag backup-before-product-update
```

ถ้าอยากแยกงานเป็น branch ใหม่:

```bash
git checkout -b update-products
```

## Deploy ขึ้น Vercel แบบ free host

Vercel เป็นตัวเลือกหลักสำหรับโปรเจกต์ Next.js

สิ่งที่ต้องมี:

- บัญชี GitHub
- บัญชี Vercel
- โปรเจกต์นี้ push ขึ้น GitHub แล้ว

ขั้นตอน push ขึ้น GitHub:

```bash
git status
git add .
git commit -m "update: kiki closet shop config"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

ขั้นตอน import เข้า Vercel:

1. เข้า `https://vercel.com`
2. Login ด้วย GitHub
3. กด Add New Project
4. เลือก repo ของเว็บ Kiki Closet
5. Framework preset ควรเป็น Next.js
6. กด Deploy

Environment Variables ที่ควรตั้งใน Vercel:

```bash
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
NEXT_PUBLIC_LINE_URL=https://line.me/R/ti/p/@your-line-id
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/yourshop
NEXT_PUBLIC_FACEBOOK_URL=
NEXT_PUBLIC_TIKTOK_URL=
```

หลัง deploy จะได้ URL ประมาณ:

```text
https://your-project.vercel.app
```

ถ้าแก้เว็บแล้วต้อง update production:

```bash
git add .
git commit -m "update: product catalog"
git push
```

Vercel จะ deploy ให้อัตโนมัติหลัง push

หมายเหตุ: free plan ของ Vercel อาจมีข้อจำกัดเรื่อง bandwidth, build time, team/commercial usage หรือ policy อื่น ๆ ควรตรวจสอบ plan ล่าสุดของ Vercel ก่อนใช้จริงกับร้าน

## Roadmap phase ถัดไป

- หน้า admin ให้กี้ login แล้วเพิ่มสินค้าเอง
- Upload รูปผ่านเว็บ
- ใช้ database เช่น Supabase
- ระบบ order
- ระบบรวมถุง
- ระบบ tracking
- Dashboard ยอดขาย
- Export รายการสินค้า/ออเดอร์เป็น Excel
- ระบบปิดสินค้าที่ขายแล้ว
