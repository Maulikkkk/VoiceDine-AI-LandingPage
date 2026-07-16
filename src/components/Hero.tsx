import { useEffect, useState } from "react";
import { Github, Mic } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Waveform } from "@/components/ui/Waveform";
import { DEMO_URL, GITHUB_URL } from "@/lib/constants";

export function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(Math.min(window.scrollY, 280));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36"
    >
      <div
        className="animate-gradient pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 45% at 15% 0%, rgba(218,41,28,0.10), transparent 55%), radial-gradient(ellipse 55% 40% at 90% 5%, rgba(255,199,44,0.16), transparent 50%), linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
          transform: `translateY(${offset * 0.1}px)`,
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Voice ordering for restaurants
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight text-ink sm:text-6xl">
            VoiceDine AI
          </h1>
          <p className="mt-4 text-xl font-semibold leading-snug text-slate-800 sm:text-2xl">
            Order food by talking, not tapping.
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            An AI voice assistant that listens in the browser, understands
            restaurant menus, manages orders in real time, and replies with
            natural spoken responses.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={DEMO_URL} target="_blank" rel="noreferrer" size="lg">
              Try Live Demo
            </Button>
            <Button
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              size="lg"
            >
              <Github size={18} />
              View GitHub
            </Button>
          </div>
        </div>

        <div
          className="relative"
          style={{ transform: `translateY(${offset * 0.05}px)` }}
        >
          <div className="absolute -inset-5 -z-10 rounded-[2rem] bg-gradient-to-br from-brand/10 to-gold/20 blur-2xl" />
          <div className="glass animate-float rounded-3xl border border-white/70 p-5 shadow-[0_28px_70px_-40px_rgba(15,23,42,0.5)] sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Live conversation
                </p>
                <p className="mt-1 text-sm font-bold text-ink">Voice ordering</p>
              </div>
              <div className="relative flex h-11 w-11 items-center justify-center">
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-brand/25" />
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-lg">
                  <Mic size={16} />
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-line/80 bg-surface/80 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Listening</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <Waveform bars={16} />
            </div>

            <div className="mt-4 space-y-2.5 text-sm">
              <div className="rounded-2xl rounded-tl-md bg-surface px-3.5 py-2.5 text-slate-700">
                One McSpicy Paneer and medium fries.
              </div>
              <div className="rounded-2xl rounded-tr-md bg-brand px-3.5 py-2.5 text-white">
                Added. Anything else for your order?
                <span className="animate-blink ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-white align-middle" />
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-line bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Current order
              </p>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                <div className="flex justify-between">
                  <span>McSpicy Paneer</span>
                  <span className="font-semibold">₹189</span>
                </div>
                <div className="flex justify-between">
                  <span>Medium Fries</span>
                  <span className="font-semibold">₹117</span>
                </div>
                <div className="flex justify-between border-t border-dashed border-line pt-2 font-bold text-ink">
                  <span>Total</span>
                  <span className="text-brand">₹306</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
