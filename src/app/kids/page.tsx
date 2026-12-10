import type { Metadata } from "next";
import { kidsCopy as K } from "@/content/kids";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import RichText from "@/components/ui/RichText";
import Section from "@/components/ui/Section";
import PageHero from "@/components/site/PageHero";
import ClosingCta from "@/components/site/ClosingCta";
import Reveal from "@/components/motion/Reveal";
import KidsListForm from "@/components/kids/KidsListForm";
import { FormCard } from "@/components/forms/fields";

export const metadata: Metadata = {
  title: "Kids · Wild Wanderers",
  description:
    "Pop-up movement sessions for kids ages 3 to 5 and K to 2nd grade at parks in Palo Alto and Menlo Park, with Coach Gabe. Same day and time each week; the park comes by email.",
};

/**
 * Wild Wanderers Kids. One job: join the kids list. Two groups, the mechanic
 * said plainly, what parents need to know, and the form. The park never
 * appears on the site; it travels only in the weekly email.
 */
export default function KidsPage() {
  return (
    <>
      <PageHero eyebrow={K.hero.eyebrow} headline={K.hero.headline} sub={K.hero.sub} />

      <Section tone="sand" id="groups">
        <Container>
          <Reveal>
            <h2 className="font-display text-[clamp(26px,2.8vw,32px)] font-medium text-forest-deep">{K.groupsTitle}</h2>
          </Reveal>
          <div className="mt-6 grid gap-[clamp(24px,4vw,48px)] md:grid-cols-2">
            {K.groups.map((g, i) => (
              <Reveal key={g.key} delay={i * 0.08}>
                <div className="h-full rounded-[18px] border border-bark/15 bg-bone/70 p-[clamp(22px,3vw,32px)]">
                  <h3 className="font-display text-[clamp(24px,2.6vw,30px)] font-semibold text-forest-deep">{g.title}</h3>
                  <p className="mt-2.5 font-sans text-[15px] leading-[1.6] text-[#4A4234]">{g.body}</p>
                  <dl className="mt-5 border-t border-bark/20">
                    {g.details.map((x) => (
                      <div key={x.label} className="grid grid-cols-[90px_1fr] items-baseline gap-4 border-b border-bark/15 py-3">
                        <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-deep">{x.label}</dt>
                        <dd className="font-sans text-[15px] leading-[1.5] text-[#4A4234]">{x.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="bone" id="join">
        <Container>
          <div className="grid items-start gap-[clamp(40px,6vw,80px)] lg:grid-cols-2">
            <Reveal stagger>
              <h2 className="font-display text-[clamp(26px,2.8vw,32px)] font-medium text-forest-deep">{K.howTitle}</h2>
              <ol className="mt-4 grid list-decimal gap-2.5 pl-5 font-sans text-[15px] leading-[1.6] text-[#4A4234]">
                {K.howSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              <h2 className="mt-10 font-display text-[clamp(26px,2.8vw,32px)] font-medium text-forest-deep">{K.parentsTitle}</h2>
              <dl className="mt-4 border-t border-bark/20">
                {K.parents.map((x) => (
                  <div key={x.label} className="grid grid-cols-[100px_1fr] items-baseline gap-4 border-b border-bark/15 py-3.5 sm:grid-cols-[120px_1fr]">
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-deep">{x.label}</dt>
                    <dd className="font-sans text-[15px] leading-[1.55] text-[#4A4234]">{x.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.1}>
              <FormCard>
                <KidsListForm />
              </FormCard>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="sand" id="why">
        <Container>
          <Reveal stagger className="mx-auto max-w-[760px]">
            <Eyebrow rule className="mb-7 text-amber-deep">
              {K.why.eyebrow}
            </Eyebrow>
            <h2 className="font-display text-[clamp(32px,4vw,46px)] font-[350] leading-[1.04] tracking-[-0.018em] text-forest-deep [&_em]:text-bark">
              <RichText lines={K.why.headline} />
            </h2>
            <p className="mt-6 font-sans text-[17px] leading-[1.65] text-[#4A4234]">{K.why.body}</p>
          </Reveal>
        </Container>
      </Section>

      <ClosingCta headline={K.cta.headline} body={K.cta.body} cta={K.cta.primary} />
    </>
  );
}
