import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TrustSection } from "@/components/TrustSection";
import { Button } from "@/components/ui/button";
import { PageViewTracker } from "@/components/PageViewTracker";

const DESTINATIONS = [
  { emoji: "🏄", label: "San Juan del Sur" },
  { emoji: "🌋", label: "Ometepe" },
  { emoji: "🎨", label: "León" },
  { emoji: "🏛️", label: "Granada" },
  { emoji: "⛰️", label: "Cerro Negro" },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-beige-900">
      <Header />

      <main className="flex-1">
        <PageViewTracker eventName="landing_page_viewed" />
        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-steel_azure-500 via-baltic_blue-500 to-steel_azure-400 px-4 py-20 text-white sm:py-28">
          {/* decorative blobs */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-atomic_tangerine-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-peach_glow-500/20 blur-3xl" />

          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
              Made for Nicaragua travelers
            </div>

<h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Get your perfect{" "}
              <span className="text-atomic_tangerine-600">Nicaragua</span>{" "}
              packing list in seconds
            </h1>

<div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button
                asChild
                size="lg"
                className="h-14 rounded-2xl bg-atomic_tangerine-500 px-8 text-base font-bold text-white shadow-lg shadow-atomic_tangerine-500/30 transition-all hover:bg-atomic_tangerine-400 hover:shadow-atomic_tangerine-500/50 active:scale-95"
              >
                <Link href="/generator">Build My Packing List →</Link>
              </Button>
            </div>

            <p className="mt-4 text-sm text-white/60">Free · No sign-up · Works offline</p>
          </div>
        </section>

        {/* ── Destinations strip ── */}
        <section className="border-y border-peach_glow-600 bg-peach_glow-800 py-4">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3 px-4">
            {DESTINATIONS.map((d) => (
              <span
                key={d.label}
                className="flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-sm font-medium text-steel_azure-500 shadow-sm"
              >
                <span>{d.emoji}</span>
                <span>{d.label}</span>
              </span>
            ))}
          </div>
        </section>

        {/* ── Trust section ── */}
        <TrustSection />

        {/* ── How it works ── */}
        <section className="bg-peach_glow-900 px-4 py-16">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-steel_azure-500">
              How it works
            </h2>
            <div className="space-y-6">
              {[
                { step: "01", title: "Tell us about your trip", desc: "Dates, destinations, style, and any special needs." },
                { step: "02", title: "Get your personalized list", desc: "We apply 50+ smart rules tailored to Nicaragua's regions and activities." },
                { step: "03", title: "Check off as you pack", desc: "Track progress, use Panic Mode for essentials, export to print." },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-atomic_tangerine-500 font-bold text-white shadow">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-steel_azure-500">{item.title}</h3>
                    <p className="text-sm text-baltic_blue-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="bg-gradient-to-br from-atomic_tangerine-500 to-peach_glow-300 px-4 py-20 text-center">
          <div className="mx-auto max-w-xl">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Ready to pack smart? 🎒
            </h2>
            <p className="mt-3 text-white/80">
              Join travelers exploring Nicaragua fully prepared.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 h-14 rounded-2xl bg-white px-10 text-base font-bold text-atomic_tangerine-500 shadow-lg transition-all hover:bg-beige-800 active:scale-95"
            >
              <Link href="/generator">Build My Packing List →</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
