import { Link, NavLink } from "react-router-dom";
import { Image } from "@/components/ui/image";
import { SITE_LOGO_URL } from "@/lib/constants";
import { LANDING_LINKS } from "@/lib/landingSlides";
import { cn } from "@/lib/utils";

export default function LandingNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center gap-2 px-3 py-3 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <span className="h-8 w-8 overflow-hidden rounded-lg ring-1 ring-white/35">
              <Image src={SITE_LOGO_URL} alt="MyPCOS" className="h-full w-full object-cover" />
            </span>
            <span className="hidden font-display text-lg font-semibold tracking-tight text-white sm:inline">
              MyPCOS
            </span>
          </Link>

          <nav className="flex flex-1 items-center">
            {LANDING_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    "flex-1 whitespace-nowrap text-center text-[9px] font-semibold uppercase tracking-[0.06em] transition-colors sm:text-xs sm:tracking-[0.14em]",
                    link.hideOnMobile && "hidden sm:block",
                    isActive ? "text-white" : "text-white/65 hover:text-white"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/login"
              className="hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-white/70 transition hover:text-white sm:inline sm:text-[11px]"
            >
              Sign in
            </Link>
            <Link
              to="/register"
              className="rounded-full border border-white/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-slate-900 sm:px-4 sm:text-[11px]"
            >
              Join
            </Link>
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-white/30" />
    </header>
  );
}