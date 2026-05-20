"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/ui/card";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import {
  bonuses,
  brand,
  caseStudies,
  faqs,
  objections,
  outcomes,
  pains,
  process,
  services,
  solutionFeatures,
  testimonials,
  trustBadges,
} from "@/data/site";
import { DashboardMockup } from "./dashboard-mockup";
import { StatGrid } from "./stat-grid";

export function LandingPage() {
  return (
    <main>
      <Hero />
      <Problem />
      <Solution />
      <Services />
      <Process />
      <Outcomes />
      <SocialProof />
      <CaseStudies />
      <Bonuses />
      <Objections />
      <Faq />
      <FinalCta />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pb-20 pt-16 sm:pb-24 sm:pt-20">
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Meta Ads strategy for Nepali business owners
          </div>
          <h1 className="mt-6 text-balance text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Stop Boosting Posts Blindly.
          </h1>
          <p className="mt-5 text-balance text-2xl font-semibold leading-9 text-slate-800">
            Turn Facebook & Instagram Into a Predictable Customer Acquisition System.
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Get consistent leads, inquiries, and sales with a Meta Ads strategy designed specifically for Nepali business owners who are tired of wasting money on random marketing.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" className="sm:min-w-56">
              Book Free Strategy Call
            </Button>
            <Button href={brand.whatsapp} variant="whatsapp" className="sm:min-w-48">
              Chat on WhatsApp
            </Button>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {trustBadges.slice(0, 4).map(({ label, icon: Icon }) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-700 ring-1 ring-slate-200">
                <Icon className="h-4 w-4 text-blue-600" />
                {label}
              </span>
            ))}
          </div>
        </div>
        <DashboardMockup />
      </div>
      <div className="relative mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <StatGrid />
      </div>
    </section>
  );
}

function Problem() {
  return (
    <Section
      id="problem"
      eyebrow="The real problem"
      title="Most businesses are not losing because Meta Ads are bad."
      description="They are losing because the ads are disconnected from strategy, offer, funnel, and follow-up."
      className="bg-white"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pains.map((pain, index) => (
          <Reveal key={pain} delay={index * 0.04}>
            <div className="h-full rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm">
              <XCircle className="h-6 w-6 text-rose-500" />
              <p className="mt-5 text-lg font-bold leading-7 text-slate-950">{pain}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Solution() {
  return (
    <Section
      id="solution"
      eyebrow="The solution"
      title="The Predictable Growth System(TM)"
      description="Not just ad running. A complete lead generation system built for predictable customer acquisition."
      className="bg-slate-50"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {solutionFeatures.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 0.06}>
            <FeatureCard {...feature} className="h-full" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Everything your Meta Ads need to become a growth channel."
      description="Strategy, execution, optimization, and lead conversion support under one focused consulting system."
      className="bg-white"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.035}>
            <FeatureCard {...service} className="h-full" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Process() {
  return (
    <Section
      id="process"
      eyebrow="How it works"
      title="A simple process designed for speed, clarity, and measurable growth."
      className="bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {process.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <motion.article whileHover={{ y: -6 }} className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-blue-600">{item.step}</span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <item.icon className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-8 text-2xl font-bold text-slate-950">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{item.description}</p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Outcomes() {
  return (
    <Section
      id="results"
      eyebrow="Business outcomes"
      title="Move from scattered marketing to a measurable acquisition system."
      className="bg-white"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="rounded-3xl border border-rose-100 bg-rose-50 p-7">
            <h3 className="text-2xl font-black text-slate-950">Before</h3>
            <div className="mt-6 grid gap-4">
              {["Boosting posts without strategy", "Random engagement metrics", "Unclear follow-up", "Budget decisions based on guesswork"].map((item) => (
                <p key={item} className="flex items-start gap-3 font-semibold text-slate-700">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-7">
            <h3 className="text-2xl font-black text-slate-950">After</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {outcomes.map((item) => (
                <p key={item} className="flex items-start gap-3 font-semibold text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function SocialProof() {
  return (
    <Section
      id="testimonials"
      eyebrow="Social proof"
      title="Built for trust, lead quality, and business growth."
      description="Placeholder proof blocks are structured so real client wins can be added quickly as campaigns mature."
      className="bg-slate-50"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={index * 0.06}>
            <article className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">{testimonial.metric}</p>
              <blockquote className="mt-6 text-lg font-semibold leading-8 text-slate-900">&quot;{testimonial.quote}&quot;</blockquote>
              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="font-bold text-slate-950">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-4">
        {["Real Estate", "Clinics", "Education", "Ecommerce"].map((niche) => (
          <div key={niche} className="rounded-2xl bg-slate-50 p-4 text-center font-bold text-slate-800">
            {niche}
          </div>
        ))}
      </div>
    </Section>
  );
}

function CaseStudies() {
  return (
    <Section id="case-studies" eyebrow="Case studies" title="Campaign examples shaped around clear business problems." className="bg-white">
      <div className="grid gap-5 lg:grid-cols-3">
        {caseStudies.map((study, index) => (
          <Reveal key={study.industry} delay={index * 0.06}>
            <article className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-premium">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">{study.industry}</p>
              <h3 className="mt-5 text-3xl font-black text-slate-950">{study.metric}</h3>
              <div className="mt-6 grid gap-4 text-sm leading-6 text-slate-600">
                <p><span className="font-bold text-slate-950">Problem:</span> {study.problem}</p>
                <p><span className="font-bold text-slate-950">Strategy:</span> {study.strategy}</p>
                <p><span className="font-bold text-slate-950">Result:</span> {study.result}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Bonuses() {
  return (
    <Section id="bonuses" eyebrow="Bonuses" title="Extra strategy support included to improve conversion quality." className="bg-gradient-to-b from-white to-blue-50">
      <div className="grid gap-5 lg:grid-cols-3">
        {bonuses.map((bonus, index) => (
          <Reveal key={bonus.title} delay={index * 0.06}>
            <FeatureCard {...bonus} className="h-full border-blue-100" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Objections() {
  return (
    <Section id="objections" eyebrow="Objection handling" title="Common concerns, answered directly." className="bg-white">
      <FaqAccordion items={objections} />
    </Section>
  );
}

function Faq() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Questions business owners ask before investing in Meta Ads." className="bg-slate-50">
      <FaqAccordion items={faqs} />
    </Section>
  );
}

function FinalCta() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 px-6 py-12 text-center text-white shadow-premium sm:px-10 sm:py-16">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-100">Free strategy call</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-balance text-4xl font-black tracking-tight sm:text-5xl">
          Stop Guessing. Start Growing With A Real System.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-50">
          Let&apos;s build a predictable customer acquisition system for your business.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/contact" variant="secondary" className="sm:min-w-56">
            Book Strategy Call
          </Button>
          <Button href={brand.whatsapp} variant="whatsapp" className="sm:min-w-56">
            WhatsApp Consultation
          </Button>
        </div>
        <p className="mt-6 text-sm font-semibold text-blue-100">Limited onboarding slots each month to protect campaign quality.</p>
      </div>
    </section>
  );
}
