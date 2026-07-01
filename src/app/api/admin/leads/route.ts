import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { listLeads } from "@/lib/db";

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "未登录。" }, { status: 401 });
  }

  const leads = await listLeads();
  return NextResponse.json({ leads });
}
