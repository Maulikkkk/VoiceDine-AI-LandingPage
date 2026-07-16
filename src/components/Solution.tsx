import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const POINTS = [
  "Speak naturally into the browser microphone",
  "AI understands intent and keeps conversation context",
  "Menu items are validated against a real restaurant catalog",
  "Orders update live—and the assistant replies out loud",
] as const;

export function Solution() {
  return (
    <section id="solution" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <SectionHeading
              align="left"
              eyebrow="Solution"
              title="Natural voice ordering, powered by AI"
              description="VoiceDine AI turns speech into confirmed restaurant orders. Customers talk. The system understands, validates the menu, manages the cart, and speaks back—until the order is confirmed."
            />
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <div className="rounded-[2rem] border border-line bg-gradient-to-br from-white via-surface to-white p-7 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.45)] sm:p-8">
              <ul className="space-y-4">
                {POINTS.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
