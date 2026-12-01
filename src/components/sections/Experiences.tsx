import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";

import { Link } from "@/i18n/navigation";

const experiences = [
  {
    id: "coastal",
    image: "/images/home/coastal.png",
    position: "object-center",
    number: "01",
  },
  {
    id: "island",
    image: "/images/home/islands.png",
    position: "object-center",
    number: "02",
  },
  {
    id: "sunset",
    image: "/images/home/sunset.png",
    position: "object-center",
    number: "03",
  },
] as const;

export default function Experiences() {
  const t = useTranslations("Experiences");

  return (
    <section
      id="experiences"
      className="bg-[#eaf4f1] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-6 lg:px-16">

        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.25em] text-teal-700">
              {t("eyebrow")}
            </p>

            <h2 className="font-serif text-[clamp(3rem,6vw,6rem)] leading-none tracking-tight text-ocean">
              {t("title")}
            </h2>

            <p className="mt-6 max-w-xl leading-relaxed text-muted lg:text-lg">
              {t("description")}
            </p>
          </div>

          <Link
            href="/experiences"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-ocean/30 px-6 py-3.5 text-sm font-semibold text-ocean transition-colors hover:bg-ocean hover:text-white"
          >
            {t("allExperiences")}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Experience panels */}
        <div className="grid gap-5 md:grid-cols-3">
          {experiences.map((experience) => (
            <Link
              key={experience.id}
              href="/experiences"
              className="group relative isolate flex min-h-[480px] flex-col justify-end overflow-hidden rounded-sm bg-ocean p-7 text-white lg:min-h-[580px] lg:p-9"
            >
              <Image
                src={experience.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className={`object-cover ${experience.position} transition-transform duration-700 group-hover:scale-105`}
              />

              <div className="absolute inset-0 bg-linear-to-t from-ocean-dark via-ocean-dark/25 to-ocean-dark/15" />

              <span className="absolute left-7 top-7 text-xs font-semibold tracking-[0.25em] text-white/90">
                / {experience.number}
              </span>

              <div className="relative z-10">
                <h3 className="font-serif text-3xl leading-tight lg:text-4xl">
                  {t(`${experience.id}Title`)}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-white/85">
                  {t(`${experience.id}Description`)}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-white/25 pt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    {t("learnMore")}
                  </span>

                  <span className="flex size-10 items-center justify-center rounded-full border border-white/40 transition-colors group-hover:border-turquoise group-hover:bg-turquoise group-hover:text-ocean-dark">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}