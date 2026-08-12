import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET
export async function GET(req: NextRequest) {
  const isAdmin = req.nextUrl.searchParams.get("admin");

  if (isAdmin === "true") {
    const students = await prisma.risingStar.findMany({
      orderBy: {
        order: "asc",
      },
    });

    return NextResponse.json(students);
  }

  const students = await prisma.risingStar.findMany({
    where: {
      featured: true,
    },
    orderBy: {
      order: "asc",
    },
  });

  return NextResponse.json(students);
}

// POST
export async function POST(req: Request) {
  const body = await req.json();

  const lastStudent = await prisma.risingStar.findFirst({
    orderBy: {
      order: "desc",
    },
  });

  const student = await prisma.risingStar.create({
    data: {
      name: body.name,
      program: body.program,
      position: body.position,
      image: body.image,
      order: lastStudent ? lastStudent.order + 1 : 1,
      featured: body.featured ?? false,
    },
  });

  return NextResponse.json(student);
}

// PUT
export async function PUT(req: Request) {
  const body = await req.json();

  for (const student of body) {
    await prisma.risingStar.update({
      where: {
        id: student.id,
      },
      data: {
        name: student.name,
        program: student.program,
        position: student.position,
        image: student.image,
        featured: student.featured,
      },
    });
  }

  return NextResponse.json({
    success: true,
  });
}

// DELETE
export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.risingStar.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}