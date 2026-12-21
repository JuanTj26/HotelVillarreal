import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { VillarrealMark } from "@/components/VillarrealMark";
import { HOTEL } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!progressRef.current) return;

    const tween = gsap.fromTo(
      progressRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <header className="surface-dark sticky top-0 z-40 border-b border-white/10 bg-[#11090c]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#inicio"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-medium tracking-[-0.01em] text-[#f7f2ec]"
        >
          <VillarrealMark className="size-6" />
          <span>{HOTEL.name}</span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {HOTEL.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-sm font-normal text-[#baa9a3] transition-colors hover:text-[#f7f2ec]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={HOTEL.phone.href}
            className="hidden text-sm font-normal text-[#d5c8c2] tabular-nums transition-colors hover:text-[#f7f2ec] lg:inline-flex"
          >
            {HOTEL.phone.display}
          </a>
          <Button
            variant="default"
            size="pill-nav"
            nativeButton={false}
            render={<a href={HOTEL.phone.href} />}
          >
            <Phone strokeWidth={1.5} className="size-4" aria-hidden="true" />
            <span>Llamar</span>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  aria-label="Abrir menú de navegación"
                  className="size-10 rounded-full border-white/20 text-[#f7f2ec] hover:bg-white/10"
                />
              }
            >
              <Menu strokeWidth={1.5} className="size-5" aria-hidden="true" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="surface-dark w-[82vw] max-w-sm border-l border-white/10 bg-[#11090c] p-6 text-[#f7f2ec]"
            >
              <SheetHeader className="px-0 pt-2 pb-4 text-left">
                <div className="flex items-center gap-2.5">
                  <VillarrealMark className="size-6" />
                  <SheetTitle className="text-lg font-medium text-[#f7f2ec]">
                    {HOTEL.name}
                  </SheetTitle>
                </div>
                <SheetDescription className="text-xs text-[#baa9a3]">
                  {HOTEL.cityLabel} · Recepción 24 h
                </SheetDescription>
              </SheetHeader>

              <Separator className="bg-white/10" />

              <nav
                aria-label="Navegación móvil"
                className="flex flex-col gap-1 py-4"
              >
                {HOTEL.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-[48px] items-center rounded-lg px-2 text-base font-normal text-[#f7f2ec] transition-colors hover:bg-white/5"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <Separator className="bg-white/10" />

              <div className="mt-auto flex flex-col gap-4 pt-4">
                <p className="text-xs leading-relaxed text-[#baa9a3]">
                  {HOTEL.address.full}
                </p>
                <Button
                  variant="default"
                  size="pill"
                  nativeButton={false}
                  render={
                    <a href={HOTEL.phone.href} onClick={() => setOpen(false)} />
                  }
                  className="w-full"
                >
                  <Phone strokeWidth={1.5} className="size-4" aria-hidden="true" />
                  <span>{HOTEL.hero.primaryCta}</span>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none h-px w-full origin-left scale-x-0 bg-[var(--hotel-champagne)]/80 will-change-transform"
      />
    </header>
  );
}
