import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { generateDiagnosis, scoreLead } from "@/lib/ai";
import { createLead } from "@/lib/db";
import { parseLeadForm } from "@/lib/form";
import { Lead, UploadAsset } from "@/lib/types";

export const runtime = "nodejs";

function safeFilename(name: string) {
  return name.replace(/[^\w.-]/g, "_");
}

async function saveUpload(file: File | null, kind: UploadAsset["kind"]) {
  if (!file || file.size === 0) return null;

  const bytes = new Uint8Array(await file.arrayBuffer());
  const id = crypto.randomUUID();
  const filename = `${id}-${safeFilename(file.name || `${kind}.png`)}`;

  if (process.env.VERCEL) {
    const contentType = file.type || "application/octet-stream";
    return {
      id,
      kind,
      filename,
      url: `data:${contentType};base64,${Buffer.from(bytes).toString("base64")}`,
      uploadedAt: new Date().toISOString()
    } satisfies UploadAsset;
  }

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(path.join(uploadDir, filename), bytes);

  return {
    id,
    kind,
    filename,
    url: `/uploads/${filename}`,
    uploadedAt: new Date().toISOString()
  } satisfies UploadAsset;
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const input = parseLeadForm(formData);

  if (!input.productName) {
    return NextResponse.json({ error: "请填写产品名称。" }, { status: 400 });
  }

  if (!input.wechat && !input.phone && !input.email) {
    return NextResponse.json({ error: "请至少填写一种联系方式。" }, { status: 400 });
  }

  const currentPackaging = await saveUpload(formData.get("currentPackaging") as File | null, "currentPackaging");
  const productImage = await saveUpload(formData.get("productImage") as File | null, "product");
  const diagnosisReport = await generateDiagnosis(input);
  const leadScore = await scoreLead(input);
  const now = new Date().toISOString();

  const lead: Lead = {
    id: crypto.randomUUID(),
    ...input,
    createdAt: now,
    updatedAt: now,
    uploads: [currentPackaging, productImage].filter((item): item is UploadAsset => Boolean(item)),
    diagnosisReport,
    score: leadScore.score,
    scoreReason: leadScore.reason,
    paymentStatus: "未付款",
    conceptStatus: "未生成",
    projectStatus: "未转化",
    adminNotes: "",
    concepts: [],
    imageGenerations: [],
    aiContent: {}
  };

  await createLead(lead);
  return NextResponse.json({ id: lead.id, diagnosisReport: lead.diagnosisReport });
}
