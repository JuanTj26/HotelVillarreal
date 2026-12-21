import { VillarrealMark } from "@/components/VillarrealMark";
import { HOTEL } from "@/data/hotel";

export function Footer() {
  return (
    <footer className="surface-dark border-t border-white/10 pt-10 pb-24 sm:pt-12 md:pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-2.5">
            <VillarrealMark className="size-6" />
            <span className="text-base font-medium text-[#f7f2ec]">
              {HOTEL.name}
            </span>
          </div>

          <p className="text-sm text-[#baa9a3]">{HOTEL.address.full}</p>

          <a
            href={HOTEL.phone.href}
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#f7f2ec] tabular-nums hover:text-[var(--hotel-champagne)]"
          >
            {HOTEL.phone.display}
          </a>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#baa9a3] sm:flex-row">
          <p>
            © {HOTEL.footer.copyrightYear} {HOTEL.name}. {HOTEL.footer.rightsText}
          </p>
          <p>{HOTEL.legalName}</p>
        </div>
      </div>
    </footer>
  );
}
