"use client";

import anime from "animejs";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

import CalendarGrid from "@/components/CalendarGrid";
import HeroImage from "@/components/HeroImage";
import NotesPanel from "@/components/NotesPanel";
import SpiralBar from "@/components/SpiralBar";
import { pickStyle } from "@/lib/cssModule";
import { useCalendar } from "@/hooks/useCalendar";
import { useDateRange } from "@/hooks/useDateRange";
import { MONTH_THEMES } from "@/lib/monthThemes";
import styles from "@/styles/calendar.module.css";

export default function CalendarPage() {
  const { year, month, goNext, goPrev, setMonthYear, goToToday } = useCalendar();
  const { startDate, endDate, selectDate } = useDateRange();
  const cardRef = useRef<HTMLDivElement>(null);
  const theme = MONTH_THEMES[month];

  const calendarThemeStyles = {
    "--surface-top": theme.surfaceTop,
    "--surface-bottom": theme.surfaceBottom,
    "--panel-start": theme.panelStart,
    "--panel-end": theme.panelEnd,
    "--accent-primary": theme.accentPrimary,
    "--accent-deep": theme.accentDeep,
    "--accent-soft": theme.accentSoft,
    "--accent-warm": theme.accentWarm,
    "--weekend-color": theme.weekendColor,
    "--text-strong": theme.textStrong,
    "--notes-bg": theme.notesBg,
  } as CSSProperties;

  useEffect(() => {
    if (!cardRef.current) {
      return;
    }

    const animation = anime({
      targets: cardRef.current,
      translateY: [24, 0],
      opacity: [0, 1],
      duration: 500,
      easing: "easeOutCubic",
    });

    return () => {
      animation.pause();
      if (cardRef.current) {
        anime.remove(cardRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full">
      <div
        ref={cardRef}
        className={`${pickStyle(styles, "calendarCard", "calendar-card")} w-full max-w-140 mx-auto md:w-160 md:max-w-160 lg:w-175 lg:max-w-175 shadow-md md:shadow-2xl`}
        style={calendarThemeStyles}
      >
        <SpiralBar />
        <HeroImage
          year={year}
          month={month}
          onNext={goNext}
          onPrev={goPrev}
          onSelectMonth={setMonthYear}
          onToday={goToToday}
        />

        <div className={`${pickStyle(styles, "lowerSection", "lower-section")} flex flex-col md:flex-row p-4 md:px-6 md:pt-5 md:pb-6`}>
          <NotesPanel year={year} month={month} />
          <CalendarGrid
            year={year}
            month={month}
            startDate={startDate}
            endDate={endDate}
            onDayClick={selectDate}
          />
        </div>
      </div>
    </div>
  );
}