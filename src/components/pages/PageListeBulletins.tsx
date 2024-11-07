import { fetchApi } from "@/app/apiClient";
import { Bulletin, Month } from "@/app/types";
import { getPayrollPeriod } from "@/app/utils";
import { TableauAdminBulletins } from "@/components/custom/TableauAdminBulletins";
import { Button } from "@/components/ui/button";
import { Grid, GridItem, HStack, Text, VStack } from "@chakra-ui/react";
import Link from "next/link";

const PageListeBulletins = async ({
  periode,
}: {
  periode: { year: "2024"; month: Month } | undefined;
}) => {
  const periodeReelle = periode ?? getPayrollPeriod();
  const bulletins: Bulletin[] = (await fetchApi(
    `/bulletin/${periodeReelle.year}/${periodeReelle.month}/all`,
    "GET"
  )) as Bulletin[];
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
            <Text>
              Liste des bulletins pour la période {periodeReelle.month}/
              {periodeReelle.year}
            </Text>
          </HStack>
        </GridItem>
        <GridItem></GridItem>
      </Grid>
      <TableauAdminBulletins periode={periodeReelle} bulletins={bulletins} />
    </VStack>
  );
};

export default PageListeBulletins;
