"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * A YouTube video behind a click-to-load facade. Until someone presses play,
 * the page shows a self-hosted poster and a play button: no YouTube script,
 * iframe, or cookie loads. On click the button swaps for a
 * youtube-nocookie iframe that starts playing.
 *
 * 16:9, rounded, card shadow. The caller sets the width.
 */
export default function VideoEmbed({
  id,
  title,
  poster,
  duration,
}: {
  /** YouTube video ID. */
  id: string;
  /** Video title, used for the play button label and the iframe title. */
  title: string;
  /** Self-hosted 16:9 poster under /public. */
  poster: string;
  /** Shown on the poster, e.g. "2:37". */
  duration?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-forest-deep shadow-[0_1px_2px_rgba(42,33,24,.05),0_14px_34px_rgba(42,33,24,.14)]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play: ${title}`}
          className="group absolute inset-0 h-full w-full cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 880px, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-[clamp(60px,8vw,84px)] w-[clamp(60px,8vw,84px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-amber shadow-[0_8px_24px_rgba(30,51,31,.35)] transition-transform duration-300 ease-out group-hover:scale-105"
          >
            <svg viewBox="0 0 24 24" className="ml-[6%] h-[38%] w-[38%] fill-bone">
              <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
            </svg>
          </span>
          {duration ? (
            <span
              aria-hidden="true"
              className="absolute right-3 top-3 rounded-md bg-forest-deep/85 px-2 py-1 font-sans text-[12px] font-semibold tracking-[0.04em] text-bone"
            >
              {duration}
            </span>
          ) : null}
        </button>
      )}
    </div>
  );
}
