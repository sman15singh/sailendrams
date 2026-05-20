"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { stats } from "@/data/site";

function AnimatedValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const numeric = Number(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9.]/g, "");
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1200, bounce: 0 });
  const display = useTransform(spring, (latest) => {
    const rounded = numeric >= 100 ? Math.round(latest).toLocaleString() : latest.toFixed(value.includes(".") ? 1 : 0);
    return `${rounded}${suffix}`;
  });

  useEffect(() => {
    if (inView) motionValue.set(numeric);
  }, [inView, motionValue, numeric]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export function StatGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(({ label, value, icon: Icon }) => (
        <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <Icon className="h-5 w-5 text-blue-600" />
          <p className="mt-4 text-3xl font-black tracking-tight text-slate-950">
            <AnimatedValue value={value} />
          </p>
          <p className="mt-1 text-sm font-medium text-slate-500">{label}</p>
        </div>
      ))}
    </div>
  );
}
