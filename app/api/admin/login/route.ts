import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createToken } from "@/lib/jwt";
import bcrypt from "bcrypt";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and Password are required." },
        { status: 400 }
      );
    }

    const admin = await prisma.admin.findUnique({
      where: {
        email,
      },
    });

    if (!admin) {
      return NextResponse.json(
        { message: "Admin not found." },
        { status: 404 }
      );
    }

    // Plain text comparison (we'll replace this with bcrypt later)
    const passwordMatch = await bcrypt.compare(password, admin.password);

if (!passwordMatch) {
  return NextResponse.json(
    { message: "Incorrect password." },
    { status: 401 }
  );
}

    // Create JWT token
    const token = createToken(admin.id);

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
    });

    // Set HTTP-only cookie with the token
    response.cookies.set("adminToken", token, {
      httpOnly: true,
      secure: false, // Change to true when you deploy with HTTPS
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}