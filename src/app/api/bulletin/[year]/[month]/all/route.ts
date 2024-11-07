import { prisma } from "@/app/prisma";
import { Month } from "@/app/types";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  request: NextRequest,
  props: {
    params: Promise<{ year: "2024"; month: Month }>;
  }
) => {
  const params = await props.params;

  const bulletinsSimple = await prisma.bulletin.findMany({
    where: {
      annee: params.year,
      mois: params.month,
    },
    include: {
      employe: true,
    },
  });

  return NextResponse.json(bulletinsSimple);
};
