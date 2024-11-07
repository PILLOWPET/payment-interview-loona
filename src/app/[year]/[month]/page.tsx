import { Month } from "@/app/types";
import PageBulletins from "@/components/pages/PageBulletins";
import { redirect } from "next/navigation";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ year: "2024"; month: Month }>;
  searchParams: Promise<{ employeId: string }>;
}) {
  const { employeId } = await searchParams;
  const { year, month } = await params;
  if (employeId) {
    return (
      <PageBulletins payrollPeriod={{ year, month }} employeId={employeId} />
    );
  }
  redirect(`/`);
}
