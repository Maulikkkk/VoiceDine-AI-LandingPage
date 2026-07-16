import {
  MessagesSquare,
  Mic,
  ShoppingCart,
  Sparkles,
  Volume2,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEATURES } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = {
  Mic,
  MessagesSquare,
  Sparkles,
  ShoppingCart,
  Volume2,
  Zap,
};

export function Features() {
  return (
    <section id="features" className="border-y border-line/70 bg-surface/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Key Features"
            title="Built for real voice conversations"
            description="Everything needed to go from spoken request to confirmed order—without outdated speech pipelines."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = ICONS[feature.icon];
            return (
              <ScrollReveal key={feature.title} delayMs={index * 60}>
                <article className="group h-full rounded-3xl border border-line bg-white p-6 shadow-[0_16px_40px_-32px_rgba(15,23,42,0.4)] transition duration-300 hover:-translate-y-1.5 hover:border-brand/20 hover:shadow-[0_24px_50px_-28px_rgba(218,41,28,0.28)]">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/10 to-gold/20 text-brand transition group-hover:scale-105">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
