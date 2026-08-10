"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories } from "../data/categories";
import { quotes } from "../data/quotes";
import { flowerMeanings } from "../data/flowers";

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

  const dailyFlower = useMemo(() => {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    return flowerMeanings[dayOfYear % flowerMeanings.length];
  }, []);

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
        <section className="rounded-[2rem] border border-stone-200/80 bg-white/80 p-6 shadow-[0_20px_70px_rgba(181,106,63,0.14)] backdrop-blur sm:p-8 lg:p-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700">
              <span>🤍</span>
              <span>คลังคำคม 2 ภาษา</span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e7ccb2] bg-[linear-gradient(135deg,#fff6eb_0%,#f6e5d3_100%)] shadow-sm">
                <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="4" width="56" height="56" rx="16" fill="#FCF3E8" />
                  <path d="M20 24C20 18.4772 24.4772 14 30 14H34C39.5228 14 44 18.4772 44 24V27C44 32.5228 39.5228 37 34 37H30C24.4772 37 20 32.5228 20 27V24Z" fill="#8B5E3C" />
                  <path d="M24 42C24 35.3726 29.3726 30 36 30H38C44.6274 30 50 35.3726 50 42V44C50 50.6274 44.6274 56 38 56H36C29.3726 56 24 50.6274 24 44V42Z" fill="#D77D5B" />
                  <path d="M24 24C24 20.134 27.134 17 31 17H33C36.866 17 40 20.134 40 24V27C40 30.866 36.866 34 33 34H31C27.134 34 24 30.866 24 27V24Z" fill="#FFF8F2" />
                  <path d="M22 48C22 43.5817 25.5817 40 30 40H32C36.4183 40 40 43.5817 40 48V49C40 53.4183 36.4183 57 32 57H30C25.5817 57 22 53.4183 22 49V48Z" fill="#7B8B6E" />
                  <path d="M31 22L35 32L46 33L37 41L39 52L31 45L23 52L25 41L16 33L27 32L31 22Z" fill="#7B8B6E" />
                </svg>
              </div>
              <div className="text-left">
                <h1 className="text-4xl font-semibold tracking-tight text-stone-800 sm:text-5xl">
                  QuoteVerse
                </h1>
                <p className="mt-1 text-sm font-medium uppercase tracking-[0.25em] text-stone-500">
                  คำคม 2 ภาษา
                </p>
              </div>
            </div>

            <p className="mt-3 text-lg leading-8 text-stone-600 sm:text-xl">
              สำหรับวันที่หัวใจต้องการกำลังใจ
            </p>

            <div className="mt-6 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
              <div className="flex-1 rounded-full border border-stone-200 bg-white/90 px-4 py-3 shadow-sm">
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

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-stone-500">
              <span className="rounded-full bg-stone-100 px-3 py-1">
                {quotes.length} คำคม
              </span>
              <span className="rounded-full bg-stone-100 px-3 py-1">
                {categories.length} หมวดหมู่
              </span>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">
                Search + Favorite
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-stone-600">
              <Link
                href="/about"
                className="underline decoration-stone-300 underline-offset-4"
              >
                เกี่ยวกับ QuoteVerse
              </Link>
              <Link
                href="/flowers"
                className="underline decoration-stone-300 underline-offset-4"
              >
                🌸 Flower Gallery
              </Link>
            </div>
          </div>
        </section>

        <section className="rounded-[1.75rem] border border-stone-200 bg-white/80 p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                คำคมแนะนำ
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
        </section>

        <section className="rounded-[1.75rem] border border-stone-200 bg-[linear-gradient(135deg,#fff8f0_0%,#f7ebdc_100%)] p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                ดอกไม้วันนี้
              </p>
              <h2 className="mt-1 text-xl font-semibold text-stone-800">
                {dailyFlower.icon} {dailyFlower.name}
              </h2>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                {dailyFlower.meaning}
              </p>
            </div>
            <Link
              href={`/flower/${dailyFlower.name.toLowerCase()}`}
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md"
            >
              อ่านความหมาย
            </Link>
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
