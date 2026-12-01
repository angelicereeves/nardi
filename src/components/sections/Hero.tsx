"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import { Link } from "@/i18n/navigation";

export default function Hero() {
  const t = useTranslations("Hero");
  

  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-ocean-dark text-white">

      {/* Background photography */}
      <Image
  src="/images/hero/riviera.png"
  alt=""
  fill
  preload
  sizes="100vw"
  className="object-cover object-center"
/>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-ocean-dark/30" />

      <div className="absolute inset-0 bg-linear-to-r from-ocean-dark/85 via-ocean-dark/35 to-transparent" />

      <div className="absolute inset-0 bg-linear-to-t from-ocean-dark/75 via-transparent to-ocean-dark/25" />

      {/* Main content */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-36 pt-40 lg:px-16">

        <motion.div
  initial={false}
  animate={{ opacity: 1, y: 0 }}
  className="max-w-5xl"
>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-turquoise" />

            <span className="text-[10px] font-semibold tracking-[0.3em] text-seafoam sm:text-xs">
              {t("eyebrow")}
            </span>
          </div>

          <h1 className="font-serif text-[clamp(3.2rem,7.5vw,8rem)] leading-[1.02] tracking-tight">
            {t("titleFirst")}

            <span className="mt-2 block italic text-seafoam">
              {t("titleSecond")}
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            {t("description")}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/experiences"
              className="group inline-flex items-center gap-4 rounded-full bg-turquoise px-7 py-4 text-sm font-bold text-ocean-dark transition-all hover:-translate-y-1 hover:bg-seafoam"
            >
              {t("explore")}

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/50 bg-white/5 px-7 py-4 text-sm font-semibold backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              {t("book")}
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom details */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-8 lg:px-16">

          <a
            href="#introduction"
            className="group flex items-center gap-3"
          >
            <span className="flex size-12 items-center justify-center rounded-full border border-white/40 transition-colors group-hover:bg-white/15">
              <ArrowDown size={18} />
            </span>

            <span className="hidden text-xs font-medium uppercase tracking-widest sm:block">
              {t("scroll")}
            </span>
          </a>

          <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-white/80">
            <MapPin size={16} />
            Ksamil, Albania
          </div>
        </div>
      </div>
    </section>
  );
}