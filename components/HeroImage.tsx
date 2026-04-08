"use client";
import { format } from "date-fns";
import type { MonthTheme } from "@/types";

interface HeroImageProps {
  viewDate: Date;
  theme: MonthTheme;
}

/**
 * Left panel: full-bleed hero photo with month/year overlay.
 * The gradient overlay and typography shift based on the month theme.
 */
export function HeroImage({ viewDate, theme }: HeroImageProps) {
  const month = format(viewDate, "MMMM");
  const year = format(viewDate, "yyyy");

  return (
    <div className="relative w-full h-56 md:h-full md:min-h-[520px] overflow-hidden">
      {/* Background photo */}
      <img
        src={theme.imageUrl}
        alt={`${month} ${year} — ${theme.label}`}
        className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
        loading="eager"
      />

      {/* Gradient overlay: top dark for spiral visibility, bottom dark for text */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

      {/* Spiral ring decorations at top */}
      <div className="absolute top-0 left-0 right-0 flex justify-center gap-3 pt-2 px-4">
        {Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            className="w-4 h-5 rounded-full border-2 border-white/60 bg-white/10 backdrop-blur-sm"
          />
        ))}
      </div>

      {/* Month / label text */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <p
          className="text-xs font-mono tracking-[0.25em] uppercase mb-1 opacity-80"
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          {theme.label} · {year}
        </p>
        <h2
          className="font-serif text-4xl md:text-5xl font-bold text-white leading-none tracking-tight"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
        >
          {month}
        </h2>
      </div>
    </div>
  );
}
