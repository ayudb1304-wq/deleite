import Image from "next/image";
import { Headset, Layers, MapPin, Paintbrush } from "lucide-react";
import FadeInOnScroll from "@/components/FadeInOnScroll";

const cards = [
  {
    num: "01",
    icon: Headset,
    title: "SINGLE POINT OF CONTACT",
    body: "No chasing five different vendors. One project manager owns your timeline, your budget, and your sanity. You call one number. You get answers the same day.",
  },
  {
    num: "02",
    icon: Layers,
    title: "TRUSTED MATERIALS",
    body: "We use premium Korian wallpapers \u2014 not the stuff that bubbles and peels in Bengaluru humidity. Every paint brand, every fixture, every hinge gets picked for durability first, looks second.",
  },
  {
    num: "03",
    icon: MapPin,
    title: "REMOTE EXECUTION",
    body: "Half our clients manage projects remotely. We send photo updates, video walkthroughs, and progress reports on schedule. Your flat gets built whether you are in Bengaluru or Bahrain.",
  },
  {
    num: "04",
    icon: Paintbrush,
    title: "DESIGNED FOR YOU",
    body: "We do not do cookie-cutter \u2018modern grey\u2019 for every flat. We sit with you (or hop on a video call), understand how you live, and design around that.",
  },
] as const;

const CARD_STAGGER = 0.12;

export default function SolutionGrid() {
  return (
    <section
      id="solution"
      aria-labelledby="solution-heading"
      style={{
        background: "var(--color-primary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Faded background texture */}
      <div
        className="absolute inset-0"
        style={{ opacity: 0.06, mixBlendMode: "luminosity" as const }}
        aria-hidden="true"
      >
        <Image
          src="/images/solution-bg.svg"
          alt=""
          fill
          loading="lazy"
          className="object-cover"
        />
      </div>

      <div className="container-grid section-spacing relative z-[1]">
        <div className="grid-layout items-start">
          {/* Left zone — text */}
          <div className="col-span-full lg:col-start-1 lg:col-end-5 mb-[var(--space-12)] lg:mb-0">
            <FadeInOnScroll delay={0}>
              <p
                className="text-label mb-[var(--space-6)]"
                style={{ color: "var(--color-accent)" }}
              >
                WHAT WE DO
              </p>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.1}>
              <h2
                id="solution-heading"
                className="text-h2 mb-[var(--space-8)]"
                style={{ color: "var(--color-text-inverse)" }}
              >
                One Team. One Timeline. Zero Surprises.
              </h2>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.2}>
              <p
                className="text-body mb-[var(--space-10)]"
                style={{
                  color: "var(--color-text-inverse)",
                  opacity: 0.8,
                  maxWidth: 320,
                }}
              >
                Here is what changes when you hand your home to Deleite
                Infinity.
              </p>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.3}>
              <a
                href="#services"
                className="solution-cta group inline-flex items-center uppercase"
              >
                Explore Our Process
                <span className="inline-block ml-3 transition-transform duration-300 ease-in-out group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>
            </FadeInOnScroll>
          </div>

          {/* Right zone — 2x2 bento grid */}
          <div className="col-span-full lg:col-start-6 lg:col-end-13">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-6)]">
              {cards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <FadeInOnScroll key={card.num} delay={i * CARD_STAGGER}>
                    <div
                      className="solution-card"
                      style={{
                        background: "var(--color-white)",
                        borderRadius: "var(--radius-lg)",
                        padding: "var(--space-8)",
                      }}
                    >
                      <span
                        className="text-small block mb-[var(--space-4)]"
                        style={{ color: "var(--color-accent)" }}
                      >
                        {card.num}
                      </span>

                      <div
                        className="solution-icon flex items-center justify-center mb-[var(--space-5)]"
                        style={{ width: 80, height: 80 }}
                      >
                        <Icon
                          size={40}
                          strokeWidth={1.5}
                          style={{ color: "var(--color-secondary)" }}
                          aria-hidden="true"
                        />
                      </div>

                      <p
                        className="mb-[var(--space-3)]"
                        style={{
                          fontFamily: "var(--font-body)",
                          fontWeight: 500,
                          fontSize: 16,
                          textTransform: "uppercase" as const,
                          letterSpacing: "0.06em",
                          color: "var(--color-text-primary)",
                        }}
                      >
                        {card.title}
                      </p>

                      <p
                        className="text-small"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {card.body}
                      </p>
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
