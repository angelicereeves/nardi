"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { ArrowUpRight, Compass } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function PrivateExperience() {
  const t = useTranslations("PrivateExperience");

  return (
    <section className="bg-seafoam px-6 py-20 sm:py-24 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_auto]"
      >
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:gap-8">
          <div className="flex size-20 shrink-0 items-center justify-center rounded-full border border-ocean/15 bg-white/50 text-ocean">
            <Compass size={36} strokeWidth={1.2} />
          </div>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-teal-700">
              {t("eyebrow")}
            </p>

            <h2 className="max-w-2xl text-3xl leading-tight text-ocean sm:text-4xl lg:text-5xl">
              {t("title")}
            </h2>

            <p className="mt-5 max-w-2xl leading-relaxed text-muted">
              {t("description")}
            </p>
          </div>
        </div>

        <Link
          href="/contact"
          className="group inline-flex w-fit items-center gap-3 rounded-full border border-ocean px-7 py-4 text-sm font-semibold text-ocean transition-all duration-300 hover:bg-ocean hover:text-white"
        >
          {t("cta")}

          <ArrowUpRight
            size={18}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </motion.div>
    </section>
  );
}