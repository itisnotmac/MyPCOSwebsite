import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  Sparkles,
  Users,
  MessageSquare,
  Info,
  HelpCircle,
  Mail,
  LogOut,
  FileText,
  ShieldCheck,
  Flag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Image } from "@/components/ui/image";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useMyProfile } from "@/hooks/useMyProfile";
import { SITE_LOGO_URL, BRAND_NAME } from "@/lib/constants";
import UserAvatar from "@/components/UserAvatar";
import NotificationBell from "@/components/NotificationBell";
import { cn } from "@/lib/utils";
import { useLoginStreak } from "@/hooks/useLoginStreak";
import UserBadge from "@/components/UserBadge";
import TopBar from "@/components/TopBar";
import OnboardingTour from "@/components/OnboardingTour";

function LogoMark({ size = 36 }) {
  return (
    <div
      className="shrink-0 overflow-hidden rounded-xl ring-2 ring-primary/15"
      style={{ width: size, height: size }}
    >
      <Image src={SITE_LOGO_URL} alt="MyPCOS" className="h-full w-full object-cover" />
    </div>
  );
}

function Wordmark() {
  return (
    <span className="font-display text-xl font-semibold leading-none tracking-tight text-foreground">
      My<span className="text-primary">PCOS</span>
    </span>
  );
}

const memberLinks = [
  { to: "/oracle", label: "Oracle", icon: Sparkles },
  { to: "/community", label: "Community", icon: Users },
  { to: "/messages", label: "Inbox", icon: MessageSquare },
];

function NavItem({ to, label, end, onClick }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
          isActive
            ? "bg-primary/10 text-primary"
            : "text-foreground/70 hover:bg-muted hover:text-foreground"
        )
      }
    >
      {label}
    </NavLink>
  );
}

export default function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const isAdmin = user?.role === "admin";
  const { data: profile } = useMyProfile();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  // The landing page carries its own full-screen chrome (thin link line + footer).
  const isLanding = location.pathname === "/" && !isAuthenticated;
  useLoginStreak();

  const handleLogout = () => {
    logout(false);
    navigate("/");
  };

  // The logo and wordmark link home, so there is no separate Home item.
  const links = isAuthenticated ? memberLinks : [];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {!isLanding && (
      <div className="sticky top-0 z-40">
        {isAuthenticated && <TopBar profile={profile} user={user} />}
      <header className="border-b border-border/70 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <LogoMark />
            <Wordmark />
          </Link>

          {/* Desktop nav */}
          <nav className="ml-4 hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavItem key={l.to} {...l} />
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            {isAuthenticated ? (
              <>
                <NotificationBell />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLogout}
                  className="hidden text-muted-foreground hover:text-destructive md:inline-flex"
                  aria-label="Sign out"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
                  Sign in
                </Button>
                <Button size="sm" onClick={() => navigate("/register")}>
                  Create free account
                </Button>
              </div>
            )}

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 p-0">
                <SheetHeader className="flex flex-row items-center justify-between px-5 pt-5">
                  <SheetTitle asChild>
                    <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2">
                      <LogoMark size={32} />
                      <Wordmark />
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 px-3 py-4">
                  {links.map((l) => (
                    <NavItem
                      key={l.to}
                      {...l}
                      onClick={() => setMobileOpen(false)}
                    />
                  ))}
                  <div className="mt-3 border-t border-border pt-3">
                    {isAuthenticated ? (
                      <Button variant="outline" className="w-full" onClick={() => { handleLogout(); setMobileOpen(false); }}>
                        <LogOut className="mr-2 h-4 w-4" /> Sign out
                      </Button>
                    ) : (
                      <div className="flex flex-col gap-2">
                        <Button className="w-full" onClick={() => { navigate("/register"); setMobileOpen(false); }}>
                          Create free account
                        </Button>
                        <Button variant="outline" className="w-full" onClick={() => { navigate("/login"); setMobileOpen(false); }}>
                          Sign in
                        </Button>
                      </div>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-ribbon/45 to-transparent" />
      </div>
      )}

      <main className="flex-1">
        <Outlet />
      </main>

      {!isLanding && (
      <footer className="bg-band text-band-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-4 py-10 text-center sm:px-6">
          <div className="flex items-center gap-2">
            <LogoMark size={28} />
            <span className="font-display text-lg font-semibold text-white">MyPCOS</span>
          </div>
          <p className="max-w-md text-sm text-white/65">
            A warm, community-driven resource for women with PCOS. Educational support only —
            not a substitute for professional medical care.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/70">
            <Link to="/faq" className="hover:text-white"><HelpCircle className="mr-1 inline h-3.5 w-3.5" />FAQ</Link>
            <Link to="/about" className="hover:text-white"><Info className="mr-1 inline h-3.5 w-3.5" />About</Link>
            <Link to="/contact" className="hover:text-white"><Mail className="mr-1 inline h-3.5 w-3.5" />Contact</Link>
            <Link to="/terms" className="hover:text-white"><FileText className="mr-1 inline h-3.5 w-3.5" />Terms</Link>
            <Link to="/privacy" className="hover:text-white"><ShieldCheck className="mr-1 inline h-3.5 w-3.5" />Privacy Policy</Link>
            <Link to="/report" className="hover:text-white"><Flag className="mr-1 inline h-3.5 w-3.5" />Report</Link>
            {isAuthenticated && (
              <button
                onClick={() => window.dispatchEvent(new CustomEvent("replay-onboarding"))}
                className="hover:text-white"
              >
                <Sparkles className="mr-1 inline h-3.5 w-3.5" />Replay tour
              </button>
            )}
          </div>
          <div aria-hidden="true" className="mt-1 h-1 w-12 rounded-full bg-ribbon" />
          <p className="text-xs text-white/45">© {new Date().getFullYear()} {BRAND_NAME}. Made with care.</p>
        </div>
      </footer>
      )}

      {isAuthenticated && <OnboardingTour />}
    </div>
  );
}