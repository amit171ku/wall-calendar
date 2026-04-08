"use client";
import { isSameMonth } from "date-fns";
import {
  isDayToday,
  isRangeStart,
  isRangeEnd,
  isInRange,
  getHoliday,
} from "@/utils/calendarUtils";
import type { DateRange, MonthTheme } from "@/types";

interface DayCellProps {
  day: Date;
  viewDate: Date;
  range: DateRange;
  previewRange: DateRange;
  theme: MonthTheme;
  selectingEnd: boolean;
  onClick: (day: Date) => void;
  onMouseEnter: (day: Date) => void;
  onMouseLeave: () => void;
}

/**
 * A single day cell in the calendar grid.
 * Handles: today, range start/end, in-range, out-of-month, holidays.
 */
export function DayCell({
  day,
  viewDate,
  range,
  previewRange,
  theme,
  selectingEnd,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: DayCellProps) {
  const inMonth = isSameMonth(day, viewDate);
  const today = isDayToday(day);

  // Use previewRange for visual states so hover shows live feedback
  const start = isRangeStart(day, previewRange);
  const end = isRangeEnd(day, previewRange);
  const inRange = isInRange(day, previewRange);

  // Normalise: if both start & end land on the same day
  const isSingleSelect = start && end;
  const holiday = inMonth ? getHoliday(day) : undefined;

  const dayNum = day.getDate();

  // -- Compute cell background (range bar)
  let bgBar = "";
  if (!isSingleSelect) {
    if (start) bgBar = "range-start";
    else if (end) bgBar = "range-end";
    else if (inRange) bgBar = "in-range";
  }

  return (
    <div
      role="button"
      tabIndex={inMonth ? 0 : -1}
      aria-label={`${dayNum}${holiday ? ` — ${holiday.name}` : ""}`}
      aria-pressed={start || end}
      onClick={() => inMonth && onClick(day)}
      onMouseEnter={() => inMonth && onMouseEnter(day)}
      onMouseLeave={onMouseLeave}
      onKeyDown={(e) => e.key === "Enter" && inMonth && onClick(day)}
      className={`
        relative flex items-center justify-center h-10 select-none outline-none
        ${!inMonth ? "pointer-events-none" : "cursor-pointer"}
        ${bgBar === "in-range" ? "range-cell" : ""}
        ${bgBar === "range-start" ? "range-start-cell" : ""}
        ${bgBar === "range-end" ? "range-end-cell" : ""}
        group
      `}
      style={
        inRange && !start && !end
          ? { backgroundColor: theme.accentLight }
          : undefined
      }
    >
      {/* Range extension background for start/end cells */}
      {(start && !isSingleSelect) && (
        <span
          className="absolute inset-y-0 right-0 w-1/2"
          style={{ backgroundColor: theme.accentLight }}
        />
      )}
      {(end && !isSingleSelect) && (
        <span
          className="absolute inset-y-0 left-0 w-1/2"
          style={{ backgroundColor: theme.accentLight }}
        />
      )}

      {/* Day number circle */}
      <span
        className={`
          relative z-10 w-9 h-9 flex items-center justify-center rounded-full
          text-sm font-medium transition-all duration-150
          ${!inMonth ? "text-gray-300" : ""}
          ${inMonth && !today && !start && !end ? "text-gray-700 group-hover:bg-gray-100" : ""}
          ${today && !start && !end ? "ring-2 text-gray-900 font-bold" : ""}
          ${start || end ? "text-white font-semibold shadow-md" : ""}
        `}
        style={{
          backgroundColor: start || end ? theme.accent : undefined,
          ...(today && !start && !end ? { boxShadow: `0 0 0 2px ${theme.accent}` } : {}),
        }}
      >
        {dayNum}
      </span>

      {/* Holiday dot */}
      {holiday && (
        <span
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
          style={{ backgroundColor: theme.accentDark }}
          title={holiday.name}
        />
      )}

      {/* Holiday tooltip on hover */}
      {holiday && (
        <span className="
          absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1
          text-xs text-white rounded-md whitespace-nowrap pointer-events-none
          opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-20
          shadow-lg
        "
          style={{ backgroundColor: theme.accentDark }}
        >
          {holiday.emoji} {holiday.name}
        </span>
      )}
    </div>
  );
}
