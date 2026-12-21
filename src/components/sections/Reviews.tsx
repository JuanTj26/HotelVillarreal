import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RatingStars } from "@/components/RatingStars";
import { HOTEL } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

export function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      const scoreEl = sectionRef.current?.querySelector<HTMLElement>(
        "[data-review-score]"
      );
      if (scoreEl) {
        const proxy = { val: 0 };
        tl.to(
          proxy,
          {
            val: HOTEL.rating.numericScore,
            duration: 1,
            onUpdate: () => {
              scoreEl.textContent = proxy.val.toFixed(1);
            },
          },
          0
        );
      }

      tl.from(
        "[data-review-head] svg",
        { scale: 0.6, opacity: 0, duration: 0.45, stagger: 0.06 },
        0.15
      )
        .from(
          "[data-review-meta]",
          { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 },
          0.2
        )
        .from(
          "[data-review-card]",
          { y: 20, opacity: 0, duration: 0.65, stagger: 0.09 },
          0.32
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="opiniones"
      ref={sectionRef}
      className="surface-warm scroll-mt-16 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          data-review-head
          className="flex flex-col justify-between gap-6 border-b border-[#1d1215]/12 pb-8 md:flex-row md:items-end"
        >
          <div className="flex items-center gap-5">
            <span
              data-review-score
              className="text-5xl leading-none font-semibold tracking-[-0.03em] text-[#582732] tabular-nums sm:text-6xl"
            >
              {HOTEL.rating.score}
            </span>
            <div className="flex flex-col gap-1.5">
              <RatingStars
                rating={HOTEL.rating.numericScore}
                max={HOTEL.rating.maxScore}
                surface="light"
                size="md"
              />
              <p data-review-meta className="text-sm text-[#665558]">
                {HOTEL.reviews.summaryLine}
              </p>
            </div>
          </div>

          <p data-review-meta className="max-w-xs text-sm text-[#665558]">
            {HOTEL.reviews.sourceNote}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {HOTEL.reviews.highlights.map((item) => (
            <article key={item.id} data-review-card className="flex flex-col">
              <h3 className="text-lg font-medium text-[#1d1215]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#665558]">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
