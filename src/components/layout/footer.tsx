import Link from "next/link";
import { Camera, Globe2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { brand, navLinks } from "@/data/site";

export function Footer() {
  const socialLinks = [
    { icon: Globe2, href: "https://www.linkedin.com/in/sailendra-man-singh-356809a6", label: "LinkedIn" },
    { icon: Camera, href: "https://www.instagram.com/sailendramansingh/", label: "Instagram" },
  ];

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_0.7fr_0.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo size="footer" />
          </div>
          <p className="mt-5 max-w-md leading-7 text-slate-300">
            Meta Ads strategy, lead generation systems, and digital marketing consulting for Nepali businesses that want predictable customer growth.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={brand.whatsapp} variant="whatsapp">
              WhatsApp CTA
            </Button>
            <Button href="/contact" variant="secondary">
              Book Call
            </Button>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Quick links</h2>
          <div className="mt-5 grid gap-3">
            {navLinks.slice(0, 7).map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Contact</h2>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            <a className="flex items-center gap-3 hover:text-white" href={`tel:${brand.phone}`}>
              <Phone className="h-4 w-4" />
              {brand.phone}
            </a>
            <a className="flex items-center gap-3 hover:text-white" href={`mailto:${brand.email}`}>
              <Mail className="h-4 w-4" />
              {brand.email}
            </a>
            <span className="flex items-center gap-3">
              <MapPin className="h-4 w-4" />
              {brand.location}
            </span>
            <a className="flex items-center gap-3 hover:text-white" href={brand.whatsapp}>
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <a
              className="flex items-center gap-3 hover:text-white"
              href="https://www.linkedin.com/in/sailendra-man-singh-356809a6"
              target="_blank"
              rel="noreferrer"
            >
              <Globe2 className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              className="flex items-center gap-3 hover:text-white"
              href="https://www.instagram.com/sailendramansingh/"
              target="_blank"
              rel="noreferrer"
            >
              <Camera className="h-4 w-4" />
              Instagram
            </a>
          </div>
          <div className="mt-6 flex gap-3">
            {socialLinks.map(({ icon: Icon, href, label }, index) => (
              <a
                key={index}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:bg-white hover:text-slate-950"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-slate-400">
        Copyright {new Date().getFullYear()} {brand.name}. All rights reserved.
      </div>
    </footer>
  );
}
