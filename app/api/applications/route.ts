import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();

  const application = await prisma.application.create({
    data: {
      name: body.name,
      email: body.email,
      phone: body.phone,
      program: body.program,
      qualification: body.qualification,
      passingYear: body.passingYear,
      message: body.message,
    },
  });

  return NextResponse.json(application);
}