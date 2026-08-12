import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const programs = await prisma.program.findMany({
    where: {
    featured: true,
    },
    orderBy: {
      order: "asc",
    },
  
  });

  return NextResponse.json(programs);
}

export async function PUT(req: Request) {
  const body = await req.json();

  for (const program of body) {
    await prisma.program.update({
      where: {
        id: program.id,
      },
      data: {
        title: program.title,
        category: program.category,
        description: program.description,
        image: program.image,
        featured:  program.featured,
      },
    });
  }

  return NextResponse.json({
    success: true,
  });
}

export async function POST(req: Request) {
  const body = await req.json();

  const last = await prisma.program.findFirst({
    orderBy: {
      order: "desc",
    },
  });

  const program = await prisma.program.create({
    data: {
      title: body.title,
      category: body.category,
      description: body.description,
      image: body.image,
      order: last ? last.order + 1 : 1,
       featured: body.featured,
    },
  });

  return NextResponse.json(program);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.program.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}