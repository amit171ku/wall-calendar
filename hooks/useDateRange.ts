"use client";
import { useState, useCallback } from "react";
import { isSameDay } from "date-fns";
import type { DateRange } from "@/types";

/**
 * Manages date range selection with a two-click interaction model:
 * - First click: sets start date
 * - Second click: sets end date (or resets if same as start)
 * - Clicking a date before start swaps it as the new start
 */
export function useDateRange() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [selectingEnd, setSelectingEnd] = useState(false);

  const handleDayClick = useCallback((day: Date) => {
    if (!selectingEnd || !range.start) {
      // Start fresh selection
      setRange({ start: day, end: null });
      setSelectingEnd(true);
    } else {
      // Complete the range
      if (isSameDay(day, range.start)) {
        // Clicked same day — clear selection
        setRange({ start: null, end: null });
        setSelectingEnd(false);
      } else {
        setRange({ start: range.start, end: day });
        setSelectingEnd(false);
      }
    }
  }, [range.start, selectingEnd]);

  const handleDayHover = useCallback((day: Date | null) => {
    setHoverDate(day);
  }, []);

  const clearRange = useCallback(() => {
    setRange({ start: null, end: null });
    setSelectingEnd(false);
    setHoverDate(null);
  }, []);

  // Live preview range: when selecting end, show preview with hover
  const previewRange: DateRange = selectingEnd && range.start && hoverDate
    ? { start: range.start, end: hoverDate }
    : range;

  return {
    range,
    previewRange,
    selectingEnd,
    hoverDate,
    handleDayClick,
    handleDayHover,
    clearRange,
  };
}
