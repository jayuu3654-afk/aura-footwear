import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/journal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: [article.coverImage],
    },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage,
    author: { "@type": "Organization", name: "AURA Footwear Studio" },
  };

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 md:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href="/journal"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73] hover:text-[#1d1d1f]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
      </Link>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a97e]">
        {article.category} · {article.date} · {article.readTime}
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-[#6e6e73]">{article.excerpt}</p>

      <img
        src={article.coverImage}
        alt={article.title}
        className="mt-8 aspect-[16/9] w-full rounded-[32px] object-cover"
      />

      <div className="mt-10 space-y-6 text-base leading-8 text-[#3a3a3e]">
        {article.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="mt-14 rounded-[28px] bg-[#f5f5f7] p-8 text-center">
        <p className="text-lg font-semibold">Experience the engineering firsthand.</p>
        <Link
          href="/shop"
          className="mt-4 inline-block rounded-full bg-[#1d1d1f] px-6 py-3 text-sm font-medium text-white hover:opacity-90"
        >
          Shop AURA Lineup
        </Link>
      </div>
    </article>
  );
}
