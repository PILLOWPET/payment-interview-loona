"use client";
import {
  Grid,
  GridItem,
  HStack,
  IconButton,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Bulletin, Line, Month } from "@/app/types";
import { useRouter } from "next/navigation";
import { getNextPayrollPeriod, getPreviousPayrollPeriod } from "@/app/utils";
import { BsArrowLeftCircle, BsArrowRightCircle } from "react-icons/bs";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const TableauAdminBulletins = ({
  bulletins,
  periode,
}: {
  periode: { year: "2024"; month: Month };
  bulletins: Bulletin[];
}) => {
  const router = useRouter();

  const onNextPeriod = () => {
    const nextPeriod = getNextPayrollPeriod(periode.month);
    if (periode.month !== "12") {
      router.push(`/admin/${nextPeriod.year}/${nextPeriod.month}`);
    }
  };

  const onPreviousPeriod = () => {
    const previousPeriod = getPreviousPayrollPeriod(periode.month);
    if (periode.month !== "1") {
      router.push(`/admin/${previousPeriod.year}/${previousPeriod.month}`);
    }
  };

  return (
    <>
      <HStack justify="center" w="full">
        <IconButton aria-label="Précedent" onClick={onPreviousPeriod}>
          <BsArrowLeftCircle />
        </IconButton>
        <Text>
          Bulletins de{" "}
          {new Date(`${periode.year}-${periode.month}-01`).toLocaleDateString(
            "fr-FR",
            {
              month: "long",
              year: "numeric",
            }
          )}
        </Text>
        <IconButton aria-label="Suivant" onClick={onNextPeriod}>
          <BsArrowRightCircle />
        </IconButton>
      </HStack>
      <HStack justify="center" border="1px solid white" w="full" p={10}>
        <VStack gap={4} w="full" align="center">
          <Table.Root>
            <Table.Header>
              <Table.Row fontSize="md">
                <Table.ColumnHeader w="full">Nom du salarié</Table.ColumnHeader>
                <Table.ColumnHeader>Action</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {bulletins.map((bulletin) => (
                <Table.Row p={10} key={bulletin.employe.id}>
                  <Table.Cell w="full">
                    {bulletin.employe.prenom} {bulletin.employe.nom}
                  </Table.Cell>
                  <Table.Cell>
                    <Link
                      href={`/admin/${periode.year}/${periode.month}?employeId=${bulletin.employe.id}`}
                    >
                      <Button>Voir</Button>
                    </Link>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </VStack>
      </HStack>
    </>
  );
};
