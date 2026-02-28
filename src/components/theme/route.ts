import { prisma } from "@/lib/themeDB";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { userId, theme } = await req.json();

  await prisma.user.update({
    where: { id: userId },
    data: { theme },
  });

  return NextResponse.json({ success: true });
}