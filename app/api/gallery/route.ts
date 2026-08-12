import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const gallery = await prisma.gallery.findMany({
    where: {
    featured: true,
    },
    orderBy: {
      order: "asc",
    },
  });

  return NextResponse.json(gallery);
}