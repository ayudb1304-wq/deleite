"use client";

import { CircularTestimonials } from "@/components/ui/circular-testimonials";
import FadeInOnScroll from "@/components/FadeInOnScroll";

const testimonials = [
  {
    quote:
      "We bought our first flat and had no idea where to start with interiors. Deleite took our rough Pinterest board and turned it into a full design plan in one week. The modular kitchen fits everything we need. The wardrobe uses every inch of space. Friends walk in and ask who did it. Total project time: 45 days. We moved in on the date they promised.",
    name: "Arjun & Meera S.",
    designation: "First-time homeowners, Yelahanka",
    src: "/images/testimonial-arjun-meera.svg",
  },
  {
    quote:
      "I was nervous hiring an interior team I could not supervise in person. Deleite sent me daily photo updates and a weekly video walkthrough on WhatsApp. When I flew in for the final reveal, the painting, wallpaper, and furniture matched the 3D render almost exactly. They handled every vendor, every delivery, every problem \u2014 and I never had to take a single day off work for it.",
    name: "Faizan K.",
    designation: "NRI homeowner, managed project remotely from Dubai",
    src: "/images/testimonial-faizan.svg",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      style={{ background: "var(--color-white)" }}
    >
      <div className="container-grid section-spacing">
        <FadeInOnScroll>
          <div className="text-center">
            <p
              className="text-label mb-[var(--space-3)]"
              style={{ color: "var(--color-accent)" }}
            >
              TESTIMONIALS
            </p>
            <h2
              id="testimonials-heading"
              className="text-h2 mb-[var(--space-16)]"
              style={{ color: "var(--color-text-primary)" }}
            >
              Real Projects. Real Families.
            </h2>
          </div>

          <div className="flex justify-center">
            <CircularTestimonials
              autoplay={true}
              testimonials={testimonials}
              colors={{
                name: "#0A2A33",
                designation: "#3D6B7A",
                testimony: "#3D6B7A",
                arrowBackground: "#09637E",
                arrowForeground: "#EBF4F6",
                arrowHoverBackground: "#088395",
              }}
              fontSizes={{
                name: "1.5rem",
                designation: "0.925rem",
                quote: "1.125rem",
              }}
            />
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
