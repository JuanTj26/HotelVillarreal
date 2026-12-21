import { Phone } from "lucide-react";
import { HOTEL } from "@/data/hotel";

/**
 * Botón flotante de llamada rápida visible únicamente en móvil.
 */
export function MobileCallFab() {
  return (
    <a
      href={HOTEL.phone.href}
      aria-label={`Llamar a ${HOTEL.name}: ${HOTEL.phone.display}`}
      className="fixed right-5 bottom-5 z-40 inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-[#e2b46b]/45 bg-[#582732] px-5 text-sm font-medium text-[#fcf9f5] shadow-[0_10px_28px_rgba(17,9,12,0.45)] transition-colors duration-200 hover:bg-[#471e27] active:scale-[0.98] md:hidden"
    >
      <Phone strokeWidth={1.5} className="size-4 text-[var(--hotel-champagne)]" aria-hidden="true" />
      <span>Llamar</span>
    </a>
  );
}
