import { prisma } from "@/app/prisma";
import { NextRequest, NextResponse } from "next/server";

export const DELETE = async (
  _request: NextRequest,
  props: { params: Promise<{ id: string }> }
) => {
  const params = await props.params;
  const cotisation = await prisma.cotisation.delete({
    where: {
      id: params.id,
    },
  });

  return NextResponse.json({ cotisation });
};
