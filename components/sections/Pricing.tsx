import FadeInOnScroll from "@/components/FadeInOnScroll";

const tiers = [
  {
    name: "ESSENTIAL",
    price: "\u20B91.5 Lakhs",
    bestFor: "1 BHK / Studio",
    timeline: "2\u20133 weeks",
    recommended: false,
    includes: [
      "Interior painting",
      "Wallpaper selection & fixing",
      "Basic furnishing consultation",
      "Colour palette design",
    ],
  },
  {
    name: "STANDARD",
    price: "\u20B94.5 Lakhs",
    bestFor: "2\u20133 BHK",
    timeline: "45\u201360 days",
    recommended: true,
    includes: [
      "Full interior design",
      "Modular kitchen",
      "Wardrobes",
      "Painting",
      "Wallpaper",
      "Lighting plan",
      "Furniture layout",
    ],
  },
  {
    name: "PREMIUM",
    price: "\u20B912 Lakhs",
    bestFor: "Villas / Commercial",
    timeline: "75\u2013100 days",
    recommended: false,
    includes: [
      "End-to-end design + project management",
      "Premium materials",
      "Custom furniture",
      "False ceiling",
      "Electrical & plumbing coordination",
    ],
  },
] as const;

const CARD_STAGGER = 0.15;

export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      style={{ background: "var(--color-surface)" }}
    >
      <div className="container-grid section-spacing">
        {/* Centered header */}
        <FadeInOnScroll>
          <div className="text-center">
            <p
              className="text-label mb-[var(--space-3)]"
              style={{ color: "var(--color-accent)" }}
            >
              PRICING
            </p>
            <h2
              id="pricing-heading"
              className="text-h2 mb-[var(--space-4)]"
              style={{ color: "var(--color-text-primary)" }}
            >
              Pick the Package That Fits Your Home
            </h2>
            <p
              className="text-body mb-[var(--space-16)]"
              style={{ color: "var(--color-text-secondary)" }}
            >
              All packages include a free initial design consultation and a
              1-year service warranty.
            </p>
          </div>
        </FadeInOnScroll>

        {/* 3-column card grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 mx-auto"
          style={{ maxWidth: 1080, gap: "var(--space-6)" }}
        >
          {tiers.map((tier, i) => (
            <FadeInOnScroll key={tier.name} delay={i * CARD_STAGGER}>
              <article
                className={`pricing-card ${tier.recommended ? "max-md:order-first" : ""}`}
                style={{
                  background: "var(--color-white)",
                  borderRadius: "var(--radius-xl)",
                  padding: "var(--space-10) var(--space-8)",
                  boxShadow: "var(--shadow-md)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid var(--color-glass-border)",
                }}
              >
                {tier.recommended && (
                  <span className="pricing-badge">MOST POPULAR</span>
                )}

                {/* Tier name */}
                <span
                  className="block mb-[var(--space-3)]"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "var(--color-accent)",
                  }}
                >
                  {tier.name}
                </span>

                {/* Price qualifier + price */}
                <p
                  className="text-small"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  starting at
                </p>
                <p
                  className="text-price mb-[var(--space-2)]"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {tier.price}
                </p>

                {/* Best for */}
                <p
                  className="text-small mb-[var(--space-8)]"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {tier.bestFor}
                </p>

                {/* Divider */}
                <hr
                  className="mb-[var(--space-8)]"
                  style={{
                    border: "none",
                    borderTop: "1px solid var(--color-accent)",
                    opacity: 0.2,
                    marginLeft: "calc(-1 * var(--space-8))",
                    marginRight: "calc(-1 * var(--space-8))",
                  }}
                />

                {/* Timeline */}
                <div className="mb-[var(--space-6)]">
                  <span
                    className="text-small block"
                    style={{
                      fontWeight: 500,
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    Timeline
                  </span>
                  <span
                    className="text-body"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {tier.timeline}
                  </span>
                </div>

                {/* Includes list */}
                <ul
                  className="mb-[var(--space-10)]"
                  style={{ listStyle: "none", padding: 0 }}
                >
                  {tier.includes.map((item) => (
                    <li
                      key={item}
                      className="text-small flex items-start"
                      style={{
                        color: "var(--color-text-secondary)",
                        lineHeight: 2.0,
                      }}
                    >
                      <span
                        className="shrink-0 mt-[9px] mr-[10px] inline-block rounded-full"
                        style={{
                          width: 6,
                          height: 6,
                          background: "var(--color-accent)",
                        }}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* CTA button */}
                <button
                  className={`pricing-btn ${tier.recommended ? "pricing-btn--filled" : "pricing-btn--outlined"}`}
                >
                  Get Started
                </button>
              </article>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
