import { NextRequest, NextResponse } from "next/server";
import { generateConceptDirections, generateImagePrompts } from "@/lib/ai";
import { isAdminRequest } from "@/lib/auth";
import { getLead, updateLead } from "@/lib/db";

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "未登录。" }, { status: 401 });
  }

  const params = await context.params;
  const lead = await getLead(params.id);
  if (!lead) return NextResponse.json({ error: "线索不存在。" }, { status: 404 });

  const concepts = await generateConceptDirections(lead);
  const imageGenerations = await generateImagePrompts(lead, concepts);
  const updated = await updateLead(params.id, (current) => ({
    ...current,
    concepts,
    imageGenerations: [...imageGenerations, ...current.imageGenerations],
    conceptStatus: "待审核",
    updatedAt: new Date().toISOString()
  }));

  return NextResponse.json({ lead: updated });
}
