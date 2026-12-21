import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HOTEL } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

export function Faq() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-faq-title]", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("[data-faq-item]", {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="preguntas"
      ref={sectionRef}
      className="surface-warm scroll-mt-16 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-6">
        <h2
          data-faq-title
          className="text-3xl font-semibold tracking-[-0.025em] text-[#1d1215] sm:text-4xl"
        >
          {HOTEL.faq.titleLine1} {HOTEL.faq.titleLine2Accent}
        </h2>

        <div className="mt-8">
          <Accordion className="border-t border-[#1d1215]/12">
            {HOTEL.faq.items.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                data-faq-item
                className="border-b border-[#1d1215]/12"
              >
                <AccordionTrigger className="min-h-[56px] items-center rounded-none py-4 text-base font-medium text-[#1d1215] hover:no-underline">
                  <span>{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[#665558]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
