import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone } from "lucide-react";
import { HOTEL } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

export function FinalCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-cta-item]", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="surface-dark py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2
          data-cta-item
          className="text-3xl font-semibold tracking-[-0.025em] text-[#f7f2ec] sm:text-5xl"
        >
          {HOTEL.finalCta.titleLine1} {HOTEL.finalCta.titleLine2Accent}
        </h2>

        <div data-cta-item className="mt-6">
          <a
            href={HOTEL.phone.href}
            className="inline-flex min-h-[48px] items-center text-2xl font-semibold tracking-[-0.02em] text-[var(--hotel-champagne)] tabular-nums transition-opacity hover:opacity-80 sm:text-4xl"
          >
            {HOTEL.phone.display}
          </a>
        </div>

        <div data-cta-item className="mt-8 flex justify-center">
          <a
            href={HOTEL.phone.href}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#f7f2ec] px-8 text-sm font-medium text-[#11090c] transition-colors hover:bg-[var(--hotel-champagne)]"
          >
            <Phone strokeWidth={1.5} className="size-4" aria-hidden="true" />
            <span>{HOTEL.finalCta.buttonLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
