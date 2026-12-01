import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";

import { Link } from "@/i18n/navigation";

export default function Booking() {
  const t = useTranslations("Booking");

  return (
    <section className="relative isolate flex min-h-[600px] items-center justify-center overflow-hidden bg-ocean-dark px-6 py-24 text-center text-white">

      <Image
  src="/images/shared/booking.png"
  alt=""
  fill
  sizes="100vw"
  className="object-cover object-center"
/>

      <div className="absolute inset-0 bg-ocean-dark/65" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="h-px w-8 bg-seafoam/60" />

          <span className="text-xs font-bold tracking-[0.3em] text-seafoam">
            {t("eyebrow")}
          </span>

          <span className="h-px w-8 bg-seafoam/60" />
        </div>

        <h2 className="font-serif text-[clamp(3.5rem,8vw,8rem)] leading-none tracking-tight">
          {t("titleFirst")}

          <span className="mt-3 block italic text-seafoam">
            {t("titleSecond")}
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-xl leading-relaxed text-white/85 lg:text-lg">
          {t("description")}
        </p>

        <Link
          href="/contact"
          className="group mt-10 inline-flex items-center gap-5 rounded-full bg-turquoise px-8 py-4 font-bold text-ocean-dark transition-all hover:-translate-y-1 hover:bg-seafoam"
        >
          {t("cta")}
          <ArrowUpRight size={20} />
        </Link>
      </div>
    </section>
  );
}