import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { getLead, updateLead } from "@/lib/db";
import {
  conceptStatuses,
  paymentStatuses,
  projectStatuses,
  scoreOptions
} from "@/lib/constants";

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "未登录。" }, { status: 401 });
  }

  const params = await context.params;
  const lead = await getLead(params.id);
  if (!lead) return NextResponse.json({ error: "线索不存在。" }, { status: 404 });
  return NextResponse.json({ lead });
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "未登录。" }, { status: 401 });
  }

  const body = await request.json();
  const params = await context.params;
  const updated = await updateLead(params.id, (lead) => ({
    ...lead,
    score: scoreOptions.includes(body.score) ? body.score : lead.score,
    paymentStatus: paymentStatuses.includes(body.paymentStatus) ? body.paymentStatus : lead.paymentStatus,
    conceptStatus: conceptStatuses.includes(body.conceptStatus) ? body.conceptStatus : lead.conceptStatus,
    projectStatus: projectStatuses.includes(body.projectStatus) ? body.projectStatus : lead.projectStatus,
    adminNotes: typeof body.adminNotes === "string" ? body.adminNotes : lead.adminNotes,
    updatedAt: new Date().toISOString()
  }));

  if (!updated) return NextResponse.json({ error: "线索不存在。" }, { status: 404 });
  return NextResponse.json({ lead: updated });
}
