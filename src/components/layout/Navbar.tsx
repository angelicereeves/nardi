"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Link, usePathname } from "@/i18n/navigation";
import Brand from "@/components/ui/Brand";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

const navigation = [
  { key: "home", href: "/" },
  { key: "experiences", href: "/experiences" },
  { key: "about", href: "/about" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
] as const;

export default function Navbar() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome || menuOpen;

  /* ========================================
     SCROLL DETECTION
  ======================================== */

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = Math.max(
        window.scrollY,
        document.documentElement.scrollTop,
        document.body.scrollTop
      );

      setScrolled(scrollPosition > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  /* ========================================
     KEYBOARD ACCESSIBILITY
  ======================================== */

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      data-scrolled={scrolled}
      className={`site-navbar fixed inset-x-0 top-0 z-50 ${
        solid
          ? "site-navbar-solid"
          : "site-navbar-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-4 sm:h-24 sm:px-6 lg:px-12">

        {/* ========================================
            BRAND
        ======================================== */}

        <Brand light={!solid} />

        {/* ========================================
            DESKTOP NAVIGATION
        ======================================== */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 xl:flex"
        >
          {navigation.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="group relative py-2 text-sm font-medium transition-colors"
              >
                {t(item.key)}

                <span
                  className={`absolute inset-x-0 bottom-0 h-px origin-left bg-turquoise transition-transform duration-300 ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* ========================================
            DESKTOP ACTIONS
        ======================================== */}

        <div className="hidden items-center gap-6 xl:flex">
          <LanguageSwitcher />

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-turquoise px-6 py-3.5 text-sm font-bold text-ocean-dark transition-all duration-300 hover:-translate-y-0.5 hover:bg-seafoam"
          >
            {t("book")}

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* ========================================
            MOBILE CONTROLS
        ======================================== */}

        <div className="flex items-center gap-2 sm:gap-4 xl:hidden">
          <LanguageSwitcher />

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((previous) => !previous)}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-current/25 transition-colors hover:bg-current/5 sm:size-11"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ========================================
          MOBILE NAVIGATION
      ======================================== */}

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="overflow-hidden border-t border-ocean/10 bg-pearl text-ocean xl:hidden"
          >
            <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto px-6 pb-8 pt-4">

              {navigation.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center justify-between border-b border-ocean/10 py-4 font-serif text-2xl transition-colors ${
                      active
                        ? "text-teal-700"
                        : "text-ocean hover:text-teal-700"
                    }`}
                  >
                    {t(item.key)}

                    <ArrowUpRight
                      size={18}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                );
              })}

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-8 flex items-center justify-center gap-3 rounded-full bg-turquoise px-6 py-4 font-bold text-ocean-dark transition-colors hover:bg-seafoam"
              >
                {t("book")}
                <ArrowUpRight size={18} />
              </Link>

              <p className="mt-6 text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
                Ksamil · Albanian Riviera
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}