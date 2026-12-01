"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Globe2 } from "lucide-react";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function changeLanguage(language: "en" | "sq") {
    router.replace(pathname, {
      locale: language,
    });
  }

  return (
    <div className="flex items-center gap-2 text-xs font-semibold">
      <Globe2 size={16} strokeWidth={1.5} />

      {(["en", "sq"] as const).map((language) => (
        <button
          key={language}
          type="button"
          aria-label={
            language === "en" ? "English" : "Shqip"
          }
          aria-pressed={locale === language}
          onClick={() => changeLanguage(language)}
          className={`rounded-full px-2.5 py-1.5 transition-colors ${
            locale === language
              ? "bg-turquoise text-ocean-dark"
              : "opacity-65 hover:opacity-100"
          }`}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  );
}