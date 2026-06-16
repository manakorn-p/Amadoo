const sections = [
  {
    title: "วิธีสั่งซื้อ",
    items: [
      "เลือกสินค้าที่สนใจจากหน้าแคตตาล็อก",
      "กดปุ่มสั่งซื้อผ่าน LINE หรือทัก IG จากหน้ารายละเอียดสินค้า",
      "ส่งรหัสสินค้าให้ร้านตรวจสอบสถานะและสรุปยอด"
    ]
  },
  {
    title: "วิธีรวมถุง",
    items: [
      "แจ้งรหัสสินค้าทุกชิ้นที่ต้องการรวมถุง",
      "ร้านจะสรุปยอดรวมและค่าส่งให้ก่อนชำระเงิน",
      "สินค้าที่จองแล้วควรชำระภายในเวลาที่ร้านแจ้ง"
    ]
  },
  {
    title: "การจัดส่ง",
    items: [
      "จัดส่งตามรอบของร้านหลังยืนยันยอดชำระ",
      "ค่าส่งขึ้นอยู่กับจำนวนชิ้น น้ำหนัก และขนส่งที่เลือก",
      "Phase ถัดไปจะเพิ่มเลข tracking และแจ้งเตือนสถานะจัดส่ง"
    ]
  },
  {
    title: "หมายเหตุสินค้า",
    items: [
      "สินค้าเป็นมือสอง อาจมีร่องรอยการใช้งานตามสภาพ",
      "ร้านจะแจ้งตำหนิที่พบในหน้ารายละเอียดสินค้า",
      "สีสินค้าอาจต่างเล็กน้อยตามแสงและหน้าจอของผู้ใช้งาน"
    ]
  }
];

export const metadata = {
  title: "เงื่อนไขร้าน | Kiki Closet"
};

export default function PoliciesPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <div className="mb-7">
        <p className="text-sm font-medium text-mint-600">Shop policy</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">เงื่อนไขร้าน</h1>
        <p className="mt-3 leading-7 text-stone-600">อ่านก่อนสั่งซื้อเพื่อให้การจอง รวมถุง และจัดส่งเรียบร้อยที่สุด</p>
      </div>
      <div className="grid gap-4">
        {sections.map((section) => (
          <article key={section.title} className="rounded-lg border border-mint-100 bg-white p-5 shadow-soft">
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
