import { prisma } from "@/app/prisma";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  const body = (await req.json()) as {
    nom: string;
    taux: number;
    bulletinId: string;
  };

  const bulletin = await prisma.bulletin.findUniqueOrThrow({
    where: {
      id: body.bulletinId,
    },
    include: {
      cotisations: true,
    },
  });

  const maxOrdre = bulletin.cotisations.reduce((max, cotisation) => {
    return Math.max(max, cotisation.ordre);
  }, 0);

  const cotisation = await prisma.cotisation.create({
    data: {
      libelle: body.nom,
      ordre: maxOrdre + 1,
      bulletinId: body.bulletinId,
      pourcentage: -body.taux,
    },
  });

  return NextResponse.json({ cotisation });
};
