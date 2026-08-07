import Link from "next/link";
import { categories } from "../../../data/categories";
import { quotes } from "../../../data/quotes";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  const items = quotes.filter((q) => q.category === slug);
  const title = category ? `${category.icon} ${category.name}` : slug;

  return (
    <main className="min-h-screen bg-amber-50 p-8 text-gray-900">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-stone-800">{title}</h1>
          <Link href="/">กลับหน้าแรก</Link>
        </div>

        {items.length === 0 && (
          <p className="text-gray-600">ไม่มีคำคมในหมวดนี้</p>
        )}

        <div className="space-y-6">
          {items.map((q) => (
            <article key={q.id} className="rounded-xl bg-white p-6 shadow">
              <Link href={`/quote/${q.id}`} className="mb-2 block font-semibold text-lg text-gray-800 transition hover:text-amber-700">
                {q.title}
              </Link>
              <p className="text-xl leading-relaxed">
                {q.thai.split("\n").map((line, i) => (
                  <span key={`${q.id}-${i}`}>
                    {line}
                    {i < q.thai.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </p>
              <p className="mt-4 text-gray-500 italic">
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
