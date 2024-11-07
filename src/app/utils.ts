import { Month } from "@/app/types";

export const getPayrollPeriod = (
  currentDate?: Date | undefined
): { year: "2024"; month: Month } => {
  const now = currentDate ?? new Date();

  return {
    year: "2024",
    month: (now.getMonth() + 1).toString() as Month,
  };
};

export const getNextPayrollPeriod = (
  month: Month
): {
  year: "2024";
  month: Month;
} => {
  return { year: "2024", month: (parseInt(month) + 1).toString() as Month };
};

export const getPreviousPayrollPeriod = (
  month: Month
): {
  year: "2024";
  month: Month;
} => {
  return { year: "2024", month: (parseInt(month) - 1).toString() as Month };
};
