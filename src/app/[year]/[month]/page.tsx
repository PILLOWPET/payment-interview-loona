import { Month } from "@/app/types";
import { PageBulletins } from "@/pages/PageBulletins";

export default async function Page({
  params,
}: {
  params: Promise<{ year: "2024"; month: Month }>;
}) {
  const { year, month } = await params;
  return <PageBulletins payrollPeriod={{ year, month }} />;
}
