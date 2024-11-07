import { Line, Month } from "@/app/types";
import { getNextPayrollPeriod, getPayrollPeriod } from "@/app/utils";
import { TableauBulletins } from "@/components/custom/TableauBulletins";
import { HStack, IconButton, Table, Text, VStack } from "@chakra-ui/react";
import { BsArrowLeftCircle, BsArrowRightCircle } from "react-icons/bs";

const LINES = {
  "2024": {
    "1": [],
    "2": [],
    "3": [],
    "4": [],
    "5": [],
    "6": [],
    "7": [],
    "8": [],
    "9": [],
    "10": [],
    "11": [
      {
        label: "Salaire brut",
        baseValue: 1000,
        percentage: 100,
        value: 1000,
      },
      {
        label: "Cotisation prévoyance",
        baseValue: 700,
        percentage: -20,
        value: -140,
      },
      {
        label: "Cotisation santé",
        baseValue: 560,
        percentage: -10,
        value: -56,
      },
      {
        label: "Prime de fin d'année",
        baseValue: 200,
        percentage: 100,
        value: 200,
      },
    ],
    "12": [],
  },
} satisfies Record<"2024", Record<Month, Line[]>>;

export const PageBulletins = ({
  payrollPeriod,
}: {
  payrollPeriod: { year: "2024"; month: Month } | undefined;
}) => {
  const currentPeriod = payrollPeriod ?? getPayrollPeriod();

  const lines = LINES[currentPeriod.year][currentPeriod.month];

  return (
    <VStack padding={10} w="full" gap={5}>
      <Text>Page des bulletins</Text>
      <TableauBulletins lines={lines} currentPeriod={currentPeriod} />
    </VStack>
  );
};
