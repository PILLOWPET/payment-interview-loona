import { prisma } from "@/app/prisma";
import { NextResponse } from "next/server";

export const GET = async () => {
  const employes = await prisma.employe.findMany();
  return NextResponse.json(employes);
};
