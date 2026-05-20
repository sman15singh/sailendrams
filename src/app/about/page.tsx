import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { brand, process, trustBadges } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About Sailendra | Meta Ads Expert and Growth Consultant",
  description:
    "Learn how Sailendra helps Nepali businesses build predictable lead generation systems with Facebook and Instagram ads.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <Section
        eyebrow="About"
        title="A Meta Ads consultant focused on qualified leads, not vanity metrics."
        description="Sailendra helps business owners replace random boosting with strategy, campaign architecture, and follow-up systems that make growth measurable."
        className="bg-gradient-to-b from-blue-50 to-white pt-16"
      >
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-premium">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 text-3xl font-black text-white">
              SM
            </div>
            <h1 className="mt-6 text-3xl font-black text-slate-950">{brand.name}</h1>
            <p className="mt-3 leading-7 text-slate-600">
              Meta Ads expert, lead generation strategist, and digital marketing consultant based in Nepal.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button href="/contact">Book Free Strategy Call</Button>
              <Button href={brand.whatsapp} variant="whatsapp">Chat on WhatsApp</Button>
            </div>
          </div>
          <div className="grid gap-4">
            {trustBadges.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold text-slate-950">{label}</h2>
                  <p className="text-sm leading-6 text-slate-600">Built around practical decisions that help business owners spend with confidence.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow="Consulting approach" title="Strategy first. Campaigns second. Scale after proof." className="bg-white">
        <div className="grid gap-5 lg:grid-cols-3">
          {process.map((item) => (
            <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-black text-blue-600">{item.step}</p>
              <h2 className="mt-6 text-xl font-bold text-slate-950">{item.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
