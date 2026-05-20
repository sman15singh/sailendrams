"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type FaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="mx-auto max-w-4xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
      {items.map((item, index) => {
        const active = open === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
              onClick={() => setOpen(active ? -1 : index)}
              aria-expanded={active}
            >
              <span className="text-base font-bold text-slate-950">{item.question}</span>
              <ChevronDown className={cn("h-5 w-5 shrink-0 text-slate-500 transition", active && "rotate-180 text-blue-600")} />
            </button>
            {active && <p className="px-5 pb-5 leading-7 text-slate-600 sm:px-7">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
