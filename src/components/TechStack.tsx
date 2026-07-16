import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TECH_STACK } from "@/lib/constants";

export function TechStack() {
  return (
    <section id="tech-stack" className="border-y border-line/70 bg-surface/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Tech Stack"
            title="A focused modern stack"
            description="Lean technologies chosen for speed, clarity, and production readiness."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_STACK.map((group, index) => (
            <ScrollReveal key={group.layer} delayMs={index * 50}>
              <div className="h-full rounded-3xl border border-line bg-white p-6 shadow-[0_14px_36px_-30px_rgba(15,23,42,0.45)] transition duration-300 hover:-translate-y-1 hover:border-brand/20">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  {group.layer}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-xl font-extrabold text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
