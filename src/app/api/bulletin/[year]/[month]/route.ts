import { construireBulletinsAvecLignes } from "@/app/construireBulletinAvecLignes";
import { prisma } from "@/app/prisma";
import { Line, Month } from "@/app/types";
import { NextRequest, NextResponse } from "next/server";

const LINES = {
  "2024": {
    "1": [],
    "2": [],
    "3": [],
    "4": [],
    "5": [],
    "6": [],
    "7": [],
    "8": [],
    "9": [],
    "10": [
      {
        label: "Salaire brut",
        baseValue: 900,
        percentage: 100,
        value: 900,
      },
      {
        label: "Cotisation prévoyance",
        baseValue: 650,
        percentage: -20,
        value: -130,
      },
      {
        label: "Cotisation santé",
        baseValue: 520,
        percentage: -10,
        value: -52,
      },
    ],
    "11": [
      {
        label: "Salaire brut",
        baseValue: 1000,
        percentage: 100,
        value: 1000,
      },
      {
        label: "Cotisation prévoyance",
        baseValue: 700,
        percentage: -20,
        value: -140,
      },
      {
        label: "Cotisation santé",
        baseValue: 560,
        percentage: -10,
        value: -56,
      },
      {
        label: "Prime de fin d'année",
        baseValue: 200,
        percentage: 100,
        value: 200,
      },
    ],
    "12": [],
  },
} satisfies Record<"2024", Record<Month, Line[]>>;

export const GET = async (
  request: NextRequest,
  props: { params: { year: "2024"; month: Month } }
) => {
  const params = await props.params;
  const bulletinAvecCotisations = await prisma.bulletin.findUniqueOrThrow({
    where: {
      unique_payslip: {
        annee: params.year,
        mois: params.month,
        employeId: "cm37eis4h0000w1edx34npe2t",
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

  return NextResponse.json(bulletinsAvecLignes);
};
