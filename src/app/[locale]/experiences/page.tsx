import { getTranslations } from "next-intl/server";

import PageHero from "@/components/ui/PageHero";
import ExperienceDetail from "@/components/ui/ExperienceDetail";
import PrivateExperience from "@/components/sections/PrivateExperience";
import Booking from "@/components/sections/Booking";

export async function generateMetadata() {
  const t = await getTranslations("ExperiencesPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function ExperiencesPage() {
  const t = await getTranslations("ExperiencesPage");

  const experiences = [
    {
      number: "01",
      category: t("coastal.category"),
      title: t("coastal.title"),
      description: t("coastal.description"),
      image: "/images/experiences/coastal-experience.png",
      highlights: [
        t("coastal.highlight1"),
        t("coastal.highlight2"),
        t("coastal.highlight3"),
        t("coastal.highlight4"),
      ],
      icon: "waves" as const,
    },
    {
      number: "02",
      category: t("islands.category"),
      title: t("islands.title"),
      description: t("islands.description"),
      image: "/images/experiences/island-experience.png",
      highlights: [
        t("islands.highlight1"),
        t("islands.highlight2"),
        t("islands.highlight3"),
        t("islands.highlight4"),
      ],
      icon: "compass" as const,
    },
    {
      number: "03",
      category: t("sunset.category"),
      title: t("sunset.title"),
      description: t("sunset.description"),
      image: "/images/experiences/sunset-experience.png",
      highlights: [
        t("sunset.highlight1"),
        t("sunset.highlight2"),
        t("sunset.highlight3"),
        t("sunset.highlight4"),
      ],
      icon: "sun" as const,
    },
  ];

  return (
    <main>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <section className="bg-pearl px-6 py-20 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">

          {/* Section introduction */}

          <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-24">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-teal-700">
              {t("sectionEyebrow")}
            </p>

            <h2 className="text-4xl leading-tight text-ocean sm:text-5xl">
              {t("sectionTitle")}
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted">
              {t("sectionDescription")}
            </p>
          </div>

          {/* Experience listings */}

          <div className="space-y-20 sm:space-y-28 lg:space-y-36">
            {experiences.map((experience, index) => (
              <ExperienceDetail
                key={experience.number}
                {...experience}
                buttonLabel={t("inquire")}
                reversed={index % 2 !== 0}
              />
            ))}
          </div>
        </div>
      </section>

      <PrivateExperience />

      <Booking />
    </main>
  );
}