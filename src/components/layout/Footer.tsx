import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  MapPin,
  Waves,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import Brand from "@/components/ui/Brand";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

const footerLinks = [
  { key: "home", href: "/" },
  { key: "experiences", href: "/experiences" },
  { key: "about", href: "/about" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
] as const;

export default function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Navigation");

  return (
    <footer className="relative overflow-hidden bg-ocean-dark text-white">

      {/* Decorative wave */}
      <Waves
        aria-hidden="true"
        strokeWidth={0.35}
        className="pointer-events-none absolute -bottom-40 -right-24 size-[600px] text-white/[0.035]"
      />

      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-16">

        {/* Main footer */}
        <div className="grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:py-24">

          {/* Brand */}
          <div>
            <Brand light />

            <p className="mt-7 max-w-sm text-sm leading-[1.9] text-white/65">
              {t("description")}
            </p>

            <div className="mt-8">
              <LanguageSwitcher />
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="mb-6 font-serif text-2xl">
              {t("explore")}
            </h2>

            <nav
              aria-label={t("explore")}
              className="grid gap-4"
            >
              {footerLinks.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="w-fit text-sm text-white/65 transition-colors hover:text-turquoise"
                >
                  {nav(item.key)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h2 className="mb-6 font-serif text-2xl">
              {t("contact")}
            </h2>

            <div className="flex items-start gap-3 text-sm text-white/65">
              <MapPin
                size={19}
                className="mt-0.5 shrink-0 text-turquoise"
              />

              <div>
                <p>{t("location")}</p>
                <p className="mt-1">{t("region")}</p>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 border-b border-turquoise pb-2 text-sm font-semibold text-seafoam transition-colors hover:text-white"
            >
              {t("inquiry")}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Large decorative wordmark */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden text-center"
        >
          <span className="block font-serif text-[clamp(5rem,20vw,19rem)] leading-[0.85] tracking-[-0.06em] text-white/[0.055]">
            NARDI
          </span>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Nardi Boat Tour & Trip.
            {" "}{t("rights")}
          </p>

          <p>
            {t("designedBy")}{" "}

            <a
              href="https://www.ionian-digital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-seafoam transition-colors hover:text-turquoise"
            >
              Ionian Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}