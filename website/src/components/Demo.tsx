import { ExternalLink, Mic } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Waveform } from "@/components/ui/Waveform";
import { DEMO_URL } from "@/lib/constants";

export function Demo() {
  return (
    <section id="demo" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_30px_80px_-48px_rgba(15,23,42,0.5)]">
            <div className="border-b border-line bg-surface/80 px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                    Live Demo
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                    Experience VoiceDine AI
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
                    Open the live McDonald&apos;s ordering assistant and place an
                    order by voice in your browser.
                  </p>
                </div>
                <Button href={DEMO_URL} target="_blank" rel="noreferrer" size="lg">
                  Launch Live Demo
                  <ExternalLink size={16} />
                </Button>
              </div>
            </div>

            <a
              href={DEMO_URL}
              target="_blank"
              rel="noreferrer"
              className="group block bg-gradient-to-br from-slate-50 via-white to-amber-50/40 p-5 sm:p-8"
              aria-label="Open VoiceDine AI live demo"
            >
              <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-line bg-white shadow-lg transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 truncate text-xs font-medium text-muted">
                    voicedine-ai.streamlit.app
                  </span>
                </div>

                <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
                  <div className="space-y-4 border-b border-line p-5 md:border-b-0 md:border-r md:p-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-ink">Voice assistant</p>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Ready
                      </span>
                    </div>
                    <div className="rounded-xl border border-line bg-surface/80 p-4">
                      <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted">
                        <Mic size={14} className="text-brand" />
                        Browser microphone
                      </div>
                      <Waveform bars={20} />
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="rounded-xl bg-surface px-3 py-2 text-slate-700">
                        Can I get a Veg Maharaja Mac?
                      </div>
                      <div className="rounded-xl bg-brand px-3 py-2 text-white">
                        Added Veg Maharaja Mac. Ready to confirm?
                      </div>
                    </div>
                  </div>

                  <div className="p-5 md:p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Order summary
                    </p>
                    <div className="mt-4 space-y-3 text-sm text-slate-700">
                      <div className="flex justify-between rounded-xl border border-line px-3 py-2.5">
                        <span>Veg Maharaja Mac</span>
                        <span className="font-semibold">₹229</span>
                      </div>
                      <div className="flex justify-between rounded-xl border border-dashed border-line px-3 py-2.5 font-bold text-ink">
                        <span>Total</span>
                        <span className="text-brand">₹229</span>
                      </div>
                    </div>
                    <div className="mt-6 rounded-xl bg-gradient-to-r from-brand to-[#e83324] px-4 py-3 text-center text-sm font-semibold text-white transition group-hover:brightness-110">
                      Launch Live Demo →
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
