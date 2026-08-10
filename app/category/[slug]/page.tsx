import Link from "next/link";
import { categories } from "../../../data/categories";
import { quotes } from "../../../data/quotes";
import { flowerMeanings } from "../../../data/flowers";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  const items = quotes.filter((q) => q.category === slug);
  const title = category ? `${category.icon} ${category.name}` : slug;
  const flowerCards = slug === "flower" ? flowerMeanings : [];

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fffaf5_0%,#f8efe4_100%)] px-4 py-8 text-stone-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
              หมวด {category?.name ?? slug}
            </p>
            <h1 className="mt-1 text-3xl font-semibold text-stone-800 sm:text-4xl">
              {title}
            </h1>
          </div>
          <Link href="/" className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md">
            ← กลับหน้าแรก
          </Link>
        </div>

        {slug === "flower" && (
          <section className="mb-8 rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_20px_70px_rgba(181,106,63,0.12)] sm:p-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
                Flower Meaning
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-stone-800">
                ค้นหาความหมายของดอกไม้ที่ตรงกับหัวใจคุณ
              </h2>
              <p className="mt-3 text-lg leading-8 text-stone-600">
                เพราะดอกไม้ไม่ใช่แค่ความสวยงาม แต่ยังเป็นสัญลักษณ์ของความรู้สึกและความหมายที่เราอยากเก็บไว้
              </p>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {flowerCards.map((flower) => (
                <Link key={flower.name} href={`/flower/${flower.name.toLowerCase()}`} className="block">
                  <article className="rounded-[1.4rem] border border-stone-200 bg-[linear-gradient(135deg,#fff8f0_0%,#f7ebdc_100%)] p-5 transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-3xl">{flower.icon}</p>
                        <h3 className="mt-2 text-xl font-semibold text-stone-800">{flower.name}</h3>
                      </div>
                      <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-stone-600">
                        Meaning
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-7 text-stone-600">{flower.meaning}</p>

                    <div className="mt-4 space-y-2">
                      {flower.colors.map((color) => (
                        <p key={color} className="text-sm text-stone-700">{color}</p>
                      ))}
                    </div>

                    <blockquote className="mt-4 rounded-2xl border border-white/80 bg-white/70 p-4 text-sm leading-7 text-stone-700">
                      “{flower.quote}”
                    </blockquote>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        )}

        {items.length === 0 && (
          <p className="text-stone-600">ไม่มีคำคมในหมวดนี้</p>
        )}

        <div className="space-y-4">
          {items.map((q) => (
            <article key={q.id} className="rounded-[1.4rem] border border-stone-200 bg-white/90 p-5 shadow-sm sm:p-6">
              <Link href={`/quote/${q.id}`} className="mb-2 block text-lg font-semibold text-stone-800 transition hover:text-amber-700">
                {q.title}
              </Link>
              <p className="text-lg leading-8 text-stone-700">
                {q.thai.split("\n").map((line, i) => (
                  <span key={`${q.id}-${i}`}>
                    {line}
                    {i < q.thai.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </p>
              <p className="mt-3 text-sm italic text-stone-500">
                {q.english.split("\n").map((line, i) => (
                  <span key={`${q.id}-en-${i}`}>
                    {line}
                    {i < q.english.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
