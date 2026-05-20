import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100";
  const variants = {
    primary:
      "bg-gradient-to-r from-[#1877f2] to-[#4f46e5] text-white shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/25",
    secondary:
      "border border-slate-200 bg-white text-slate-950 shadow-sm hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50",
    ghost: "text-slate-700 hover:bg-slate-100",
    whatsapp:
      "bg-[#12b76a] text-white shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 hover:bg-[#0e9f5b]",
  };

  const isExternal = href.startsWith("http");
  const icon = variant === "whatsapp" ? <MessageCircle className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />;

  if (isExternal) {
    return (
      <a className={cn(base, variants[variant], className)} href={href} target="_blank" rel="noreferrer">
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link className={cn(base, variants[variant], className)} href={href}>
      {children}
      {icon}
    </Link>
  );
}
