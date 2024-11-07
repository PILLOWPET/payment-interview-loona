import { fetchApi } from "@/app/apiClient";
import { Employe, Line, Month } from "@/app/types";
import { getPayrollPeriod } from "@/app/utils";
import { TableauBulletins } from "@/components/custom/TableauBulletins";
import { Button } from "@/components/ui/button";
import { Grid, GridItem, HStack, Text, VStack } from "@chakra-ui/react";
import Link from "next/link";

const PageBulletins = async ({
  payrollPeriod,
  employeId,
}: {
  payrollPeriod: { year: "2024"; month: Month } | undefined;
  employeId: string;
}) => {
  const currentPeriod = payrollPeriod ?? getPayrollPeriod();

  const { lines }: { lines: Line[]; bulletinId: string } = (await fetchApi(
    `/bulletin/${currentPeriod.year}/${currentPeriod.month}?employeId=${employeId}`,
    "GET"
  )) as { lines: Line[]; bulletinId: string };

  const employee: Employe = (await fetchApi(
    `/employe/${employeId}`,
    "GET"
  )) as Employe;

  return (
    <VStack padding={10} w="full" gap={5}>
      <Grid templateColumns="repeat(3, 1fr)" w="full">
        <GridItem>
          <Text fontSize="3xl">VUE SALARIÉ</Text>
          <Link href="/admin">
            <Button>Aller à la vue admin</Button>
          </Link>
        </GridItem>
        <GridItem>
          <HStack w="full" justify="center">
            <Text>Page des bulletins</Text>
          </HStack>
        </GridItem>
        <GridItem>
          <VStack w="full" align="end">
            <Text>{`${employee.prenom} ${employee.nom}`}</Text>
            <Link href="/">
              <Button>Changer de salarié</Button>
            </Link>
          </VStack>
        </GridItem>
      </Grid>
      <TableauBulletins
        lines={lines}
        currentPeriod={currentPeriod}
        employeeName={`${employee.prenom} ${employee.nom}`}
        employeeId={employeId}
      />
    </VStack>
  );
};

export default PageBulletins;
