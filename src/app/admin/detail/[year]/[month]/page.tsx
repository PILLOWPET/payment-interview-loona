import { Month } from "@/app/types";
import PageAdminBulletins from "@/components/pages/PageAdminBulletins";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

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
      <PageAdminBulletins periode={{ year, month }} employeId={employeId} />
    );
  }
  redirect(`/admin`);
}
