import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "../../../data/categories";
import { quotes } from "../../../data/quotes";
import QuoteDetailClient from "./QuoteDetailClient";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function QuotePage({ params }: Props) {
  const { id } = await params;
  const quote = quotes.find((item) => item.id === Number(id));

  if (!quote) {
    notFound();
  }

  const category = categories.find((item) => item.slug === quote.category);

  return (
    <QuoteDetailClient quote={quote} category={category} />
  );
}
