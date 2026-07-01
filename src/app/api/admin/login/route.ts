import { NextRequest, NextResponse } from "next/server";
import { createSessionResponse, verifyPassword } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { password } = await request.json();
  if (!verifyPassword(password || "")) {
    return NextResponse.json({ error: "密码不正确。" }, { status: 401 });
  }
  return createSessionResponse();
}
