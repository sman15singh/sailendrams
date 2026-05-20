import type { Metadata } from "next";
import { FeatureCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { brand, services } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Meta Ads Services | Facebook, Instagram and Lead Generation Funnels",
  description:
    "Explore Meta Ads strategy, campaign setup, lead funnels, retargeting, ad copy, optimization, and audience research services for Nepali businesses.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main>
      <Section
        eyebrow="Services"
        title="Meta Ads services built to generate real business conversations."
        description="Choose focused consulting and campaign execution that connects your offer, creative, audience, funnel, and follow-up."
        className="bg-gradient-to-b from-blue-50 to-white pt-16"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <FeatureCard key={service.title} {...service} className="h-full" />
          ))}
        </div>
      </Section>
      <section className="bg-white px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-7 text-center shadow-sm md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-black text-slate-950">Want to know what your business needs first?</h2>
            <p className="mt-2 text-slate-600">Start with a free strategy call and get clarity before spending more on ads.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact">Book Call</Button>
            <Button href={brand.whatsapp} variant="whatsapp">WhatsApp</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
