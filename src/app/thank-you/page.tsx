import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { brand } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Thank You | Meta Ads Strategy Request Received",
  description: "Your Meta Ads strategy request has been received. Connect on WhatsApp for the fastest response.",
  path: "/thank-you",
});

export default function ThankYouPage() {
  return (
    <main>
      <Section className="bg-gradient-to-b from-blue-50 to-white pt-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-premium">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950">Thank you. Your request is in.</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Sailendra will review your business details and get back with the clearest next step for your Meta Ads and lead generation strategy.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={brand.whatsapp} variant="whatsapp">Continue on WhatsApp</Button>
            <Button href="/" variant="secondary">Back to Home</Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
