import { Image } from "@/components/ui/image";

/**
 * The dark photo band that opens every public page, so a visitor moving from
 * the landing slideshow into the site keeps the same mood. Copy sits over a
 * scrim, never directly on a busy photo.
 */
export default function PageHero({ eyebrow, title, description, image }) {
  return (
    <section className="relative isolate overflow-hidden bg-band">
      <Image
        src={image}
        alt=""
        aria-hidden="true"
        fittingType="fill"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/40" />
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20">
        <div className="max-w-2xl">
          <span aria-hidden="true" className="block h-1 w-12 rounded-full bg-ribbon" />
          {eyebrow && (
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
              {eyebrow}
            </p>
          )}
          <h1 className="type-page mt-3 text-white">{title}</h1>
          {description && (
            <p className="type-lede mt-4 max-w-xl text-white/80">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}