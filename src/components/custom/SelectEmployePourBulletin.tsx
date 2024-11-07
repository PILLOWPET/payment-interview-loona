"use client";
import { Employe } from "@/app/types";
import { getPayrollPeriod } from "@/app/utils";
import { SelectEmploye } from "@/components/custom/SelectEmploye";
import { Button } from "@/components/ui/button";
import { HStack, VStack } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const SelectEmployePourBulletin = ({
  employes,
}: {
  employes: Employe[];
}) => {
  const router = useRouter();
  const [selectedEmployeId, setSelectedEmployeId] = useState<string>(
    employes[0].id
  );
  const payrollPeriod = getPayrollPeriod();

  return (
    <HStack w="full" justify="center">
      <VStack maxW="200px">
        <SelectEmploye employes={employes} onSelect={setSelectedEmployeId} />
        <Button
          onClick={() =>
            router.push(
              `/${payrollPeriod.year}/${payrollPeriod.month}?employeId=${selectedEmployeId}`
            )
          }
          disabled={!selectedEmployeId}
        >
          Voir les bulletins
        </Button>
      </VStack>
    </HStack>
  );
};
