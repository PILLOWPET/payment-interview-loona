import { fetchApi } from "@/app/apiClient";
import { Employe } from "@/app/types";
import { SelectEmployePourBulletin } from "@/components/custom/SelectEmployePourBulletin";
import { PageBulletins } from "@/pages/PageBulletins";
import { Link, Text, VStack } from "@chakra-ui/react";

export default async function Home() {
  const employes: Employe[] = await fetchApi("/employe/all", "GET");
  if (!employes) {
    return <div>Aucun salarié trouvé</div>;
  }
  return (
    <main>
      <VStack padding={10} w="full">
        <Text>Choisissez un employée pour voir ses bulletins</Text>
        <SelectEmployePourBulletin employes={employes} />
      </VStack>
    </main>
  );
}
