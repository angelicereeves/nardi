import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Compass } from "lucide-react";

import { Link } from "@/i18n/navigation";

export default function Introduction() {
  const t = useTranslations("Introduction");

  return (
    <section
      id="introduction"
      className="relative overflow-hidden bg-pearl py-24 lg:py-36"
    >
      {/* Decorative background */}
      <Compass
        aria-hidden="true"
        strokeWidth={0.3}
        className="pointer-events-none absolute -right-40 -top-40 size-[600px] text-ocean/[0.035]"
      />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-16">

        {/* Editorial copy */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-turquoise" />

            <span className="text-xs font-bold tracking-[0.25em] text-muted">
              {t("eyebrow")}
            </span>
          </div>

          <h2 className="font-serif text-[clamp(2.8rem,5vw,5.5rem)] leading-[1.08] tracking-tight text-ocean">
            {t("titleFirst")}

            <span className="mt-2 block italic text-teal-700">
              {t("titleSecond")}
            </span>
          </h2>

          <div className="mt-8 max-w-xl space-y-5 text-base leading-[1.9] text-muted lg:text-lg">
            <p>{t("description")}</p>
            <p>{t("descriptionSecond")}</p>
          </div>

          <Link
            href="/about"
            className="group mt-10 inline-flex items-center gap-4 border-b border-ocean pb-2 text-sm font-bold text-ocean"
          >
            {t("cta")}

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Photography */}
        <div className="relative pb-10 pr-5 sm:pr-10">
          <div className="absolute bottom-0 right-0 h-[85%] w-[85%] rounded-sm border border-teal-700/30" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ocean">
            <Image
  src="/images/home/introduction.png"
  alt=""
  fill
  sizes="(max-width: 1024px) 100vw, 50vw"
  className="object-cover object-center"
/>
          </div>

          <div className="absolute bottom-0 left-0 bg-ocean px-6 py-5 text-white sm:-left-6 sm:px-8">
            <p className="font-serif text-xl italic sm:text-2xl">
              {t("imageCaption")}
            </p>

            <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-seafoam">
              {t("location")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}