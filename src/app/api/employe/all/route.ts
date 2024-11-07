import { prisma } from "@/app/prisma";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest) => {
  const employes = await prisma.employe.findMany();
  return NextResponse.json(employes);
};
