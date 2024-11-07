import PageListeBulletins from "@/components/pages/PageListeBulletins";

export const dynamic = "force-dynamic";

export default async function Page() {
  return <PageListeBulletins periode={undefined} />;
}
