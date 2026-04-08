"use client";
import { useCalendar } from "@/hooks/useCalendar";
import { useDateRange } from "@/hooks/useDateRange";
import { HeroImage } from "@/components/HeroImage";
import { MonthHeader } from "@/components/MonthHeader";
import { DayCell } from "@/components/DayCell";
import { NotesSection } from "@/components/NotesSection";
import { DAY_LABELS } from "@/utils/calendarUtils";

/**
 * Root Calendar component.
 * Composes all sub-components into the wall calendar layout.
 *
 * Desktop: [HeroImage | MonthHeader + Grid + Notes]
 * Mobile:   HeroImage → MonthHeader + Grid → Notes
 */
export function Calendar() {
  const { viewDate, grid, theme, isAnimating, goToPrev, goToNext } = useCalendar();
  const {
    range,
    previewRange,
    selectingEnd,
    handleDayClick,
    handleDayHover,
    clearRange,
  } = useDateRange();

  return (
    <div
      className="
        w-full max-w-5xl mx-auto rounded-2xl overflow-hidden
        shadow-2xl shadow-black/20
        flex flex-col md:flex-row
        bg-white
      "
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* ── LEFT: Hero Image ── */}
      <div className="md:w-[38%] flex-shrink-0 flex flex-col">
        <HeroImage viewDate={viewDate} theme={theme} />

        {/* Notes section — desktop: below hero; mobile: after grid */}
        <div className="hidden md:flex flex-col flex-1 border-t border-gray-100 bg-gray-50/50">
          <NotesSection
            viewDate={viewDate}
            range={range}
            theme={theme}
            onClearRange={clearRange}
          />
        </div>
      </div>

      {/* ── RIGHT: Calendar Grid ── */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Month navigation header */}
        <MonthHeader
          viewDate={viewDate}
          theme={theme}
          onPrev={goToPrev}
          onNext={goToNext}
          isAnimating={isAnimating}
        />

        {/* Selection hint */}
        <div
          className="px-5 py-2 text-xs flex items-center gap-2 border-b border-gray-50 min-h-[32px]"
          style={{ color: theme.accent }}
        >
          {selectingEnd ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: theme.accent }} />
              Click a second date to complete range
            </>
          ) : range.start ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: theme.accent }} />
              Range selected · click any date to reset
            </>
          ) : (
            <span className="text-gray-300">Click a date to start selecting a range</span>
          )}
        </div>

        {/* Calendar grid */}
        <div
          className={`flex-1 px-4 py-3 transition-opacity duration-200 ${isAnimating ? "opacity-0" : "opacity-100"}`}
        >
          {/* Day-of-week headers */}
          <div className="grid grid-cols-7 mb-1">
            {DAY_LABELS.map((label, i) => (
              <div
                key={label}
                className={`
                  text-center text-xs font-semibold tracking-wider py-2
                  ${i === 0 || i === 6 ? "text-red-400" : "text-gray-400"}
                `}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Day cells — 7-column grid */}
          <div className="grid grid-cols-7">
            {grid.map((day, idx) => (
              <DayCell
                key={idx}
                day={day}
                viewDate={viewDate}
                range={range}
                previewRange={previewRange}
                theme={theme}
                selectingEnd={selectingEnd}
                onClick={handleDayClick}
                onMouseEnter={handleDayHover}
                onMouseLeave={() => handleDayHover(null)}
              />
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="px-5 py-3 border-t border-gray-100 flex flex-wrap items-center gap-x-5 gap-y-1">
          <LegendItem color={theme.accent} label="Start / End" filled />
          <LegendItem color={theme.accentLight} label="In range" />
          <LegendItem color={theme.accent} label="Today" ring />
          <LegendItem color={theme.accentDark} label="Holiday" dot />
        </div>

        {/* Notes section — mobile: after grid */}
        <div className="md:hidden border-t border-gray-100 bg-gray-50/50 min-h-[160px]">
          <NotesSection
            viewDate={viewDate}
            range={range}
            theme={theme}
            onClearRange={clearRange}
          />
        </div>
      </div>
    </div>
  );
}

/** Small legend item */
function LegendItem({
  color,
  label,
  filled,
  ring,
  dot,
}: {
  color: string;
  label: string;
  filled?: boolean;
  ring?: boolean;
  dot?: boolean;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="w-3 h-3 rounded-full flex-shrink-0"
        style={{
          backgroundColor: filled || dot ? color : color + "44",
          boxShadow: ring ? `0 0 0 2px ${color}` : undefined,
        }}
      />
      <span className="text-xs text-gray-400">{label}</span>
    </div>
  );
}
