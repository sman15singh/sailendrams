import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  priority?: boolean;
  size?: "header" | "footer";
};

export function BrandLogo({ priority = false, size = "header" }: BrandLogoProps) {
  const isFooter = size === "footer";

  if (!isFooter) {
    return (
      <span className="relative block h-12 w-[224px] shrink-0 overflow-hidden sm:h-14 sm:w-[261px]">
        <Image
          src="/logo1.png"
          alt="Sailendra Rams Meta Ads Expert"
          width={373}
          height={80}
          priority={priority}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "relative block shrink-0 overflow-hidden",
        "h-16 w-[298px]",
      )}
    >
      <Image
        src="/logo1.png"
        alt="Sailendra Rams Meta Ads Expert"
        width={373}
        height={80}
        priority={priority}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
