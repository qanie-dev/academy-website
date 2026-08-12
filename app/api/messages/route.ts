import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const messages = await prisma.message.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(messages);
}

export async function POST(req: Request) {
  const body = await req.json();

  const message = await prisma.message.create({
    data: {
      name: body.name,
      email: body.email,
      phone: body.phone,
      message: body.message,
    },
  });

  return NextResponse.json(message);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.message.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}