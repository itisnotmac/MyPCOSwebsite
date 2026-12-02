import { Link } from "react-router-dom";
import { BRAND_NAME } from "@/lib/constants";
import { LANDING_FOOTER_LINKS } from "@/lib/landingSlides";

export default function LandingFooter() {
  return (
    <footer className="relative z-30 border-t border-white/20 bg-black/40 px-3 py-3 text-white sm:px-6 sm:py-4">
      <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 sm:gap-x-7">
        {LANDING_FOOTER_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.12em] text-white/70 transition-colors hover:text-white sm:text-[11px] sm:tracking-[0.16em]"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <p className="mt-2 text-center text-[9px] leading-relaxed text-white/45 sm:mt-3 sm:text-[10px]">
        © {new Date().getFullYear()} {BRAND_NAME}. Educational support only, not medical advice.
      </p>
    </footer>
  );
}