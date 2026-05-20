"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, MessageSquare, TrendingUp, Users } from "lucide-react";

export function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 28 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative"
      aria-label="Meta Ads growth dashboard illustration"
    >
      <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-blue-200/40 via-indigo-100/60 to-white blur-3xl" />
      <div className="relative rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-premium">
        <div className="rounded-[1.35rem] border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">Campaign dashboard</p>
              <h2 className="mt-1 text-xl font-bold text-slate-950">Customer Acquisition</h2>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Live</span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Leads", value: "486", icon: Users },
              { label: "CPL", value: "-38%", icon: TrendingUp },
              { label: "Chats", value: "179", icon: MessageSquare },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
                <Icon className="h-4 w-4 text-blue-600" />
                <p className="mt-3 text-2xl font-black text-slate-950">{value}</p>
                <p className="text-xs font-medium text-slate-500">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-5 flex items-center justify-between">
              <p className="font-semibold text-slate-900">Lead flow</p>
              <ArrowUpRight className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="flex h-40 items-end gap-2">
              {[36, 58, 44, 72, 66, 92, 76, 104, 118, 132].map((height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 18 }}
                  animate={{ height }}
                  transition={{ duration: 0.7, delay: index * 0.05 }}
                  className="flex-1 rounded-t-xl bg-gradient-to-t from-blue-600 to-indigo-400"
                />
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3">
            {["Retarget warm visitors", "Pause weak creative", "Scale winning audience"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
