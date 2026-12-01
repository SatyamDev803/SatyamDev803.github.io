"use client";

import { useState } from "react";

type ShareButtonsProps = { title: string; url: string };

const button =
  "inline-flex min-h-11 items-center gap-2 border border-foreground px-4 py-2 font-sans text-sm font-bold tracking-wide transition-colors duration-300 hover:border-shu hover:text-shu";

/**
 * Share a post. Uses the device share sheet where the browser has one (phones,
 * Safari), and copies the link everywhere else. LinkedIn and X open their own
 * share pages, so they work without JavaScript.
 */
export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function share() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        // The person closed the share sheet: nothing to do.
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.setTimeout(() => setStatus("idle"), 2500);
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={share} className={button}>
        {status === "copied" ? "Link copied" : status === "failed" ? "Copy failed" : "Share"}
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={button}
      >
        LinkedIn
      </a>
      <a
        href={`https://x.com/intent/post?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={button}
      >
        X
      </a>
      <span role="status" aria-live="polite" className="sr-only">
        {status === "copied" ? "Link copied to clipboard" : status === "failed" ? "Could not copy the link" : ""}
      </span>
    </div>
  );
}
