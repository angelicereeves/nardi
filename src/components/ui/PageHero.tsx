"use client";

import { motion } from "motion/react";
import { Waves } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PageHero({
  eyebrow,
  title,
  description,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ocean-dark px-6 pb-20 pt-36 text-white sm:pb-24 sm:pt-44 lg:px-12 lg:pb-28 lg:pt-48">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-32 -top-32 size-[500px] rounded-full bg-turquoise/10 blur-[120px]" />

        <div className="absolute -bottom-48 -left-32 size-[500px] rounded-full bg-ocean blur-[100px]" />

        <div className="absolute -bottom-32 -right-16 size-96 rounded-full border border-white/5" />

        <div className="absolute -bottom-48 -right-32 size-[550px] rounded-full border border-white/5" />

        <div className="absolute -bottom-64 -right-48 size-[700px] rounded-full border border-white/5" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-4xl text-center"
      >
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-turquoise" />

          <Waves size={19} className="text-turquoise" />

          <span className="h-px w-8 bg-turquoise" />
        </div>

        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-turquoise">
          {eyebrow}
        </p>

        <h1 className="text-5xl leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
          {title}
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
          {description}
        </p>
      </motion.div>
    </section>
  );
}