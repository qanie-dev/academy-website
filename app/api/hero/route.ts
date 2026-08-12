import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const hero = await prisma.hero.findFirst();

  return NextResponse.json(hero);
}

export async function PUT(req: Request) {
  const body = await req.json();

  const hero = await prisma.hero.update({
    where: {
      id: 1,
    },
    data: body,
  });

  return NextResponse.json(hero);
}