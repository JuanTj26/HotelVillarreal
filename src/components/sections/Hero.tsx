import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Moon, Phone, Sun } from "lucide-react";
import { HOTEL } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const nightLayerRef = useRef<HTMLImageElement>(null);
  const [mode, setMode] = useState<"day" | "night">("day");

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // 1. Entrada inicial suave con GSAP
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        "[data-hero='bg-wrap']",
        { scale: 1.04 },
        { scale: 1, duration: 1.3, ease: "power3.out" },
        0
      )
        .fromTo(
          "[data-hero='word']",
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.1 },
          0.1
        )
        .fromTo(
          "[data-hero='rule']",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.85, ease: "expo.inOut" },
          0.32
        )
        .fromTo(
          "[data-hero='item']",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.07 },
          0.42
        );

      // 2. Movimiento sutil continuo en la flecha de bajar
      gsap.to("[data-hero='chevron']", {
        y: 5,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 3. Parallax suave con ScrollTrigger al hacer scroll
      gsap.to("[data-hero='bg-wrap']", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero='content']", {
        y: -44,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  // Crossfade suave con GSAP entre la fachada de día y de noche
  useEffect(() => {
    if (!nightLayerRef.current) return;
    gsap.to(nightLayerRef.current, {
      opacity: mode === "night" ? 1 : 0,
      duration: 0.85,
      ease: "power2.inOut",
    });
  }, [mode]);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="surface-dark relative flex min-h-[calc(100svh-64px)] flex-col justify-end overflow-hidden bg-[#11090c]"
    >
      {/* Ambas fotos en el mismo contenedor sin zoom excesivo */}
      <div
        data-hero="bg-wrap"
        className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
      >
        <img
          src={HOTEL.images.facadeDay.src}
          alt={HOTEL.images.facadeDay.alt}
          fetchPriority="high"
          onLoad={() => ScrollTrigger.refresh()}
          className="absolute inset-0 h-full w-full object-cover object-[50%_42%] brightness-[0.88] contrast-[1.04]"
        />
        <img
          ref={nightLayerRef}
          src={HOTEL.images.facadeNight.src}
          alt={HOTEL.images.facadeNight.alt}
          onLoad={() => ScrollTrigger.refresh()}
          className="absolute inset-0 h-full w-full object-cover object-[50%_42%] opacity-0 brightness-[0.92] contrast-[1.05] will-change-opacity"
        />
      </div>

      {/* Degradado oscuro solo en la parte inferior para lectura clara */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#11090c] via-[#11090c]/28 to-transparent"
      />

      {/* Selector discreto Día / Noche */}
      <div
        data-hero="item"
        className="absolute top-6 right-6 z-20 inline-flex items-center rounded-full border border-white/20 bg-[#11090c]/70 p-1 backdrop-blur-md"
        role="group"
        aria-label="Cambiar vista de la fachada entre día y noche"
      >
        <button
          type="button"
          onClick={() => setMode("day")}
          aria-pressed={mode === "day"}
          className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors duration-200 ${mode === "day"
            ? "bg-[#f7f2ec] text-[#11090c]"
            : "text-[#e2d7d2] hover:text-[#f7f2ec]"
            }`}
        >
          <Sun strokeWidth={1.5} className="size-3.5" aria-hidden="true" />
          <span>Día</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("night")}
          aria-pressed={mode === "night"}
          className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors duration-200 ${mode === "night"
            ? "bg-[#e2b46b] text-[#11090c]"
            : "text-[#e2d7d2] hover:text-[#f7f2ec]"
            }`}
        >
          <Moon strokeWidth={1.5} className="size-3.5" aria-hidden="true" />
          <span>Noche</span>
        </button>
      </div>

      <div
        data-hero="content"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 sm:pb-16 will-change-transform"
      >
        <h1 className="flex flex-wrap gap-x-[0.26em] text-[clamp(2.75rem,7.5vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#f7f2ec]">
          <span className="inline-block overflow-hidden pb-1">
            <span data-hero="word" className="inline-block will-change-transform">
              Hotel
            </span>
          </span>
          <span className="inline-block overflow-hidden pb-1">
            <span data-hero="word" className="inline-block will-change-transform">
              Villarreal
            </span>
          </span>
        </h1>

        <div
          data-hero="rule"
          className="mt-8 h-px w-full bg-white/15 will-change-transform"
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6">
            <a
              data-hero="item"
              href={HOTEL.phone.href}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#f7f2ec] px-7 text-sm font-medium text-[#11090c] transition-colors duration-200 hover:bg-[var(--hotel-champagne)]"
            >
              <Phone strokeWidth={1.5} className="size-4" aria-hidden="true" />
              <span>Llamar</span>
            </a>

            <a
              data-hero="item"
              href={HOTEL.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 border-b border-white/35 pb-0.5 text-sm font-medium text-[#f7f2ec] transition-colors duration-200 hover:border-[var(--hotel-champagne)] hover:text-[var(--hotel-champagne)]"
            >
              <span>Cómo llegar</span>
              <ArrowUpRight
                strokeWidth={1.5}
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div data-hero="item" className="flex items-center gap-5">
            <p className="text-sm font-normal text-[#d5c8c2]">
              Nezahualcóyotl · Recepción 24 horas
            </p>
            <a
              href="#estancias"
              aria-label="Deslizar a estancias"
              className="hidden min-h-[36px] items-center text-[var(--hotel-champagne)] transition-opacity hover:opacity-80 sm:inline-flex"
            >
              <ArrowDown
                data-hero="chevron"
                strokeWidth={1.5}
                className="size-4 will-change-transform"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
