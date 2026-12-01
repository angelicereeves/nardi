"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  MessageCircle,
  MapPin,
  Waves,
  CalendarDays,
  Users,
  Plus,
  Send,
  Clock,
} from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import { business } from "@/config/business";

const inputClass =
  "w-full min-w-0 rounded-xl border border-ocean/15 bg-pearl px-4 py-3.5 text-sm text-ocean outline-none transition-all placeholder:text-muted/70 focus:border-turquoise focus:ring-2 focus:ring-turquoise/15";

const labelClass =
  "mb-2 block text-sm font-semibold text-ocean";

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  const whatsappNumber = business.whatsapp.replace(/\D/g, "");

  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  const [form, setForm] = useState({
    name: "",
    experience: "",
    date: "",
    guests: "",
    message: "",
  });

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = [
      t("whatsappMessage.greeting"),
      "",
      `${t("whatsappMessage.name")}: ${form.name}`,
      `${t("whatsappMessage.experience")}: ${form.experience}`,
      `${t("whatsappMessage.date")}: ${
        form.date || t("whatsappMessage.notSpecified")
      }`,
      `${t("whatsappMessage.guests")}: ${
        form.guests || t("whatsappMessage.notSpecified")
      }`,
      "",
      `${t("whatsappMessage.message")}:`,
      form.message || t("whatsappMessage.noMessage"),
      "",
      t("whatsappMessage.closing"),
    ].join("\n");

    const url = `${whatsappUrl}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  const experiences = [
    t("form.coastal"),
    t("form.islands"),
    t("form.sunset"),
    t("form.private"),
    t("form.notSure"),
  ];

  const questions = [
    {
      question: t("faq.booking.question"),
      answer: t("faq.booking.answer"),
    },
    {
      question: t("faq.weather.question"),
      answer: t("faq.weather.answer"),
    },
    {
      question: t("faq.private.question"),
      answer: t("faq.private.answer"),
    },
    {
      question: t("faq.bring.question"),
      answer: t("faq.bring.answer"),
    },
    {
      question: t("faq.meeting.question"),
      answer: t("faq.meeting.answer"),
    },
  ];

  return (
    <main>
      {/* ========================================
          PAGE HERO
      ======================================== */}

      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      {/* ========================================
          CONTACT & BOOKING
      ======================================== */}

      <section className="bg-pearl px-6 py-16 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* CONTACT INFORMATION */}

          <div>
            <div className="mb-5 flex items-center gap-3">
              <Waves
                size={21}
                className="text-teal-700"
              />

              <span className="h-px w-8 bg-turquoise" />

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                {t("contactEyebrow")}
              </p>
            </div>

            <h2 className="text-4xl leading-tight text-ocean sm:text-5xl">
              {t("contactTitle")}
            </h2>

            <p className="mt-6 text-base leading-[1.9] text-muted">
              {t("contactDescription")}
            </p>

            {/* WhatsApp contact card */}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 flex items-center gap-4 rounded-2xl border border-ocean/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-turquoise hover:shadow-lg hover:shadow-ocean/5"
            >
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-seafoam text-teal-700">
                <MessageCircle
                  size={26}
                  strokeWidth={1.7}
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-sans text-lg font-bold text-ocean">
                  WhatsApp
                </h3>

                <p className="mt-1 text-sm text-muted">
                  {t("whatsappDescription")}
                </p>

                <p className="mt-2 font-semibold text-teal-700">
                  {business.whatsapp}
                </p>
              </div>

              <ArrowUpRight
                size={21}
                className="shrink-0 text-teal-700 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            {/* Location card */}

            <div className="relative isolate mt-5 overflow-hidden rounded-2xl bg-ocean p-7 text-white sm:p-9">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-turquoise/20 blur-[80px]"
              />

              <div
                aria-hidden="true"
                className="absolute -bottom-32 -right-24 -z-10 size-80 rounded-full border border-white/10"
              />

              <MapPin
                size={30}
                strokeWidth={1.5}
                className="mb-5 text-turquoise"
              />

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-turquoise">
                {t("locationEyebrow")}
              </p>

              <h3 className="mt-3 text-3xl">
                {t("locationName")}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/70">
                {t("locationDescription")}
              </p>
            </div>

            {/* Helpful booking information */}

            <div className="mt-9 space-y-5">
              <div className="flex items-start gap-4">
                <CalendarDays
                  size={21}
                  className="mt-1 shrink-0 text-teal-700"
                />

                <div>
                  <p className="font-semibold text-ocean">
                    {t("planning.title")}
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {t("planning.description")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock
                  size={21}
                  className="mt-1 shrink-0 text-teal-700"
                />

                <div>
                  <p className="font-semibold text-ocean">
                    {t("availability.title")}
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {t("availability.description")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================
              BOOKING FORM
          ======================================== */}

          <div className="rounded-[2rem] border border-ocean/10 bg-white p-6 shadow-xl shadow-ocean/5 sm:p-9 lg:p-12">
            <div className="mb-9 flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-seafoam text-teal-700">
                <Send size={21} strokeWidth={1.5} />
              </div>

              <div>
                <h2 className="text-3xl text-ocean sm:text-4xl">
                  {t("form.title")}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {t("form.description")}
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Full name */}

              <div>
                <label htmlFor="name" className={labelClass}>
                  {t("form.name")} *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) =>
                    updateField("name", event.target.value)
                  }
                  placeholder={t("form.namePlaceholder")}
                  required
                  maxLength={100}
                  className={inputClass}
                />
              </div>

              {/* Experience selection */}

              <div>
                <label
                  htmlFor="experience"
                  className={labelClass}
                >
                  {t("form.experience")} *
                </label>

                <select
                  id="experience"
                  name="experience"
                  value={form.experience}
                  onChange={(event) =>
                    updateField(
                      "experience",
                      event.target.value
                    )
                  }
                  required
                  className={inputClass}
                >
                  <option value="" disabled>
                    {t("form.selectExperience")}
                  </option>

                  {experiences.map((experience) => (
                    <option
                      key={experience}
                      value={experience}
                    >
                      {experience}
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred date and group size */}

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="date"
                    className={labelClass}
                  >
                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {t("form.date")}
                    </span>
                  </label>

                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={(event) =>
                      updateField("date", event.target.value)
                    }
                    className={`${inputClass} min-h-12`}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="guests"
                    className={labelClass}
                  >
                    <span className="flex items-center gap-2">
                      <Users size={15} />
                      {t("form.guests")}
                    </span>
                  </label>

                  <input
                    id="guests"
                    name="guests"
                    type="number"
                    min="1"
                    step="1"
                    value={form.guests}
                    onChange={(event) =>
                      updateField(
                        "guests",
                        event.target.value
                      )
                    }
                    placeholder={t("form.guestsPlaceholder")}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Additional message */}

              <div>
                <label
                  htmlFor="message"
                  className={labelClass}
                >
                  {t("form.message")}
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  placeholder={t("form.messagePlaceholder")}
                  maxLength={2000}
                  className={`${inputClass} min-h-32 resize-y`}
                />
              </div>

              {/* Booking disclaimer */}

              <div className="flex items-start gap-3 rounded-xl bg-seafoam/60 p-4">
                <CalendarDays
                  size={19}
                  className="mt-0.5 shrink-0 text-teal-700"
                />

                <p className="text-xs leading-relaxed text-ocean/80">
                  {t("form.bookingNote")}
                </p>
              </div>

              {/* WhatsApp submission */}

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-ocean px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-ocean-dark"
              >
                <MessageCircle size={20} />

                {t("form.submit")}

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>

              <p className="text-center text-xs leading-relaxed text-muted">
                {t("form.whatsappNote")}
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ========================================
          FREQUENTLY ASKED QUESTIONS
      ======================================== */}

      <section className="border-t border-ocean/5 bg-seafoam/40 px-6 py-20 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-teal-700">
              {t("faq.eyebrow")}
            </p>

            <h2 className="text-4xl leading-tight text-ocean sm:text-5xl">
              {t("faq.title")}
            </h2>

            <p className="mt-6 max-w-md leading-relaxed text-muted">
              {t("faq.description")}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:underline"
            >
              {t("faq.cta")}

              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="space-y-3">
            {questions.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-ocean/10 bg-white transition-colors open:border-turquoise/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-2xl px-6 py-5 font-semibold text-ocean [&::-webkit-details-marker]:hidden">
                  {item.question}

                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-seafoam text-teal-700">
                    <Plus
                      size={17}
                      className="transition-transform duration-300 group-open:rotate-45"
                    />
                  </span>
                </summary>

                <p className="px-6 pb-6 text-sm leading-[1.9] text-muted sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}