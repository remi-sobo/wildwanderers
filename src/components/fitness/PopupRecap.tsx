import VideoEmbed from "@/components/ui/VideoEmbed";

type Recap = {
  eyebrow: string;
  headline: string;
  sub: string;
  youtubeId: string;
  title: string;
  poster: string;
  duration?: string;
};

/** Last pop-up recap: a short heading and the YouTube video behind the site's click-to-load facade. */
export default function PopupRecap({ recap }: { recap: Recap }) {
  return (
    <div className="mx-auto max-w-[880px]">
      <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.28em] text-amber-deep">{recap.eyebrow}</p>
      <h2 className="mt-3 font-display text-[clamp(30px,3.4vw,44px)] font-medium leading-[1.1] text-forest-deep">{recap.headline}</h2>
      <p className="mt-3 max-w-[560px] font-sans text-[16px] leading-[1.6] text-[#4A4234]">{recap.sub}</p>
      <div className="mt-[clamp(24px,3vw,36px)]">
        <VideoEmbed id={recap.youtubeId} title={recap.title} poster={recap.poster} duration={recap.duration} />
      </div>
    </div>
  );
}
