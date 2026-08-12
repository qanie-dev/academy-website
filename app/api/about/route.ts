import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const about = await prisma.about.findFirst();

  return NextResponse.json(about);
}

export async function PUT(req: Request) {
  const body = await req.json();

  const about = await prisma.about.update({
    where: {
      id: 1,
    },
    data: body,
  });

  return NextResponse.json(about);
}