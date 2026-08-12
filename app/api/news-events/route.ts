import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET
export async function GET(req: NextRequest) {
  const isAdmin = req.nextUrl.searchParams.get("admin");

  if (isAdmin === "true") {
    const events = await prisma.newsEvent.findMany({
      orderBy: {
        order: "asc",
      },
    });

    return NextResponse.json(events);
  }

  const events = await prisma.newsEvent.findMany({
    where: {
      featured: true,
    },
    orderBy: {
      order: "asc",
    },
  });

  return NextResponse.json(events);
}

// POST
export async function POST(req: Request) {
  const body = await req.json();

  const last = await prisma.newsEvent.findFirst({
    orderBy: {
      order: "desc",
    },
  });

  const event = await prisma.newsEvent.create({
    data: {
      title: body.title,
      description: body.description,
      image: body.image,
      date: body.date,
      order: last ? last.order + 1 : 1,
      featured: body.featured ?? false,
    },
  });

  return NextResponse.json(event);
}

// PUT
export async function PUT(req: Request) {
  const body = await req.json();

  for (const event of body) {
    await prisma.newsEvent.update({
      where: {
        id: event.id,
      },
      data: {
        title: event.title,
        description: event.description,
        image: event.image,
        date: event.date,
        featured: event.featured,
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

  await prisma.newsEvent.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}