import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  Bot,
  Database,
  Server,
  User,
  Volume2,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FLOW_STEPS } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = {
  User,
  AudioLines,
  WandSparkles,
  Server,
  Bot,
  Database,
  Volume2,
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="How it Works"
            title="From speech to spoken reply in one clean loop"
            description="Speech stays in the browser. The backend focuses on understanding, menu validation, and order management."
          />
        </ScrollReveal>

        {/* Desktop horizontal flow */}
        <div className="relative mt-14 hidden lg:block">
          <div className="pointer-events-none absolute left-[4%] right-[4%] top-[2.75rem] h-px overflow-hidden">
            <div className="animate-flow-line h-full w-full bg-gradient-to-r from-brand/15 via-brand/50 to-gold/60" />
          </div>
          <ol className="relative grid grid-cols-7 gap-2">
            {FLOW_STEPS.map((step, index) => {
              const Icon = ICONS[step.icon];
              return (
                <ScrollReveal key={step.title} delayMs={index * 70}>
                  <li className="relative flex flex-col items-center text-center">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-white text-brand shadow-[0_12px_28px_-16px_rgba(218,41,28,0.45)] transition duration-300 hover:-translate-y-1 hover:border-brand/30">
                      <Icon size={22} />
                    </div>
                    <div className="min-h-[108px] w-full rounded-2xl border border-line bg-white px-2 py-3.5 shadow-sm transition hover:border-gold/50">
                      <p className="text-[13px] font-bold leading-snug text-ink">
                        {step.title}
                      </p>
                      <p className="mt-1.5 text-[11px] font-medium text-muted">
                        {step.detail}
                      </p>
                    </div>
                    {index < FLOW_STEPS.length - 1 ? (
                      <ArrowRight
                        className="absolute -right-1.5 top-[1.85rem] z-10 text-brand/50"
                        size={14}
                        aria-hidden
                      />
                    ) : null}
                  </li>
                </ScrollReveal>
              );
            })}
          </ol>
        </div>

        {/* Mobile / tablet vertical flow */}
        <ol className="relative mx-auto mt-12 max-w-md space-y-0 lg:hidden">
          {FLOW_STEPS.map((step, index) => {
            const Icon = ICONS[step.icon];
            return (
              <ScrollReveal key={step.title} delayMs={index * 50}>
                <li className="relative flex flex-col items-center">
                  <div className="flex w-full items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand/10 to-gold/20 text-brand">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-ink">{step.title}</p>
                      <p className="mt-0.5 text-xs text-muted">{step.detail}</p>
                    </div>
                  </div>
                  {index < FLOW_STEPS.length - 1 ? (
                    <div className="flex h-8 items-center text-brand/45">
                      <ArrowDown size={18} className="animate-bounce-soft" />
                    </div>
                  ) : null}
                </li>
              </ScrollReveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
