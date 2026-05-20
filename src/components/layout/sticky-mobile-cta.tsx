import { CalendarCheck, MessageCircle } from "lucide-react";
import { brand } from "@/data/site";

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-14px_40px_rgba(15,23,42,0.12)] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 text-sm font-bold text-white"
        >
          <CalendarCheck className="h-4 w-4" />
          Book Call
        </a>
        <a
          href={brand.whatsapp}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#12b76a] px-4 text-sm font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
