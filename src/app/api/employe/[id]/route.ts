import { prisma } from "@/app/prisma";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  request: NextRequest,
  props: { params: Promise<{ id: string }> }
) => {
  const params = await props.params;
  const employe = await prisma.employe.findUniqueOrThrow({
    where: {
      id: params.id,
    },
  });

  return NextResponse.json(employe);
};
