import { Clock3, MousePointerClick, Rows3 } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PAINS = [
  {
    icon: MousePointerClick,
    title: "Too many taps",
    description:
      "Customers dig through screens and categories just to place a simple order.",
  },
  {
    icon: Rows3,
    title: "Menus feel rigid",
    description:
      "Traditional ordering flows don’t handle natural requests like “make it two” or “remove fries.”",
  },
  {
    icon: Clock3,
    title: "Friction slows checkout",
    description:
      "Every extra step adds wait time—especially during peak hours and drive-thru moments.",
  },
] as const;

export function Problem() {
  return (
    <section id="problem" className="border-y border-line/70 bg-surface/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Problem"
            title="Restaurant ordering still feels stuck in the past"
            description="Most digital menus force customers to tap their way through every item—slow, inflexible, and nothing like how people actually order food."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PAINS.map((pain, index) => (
            <ScrollReveal key={pain.title} delayMs={index * 80}>
              <article className="h-full rounded-3xl border border-line bg-white p-6 shadow-[0_16px_40px_-32px_rgba(15,23,42,0.4)] transition duration-300 hover:-translate-y-1">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <pain.icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-ink">{pain.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pain.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
