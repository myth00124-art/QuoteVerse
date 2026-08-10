import Link from "next/link";
import { flowerMeanings } from "../../../data/flowers";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function FlowerDetailPage({ params }: Props) {
  const { slug } = await params;
  const flower = flowerMeanings.find((item) => item.name.toLowerCase() === slug.toLowerCase());

  if (!flower) {
    return (
      <main className="min-h-screen bg-[linear-gradient(135deg,#fffaf5_0%,#f8efe4_100%)] px-4 py-8 text-stone-900 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">ไม่พบบทความดอกไม้</p>
          <h1 className="mt-2 text-3xl font-semibold text-stone-800">ไม่พบข้อมูลดอกไม้นี้</h1>
          <Link href="/category/flower" className="mt-6 inline-flex rounded-full bg-stone-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-700">
            กลับไปหมวดดอกไม้
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fffaf5_0%,#f8efe4_100%)] px-4 py-8 text-stone-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link href="/category/flower" className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md">
            ← กลับหมวดดอกไม้
          </Link>
          <Link href="/" className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md">
            กลับหน้าแรก
          </Link>
        </div>

        <section className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-[0_20px_70px_rgba(181,106,63,0.12)]">
          <div className="bg-[linear-gradient(135deg,#fff8f0_0%,#f7ebdc_100%)] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-4xl shadow-sm">
                {flower.icon}
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">Flower Meaning</p>
                <h1 className="text-3xl font-semibold text-stone-800">{flower.name}</h1>
              </div>
            </div>

            <div className="mt-6 rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-sm sm:p-6">
              <div className="flex h-40 items-center justify-center rounded-[1.5rem] bg-[linear-gradient(135deg,#fff7ed_0%,#f6e5d3_100%)] text-7xl sm:h-48">
                {flower.illustration}
              </div>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.25em] text-stone-500">{flower.name}</p>
              <p className="mt-2 text-lg leading-8 text-stone-700">{flower.meaning}</p>
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-white/80 bg-white/80 p-5 sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-stone-500">ความหมาย</p>
              <p className="mt-2 text-lg leading-8 text-stone-700">{flower.meaning}</p>
              <div className="mt-6 space-y-3">
                {flower.colors.map((color) => (
                  <div key={color} className="rounded-2xl bg-stone-50 px-4 py-3 text-sm text-stone-700">
                    {color}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">QuoteVerse</p>
            <blockquote className="mt-3 rounded-[1.5rem] border border-stone-200 bg-stone-50 p-5 text-xl leading-9 text-stone-700">
              “{flower.quote}”
            </blockquote>

            <div className="mt-6 rounded-[1.5rem] border border-stone-200 bg-[linear-gradient(135deg,#fff8f0_0%,#f7ebdc_100%)] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">📤 แชร์ความหมายดอกไม้</p>
              <p className="mt-2 text-sm leading-7 text-stone-700">
                {flower.name} — {flower.meaning}
              </p>
              <p className="mt-3 text-sm font-medium text-stone-600">QuoteVerse • ความหมายของดอกไม้ในแบบที่อ่อนโยนและน่าจดจำ</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
