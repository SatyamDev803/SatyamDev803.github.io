import type { Metadata } from "next";
import Link from "next/link";

import { SectionHead } from "@/components/sectionHead";
import { SiteHeader } from "@/components/siteHeader";
import { formatDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing | Satyam Sharma",
  description: "Notes on real-time AI systems and the production problems behind them.",
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 sm:px-8">
      <SiteHeader />
      <main className="py-10 sm:py-16">
        <SectionHead index={7} title="Writing" kicker="Notes on what I build" />
        {posts.length === 0 ? (
          <p className="text-muted-foreground">First post coming soon.</p>
        ) : (
          <ol className="border-t border-border">
            {posts.map((p) => (
              <li key={p.slug} className="border-b border-border">
                <Link
                  href={`/blog/${p.slug}/`}
                  className="group grid gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:py-8"
                >
                  <span className="label-tracked pt-2 text-muted-foreground">{formatDate(p.date)}</span>
                  <span className="space-y-2">
                    <span className="block text-2xl leading-snug transition-colors group-hover:text-shu sm:text-3xl">
                      {p.title}
                    </span>
                    <span className="block max-w-2xl leading-relaxed text-muted-foreground">{p.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </main>
    </div>
  );
}
