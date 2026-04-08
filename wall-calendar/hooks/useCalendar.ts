"use client";

import { useState } from "react";

export function useCalendar() {
  const today = new Date();
  const [year, setYear] = useState<number>(today.getFullYear());
  const [month, setMonth] = useState<number>(today.getMonth());

  const setMonthYear = (nextMonth: number, nextYear: number) => {
    if (nextMonth < 0 || nextMonth > 11) {
      return;
    }

    setMonth(nextMonth);
    setYear(nextYear);
  };

  const goToToday = () => {
    const now = new Date();
    setMonth(now.getMonth());
    setYear(now.getFullYear());
  };

  const goNext = () => {
    setMonth((previousMonth) => {
      if (previousMonth === 11) {
        setYear((previousYear) => previousYear + 1);
        return 0;
      }
      return previousMonth + 1;
    });
  };

  const goPrev = () => {
    setMonth((previousMonth) => {
      if (previousMonth === 0) {
        setYear((previousYear) => previousYear - 1);
        return 11;
      }
      return previousMonth - 1;
    });
  };

  return { year, month, goNext, goPrev, setMonthYear, goToToday };
}