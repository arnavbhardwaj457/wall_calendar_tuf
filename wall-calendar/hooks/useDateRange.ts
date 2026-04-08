"use client";

import { useCallback, useState } from "react";

const normalizeDate = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export function useDateRange() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
  }, []);

  const selectDate = useCallback(
    (date: Date) => {
      const selectedDate = normalizeDate(date);

      if (!startDate) {
        setStartDate(selectedDate);
        setEndDate(null);
        return;
      }

      if (startDate && !endDate) {
        const startTime = startDate.getTime();
        const selectedTime = selectedDate.getTime();

        if (selectedTime < startTime) {
          setStartDate(selectedDate);
          setEndDate(startDate);
          return;
        }

        if (selectedTime === startTime) {
          setStartDate(null);
          setEndDate(null);
          return;
        }

        setEndDate(selectedDate);
        return;
      }

      setStartDate(selectedDate);
      setEndDate(null);
    },
    [startDate, endDate],
  );

  return { startDate, endDate, selectDate, clearSelection };
}