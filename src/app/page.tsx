import { PageBulletins } from "@/pages/PageBulletins";
import { Text, VStack } from "@chakra-ui/react";

export default function Home() {
  return (
    <main>
      <VStack padding={10} w="full">
        <Text>Page des bulletins</Text>
      </VStack>
      <VStack padding={10} w="full">
        <PageBulletins payrollPeriod={undefined} />
      </VStack>
    </main>
  );
}
