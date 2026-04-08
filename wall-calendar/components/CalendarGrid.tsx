"use client";

import anime from "animejs";
import { useEffect } from "react";
import type { KeyboardEvent, MouseEvent } from "react";

import { DAYS, MONTH_NAMES, getCalendarDays } from "@/lib/calendarUtils";
import { pickStyle } from "@/lib/cssModule";
import styles from "@/styles/calendar.module.css";

type CalendarGridProps = {
  year: number;
  month: number;
  startDate: Date | null;
  endDate: Date | null;
  onDayClick: (date: Date) => void;
};

const animateCellSelect = (target: HTMLElement) => {
  anime.remove(target);
  anime({
    targets: target,
    scale: [1, 0.92, 1.06, 1],
    duration: 340,
    easing: "easeOutElastic(1, 0.75)",
  });
};

export default function CalendarGrid({
  year,
  month,
  startDate,
  endDate,
  onDayClick,
}: CalendarGridProps) {
  const days = getCalendarDays(year, month);
  const todayDateString = new Date().toDateString();

  useEffect(() => {
    if (!startDate) {
      return;
    }

    const isoStr = startDate.toISOString();
    const target = document.querySelector(`[data-date="${isoStr}"]`);

    if (!target) {
      return;
    }

    const animation = anime({
      targets: target,
      boxShadow: [
        "0 0 0px rgba(26,159,212,0)",
        "0 0 16px rgba(26,159,212,0.8)",
        "0 0 6px rgba(26,159,212,0.4)",
      ],
      duration: 600,
      easing: "easeOutQuad",
    });

    return () => {
      animation.pause();
    };
  }, [startDate]);

  useEffect(() => {
    if (!startDate || !endDate) {
      return;
    }

    const rangeCells = document.querySelectorAll(".cell-in-range");

    if (rangeCells.length === 0) {
      return;
    }

    const animation = anime({
      targets: rangeCells,
      opacity: [0, 1],
      duration: 300,
      delay: anime.stagger(40),
      easing: "easeOutQuad",
    });

    return () => {
      animation.pause();
    };
  }, [startDate, endDate]);

  const rangeFlags = days.map((cell) => {
    if (!cell.currentMonth) {
      return false;
    }

    const date = new Date(year, month, cell.day);
    return Boolean(startDate && endDate && date > startDate && date < endDate);
  });

  const handleDayClick = (
    event: MouseEvent<HTMLDivElement>,
    date: Date,
  ) => {
    animateCellSelect(event.currentTarget);
    onDayClick(date);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, date: Date) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      animateCellSelect(event.currentTarget);
      onDayClick(date);
    }
  };

  return (
    <section className={`${pickStyle(styles, "calendarGrid", "calendar-grid")} w-full`} aria-label="Calendar grid">
      <div className={pickStyle(styles, "dayHeaders", "day-headers")}>
        {DAYS.map((day, dayIndex) => (
          <span
            key={day}
            className={`${pickStyle(styles, "dayHeader", "day-header")} day-header ${
              dayIndex >= 5 ? `${styles.weekend} weekend` : ""
            }`}
          >
            {day}
          </span>
        ))}
      </div>

      <div className={pickStyle(styles, "daysGrid", "days-grid")}>
        {days.map((cell, index) => {
          const dayIndex = index % 7;
          const date = cell.currentMonth ? new Date(year, month, cell.day) : null;

          const isStart = Boolean(
            date && startDate && date.toDateString() === startDate.toDateString(),
          );
          const isEnd = Boolean(date && endDate && date.toDateString() === endDate.toDateString());
          const isInRange = Boolean(date && startDate && endDate && date > startDate && date < endDate);
          const isToday = Boolean(date && date.toDateString() === todayDateString);
          const isWeekend = dayIndex >= 5;
          const isRangeRowStart = isInRange && (dayIndex === 0 || !rangeFlags[index - 1]);
          const isRangeRowEnd = isInRange && (dayIndex === 6 || !rangeFlags[index + 1]);

          const cellClasses = [pickStyle(styles, "dayCell", "day-cell"), "day-cell"];

          if (!cell.currentMonth) {
            cellClasses.push(pickStyle(styles, "otherMonth", "other-month"), "other-month");
          }

          if (isStart) {
            cellClasses.push(styles.start, "start");
          }

          if (isEnd) {
            cellClasses.push(styles.end, "end");
          }

          if (isInRange) {
            cellClasses.push(pickStyle(styles, "inRange", "in-range"), "in-range", "cell-in-range");

            if (isRangeRowStart) {
              cellClasses.push(pickStyle(styles, "inRangeRowStart", "in-range-row-start"));
            }

            if (isRangeRowEnd) {
              cellClasses.push(pickStyle(styles, "inRangeRowEnd", "in-range-row-end"));
            }
          }

          if (isWeekend && cell.currentMonth) {
            cellClasses.push(styles.weekend, "weekend");
          }

          if (isToday && cell.currentMonth) {
            cellClasses.push(styles.today, "today");
          }

          const ariaLabel = `${cell.day} ${MONTH_NAMES[month]} ${year}`;

          return (
            <div
              key={`${cell.day}-${index}`}
              className={cellClasses.join(" ")}
              {...(date ? { "data-date": date.toISOString() } : {})}
              aria-label={date ? ariaLabel : undefined}
              role={date ? "button" : undefined}
              tabIndex={date ? 0 : -1}
              onClick={date ? (event) => handleDayClick(event, date) : undefined}
              onKeyDown={date ? (event) => handleKeyDown(event, date) : undefined}
            >
              {cell.day}
            </div>
          );
        })}
      </div>
    </section>
  );
}
