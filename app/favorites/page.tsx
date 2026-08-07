"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories } from "../../data/categories";
import { quotes } from "../../data/quotes";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const storedFavorites = window.localStorage.getItem("quoteverse-favorites");

    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch {
        setFavorites([]);
      }
    }
  }, []);

  const favoriteQuotes = useMemo(() => {
    return quotes.filter((quote) => favorites.includes(quote.id));
  }, [favorites]);

  const toggleFavorite = (quoteId: number) => {
    setFavorites((current) =>
      current.includes(quoteId)
        ? current.filter((id) => id !== quoteId)
        : [...current, quoteId]
    );
  };

  useEffect(() => {
    window.localStorage.setItem("quoteverse-favorites", JSON.stringify(favorites));
  }, [favorites]);

  return (
    <main className="min-h-screen bg-[#fffaf5] px-6 py-10 text-gray-900">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
              QuoteVerse
            </p>
            <h1 className="text-3xl font-bold text-stone-800">❤️ คำคมโปรด</h1>
          </div>
          <Link href="/" className="rounded-full bg-white px-4 py-2 shadow-sm transition hover:shadow-md">
            กลับหน้าแรก
          </Link>
        </div>

        {favoriteQuotes.length === 0 ? (
          <section className="rounded-3xl bg-white p-10 text-center shadow-md">
            <div className="mb-4 text-5xl">🤍</div>
            <h2 className="text-xl font-semibold text-gray-800">ยังไม่มีคำคมโปรด</h2>
            <p className="mt-3 text-gray-600">
              กด ❤️ ที่คำคมเพื่อบันทึกไว้ที่นี่
            </p>
          </section>
        ) : (
          <div className="space-y-4">
            {favoriteQuotes.map((quote) => (
              <article key={quote.id} className="rounded-3xl bg-white p-6 shadow-md">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-gray-800">{quote.title}</h2>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(quote.id)}
                    className="text-2xl transition hover:scale-110"
                    aria-label="เลิกถูกใจ"
                  >
                    ❤️
                  </button>
                </div>

                <p className="text-gray-700">
                  {quote.thai.split("\n").map((line, index) => (
                    <span key={`${quote.id}-${index}`}>
                      {line}
                      {index < quote.thai.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </p>

                <p className="mt-3 text-sm text-gray-500 italic">{quote.english}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-700">
                    {categories.find((item) => item.slug === quote.category)?.name ?? quote.category}
                  </span>
                  {quote.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                      #{tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
