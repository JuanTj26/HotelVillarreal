import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Car,
  Clock,
  CreditCard,
  Phone,
  Snowflake,
  Tv,
  Wifi,
} from "lucide-react";
import { HOTEL, type StayHighlightIcon } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHT_ICONS: Record<StayHighlightIcon, typeof Tv> = {
  snowflake: Snowflake,
  tv: Tv,
  "credit-card": CreditCard,
  wifi: Wifi,
  car: Car,
  clock: Clock,
};

export function Stays() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-stays-head]", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      const rows = gsap.utils.toArray<HTMLElement>("[data-stay-row]");
      rows.forEach((row) => {
        const mask = row.querySelector("[data-stay-mask]");
        const img = row.querySelector("[data-stay-img]");
        const copy = row.querySelectorAll("[data-stay-copy]");
        const rule = row.querySelector("[data-stay-rule]");

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: row,
            start: "top 84%",
            once: true,
          },
        });

        if (rule) {
          tl.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.7, ease: "expo.inOut" },
            0
          );
        }

        if (mask) {
          tl.fromTo(
            mask,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "expo.inOut" },
            0.06
          );
        }

        if (img) {
          tl.fromTo(
            img,
            { scale: 1.08 },
            { scale: 1, duration: 1.15, ease: "expo.out" },
            0.06
          );
        }

        if (copy.length > 0) {
          tl.from(
            copy,
            { y: 18, opacity: 0, duration: 0.65, stagger: 0.07 },
            0.22
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="estancias"
      ref={sectionRef}
      className="surface-ivory scroll-mt-16 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 pb-10 md:flex-row md:items-end">
          <h2
            data-stays-head
            className="text-3xl font-semibold tracking-[-0.025em] text-[#1d1215] sm:text-4xl"
          >
            {HOTEL.stays.titleLine1} {HOTEL.stays.titleLine2Accent}
          </h2>

          <p data-stays-head className="max-w-xs text-sm text-[#665558]">
            {HOTEL.stays.disclaimer}
          </p>
        </div>

        <div className="flex flex-col">
          {HOTEL.stays.options.map((option, index) => {
            const isFeatured = Boolean(option.featured);
            const imageOnRight = index === 1;

            return (
              <article key={option.id} data-stay-row className="group/photo">
                <div
                  data-stay-rule
                  className={`h-px w-full will-change-transform ${
                    isFeatured ? "bg-[#582732]/45" : "bg-[#1d1215]/12"
                  }`}
                />

                <div className="grid grid-cols-1 items-center gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
                  {/* Fotografía protagonista (7 de 12 columnas) */}
                  <a
                    href={HOTEL.phone.href}
                    data-stay-mask
                    aria-label={`Consultar estancia de ${option.duration} — ${option.price}`}
                    className={`relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#e8dfd4] lg:col-span-7 ${
                      imageOnRight ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <img
                      data-stay-img
                      src={option.image.src}
                      alt={option.image.alt}
                      loading="lazy"
                      className="photo-frame-img h-full w-full object-cover will-change-transform"
                    />
                  </a>

                  {/* Detalle claro y sin ruido (5 de 12 columnas) */}
                  <div
                    className={`flex flex-col justify-center lg:col-span-5 ${
                      imageOnRight ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div
                      data-stay-copy
                      className="flex items-baseline justify-between gap-4"
                    >
                      <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#1d1215] sm:text-3xl">
                        {option.duration}
                      </h3>
                      <span
                        className={`shrink-0 text-2xl font-semibold tracking-[-0.02em] tabular-nums sm:text-3xl ${
                          isFeatured || option.priceIsItalicAccent
                            ? "text-[#582732]"
                            : "text-[#1d1215]"
                        }`}
                      >
                        {option.price}
                      </span>
                    </div>

                    <p
                      data-stay-copy
                      className="mt-4 max-w-md text-base leading-relaxed text-[#4a3c3f]"
                    >
                      {option.description}
                    </p>

                    <ul
                      data-stay-copy
                      className="mt-6 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2"
                    >
                      {option.highlights.map((item, itemIdx) => {
                        const Icon = HIGHLIGHT_ICONS[item.icon];
                        const isLastOdd =
                          itemIdx === option.highlights.length - 1 &&
                          option.highlights.length % 2 === 1;
                        return (
                          <li
                            key={item.label}
                            className={`flex items-center gap-2.5 text-sm text-[#4a3c3f] ${
                              isLastOdd ? "sm:col-span-2" : ""
                            }`}
                          >
                            <Icon
                              strokeWidth={1.5}
                              className="size-4 shrink-0 text-[#582732]"
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                          </li>
                        );
                      })}
                    </ul>

                    <div data-stay-copy className="mt-7">
                      {isFeatured ? (
                        <a
                          href={HOTEL.phone.href}
                          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#582732] px-7 text-sm font-medium text-[#fcf9f5] transition-colors duration-200 hover:bg-[#471e27]"
                        >
                          <Phone
                            strokeWidth={1.5}
                            className="size-4"
                            aria-hidden="true"
                          />
                          <span>Consultar disponibilidad</span>
                        </a>
                      ) : (
                        <a
                          href={HOTEL.phone.href}
                          className="group inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#1d1215]/25 pb-0.5 text-sm font-medium text-[#1d1215] transition-colors duration-200 hover:border-[#582732] hover:text-[#582732]"
                        >
                          <span>Consultar disponibilidad</span>
                          <ArrowUpRight
                            strokeWidth={1.5}
                            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
