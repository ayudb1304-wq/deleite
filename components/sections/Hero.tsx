import Image from "next/image";
import FadeInOnScroll from "@/components/FadeInOnScroll";
import { greatVibes } from "@/lib/fonts";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex flex-col justify-center"
      style={{ minHeight: "100svh" }}
    >
      {/* Background image */}
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        priority
        fetchPriority="high"
        className="object-cover"
        aria-hidden="true"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, var(--color-overlay) 40%, transparent 85%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="container-grid relative z-[1] pt-[80px]">
        <h1 id="hero-heading">
          <FadeInOnScroll delay={0}>
            <span className="hero-title-line hero-line-1">
              Dream.
            </span>
          </FadeInOnScroll>
          <FadeInOnScroll delay={0.15}>
            <span className="hero-title-line hero-line-2">
              <span className={`hero-initial ${greatVibes.className}`}>D</span>eleite.
            </span>
          </FadeInOnScroll>
          <FadeInOnScroll delay={0.3}>
            <span className="hero-title-line hero-line-3">
              Done.
            </span>
          </FadeInOnScroll>
        </h1>

        {/* Subtitle + CTA -- under "Done." */}
        <div className="hero-line-3 max-w-[360px] mt-[var(--space-6)]">
          <FadeInOnScroll delay={0.45}>
            <p
              className="text-small"
              style={{
                color: "var(--color-text-inverse)",
                opacity: 0.8,
              }}
            >
              You saved for years to own this home — and now one bad contractor
              could turn your dream flat into a money pit. Deleite Infinity
              designs, builds, and delivers interiors you love, so you never pay
              twice for the same job.
            </p>
          </FadeInOnScroll>

          <FadeInOnScroll delay={0.55}>
            <a
              href="#contact"
              className="hero-cta group inline-flex items-center uppercase mt-[var(--space-6)]"
            >
              Book Your Free Design Consultation
              <span className="inline-block ml-3 transition-transform duration-300 ease-in-out group-hover:translate-x-1">
                →
              </span>
            </a>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
}
