"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories } from "../data/categories";
import { quotes } from "../data/quotes";

export default function Home() {
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);

  const featuredQuotes = useMemo(() => quotes.filter((quote) => quote.featured), []);

  const featuredQuote = useMemo(() => {
    if (featuredQuotes.length === 0) {
      return quotes[0];
    }

    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    return featuredQuotes[dayOfYear % featuredQuotes.length];
  }, [featuredQuotes]);

  const featuredCategory = useMemo(
    () => categories.find((item) => item.slug === featuredQuote.category),
    [featuredQuote.category]
  );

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

  useEffect(() => {
    window.localStorage.setItem("quoteverse-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (quoteId: number) => {
    setFavorites((current) =>
      current.includes(quoteId)
        ? current.filter((id) => id !== quoteId)
        : [...current, quoteId]
    );
  };

  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    return quotes.filter((quote) => {
      const haystack = [
        quote.title,
        quote.thai,
        quote.english,
        quote.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [query]);

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section className="overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 p-6 shadow-[0_20px_70px_rgba(181,106,63,0.14)] backdrop-blur sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="text-center lg:text-left">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700">
                <span>🤍</span>
                <span>คำคม 2 ภาษา สำหรับใจคุณ</span>
              </div>

              <div className="flex items-center justify-center gap-3 lg:justify-start">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-xl shadow-sm">
                  ✦
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-stone-800 sm:text-5xl">
                  QuoteVerse
                </h1>
              </div>

              <p className="mt-4 text-lg leading-8 text-stone-600 sm:text-xl">
                คลังคำคมที่อบอุ่น เรียบง่าย และตรงใจ เพื่อให้ทุกวันของคุณมีคำที่รู้สึกชื่นใจ
              </p>

              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
                <div className="w-full max-w-xl rounded-full border border-stone-200 bg-white/90 px-4 py-3 shadow-sm">
                  <input
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="🔍 ค้นหาคำคม..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-stone-400"
                  />
                </div>

                <Link
                  href="/favorites"
                  className="rounded-full bg-stone-800 px-4 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
                >
                  ❤️ คำคมโปรด
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                <span className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-700">
                  {quotes.length} คำคม
                </span>
                <span className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-600">
                  5 หมวดหมู่
                </span>
                <span className="rounded-full bg-rose-50 px-3 py-1 text-sm text-rose-700">
                  ค้นหา + Favorite
                </span>
              </div>
            </div>

            <div className="rounded-[1.5rem] bg-gradient-to-br from-[#fff5ea] via-[#fffaf5] to-[#f6e6da] p-5 shadow-inner">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                คำคมวันนี้
              </p>

              <div className="mt-3 rounded-[1.25rem] border border-white/70 bg-white/80 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-stone-500">
                      {featuredCategory?.name ?? "คำคม"}
                    </p>
                    <h2 className="mt-1 text-xl font-semibold text-stone-800">
                      {featuredQuote.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(featuredQuote.id)}
                    className="text-2xl transition hover:scale-110"
                    aria-label={
                      favorites.includes(featuredQuote.id)
                        ? "เลิกถูกใจ"
                        : "ถูกใจคำคมนี้"
                    }
                  >
                    {favorites.includes(featuredQuote.id) ? "❤️" : "♡"}
                  </button>
                </div>

                <p className="mt-4 text-lg leading-8 text-stone-700">
                  {featuredQuote.thai.split("\n").map((line, index) => (
                    <span key={`${featuredQuote.id}-${index}`}>
                      {line}
                      {index < featuredQuote.thai.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </p>

                <p className="mt-3 text-sm italic text-stone-500">
                  {featuredQuote.english}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/quote/${featuredQuote.id}`}
                    className="rounded-full bg-stone-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-700"
                  >
                    อ่านรายละเอียด
                  </Link>
                  <Link
                    href="/category/daily"
                    className="rounded-full bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md"
                  >
                    ดูคำคมทั้งหมด
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {query.trim() && (
          <section className="rounded-[1.75rem] border border-stone-200 bg-white/80 p-6 shadow-sm backdrop-blur">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-stone-800">
                ผลลัพธ์การค้นหา
              </h2>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-700">
                {searchResults.length} คำคม
              </span>
            </div>

            {searchResults.length > 0 ? (
              <div className="space-y-4">
                {searchResults.map((quote) => (
                  <article
                    key={quote.id}
                    className="rounded-2xl border border-stone-100 bg-stone-50/60 p-4"
                  >
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <Link
                        href={`/quote/${quote.id}`}
                        className="font-semibold text-stone-800 transition hover:text-amber-700"
                      >
                        {quote.title}
                      </Link>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleFavorite(quote.id)}
                          className="text-xl transition hover:scale-110"
                          aria-label={
                            favorites.includes(quote.id)
                              ? "เลิกถูกใจ"
                              : "ถูกใจคำคมนี้"
                          }
                        >
                          {favorites.includes(quote.id) ? "❤️" : "♡"}
                        </button>
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-700">
                          {categories.find((item) => item.slug === quote.category)?.name ?? quote.category}
                        </span>
                      </div>
                    </div>
                    <p className="text-stone-700">
                      {quote.thai.split("\n").map((line, index) => (
                        <span key={`${quote.id}-${index}`}>
                          {line}
                          {index < quote.thai.split("\n").length - 1 && <br />}
                        </span>
                      ))}
                    </p>
                    <p className="mt-2 text-sm text-stone-500 italic">
                      {quote.english}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-stone-500">ไม่พบคำคมที่ตรงกับคำค้นหา</p>
            )}
          </section>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((item) => (
            <Link key={item.slug} href={`/category/${item.slug}`} className="block">
              <div className="h-full cursor-pointer rounded-[1.4rem] border border-white/70 bg-white/80 p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-4 text-4xl">{item.icon}</div>
                <h2 className="text-lg font-semibold text-stone-800">{item.name}</h2>
                <p className="mt-2 text-sm leading-6 text-stone-500">{item.description}</p>
              </div>
            </Link>
          ))}
        </section>

        <section className="rounded-[1.75rem] border border-stone-200 bg-white/80 p-6 text-center shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
            พร้อมเริ่มต้นวันใหม่ด้วยคำที่ตรงใจ
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-stone-800">
            เลือกหมวดที่คุณอยากอ่านในตอนนี้
          </h3>
          <div className="mt-6 flex justify-center">
            <Link
              href="/category/morning"
              className="rounded-full bg-stone-800 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
            >
              เริ่มอ่านคำคมเลย
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
