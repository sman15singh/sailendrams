import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { brand, caseStudies, testimonials } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Meta Ads Case Studies | Lead Generation Results",
  description:
    "Review example Meta Ads case studies for real estate, clinics, and training institutes with lead generation strategy and placeholder growth metrics.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <main>
      <Section
        eyebrow="Results"
        title="Case study examples for businesses that need leads, inquiries, and booked calls."
        description="Use these as structured placeholders until verified client campaigns are ready to publish with permission."
        className="bg-gradient-to-b from-blue-50 to-white pt-16"
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <article key={study.industry} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">{study.industry}</p>
              <h1 className="mt-5 text-3xl font-black text-slate-950">{study.metric}</h1>
              <div className="mt-6 grid gap-4 text-sm leading-6 text-slate-600">
                <p><span className="font-bold text-slate-950">Problem:</span> {study.problem}</p>
                <p><span className="font-bold text-slate-950">Strategy:</span> {study.strategy}</p>
                <p><span className="font-bold text-slate-950">Result:</span> {study.result}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section eyebrow="Client voice" title="Trust signals near the decision point." className="bg-slate-50">
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">{testimonial.metric}</p>
              <blockquote className="mt-6 leading-8 text-slate-700">&quot;{testimonial.quote}&quot;</blockquote>
              <p className="mt-6 font-bold text-slate-950">{testimonial.name}</p>
              <p className="text-sm text-slate-500">{testimonial.role}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href={brand.whatsapp} variant="whatsapp">Discuss My Campaign</Button>
        </div>
      </Section>
    </main>
  );
}
