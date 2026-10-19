export interface DayRange {
  startOfDayIso: string;
  endOfDayIso: string;
}

export const getTodayRange = (): DayRange => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return { startOfDayIso: start.toISOString(), endOfDayIso: end.toISOString() };
};

