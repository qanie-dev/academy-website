import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const gallery = await prisma.gallery.findMany({
    
    orderBy: {
      order: "asc",
    },
  });

  return NextResponse.json(gallery);
}

export async function POST(req: Request) {
  const body = await req.json();

  const lastImage = await prisma.gallery.findFirst({
    orderBy: {
      order: "desc",
    },
  });

  const image = await prisma.gallery.create({
    data: {
  
      image: body.image,
      alt: body.alt,
      order: lastImage ? lastImage.order + 1 : 1,
      featured: body.featured,
    },
  });

  return NextResponse.json(image);
}

export async function PUT(req: Request) {
  const body = await req.json();

  for (const item of body) {
    await prisma.gallery.update({
      where: {
        id: item.id,
      },
      data: {
      
        image: item.image,
        alt: item.alt,
        featured: item.featured,
      },
    });
  }

  return NextResponse.json({
    success: true,
  });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.gallery.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}