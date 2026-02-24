import { Mail, MapPin, Clock } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import FadeInOnScroll from "@/components/FadeInOnScroll";

const contactItems = [
  {
    icon: FaWhatsapp,
    text: "+91-8310313234",
    href: "https://wa.me/918310313234",
  },
  {
    icon: Mail,
    text: "crm@deleiteinfinity.com",
    href: "mailto:crm@deleiteinfinity.com",
  },
  {
    icon: MapPin,
    text: "Kolte Patil Mirabilis, Horamavu Agara Road, Bengaluru",
  },
  {
    icon: Clock,
    text: "Mon\u2013Sat, 9 AM \u2013 6 PM",
  },
] as const;

const socialLinks = [
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaWhatsapp, href: "https://wa.me/918310313234", label: "WhatsApp" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
] as const;

export default function FooterCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{
        background: "linear-gradient(160deg, var(--color-primary), #065365)",
        paddingTop: "var(--space-32)",
        paddingBottom: "var(--space-16)",
      }}
    >
      <div className="container-grid">
        {/* CTA block */}
        <FadeInOnScroll>
          <div className="text-center mx-auto" style={{ maxWidth: 640 }}>
            <h2
              id="contact-heading"
              className="text-h2 mb-[var(--space-6)]"
              style={{ color: "var(--color-text-inverse)" }}
            >
              Your home deserves better than &lsquo;good enough.&rsquo;
            </h2>
            <p
              className="text-body mb-[var(--space-10)]"
              style={{ color: "var(--color-text-inverse)", opacity: 0.85 }}
            >
              Book a free 30-minute design consultation. Tell us about your
              space, your timeline, and your budget &mdash; and we will show you
              exactly what is possible.
            </p>
            <a
              href="https://wa.me/918310313234"
              className="footer-cta-btn group"
            >
              Book Your Free Consultation
              <span className="inline-block ml-2 transition-transform duration-300 ease-in-out group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
          </div>
        </FadeInOnScroll>

        {/* Contact strip */}
        <div
          className="flex flex-col md:flex-row flex-wrap justify-center items-center mt-[var(--space-16)]"
          style={{ gap: "var(--space-6) var(--space-10)" }}
        >
          {contactItems.map((item) => {
            const Icon = item.icon;
            const Tag = "href" in item && item.href ? "a" : "span";
            const linkProps =
              "href" in item && item.href
                ? {
                    href: item.href,
                    target: item.href.startsWith("http")
                      ? ("_blank" as const)
                      : undefined,
                    rel: item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined,
                  }
                : {};

            return (
              <Tag
                key={item.text}
                className="contact-item inline-flex items-center gap-2"
                style={{ color: "var(--color-text-inverse)" }}
                {...linkProps}
              >
                <Icon
                  size={18}
                  style={{ color: "var(--color-accent)", flexShrink: 0 }}
                  aria-hidden="true"
                />
                <span className="text-small">{item.text}</span>
              </Tag>
            );
          })}
        </div>

        {/* Divider */}
        <hr
          className="mt-[var(--space-12)]"
          style={{
            border: "none",
            borderTop: "1px solid rgba(122, 178, 178, 0.2)",
          }}
        />

        {/* Footer bar */}
        <footer className="flex flex-col md:flex-row md:justify-between items-center pt-[var(--space-6)] gap-[var(--space-4)]">
          <p
            className="text-small"
            style={{ color: "var(--color-text-inverse)", opacity: 0.5 }}
          >
            &copy; 2026 Deleite Infinity. Bengaluru.
          </p>
          <div className="flex items-center gap-[var(--space-5)]">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="social-icon"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </footer>
      </div>
    </section>
  );
}
