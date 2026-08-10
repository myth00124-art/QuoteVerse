"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Quote } from "../../../data/types";

type Props = {
  quote: Quote;
  category?: {
    slug: string;
    name: string;
    icon: string;
    description: string;
  };
};

export default function QuoteDetailClient({ quote, category }: Props) {
  const [copied, setCopied] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const shareUrl = useMemo(() => `${window.location.origin}/quote/${quote.id}`, [quote.id]);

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

  const isFavorite = favorites.includes(quote.id);

  const toggleFavorite = () => {
    setFavorites((current) =>
      current.includes(quote.id)
        ? current.filter((id) => id !== quote.id)
        : [...current, quote.id]
    );
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    const shareText = `“${quote.thai}”\n\n${quote.english}\n\n— QuoteVerse`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: quote.title,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // Ignore share cancellation
      }
      return;
    }

    handleCopyLink();
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fffaf5_0%,#fdf3e8_100%)] px-4 py-6 text-stone-900 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md">
            ← กลับหน้าแรก
          </Link>
          <Link href="/favorites" className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md">
            ❤️ คำคมโปรด
          </Link>
        </div>

        <article className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-5 shadow-[0_20px_70px_rgba(181,106,63,0.12)] sm:p-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">
              {category?.name ?? quote.category}
            </span>
            {quote.featured && (
              <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-medium text-rose-700">
                ✨ คำคมแนะนำ
              </span>
            )}
          </div>

          <div className="rounded-[1.5rem] border border-stone-200 bg-[linear-gradient(135deg,#fff8f0_0%,#f8ebdc_100%)] p-5 sm:p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-stone-500">
              คำคมสำหรับวันนี้
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-stone-800 sm:text-3xl">
              {quote.title}
            </h1>

            <div className="mt-6 rounded-[1.25rem] border border-white/80 bg-white/80 p-5 shadow-sm sm:p-6">
              <p className="text-xl leading-9 text-stone-800 sm:text-2xl">
                {quote.thai.split("\n").map((line, index) => (
                  <span key={`${quote.id}-${index}`}>
                    {line}
                    {index < quote.thai.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </p>

              <p className="mt-4 text-base italic leading-8 text-stone-600 sm:text-lg">
                {quote.english.split("\n").map((line, index) => (
                  <span key={`${quote.id}-en-${index}`}>
                    {line}
                    {index < quote.english.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {quote.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-600">
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={toggleFavorite}
              className="flex-1 rounded-full bg-[#f4d9c6] px-5 py-3 text-sm font-semibold text-stone-800 transition hover:bg-[#eec5a8]"
            >
              {isFavorite ? "❤️ ถูกใจแล้ว" : "♡ ถูกใจ"}
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
            >
              {copied ? "📋 คัดลอกแล้ว" : "📋 คัดลอก"}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
            >
              📤 แชร์
            </button>
          </div>

          <div className="mt-6 border-t border-stone-200 pt-4 text-sm leading-7 text-stone-600">
            <p>
              บางครั้งเราไม่ได้ต้องการคำตอบ
              <br />
              เราแค่ต้องการประโยคหนึ่งที่เข้าใจเรา
            </p>
            <p className="mt-2 font-medium text-stone-700">— QuoteVerse</p>
          </div>
        </article>
      </div>
    </main>
  );
}
