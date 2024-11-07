export const getPayrollPeriod = (
  currentDate?: Date | undefined
): { year: number; month: number } => {
  const now = currentDate ?? new Date();

  return { year: now.getFullYear(), month: now.getMonth() + 1 };
};
