import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOTEL } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-stat-item]");
      const counters = gsap.utils.toArray<HTMLElement>("[data-stat-count]");

      gsap.from(items, {
        y: 16,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });

      counters.forEach((el) => {
        const target = Number(el.dataset.target ?? 0);
        const decimals = Number(el.dataset.decimals ?? 0);
        const proxy = { val: 0 };

        gsap.to(proxy, {
          val: target,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = proxy.val.toFixed(decimals);
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Datos destacados del hotel"
      className="surface-dark border-b border-white/10 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-6">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-y-0">
          {HOTEL.stats.map((stat, index) => (
            <div
              key={stat.id}
              data-stat-item
              className={`flex flex-col items-start ${
                index !== 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""
              }`}
            >
              <dd className="text-2xl font-semibold tracking-[-0.02em] text-[#f7f2ec] tabular-nums sm:text-3xl">
                {typeof stat.numericTarget === "number" ? (
                  <span
                    data-stat-count
                    data-target={stat.numericTarget}
                    data-decimals={stat.decimals ?? 0}
                  >
                    {stat.value}
                  </span>
                ) : (
                  stat.value
                )}
              </dd>
              <dt className="mt-1 text-sm font-normal text-[#baa9a3]">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
