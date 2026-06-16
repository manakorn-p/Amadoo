# Kiki Closet MVP

เว็บแคตตาล็อกสินค้า MVP สำหรับร้านขายเสื้อมือสองของกี้ สร้างด้วย Next.js + Tailwind CSS โดยเริ่มจาก mock data ใน `src/data/products.json` ยังไม่ต่อ database และยังไม่มีระบบจ่ายเงินในเว็บ

## ฟีเจอร์ใน MVP

- หน้าแรกแนะนำร้านและแสดงสินค้าล่าสุด
- หน้ารวมสินค้า พร้อมตัวกรองหมวด, ไซซ์, ราคา และสถานะ
- หน้ารายละเอียดสินค้า พร้อมรูปหลายรูป, รหัสสินค้า, ราคา, ไซซ์, อก/ยาว/ไหล่, สภาพสินค้า และตำหนิ
- สถานะสินค้า: พร้อมส่ง, จองแล้ว, ขายแล้ว
- ปุ่มสั่งซื้อผ่าน LINE และทัก IG
- หน้าเงื่อนไขร้าน: วิธีสั่งซื้อ, รวมถุง, จัดส่ง และหมายเหตุสินค้ามือสอง

## วิธีรัน

ติดตั้ง dependencies:

```bash
npm install
```

รัน development server:

```bash
npm run dev
```

เปิดเว็บที่:

```text
http://localhost:3000
```

## ตั้งค่าช่องทางติดต่อ

สร้างไฟล์ `.env.local` จาก `.env.example` แล้วแก้ URL เป็นบัญชีร้านจริง:

```bash
NEXT_PUBLIC_LINE_URL=https://line.me/R/ti/p/@your-line-id
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/yourshop
```

หมายเหตุ: ปุ่ม LINE เตรียมข้อความสินค้าเป็น query text สำหรับ MVP ก่อน เมื่อได้ LINE OA จริงควรปรับเป็น deep link หรือ flow ที่บัญชีร้านรองรับแน่นอน

## โครงสร้างโปรเจกต์

```text
src/
  app/
    page.tsx
    products/
      page.tsx
      [slug]/page.tsx
    policies/page.tsx
  components/
    ProductCard.tsx
    ProductDetail.tsx
    ProductFilter.tsx
    ProductGrid.tsx
    StatusBadge.tsx
  data/
    products.json
  lib/
    contact.ts
    format.ts
    products.ts
  types/
    product.ts
```

## ต่อ production phase

ดูรายการงานต่อใน `TODO.md`
