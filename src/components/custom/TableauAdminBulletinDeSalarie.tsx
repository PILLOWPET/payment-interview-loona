"use client";
import {
  Box,
  Grid,
  GridItem,
  HStack,
  Icon,
  IconButton,
  Spinner,
  Table,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { Line, Month } from "@/app/types";
import { useRouter } from "next/navigation";
import { getNextPayrollPeriod, getPreviousPayrollPeriod } from "@/app/utils";
import { BsArrowLeftCircle, BsArrowRightCircle, BsTrash } from "react-icons/bs";
import { fetchApi } from "@/app/apiClient";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PiPlusBold } from "react-icons/pi";
import { AjouterCotisationModal } from "@/components/custom/AjouterCotisationModal";

export const TableauAdminBulletinDeSalarie = ({
  lines,
  currentPeriod,
  employeeName,
  employeeId,
  bulletinId,
}: {
  lines: Line[];
  currentPeriod: { year: "2024"; month: Month };
  employeeName: string;
  employeeId: string;
  bulletinId: string;
}) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { open, onToggle, onOpen } = useDisclosure();

  const onNextPeriod = () => {
    const nextPeriod = getNextPayrollPeriod(currentPeriod.month);
    if (currentPeriod.month !== "12") {
      router.push(
        `/admin/detail/${nextPeriod.year}/${nextPeriod.month}?employeId=${employeeId}`
      );
    }
  };

  const onPreviousPeriod = () => {
    const previousPeriod = getPreviousPayrollPeriod(currentPeriod.month);
    if (currentPeriod.month !== "1") {
      router.push(
        `/admin/detail/${previousPeriod.year}/${previousPeriod.month}?employeId=${employeeId}`
      );
    }
  };

  const supprimerCotisation = async (suppressionId: string | null) => {
    if (suppressionId) {
      try {
        setIsLoading(true);
        await fetchApi(`/cotisation/${suppressionId}`, "DELETE");
      } catch (error) {
        console.error(error);
      } finally {
        router.refresh();
        setTimeout(() => {
          setIsLoading(false);
        }, 400);
      }
    }
  };

  return (
    <>
      <HStack justify="center" w="full">
        <Grid templateColumns="repeat(3, 1fr)" w="full">
          <GridItem></GridItem>
          <GridItem>
            <HStack justify="center">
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
          </GridItem>
          <GridItem>
            <HStack justify="end">
              <Button onClick={onOpen}>
                <HStack>
                  <Icon>
                    <PiPlusBold />
                  </Icon>
                  <Text>Ajouter une cotisation</Text>
                </HStack>
              </Button>
            </HStack>
          </GridItem>
        </Grid>
      </HStack>
      <HStack
        justify="center"
        border="1px solid white"
        w="full"
        p={10}
        position="relative"
      >
        {isLoading ? (
          <Box
            position="absolute"
            inset={0}
            bg="black"
            opacity={0.5}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Spinner />
          </Box>
        ) : null}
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
                <Table.ColumnHeader>Action</Table.ColumnHeader>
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
                  <Table.Cell>
                    {line.supprimable ? (
                      <IconButton
                        aria-label="Supprimer"
                        backgroundColor="black"
                        borderColor="red.400"
                        color="red.400"
                        _hover={{
                          bg: "red.400",
                          color: "black",
                        }}
                        onClick={() => supprimerCotisation(line.suppressionId)}
                        size="sm"
                      >
                        <BsTrash />
                      </IconButton>
                    ) : null}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </VStack>
        <AjouterCotisationModal
          open={open}
          setOpen={onToggle}
          bulletinId={bulletinId}
        />
      </HStack>
    </>
  );
};
