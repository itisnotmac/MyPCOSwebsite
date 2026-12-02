import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { LANDING_SLIDES } from "@/lib/landingSlides";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 7000;

export default function LandingSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = LANDING_SLIDES.length;

  useEffect(() => {
    if (paused || count < 2) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearTimeout(id);
  }, [index, paused, count]);

  const go = (dir) => setIndex((i) => (i + dir + count) % count);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {LANDING_SLIDES.map((slide, i) => {
        const active = i === index;
        const Heading = active ? "h1" : "p";
        return (
          <div
            key={slide.title}
            aria-hidden={!active}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000",
              active ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            {slide.image ? (
              <Image
                src={slide.image}
                alt="Women in the MyPCOS community"
                className="h-full w-full object-cover"
                fittingType="fill"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-primary via-primary/85 to-foreground" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85" />

            <div className="absolute inset-0 flex items-center justify-center px-5 pb-16 pt-20 sm:px-10 sm:pb-24 sm:pt-24">
              <div className="w-full max-w-3xl text-center text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70 sm:text-xs">
                  {slide.eyebrow}
                </p>
                <Heading className="mt-4 font-display text-[1.7rem] font-semibold leading-[1.12] tracking-tight text-balance sm:mt-5 sm:text-5xl sm:leading-[1.08] md:text-6xl">
                  {slide.title}
                </Heading>
                <p className="mx-auto mt-4 max-w-xl text-[13px] leading-relaxed text-white/85 sm:mt-5 sm:text-lg">
                  {slide.body}
                </p>
                <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
                  <Link
                    to={slide.primary.to}
                    className="w-full rounded-full bg-white px-6 py-2.5 text-[13px] font-semibold text-slate-900 transition hover:bg-white/90 sm:w-auto sm:px-7 sm:py-3 sm:text-sm"
                  >
                    {slide.primary.label}
                  </Link>
                  <Link
                    to={slide.secondary.to}
                    className="w-full rounded-full border border-white/45 px-6 py-2.5 text-[13px] font-semibold text-white transition hover:bg-white/10 sm:w-auto sm:px-7 sm:py-3 sm:text-sm"
                  >
                    {slide.secondary.label}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/35 p-2.5 text-white/75 transition hover:bg-white/10 hover:text-white sm:block"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/35 p-2.5 text-white/75 transition hover:bg-white/10 hover:text-white sm:block"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {LANDING_SLIDES.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index ? "w-8 bg-white" : "w-1.5 bg-white/45 hover:bg-white/70"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}