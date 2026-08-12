import { NextResponse } from "next/server";
import {prisma} from "@/lib/prisma";

export async function GET() {
  const programs = await prisma.program.findMany({
    orderBy: {
      order: "asc",
    },
  });

  return NextResponse.json(programs);
}