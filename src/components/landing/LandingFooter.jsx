import { Link } from "react-router-dom";
import { BRAND_NAME } from "@/lib/constants";
import { LANDING_FOOTER_LINKS } from "@/lib/landingSlides";

export default function LandingFooter() {
  return (
    <footer className="absolute inset-x-0 bottom-0 z-30 border-t border-white/20 bg-black/30 px-4 py-4 text-white backdrop-blur-sm sm:px-6">
      <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-7">
        {LANDING_FOOTER_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white sm:text-[11px]"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <p className="mt-3 text-center text-[10px] leading-relaxed text-white/45">
        © {new Date().getFullYear()} {BRAND_NAME}. Educational support only, not medical advice.
      </p>
    </footer>
  );
}