import { Waves } from "lucide-react";
import { Link } from "@/i18n/navigation";

type BrandProps = {
  light?: boolean;
};

export default function Brand({
  light = false,
}: BrandProps) {
  return (
    <Link
      href="/"
      aria-label="Nardi Boat Tour & Trip — Home"
      className={`group inline-flex items-center gap-3 ${
        light ? "text-white" : "text-ocean"
      }`}
    >
      <div className="flex size-11 items-center justify-center rounded-full border border-current/30 transition-transform duration-500 group-hover:rotate-12">
        <Waves
          size={24}
          strokeWidth={1.5}
        />
      </div>

      <div className="flex flex-col">
        <span className="font-serif text-3xl leading-none tracking-wide">
          Nardi
        </span>

        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em]">
          Boat Tour & Trip
        </span>
      </div>
    </Link>
  );
}