import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { updateImageGeneration } from "@/lib/db";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "未登录。" }, { status: 401 });
  }

  const body = await request.json();
  const action = body.action;
  const status = action === "approve" ? "sendable" : action === "redo" ? "needs_redo" : action === "sent" ? "sent" : null;

  if (!status) {
    return NextResponse.json({ error: "不支持的审核动作。" }, { status: 400 });
  }

  const params = await context.params;
  const updatedLead = await updateImageGeneration(params.id, {
    status,
    adminComment: typeof body.adminComment === "string" ? body.adminComment : "",
    reviewedAt: new Date().toISOString()
  });

  if (!updatedLead) return NextResponse.json({ error: "图片记录不存在。" }, { status: 404 });
  return NextResponse.json({ lead: updatedLead });
}
