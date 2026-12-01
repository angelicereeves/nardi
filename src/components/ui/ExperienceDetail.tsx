"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Waves,
  Compass,
  Sun,
  type LucideIcon,
} from "lucide-react";

import { Link } from "@/i18n/navigation";

interface ExperienceDetailProps {
  number: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  buttonLabel: string;
  image: string;
  reversed?: boolean;
  icon: "waves" | "compass" | "sun";
}

const icons: Record<string, LucideIcon> = {
  waves: Waves,
  compass: Compass,
  sun: Sun,
};

export default function ExperienceDetail({
  number,
  category,
  title,
  description,
  highlights,
  buttonLabel,
  image,
  reversed = false,
  icon,
}: ExperienceDetailProps) {
  const Icon = icons[icon];

  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">

      {/* Experience photography */}

      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className={`group relative isolate aspect-[4/3] overflow-hidden rounded-[2rem] bg-ocean ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        {/* Subtle photography overlay */}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ocean-dark/45 via-transparent to-ocean-dark/10"
        />

        {/* Experience icon */}

        <div className="absolute left-6 top-6 flex size-12 items-center justify-center rounded-full border border-white/30 bg-ocean-dark/20 text-white backdrop-blur-md">
          <Icon size={22} strokeWidth={1.5} />
        </div>

        {/* Editorial numbering */}

        <span
          aria-hidden="true"
          className="absolute bottom-5 right-7 font-serif text-7xl text-white/50"
        >
          {number}
        </span>
      </motion.div>

      {/* Experience information */}

      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={reversed ? "lg:order-1" : ""}
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="font-serif text-lg text-teal-700">
            {number}
          </span>

          <span className="h-px w-8 bg-turquoise" />

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
            {category}
          </p>
        </div>

        <h2 className="text-4xl leading-tight text-ocean sm:text-5xl">
          {title}
        </h2>

        <p className="mt-6 text-base leading-[1.9] text-muted sm:text-lg">
          {description}
        </p>

        {/* Experience highlights */}

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-center gap-3 text-sm font-medium text-ocean"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-seafoam">
                <Waves
                  size={14}
                  strokeWidth={2}
                  className="text-teal-700"
                />
              </span>

              {highlight}
            </div>
          ))}
        </div>

        {/* Inquiry button */}

        <Link
          href="/contact"
          className="group mt-9 inline-flex items-center gap-3 rounded-full bg-ocean px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ocean-dark"
        >
          {buttonLabel}

          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </motion.div>
    </article>
  );
}