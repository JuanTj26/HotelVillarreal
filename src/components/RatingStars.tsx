import { Star } from "lucide-react";
import { cn } from "cn";

interface RatingStarsProps {
  rating: number;
  max?: number;
  surface?: "dark" | "light";
  size?: "sm" | "md";
  className?: string;
}

/**
 * Fila de estrellas para mostrar la calificación promedio en Google.
 */
export function RatingStars({
  rating,
  max = 5,
  surface = "dark",
  size = "sm",
  className,
}: RatingStarsProps) {
  const starSize = size === "md" ? "size-5" : "size-4";
  const filledColor =
    surface === "dark"
      ? "text-[var(--hotel-champagne)] fill-[var(--hotel-champagne)]"
      : "text-[var(--hotel-champagne-aa)] fill-[var(--hotel-champagne-aa)]";
  const emptyColor =
    surface === "dark"
      ? "text-[var(--hotel-champagne)]/35"
      : "text-[var(--hotel-champagne-aa)]/30";

  const fullCount = Math.floor(rating);

  return (
    <div
      role="img"
      aria-label={`Calificación de ${rating} de ${max} estrellas`}
      className={cn("inline-flex items-center gap-1", className)}
    >
      {Array.from({ length: max }).map((_, index) => {
        const isFilled = index < fullCount;
        return (
          <Star
            key={index}
            strokeWidth={1.25}
            aria-hidden="true"
            className={cn(starSize, isFilled ? filledColor : emptyColor)}
          />
        );
      })}
    </div>
  );
}
