"use client";
import { useState, useCallback } from "react";
import { addMonths, subMonths } from "date-fns";
import { buildCalendarGrid, MONTH_THEMES } from "@/utils/calendarUtils";

/**
 * Manages the viewed month and the calendar grid of dates.
 * Provides navigation (prev/next) and the current theme.
 */
export function useCalendar() {
  const [viewDate, setViewDate] = useState<Date>(() => new Date());
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const grid = buildCalendarGrid(viewDate);
  const theme = MONTH_THEMES[viewDate.getMonth()];

  const navigate = useCallback((dir: "prev" | "next") => {
    setDirection(dir === "next" ? "right" : "left");
    setIsAnimating(true);
    setTimeout(() => {
      setViewDate((d) => dir === "next" ? addMonths(d, 1) : subMonths(d, 1));
      setIsAnimating(false);
    }, 200);
  }, []);

  const goToPrev = useCallback(() => navigate("prev"), [navigate]);
  const goToNext = useCallback(() => navigate("next"), [navigate]);

  return { viewDate, grid, theme, isAnimating, direction, goToPrev, goToNext };
}
