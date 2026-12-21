import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { HOTEL } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

export function Location() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const embedUrl = `https://www.google.com/maps?q=${HOTEL.coordinates.lat},${HOTEL.coordinates.lng}&z=16&output=embed`;

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      tl.from("[data-loc-copy]", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
      }).from(
        "[data-loc-map]",
        { scale: 0.97, opacity: 0, duration: 0.85, ease: "expo.out" },
        0.1
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL.address.full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="ubicacion"
      ref={sectionRef}
      className="surface-ivory scroll-mt-16 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              data-loc-copy
              className="text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-[#1d1215] sm:text-4xl"
            >
              {HOTEL.location.titleLine1} {HOTEL.location.titleLine2Accent}
            </h2>

            <div
              data-loc-copy
              className="mt-6 space-y-4 border-t border-[#1d1215]/12 pt-6 text-sm leading-relaxed text-[#665558]"
            >
              <div>
                <p className="text-base font-medium text-[#1d1215]">
                  {HOTEL.address.full}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[#1d1215]">
                <a
                  href={HOTEL.phone.href}
                  className="inline-flex min-h-[44px] items-center font-medium tabular-nums underline-offset-4 hover:underline"
                >
                  {HOTEL.phone.display}
                </a>
                <span className="text-[#665558]">·</span>
                <span>{HOTEL.location.hoursNote}</span>
              </div>

              <p>{HOTEL.location.proximityNote}</p>
            </div>

            <div data-loc-copy className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={HOTEL.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#582732] px-7 text-sm font-medium text-[#fcf9f5] transition-colors hover:bg-[#471e27]"
              >
                <span>{HOTEL.location.mapsCta}</span>
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-b border-[#1d1215]/25 pb-0.5 text-sm font-medium text-[#1d1215] transition-colors hover:border-[#582732] hover:text-[#582732]"
              >
                {copied ? (
                  <Check strokeWidth={1.5} className="size-4 text-[#582732]" aria-hidden="true" />
                ) : (
                  <Copy strokeWidth={1.5} className="size-4" aria-hidden="true" />
                )}
                <span>{copied ? "Copiada" : HOTEL.location.copyCta}</span>
              </button>
            </div>
          </div>

          <div data-loc-map className="lg:col-span-7 will-change-transform">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#1d1215]/10 bg-[#efe8df]">
              <iframe
                title={`Mapa de ${HOTEL.name} en Google Maps`}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
