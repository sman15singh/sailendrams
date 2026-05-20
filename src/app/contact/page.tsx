import type { Metadata } from "next";
import { CalendarDays, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { brand } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact | Book a Free Meta Ads Strategy Call",
  description:
    "Submit your business details, chat on WhatsApp, or book a strategy call for Meta Ads and lead generation consulting in Nepal.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <Section
        eyebrow="Contact"
        title="Book a free strategy call for your Meta Ads growth system."
        description="Share your business details and current marketing challenge. You will get a clear next step for leads, inquiries, and campaign strategy."
        className="bg-gradient-to-b from-blue-50 to-white pt-16"
      >
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <LeadForm />
          <aside className="grid gap-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-black text-slate-950">Fastest response</h2>
              <p className="mt-3 leading-7 text-slate-600">For urgent campaign help, WhatsApp is usually the quickest way to start the conversation.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href={brand.whatsapp} variant="whatsapp">Chat on WhatsApp</Button>
                <Button href={brand.calendly} variant="secondary">Calendly Placeholder</Button>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">Contact information</h2>
              <div className="mt-5 grid gap-4 text-sm text-slate-700">
                <a className="flex items-center gap-3" href={`tel:${brand.phone}`}><Phone className="h-4 w-4 text-blue-600" />{brand.phone}</a>
                <a className="flex items-center gap-3" href={`mailto:${brand.email}`}><Mail className="h-4 w-4 text-blue-600" />{brand.email}</a>
                <span className="flex items-center gap-3"><MapPin className="h-4 w-4 text-blue-600" />{brand.location}</span>
                <span className="flex items-center gap-3"><CalendarDays className="h-4 w-4 text-blue-600" />Strategy calls by appointment</span>
                <span className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-blue-600" />WhatsApp consultation available</span>
              </div>
            </div>
            <div className="flex min-h-56 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center">
              <div>
                <MapPin className="mx-auto h-8 w-8 text-blue-600" />
                <p className="mt-3 font-bold text-slate-950">Map placeholder</p>
                <p className="mt-1 text-sm text-slate-500">Kathmandu service area and remote consulting across Nepal.</p>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </main>
  );
}
