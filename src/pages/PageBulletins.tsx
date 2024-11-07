import { fetchApi } from "@/app/apiClient";
import { Line, Month } from "@/app/types";
import { getNextPayrollPeriod, getPayrollPeriod } from "@/app/utils";
import { TableauBulletins } from "@/components/custom/TableauBulletins";
import { HStack, IconButton, Table, Text, VStack } from "@chakra-ui/react";
import { BsArrowLeftCircle, BsArrowRightCircle } from "react-icons/bs";

export const PageBulletins = async ({
  payrollPeriod,
}: {
  payrollPeriod: { year: "2024"; month: Month } | undefined;
}) => {
  const currentPeriod = payrollPeriod ?? getPayrollPeriod();

  const lines: Line[] = await fetchApi(
    `http://localhost:3000/api/bulletin/${currentPeriod.year}/${currentPeriod.month}`,
    "GET"
  );

  return (
    <VStack padding={10} w="full" gap={5}>
      <Text>Page des bulletins</Text>
      <TableauBulletins lines={lines} currentPeriod={currentPeriod} />
    </VStack>
  );
};
