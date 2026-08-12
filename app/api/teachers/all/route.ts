import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const teachers = await prisma.teacher.findMany({
    orderBy: {
      order: "asc",
    },
  });

  return NextResponse.json(teachers);
}

export async function POST(req: Request) {
  const body = await req.json();

  const lastTeacher = await prisma.teacher.findFirst({
    orderBy: {
      order: "desc",
    },
  });

  const teacher = await prisma.teacher.create({
    data: {
      name: body.name,
      subject: body.subject,
      description: body.description,
      image: body.image,
      order: lastTeacher ? lastTeacher.order + 1 : 1,
      featured: body.featured,
    },
  });

  return NextResponse.json(teacher);
}

export async function PUT(req: Request) {
  const body = await req.json();

  for (const teacher of body) {
    await prisma.teacher.update({
      where: {
        id: teacher.id,
      },
      data: {
        name: teacher.name,
        subject: teacher.subject,
        description: teacher.description,
        image: teacher.image,
        featured: teacher.featured,
      },
    });
  }

  return NextResponse.json({
    success: true,
  });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.teacher.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}