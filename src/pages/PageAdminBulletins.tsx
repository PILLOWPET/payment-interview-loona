import { fetchApi } from "@/app/apiClient";
import { Employe, Line, Month } from "@/app/types";
import { getPayrollPeriod } from "@/app/utils";
import { TableauAdminBulletinDeSalarie } from "@/components/custom/TableauAdminBulletinDeSalarie";
import { Button } from "@/components/ui/button";
import {
  Grid,
  GridItem,
  HStack,
  Icon,
  Link,
  Text,
  VStack,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { BiLeftArrow } from "react-icons/bi";

const PageAdminBulletins = async ({
  periode,
  employeId,
}: {
  periode: { year: "2024"; month: Month } | undefined;
  employeId: string;
}) => {
  const periodeReelle = periode ?? getPayrollPeriod();

  const { lines, bulletinId }: { lines: Line[]; bulletinId: string } =
    (await fetchApi(
      `/bulletin/${periodeReelle.year}/${periodeReelle.month}?employeId=${employeId}`,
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
          <Text fontSize="3xl">VUE ADMIN</Text>
          <Link href="/">
            <Button>Aller à la vue salarié</Button>
          </Link>
        </GridItem>
        <GridItem>
          <HStack w="full" justify="center">
            <Text>Page des bulletins ADMIN</Text>
          </HStack>
        </GridItem>
        <GridItem></GridItem>
      </Grid>
      <HStack justify="start" w="full">
        <Icon>
          <BiLeftArrow />
        </Icon>
        <Link
          href={`/admin/${periodeReelle.year}/${periodeReelle.month}`}
          as={NextLink}
          _hover={{ textDecoration: "underline" }}
        >
          Retour à la liste
        </Link>
      </HStack>
      <TableauAdminBulletinDeSalarie
        lines={lines}
        currentPeriod={periodeReelle}
        employeeName={`${employee.prenom} ${employee.nom}`}
        employeeId={employeId}
        bulletinId={bulletinId}
      />
    </VStack>
  );
};

export default PageAdminBulletins;
