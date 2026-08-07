"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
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
  const shareUrl = useMemo(() => `${window.location.origin}/quote/${quote.id}`, [quote.id]);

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
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: quote.title,
          text: `${quote.thai}\n\n${quote.english}`,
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
    <main className="min-h-screen bg-[#fffaf5] px-6 py-10 text-gray-900">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="rounded-full bg-white px-4 py-2 shadow-sm transition hover:shadow-md">
            ← กลับหน้าแรก
          </Link>
          <Link href="/favorites" className="rounded-full bg-white px-4 py-2 shadow-sm transition hover:shadow-md">
            ❤️ คำคมโปรด
          </Link>
        </div>

        <article className="rounded-[2rem] bg-white p-8 shadow-xl">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">
              {category?.name ?? quote.category}
            </span>
            {quote.featured && (
              <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-700">
                ✨ คำคมแนะนำ
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-stone-800">{quote.title}</h1>

          <div className="mt-8 space-y-4 rounded-2xl bg-amber-50 p-6">
            <p className="text-2xl leading-relaxed text-gray-800">
              {quote.thai.split("\n").map((line, index) => (
                <span key={`${quote.id}-${index}`}>
                  {line}
                  {index < quote.thai.split("\n").length - 1 && <br />}
                </span>
              ))}
            </p>

            <p className="text-lg italic text-gray-600">
              {quote.english.split("\n").map((line, index) => (
                <span key={`${quote.id}-en-${index}`}>
                  {line}
                  {index < quote.english.split("\n").length - 1 && <br />}
                </span>
              ))}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {quote.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600">
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="rounded-full bg-gray-800 px-5 py-3 text-white transition hover:bg-gray-700">
              ← กลับหน้าแรก
            </Link>
            <button
              type="button"
              onClick={handleCopyLink}
              className="rounded-full border border-gray-300 px-5 py-3 text-gray-700 transition hover:bg-gray-50"
            >
              {copied ? "📋 คัดลอกแล้ว" : "📋 Copy Link"}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="rounded-full border border-gray-300 px-5 py-3 text-gray-700 transition hover:bg-gray-50"
            >
              📤 Share
            </button>
            <Link href="/favorites" className="rounded-full border border-gray-300 px-5 py-3 text-gray-700 transition hover:bg-gray-50">
              ❤️ ดูคำคมโปรด
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
