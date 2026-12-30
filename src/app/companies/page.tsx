import type { Metadata } from "next";
import { companiesCopy as C } from "@/content/fitness";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import RichText from "@/components/ui/RichText";
import Section from "@/components/ui/Section";
import PageHero from "@/components/site/PageHero";
import ClosingCta from "@/components/site/ClosingCta";
import Reveal from "@/components/motion/Reveal";
import FitnessTabs from "@/components/fitness/FitnessTabs";
import PopupRecap from "@/components/fitness/PopupRecap";

export const metadata: Metadata = {
  title: "For companies | Wild Wanderers Fitness",
  description:
    "Gabe brings a one-hour group workout to your team once a week. It can be bodyweight exercises on your grounds, or he'll bring equipment. All levels welcome.",
};

/**
 * Wild Wanderers for companies. One job: start a conversation with Gabe about
 * a weekly team workout. No prices on the page (fitness rule since Oct 5).
 */
export default function CompaniesPage() {
  return (
    <>
      <PageHero eyebrow={C.hero.eyebrow} headline={C.hero.headline} sub={C.hero.sub} />
      <FitnessTabs />

      <Section tone="sand" id="details">
        <Container>
          <div className="grid items-start gap-[clamp(40px,6vw,80px)] lg:grid-cols-2">
            <Reveal stagger>
              <h2 className="font-display text-[clamp(26px,2.8vw,32px)] font-medium text-forest-deep">{C.detailsTitle}</h2>
              <dl className="mt-4 border-t border-bark/20">
                {C.details.map((x) => (
                  <div key={x.label} className="grid grid-cols-[100px_1fr] items-baseline gap-4 border-b border-bark/15 py-3.5 sm:grid-cols-[120px_1fr]">
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-deep">{x.label}</dt>
                    <dd className="font-sans text-[15px] leading-[1.55] text-[#4A4234]">{x.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal stagger delay={0.1}>
              <h2 className="font-display text-[clamp(26px,2.8vw,32px)] font-medium text-forest-deep">{C.waysTitle}</h2>
              <div className="mt-4">
                {C.ways.map((w) => (
                  <div key={w.title} className="border-t border-bark/20 py-5">
                    <h3 className="font-display text-[22px] font-semibold text-forest-deep">{w.title}</h3>
                    <p className="mt-1.5 max-w-[460px] font-sans text-[15px] leading-[1.6] text-[#4A4234]">{w.body}</p>
                  </div>
                ))}
              </div>

              <h2 className="mt-10 font-display text-[clamp(26px,2.8vw,32px)] font-medium text-forest-deep">{C.stepsTitle}</h2>
              <ol className="mt-4 grid list-decimal gap-2.5 pl-5 font-sans text-[15px] leading-[1.6] text-[#4A4234]">
                {C.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="bone" id="why">
        <Container>
          <Reveal stagger className="mx-auto max-w-[760px]">
            <Eyebrow rule className="mb-7 text-amber-deep">
              {C.why.eyebrow}
            </Eyebrow>
            <h2 className="font-display text-[clamp(32px,4vw,46px)] font-[350] leading-[1.04] tracking-[-0.018em] text-forest-deep [&_em]:text-bark">
              <RichText lines={C.why.headline} />
            </h2>
            <p className="mt-6 font-sans text-[17px] leading-[1.65] text-[#4A4234]">{C.why.body}</p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="sand" id="recap">
        <Container>
          <Reveal>
            <PopupRecap recap={C.recap} />
          </Reveal>
        </Container>
      </Section>

      <ClosingCta headline={C.cta.headline} body={C.cta.body} cta={C.cta.primary} />
    </>
  );
}
