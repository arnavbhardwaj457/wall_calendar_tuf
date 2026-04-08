export const MONTH_NAMES: string[] = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
];

export const DAYS: string[] = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export function getCalendarDays(
  year: number,
  month: number,
): { day: number; currentMonth: boolean }[] {
  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
  const daysInPreviousMonth = new Date(year, month, 0).getDate();

  const days: { day: number; currentMonth: boolean }[] = [];

  for (let i = 0; i < startOffset; i += 1) {
    days.push({
      day: daysInPreviousMonth - startOffset + i + 1,
      currentMonth: false,
    });
  }

  for (let day = 1; day <= daysInCurrentMonth; day += 1) {
    days.push({ day, currentMonth: true });
  }

  const trailingDays = 42 - days.length;
  for (let day = 1; day <= trailingDays; day += 1) {
    days.push({ day, currentMonth: false });
  }

  return days;
}