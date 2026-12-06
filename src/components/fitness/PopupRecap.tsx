"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Recap = {
  eyebrow: string;
  headline: string;
  sub: string;
  /** Muted 16:9 teaser loop, self-hosted. */
  loopSrc: string;
  poster: string;
  alt: string;
  /** Full recap on YouTube. Null until the video is uploaded; the watch button hides. */
  youtubeId: string | null;
  watch: string;
};

/**
 * Last pop-up recap. A short muted loop plays in place; "Watch the recap" swaps
 * it for the YouTube player (privacy-enhanced domain, loads only on click).
 * Reduced motion: the loop does not autoplay, the poster shows instead.
 */
export default function PopupRecap({ recap }: { recap: Recap }) {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v || prefersReducedMotion()) return;
    v.play().catch(() => {});
  }, []);

  return (
    <div>
      <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.28em] text-amber-deep">{recap.eyebrow}</p>
      <h2 className="mt-3 font-display text-[clamp(30px,3.4vw,44px)] font-medium leading-[1.1] text-forest-deep">{recap.headline}</h2>
      <p className="mt-3 max-w-[560px] font-sans text-[16px] leading-[1.6] text-[#4A4234]">{recap.sub}</p>

      <div className="relative mt-[clamp(24px,3vw,36px)] aspect-video overflow-hidden rounded-[18px] bg-[#14231A]">
        {playing && recap.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${recap.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={recap.alt}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <>
            <video
              ref={video}
              src={recap.loopSrc}
              poster={recap.poster}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={recap.alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {recap.youtubeId ? (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="absolute bottom-5 left-5 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-amber px-5 font-sans text-[14px] font-semibold text-ink shadow-[0_6px_24px_rgba(0,0,0,.25)] transition-colors hover:bg-cream"
              >
                <svg aria-hidden width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                  <path d="M0 0l12 7-12 7z" />
                </svg>
                {recap.watch}
              </button>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
