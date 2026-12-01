import type { Metadata } from "next";
import Link from "next/link";

import { ShareButtons } from "@/components/shareButtons";
import { SiteHeader } from "@/components/siteHeader";
import { profile } from "@/lib/content";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";

type PostPageProps = { params: Promise<{ slug: string }> };

// Static export: every post is rendered at build time, and unknown slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return {
    title: `${post.title} | Satyam Sharma`,
    description: post.summary,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: { title: post.title, description: post.summary, type: "article", url: `/blog/${slug}/` },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  const url = `${profile.siteUrl}/blog/${post.slug}/`;
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 sm:px-8">
      <SiteHeader />
      <main className="py-10 sm:py-16">
        <article className="mx-auto max-w-2xl">
          <p className="kicker">Writing</p>
          <div className="rule" />
          <p className="label-tracked mt-8 text-muted-foreground">{formatDate(post.date)}</p>
          <h1 className="mt-4 font-sans text-4xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 text-lg italic leading-relaxed text-muted-foreground">{post.summary}</p>
          {/* The HTML comes from Markdown files in this repo, rendered at build time. */}
          <div className="prose-post mt-10 text-[1.05rem]" dangerouslySetInnerHTML={{ __html: post.html }} />
          <div className="mt-16 space-y-4 border-t border-border pt-8">
            <p className="label-tracked text-muted-foreground">Share this post</p>
            <ShareButtons title={post.title} url={url} />
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <Link
              href="/blog/"
              className="label-tracked inline-flex items-center gap-2 border-b border-foreground pb-1 transition-colors hover:border-shu hover:text-shu"
            >
              <span aria-hidden="true">←</span> All writing
            </Link>
            <a
              href={profile.resumeUrl}
              download="SatyamSharma.pdf"
              className="label-tracked inline-flex items-center gap-2 border-b border-foreground pb-1 transition-colors hover:border-shu hover:text-shu"
            >
              Download résumé <span aria-hidden="true">↓</span>
            </a>
          </div>
        </article>
      </main>
    </div>
  );
}
