import { getPayrollPeriod } from "@/app/utils";
import { HStack, Table, Text, VStack } from "@chakra-ui/react";

const LINES = [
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
] satisfies {
  label: string;
  baseValue: number;
  percentage: number;
  value: number;
}[];

export const PageBulletins = ({
  payrollPeriod,
}: {
  payrollPeriod: { year: number; month: number } | undefined;
}) => {
  const currentPeriod = payrollPeriod ?? getPayrollPeriod();

  return (
    <>
      <Text>
        Bulletin du mois {currentPeriod.month}/{currentPeriod.year}
      </Text>
      <HStack justify="center" border="1px solid white" w="full" p={10}>
        <VStack gap={4} w="full" align="center">
          <HStack justify="center">
            <Text>Bulletin de paie</Text>
          </HStack>
          <HStack justify="start" w="full">
            Lignes du bulletin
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
              {LINES.map((line) => (
                <Table.Row p={10}>
                  <Table.Cell>{line.label}</Table.Cell>
                  <Table.Cell>{line.baseValue}</Table.Cell>
                  <Table.Cell>{line.percentage}</Table.Cell>
                  <Table.Cell>{line.value}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </VStack>
      </HStack>
    </>
  );
};
