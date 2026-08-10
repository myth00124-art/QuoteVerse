import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fffaf5_0%,#f9efe4_100%)] px-4 py-8 text-stone-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <Link href="/" className="w-fit rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md">
          ← กลับหน้าแรก
        </Link>

        <section className="rounded-[2rem] border border-stone-200 bg-white p-7 shadow-[0_20px_70px_rgba(181,106,63,0.12)] sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700">
            <span>🤍</span>
            <span>เกี่ยวกับ QuoteVerse</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold text-stone-800 sm:text-4xl">
            QuoteVerse ไม่ได้สร้างขึ้นเพื่อบอกว่าชีวิตต้องสมบูรณ์แบบ
          </h1>

          <p className="mt-4 text-lg leading-8 text-stone-600">
            แต่สร้างขึ้นเพื่อเป็นพื้นที่เล็ก ๆ ให้ใครบางคนได้หยุดพัก หายใจ และได้รับกำลังใจในวันที่ต้องการ
          </p>

          <div className="mt-6 rounded-[1.5rem] border border-stone-200 bg-[linear-gradient(135deg,#fff8f0_0%,#f6ebdc_100%)] p-6">
            <p className="text-lg leading-8 text-stone-700">
              ที่นี่คุณจะเจอคำคมสองภาษา ที่สะท้อนความรู้สึกในทุกช่วงของวัน
              จากความรักและกำลังใจ ไปจนถึงช่วงเวลาที่ต้องการความสงบ
              และด้วยระบบดอกไม้ที่เชื่อมความหมายกับคำคม
              QuoteVerse ก็กลายเป็นพื้นที่ที่อบอุ่นขึ้นสำหรับคนที่อยากได้คำหนึ่งที่เข้าใจใจได้จริง
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.25rem] border border-stone-200 bg-stone-50 p-5">
              <h2 className="text-lg font-semibold text-stone-800">คำคม 2 ภาษา</h2>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                เหมาะสำหรับคนที่ชอบทั้งความรู้สึกและความสวยงามของคำในภาษาไทยและภาษาอังกฤษ
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-stone-200 bg-stone-50 p-5">
              <h2 className="text-lg font-semibold text-stone-800">สำหรับทุกวัน</h2>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                ไม่จำเป็นต้องมีเหตุผลมากนัก เพียงแค่ต้องการคำหนึ่งที่ทำให้ใจเบาลง
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
