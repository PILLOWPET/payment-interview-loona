import { construireBulletinsAvecLignes } from "@/app/construireBulletinAvecLignes";
import { prisma } from "@/app/prisma";
import { Line, Month } from "@/app/types";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  request: NextRequest,
  props: {
    params: { year: "2024"; month: Month };
    searchParams: { employeId: string };
  }
) => {
  const params = await props.params;
  const employeId = request.nextUrl.searchParams.get("employeId") as string;

  const bulletinAvecCotisations = await prisma.bulletin.findUniqueOrThrow({
    where: {
      unique_payslip: {
        annee: params.year,
        mois: params.month,
        employeId: employeId,
      },
    },
    include: {
      cotisations: true,
      employe: true,
    },
  });

  const bulletinsAvecLignes = construireBulletinsAvecLignes(
    bulletinAvecCotisations
  );

  return NextResponse.json({
    lines: bulletinsAvecLignes,
    bulletinId: bulletinAvecCotisations.id,
  });
};
