import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

/**
 * Closing band shared by the public pages: one last invitation into the Oracle.
 */
export default function CtaBand({
  title = "Not sure where to start?",
  description = "Ask Dr. Tinc Anne anything about PCOS. She's free, private, and awake at any hour.",
}) {
  return (
    <section className="relative overflow-hidden bg-foreground px-4 py-14 text-center text-white sm:px-6 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.45),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-2xl">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
          <Sparkles className="h-5 w-5" />
        </div>
        <h2 className="type-section mt-5 text-white">{title}</h2>
        <p className="type-body mx-auto mt-3 max-w-lg text-white/75">{description}</p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/oracle"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/90 sm:w-auto"
          >
            Ask Dr. Tinc Anne <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/register"
            className="inline-flex w-full items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
          >
            Create a free account
          </Link>
        </div>
      </div>
    </section>
  );
}