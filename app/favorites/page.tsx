"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories } from "../../data/categories";
import { quotes } from "../../data/quotes";

const FAVORITES_KEY = "quoteverse-favorites";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites =
        window.localStorage.getItem(FAVORITES_KEY);

      if (storedFavorites) {
        const parsed = JSON.parse(storedFavorites);

        if (Array.isArray(parsed)) {
          setFavorites(
            parsed.filter(
              (id): id is number =>
                typeof id === "number" && Number.isFinite(id)
            )
          );
        }
      }
    } catch {
      setFavorites([]);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    window.localStorage.setItem(
      FAVORITES_KEY,
      JSON.stringify(favorites)
    );
  }, [favorites, isLoaded]);

  const favoriteQuotes = useMemo(() => {
    return quotes.filter((quote) =>
      favorites.includes(quote.id)
    );
  }, [favorites]);

  const toggleFavorite = (quoteId: number) => {
    setFavorites((current) =>
      current.includes(quoteId)
        ? current.filter((id) => id !== quoteId)
        : [...current, quoteId]
    );
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] px-6 py-10 text-gray-900">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
              QuoteVerse
            </p>

            <h1 className="text-3xl font-bold text-stone-800">
              ❤️ คำคมโปรด
            </h1>
          </div>

          <Link
            href="/"
            className="rounded-full bg-white px-4 py-2 shadow-sm transition hover:shadow-md"
          >
            กลับหน้าแรก
          </Link>
        </div>

        {favoriteQuotes.length === 0 ? (
          <section className="rounded-3xl bg-white p-10 text-center shadow-md">
            <div className="mb-4 text-5xl">
              🤍
            </div>

            <h2 className="text-xl font-semibold text-gray-800">
              ยังไม่มีคำคมโปรด
            </h2>

            <p className="mt-3 text-gray-600">
              กด ❤️ ที่คำคมเพื่อบันทึกไว้ที่นี่
            </p>

            <Link
              href="/"
              className="mt-6 inline-block rounded-full bg-amber-700 px-5 py-2 text-sm font-medium text-white"
            >
              ไปเลือกคำคม
            </Link>
          </section>
        ) : (
          <div className="space-y-4">
            {favoriteQuotes.map((quote) => {
              const categoryName =
                categories.find(
                  (item) => item.slug === quote.category
                )?.name ?? quote.category;

              return (
                <article
                  key={quote.id}
                  className="rounded-3xl bg-white p-6 shadow-md"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">

                    <Link
                      href={`/quote/${quote.id}`}
                      className="text-lg font-semibold text-gray-800 hover:text-amber-700"
                    >
                      {quote.title}
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(quote.id)}
                      className="text-2xl"
                      aria-label="เลิกถูกใจ"
                    >
                      ❤️
                    </button>

                  </div>

                  <p className="text-lg leading-8 text-gray-700">
                    {quote.thai}
                  </p>

                  <p className="mt-3 text-sm italic leading-7 text-gray-500">
                    {quote.english}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">

                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-700">
                      {categoryName}
                    </span>

                    {quote.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                      >
                        #{tag}
                      </span>
                    ))}

                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}