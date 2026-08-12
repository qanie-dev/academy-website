import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const enquiries = await prisma.enquiry.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(enquiries);
}

export async function POST(req: Request) {
  const body = await req.json();

  const enquiry = await prisma.enquiry.create({
    data: {
      name: body.name,
      email: body.email,
      phone: body.phone,
      program: body.program,
      message: body.message,
    },
  });

  return NextResponse.json(enquiry);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.enquiry.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}