"use client";

import { useRef, useState, useEffect, type ElementType, type ReactNode, type CSSProperties } from "react";

interface FadeInOnScrollProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "right" | "left";
  once?: boolean;
  className?: string;
  as?: ElementType;
}

const EASING = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
const DURATION = "0.6s";

const initialTransform: Record<string, string> = {
  up: "translateY(24px)",
  right: "translateX(40px)",
  left: "translateX(-40px)",
};

export default function FadeInOnScroll({
  children,
  delay = 0,
  direction = "up",
  once = true,
  className,
  as: Tag = "div",
}: FadeInOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const style: CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translate(0)" : initialTransform[direction],
    transition: `opacity ${DURATION} ${EASING} ${delay}s, transform ${DURATION} ${EASING} ${delay}s`,
    willChange: "opacity, transform",
  };

  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
