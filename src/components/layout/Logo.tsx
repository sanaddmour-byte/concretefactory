import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";
import type { Locale } from "@/i18n/routing";

/**
 * Brand lockup B: the small seal (double ring + mixer, name removed) beside a live wordmark. The full emblem is used only when `large`.
 */
export function Logo({ locale, label, tone = "light", large = false }: { locale: Locale; label: string; tone?: "light" | "dark"; large?: boolean }) {
  return (
    <Link href="/" aria-label={label} className="inline-flex min-h-11 items-center gap-2 sm:gap-3">
      <Image
        src={`/brand/logo-${large ? "roundel" : "seal"}${tone === "dark" ? "-light" : ""}.png`}
        alt=""
        width={650}
        height={650}
        priority={tone === "light"}
        className={large ? "size-20 sm:size-24" : "size-11 sm:size-14"}
      />
      <span className={`display whitespace-nowrap text-xs uppercase leading-none tracking-normal min-[400px]:text-sm min-[400px]:tracking-wide sm:text-lg ${tone === "dark" ? "text-n-50" : "text-n-900"}`}>
        {site.name[locale]}
      </span>
    </Link>
  );
}
