import { cn } from "cn";

interface VillarrealMarkProps {
  className?: string;
}

/**
 * Logo oficial circular de Hotel Villarreal.
 */
export function VillarrealMark({ className }: VillarrealMarkProps) {
  return (
    <span
      className={cn(
        "relative inline-flex size-7 shrink-0 overflow-hidden rounded-full ring-1 ring-[#e2b46b]/40",
        className
      )}
    >
      <img
        src="/images/logo-villarreal.jpg"
        alt="Logo de Hotel Villarreal"
        width={40}
        height={40}
        className="h-full w-full scale-[1.28] object-cover"
      />
    </span>
  );
}
