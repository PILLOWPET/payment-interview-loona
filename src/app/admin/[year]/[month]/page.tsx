import { Month } from "@/app/types";
import PageListeBulletins from "@/components/pages/PageListeBulletins";

export default async function Page({
  params,
}: {
  params: Promise<{ year: "2024"; month: Month }>;
}) {
  const { year, month } = await params;
  return <PageListeBulletins periode={{ year, month }} />;
}
