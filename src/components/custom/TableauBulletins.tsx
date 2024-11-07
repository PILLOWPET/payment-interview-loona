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
import { Line, Month } from "@/app/types";
import { useRouter } from "next/navigation";
import { getNextPayrollPeriod, getPreviousPayrollPeriod } from "@/app/utils";
import { BsArrowLeftCircle, BsArrowRightCircle } from "react-icons/bs";

export const TableauBulletins = ({
  lines,
  currentPeriod,
  employeeName,
  employeeId,
}: {
  lines: Line[];
  currentPeriod: { year: "2024"; month: Month };
  employeeName: string;
  employeeId: string;
}) => {
  const router = useRouter();

  const onNextPeriod = () => {
    const nextPeriod = getNextPayrollPeriod(currentPeriod.month);
    if (currentPeriod.month !== "12") {
      router.push(
        `/${nextPeriod.year}/${nextPeriod.month}?employeId=${employeeId}`
      );
    }
  };

  const onPreviousPeriod = () => {
    const previousPeriod = getPreviousPayrollPeriod(currentPeriod.month);
    if (currentPeriod.month !== "1") {
      router.push(
        `/${previousPeriod.year}/${previousPeriod.month}?employeId=${employeeId}`
      );
    }
  };

  return (
    <>
      <HStack justify="center" w="full">
        <IconButton aria-label="Précedent" onClick={onPreviousPeriod}>
          <BsArrowLeftCircle />
        </IconButton>
        <Text>
          Bulletin du mois {currentPeriod.month}/{currentPeriod.year}
        </Text>
        <IconButton aria-label="Suivant" onClick={onNextPeriod}>
          <BsArrowRightCircle />
        </IconButton>
      </HStack>
      <HStack justify="center" border="1px solid white" w="full" p={10}>
        <VStack gap={4} w="full" align="center">
          <Grid templateColumns="repeat(3, 1fr)" w="full">
            <GridItem />
            <GridItem>
              <HStack justify="center">
                <Text>Bulletin de paie</Text>
              </HStack>
            </GridItem>
            <GridItem>
              <HStack justify="end">
                <Text>{employeeName}</Text>
              </HStack>
            </GridItem>
          </Grid>
          <HStack justify="space-between" w="full">
            Lignes du bulletin
            <Text fontSize="lg">
              {new Date(
                `${currentPeriod.year}-${currentPeriod.month}-01`
              ).toLocaleDateString("fr-FR", {
                month: "long",
                year: "numeric",
              })}
            </Text>
          </HStack>

          <Table.Root>
            <Table.Header>
              <Table.Row fontSize="md">
                <Table.ColumnHeader minW="70%">Ligne</Table.ColumnHeader>
                <Table.ColumnHeader>Base</Table.ColumnHeader>
                <Table.ColumnHeader>Pourcentage</Table.ColumnHeader>
                <Table.ColumnHeader>Valeur</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {lines.map((line) => (
                <Table.Row p={10} key={line.label}>
                  <Table.Cell>{line.label}</Table.Cell>
                  <Table.Cell>
                    {line.percentage === null
                      ? "-"
                      : (line.baseValue / 100).toFixed(2).replace(".", ",")}
                  </Table.Cell>
                  <Table.Cell>
                    {line.percentage === null ? "-" : line.percentage}
                  </Table.Cell>
                  <Table.Cell>
                    {(line.value / 100).toFixed(2).replace(".", ",")}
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
