"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { flowerMeanings } from "../../data/flowers";

export default function FlowersPage() {
  const [query, setQuery] = useState("");

  const filteredFlowers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return flowerMeanings;
    }

    return flowerMeanings.filter((flower) => {
      const haystack = [
        flower.name,
        flower.meaning,
        flower.quote,
        flower.colors.join(" "),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [query]);

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fffaf5_0%,#f8efe4_100%)] px-4 py-8 text-stone-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
              Flower Garden
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-stone-800 sm:text-4xl">
              สวนดอกไม้ของ QuoteVerse
            </h1>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-stone-600">
              ค้นหาความหมายของดอกไม้ที่ตรงกับความรู้สึกของคุณ
              และพบคำคมที่อบอุ่นพร้อมกับความหมายที่ลึกซึ้ง
            </p>
          </div>
          <Link
            href="/"
            className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md"
          >
            ← กลับหน้าแรก
          </Link>
        </div>

        <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_20px_70px_rgba(181,106,63,0.12)] sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
                ค้นหาดอกไม้
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-stone-800">
                พิมพ์คำที่คุณรู้สึก เช่น “คิดถึง” หรือ “ความหวัง”
              </h2>
            </div>
            <div className="w-full max-w-xl rounded-full border border-stone-200 bg-stone-50 px-4 py-3 shadow-sm">
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="🔍 ค้นหาดอกไม้หรือความหมาย..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-stone-400"
              />
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredFlowers.map((flower) => (
              <Link key={flower.name} href={`/flower/${flower.name.toLowerCase()}`} className="block">
                <article className="h-full rounded-[1.5rem] border border-stone-200 bg-[linear-gradient(135deg,#fff8f0_0%,#f7ebdc_100%)] p-5 transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-3xl shadow-sm">
                      {flower.icon}
                    </div>
                    <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-stone-600">
                      Meaning
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-stone-800">{flower.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-stone-600">{flower.meaning}</p>

                  <div className="mt-4 space-y-2">
                    {flower.colors.slice(0, 2).map((color) => (
                      <p key={color} className="text-sm text-stone-700">
                        {color}
                      </p>
                    ))}
                  </div>

                  <blockquote className="mt-4 rounded-2xl border border-white/80 bg-white/70 p-4 text-sm leading-7 text-stone-700">
                    “{flower.quote}”
                  </blockquote>
                </article>
              </Link>
            ))}
          </div>

          {filteredFlowers.length === 0 && (
            <div className="mt-6 rounded-[1.25rem] border border-dashed border-stone-300 bg-stone-50 p-6 text-center text-stone-600">
              ไม่พบดอกไม้ที่ตรงกับคำค้นหานี้ ลองค้นหาอีกครั้งด้วยคำอื่น
            </div>
          )}
        </section>

        <section className="rounded-[1.75rem] border border-stone-200 bg-white/80 p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
            สนุกกับความรู้สึก
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-800">
            ค้นหาคำคมจากดอกไม้ที่คุณชอบในทุกช่วงของวัน
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/category/flower"
              className="rounded-full bg-stone-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-700"
            >
              ดูหมวด Flower
            </Link>
            <Link
              href="/about"
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:shadow-md"
            >
              เกี่ยวกับ QuoteVerse
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
