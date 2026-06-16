import { shopConfig } from "@/config/shopConfig";

const sections = [
  {
    title: "วิธีสั่งซื้อ",
    items: [
      "เลือกสินค้าที่สนใจจากหน้าแคตตาล็อกหรือหน้ารายละเอียดสินค้า",
      "กดปุ่มสั่งซื้อผ่าน LINE หรือทัก IG ระบบจะเตรียมรหัสสินค้าให้",
      "รอร้านเช็กสถานะสินค้าและสรุปยอดก่อนชำระเงิน"
    ]
  },
  {
    title: "วิธีจองสินค้า",
    items: [
      "สินค้าพร้อมส่งจะจองได้หลังร้านตอบกลับและยืนยันยอด",
      "สินค้าที่ขึ้นสถานะจองแล้ว คือมีลูกค้ารอชำระหรือรอคอนเฟิร์ม",
      "หากเลยเวลาที่ร้านแจ้งโดยยังไม่ชำระ ร้านขออนุญาตปล่อยต่อ"
    ]
  },
  {
    title: "วิธีรวมถุง",
    items: [
      shopConfig.bundlePolicy,
      "แจ้งรหัสสินค้าทุกชิ้นที่ต้องการรวมถุงในแชตเดียวกัน",
      "ร้านจะสรุปยอดรวมและค่าส่งให้ก่อนชำระเงิน"
    ]
  },
  {
    title: "วิธีชำระเงิน",
    items: [
      "ชำระเงินหลังร้านสรุปยอดและยืนยันสถานะสินค้าเท่านั้น",
      "ส่งสลิปในแชต LINE หรือ IG เพื่อให้ร้านตรวจสอบ",
      "หลังตรวจสอบยอดแล้ว ร้านจะเตรียมแพ็กและจัดส่งตามรอบ"
    ]
  },
  {
    title: "การจัดส่ง",
    items: [
      "จัดส่งตามรอบของร้านหลังยืนยันยอดชำระ",
      shopConfig.shippingFeeText,
      "หากต้องการขนส่งเฉพาะ แจ้งร้านก่อนสรุปยอดได้"
    ]
  },
  {
    title: "การแจ้งเลข tracking",
    items: [
      "เมื่อจัดส่งแล้ว ร้านจะแจ้งเลข tracking ผ่านช่องทางที่ลูกค้าสั่งซื้อ",
      "ในอนาคตจะเพิ่มระบบติดตามสถานะในเว็บ",
      "ลูกค้าสามารถทักถามเลขพัสดุได้หากยังไม่ได้รับหลังรอบจัดส่ง"
    ]
  },
  {
    title: "หมายเหตุสินค้ามือสอง",
    items: [
      shopConfig.secondhandNotice,
      "ร้านจะแจ้งตำหนิที่พบในหน้ารายละเอียดสินค้า",
      "สีสินค้าอาจต่างเล็กน้อยตามแสงและหน้าจอของผู้ใช้งาน"
    ]
  },
  {
    title: "นโยบายเปลี่ยน/คืน",
    items: [
      "ขอสงวนสิทธิ์ไม่รับเปลี่ยนหรือคืนสินค้า เนื่องจากเป็นสินค้ามือสองและมีชิ้นเดียว",
      "ยกเว้นกรณีร้านส่งสินค้าผิดจากรายการที่ยืนยันไว้",
      "หากมีปัญหา กรุณาทักร้านพร้อมรูปสินค้าและเลขออเดอร์ภายในเวลาที่ร้านกำหนด"
    ]
  }
];

export const metadata = {
  title: `เงื่อนไขร้าน | ${shopConfig.shopName}`
};

export default function PoliciesPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <div className="mb-7">
        <p className="text-sm font-medium text-mint-600">Shop policy</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">เงื่อนไขร้าน</h1>
        <p className="mt-3 leading-7 text-stone-600">
          อ่านก่อนสั่งซื้อเพื่อให้การจอง รวมถุง ชำระเงิน และจัดส่งเรียบร้อยที่สุด
        </p>
      </div>
      <div className="grid gap-4">
        {sections.map((section) => (
          <article key={section.title} className="rounded-lg border border-mint-100 bg-white p-5">
            <h2 className="text-lg font-semibold text-ink">{section.title}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-stone-600">
              {section.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
