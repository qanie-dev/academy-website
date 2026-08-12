import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const teachers = await prisma.teacher.findMany({
    where: {
      featured: true,
    },
    orderBy: {
      order: "asc",
    },
  });

  return NextResponse.json(teachers);
}