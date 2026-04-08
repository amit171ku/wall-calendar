"use client";
import { format } from "date-fns";
import type { MonthTheme } from "@/types";

interface MonthHeaderProps {
  viewDate: Date;
  theme: MonthTheme;
  onPrev: () => void;
  onNext: () => void;
  isAnimating: boolean;
}

/**
 * Navigation row above the calendar grid.
 * Previous / Next month buttons + month title.
 */
export function MonthHeader({
  viewDate,
  theme,
  onPrev,
  onNext,
  isAnimating,
}: MonthHeaderProps) {
  return (
    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
      {/* Prev button */}
      <button
        onClick={onPrev}
        aria-label="Previous month"
        className="w-9 h-9 rounded-full flex items-center justify-center
          border border-gray-200 hover:border-gray-300 bg-white
          hover:bg-gray-50 active:scale-95 transition-all duration-150
          text-gray-500 hover:text-gray-800 shadow-sm"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Month + Year */}
      <div
        className={`text-center transition-opacity duration-200 ${isAnimating ? "opacity-0" : "opacity-100"}`}
      >
        <p className="font-serif font-bold text-lg text-gray-900 leading-none">
          {format(viewDate, "MMMM")}
        </p>
        <p
          className="text-xs font-mono tracking-widest mt-0.5"
          style={{ color: theme.accent }}
        >
          {format(viewDate, "yyyy")}
        </p>
      </div>

      {/* Next button */}
      <button
        onClick={onNext}
        aria-label="Next month"
        className="w-9 h-9 rounded-full flex items-center justify-center
          border border-gray-200 hover:border-gray-300 bg-white
          hover:bg-gray-50 active:scale-95 transition-all duration-150
          text-gray-500 hover:text-gray-800 shadow-sm"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
