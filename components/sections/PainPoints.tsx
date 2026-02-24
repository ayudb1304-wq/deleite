import Image from "next/image";
import { Wallet, Home, Clock } from "lucide-react";
import FadeInOnScroll from "@/components/FadeInOnScroll";
import type { ElementType } from "react";

const painPoints = [
  {
    icon: Wallet,
    lead: "\u20B92\u20135 Lakhs in rework.",
    body: "Cheap contractors cut corners. You discover warped cabinets, peeling paint, and misaligned tiles six months in \u2014 and pay a second team to fix what the first one broke.",
  },
  {
    icon: Home,
    lead: "A home that drains you instead of recharging you.",
    body: "You walk in after a 10-hour workday to clashing colours, cluttered layouts, and rooms that feel smaller than they are. Your own home stresses you out.",
  },
  {
    icon: Clock,
    lead: "6\u201312 months lost to delays and ghosting.",
    body: "The carpenter stops showing up. The painter needs \u2018just one more week.\u2019 Your move-in date slides from Diwali to next Diwali \u2014 and nobody answers your calls.",
  },
] as const;

export default function PainPoints() {
  return (
    <section
      id="pain-points"
      aria-labelledby="pain-points-heading"
      style={{ background: "var(--color-surface)" }}
    >
      <div className="container-grid section-spacing">
        <div className="grid-layout items-start">
          {/* Right column — images (shown first on mobile/tablet, reordered on desktop) */}
          <div className="col-span-full lg:col-start-7 lg:col-end-13 lg:row-start-1 mb-[var(--space-12)] lg:mb-0">
            <FadeInOnScroll direction="right" delay={0.3}>
              <div className="relative">
                {/* Image A — large portrait */}
                <div
                  className="relative w-full overflow-hidden"
                  style={{
                    aspectRatio: "3 / 4",
                    borderRadius: "var(--radius-xl)",
                  }}
                >
                  <Image
                    src="/images/pain-points-a.svg"
                    alt="Completed Deleite living room interior with warm lighting and modern furnishings"
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="(max-width: 1023px) 100vw, 50vw"
                  />
                </div>

                {/* Image B — small square overlay (hidden on tablet and below) */}
                <div
                  className="absolute hidden lg:block"
                  style={{
                    width: "45%",
                    top: "-20px",
                    left: "-40px",
                    zIndex: 1,
                    aspectRatio: "1 / 1",
                    borderRadius: "var(--radius-lg)",
                    boxShadow: "var(--shadow-lg)",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src="/images/pain-points-b.svg"
                    alt="Close-up detail of premium interior finish and materials"
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
              </div>
            </FadeInOnScroll>
          </div>

          {/* Left column — text content */}
          <div className="col-span-full lg:col-start-1 lg:col-end-6 lg:row-start-1">
            <FadeInOnScroll delay={0}>
              <p
                className="text-label mb-[var(--space-6)]"
                style={{ color: "var(--color-accent)" }}
              >
                THE REAL COST
              </p>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.1}>
              <h2
                id="pain-points-heading"
                className="text-h2 mb-[var(--space-12)]"
                style={{ color: "var(--color-text-primary)" }}
              >
                What Bad Interiors Actually Cost You
              </h2>
            </FadeInOnScroll>

            <div className="flex flex-col gap-[var(--space-8)]">
              {painPoints.map((card, i) => {
                const Icon: ElementType = card.icon;
                return (
                  <FadeInOnScroll key={i} delay={0.2 + i * 0.1}>
                    <div className="flex items-start">
                      <div
                        className="shrink-0 flex items-center justify-center w-12 h-12 max-md:w-10 max-md:h-10 rounded-full"
                        style={{
                          background: "var(--color-white)",
                          boxShadow: "var(--shadow-sm)",
                        }}
                      >
                        <Icon
                          size={22}
                          strokeWidth={1.75}
                          style={{ color: "var(--color-secondary)" }}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="pl-[var(--space-5)]">
                        <p
                          className="text-body-bold"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {card.lead}
                        </p>
                        <p
                          className="text-body mt-[var(--space-1)]"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {card.body}
                        </p>
                      </div>
                    </div>
                  </FadeInOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
