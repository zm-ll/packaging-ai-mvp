"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  conceptStatuses,
  paymentStatuses,
  projectStatuses,
  scoreOptions
} from "@/lib/constants";
import { Lead } from "@/lib/types";

function SelectField({
  label,
  name,
  value,
  options
}: {
  label: string;
  name: string;
  value: string;
  options: readonly string[];
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} defaultValue={value}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

export function AdminLeadEditor({ lead }: { lead: Lead }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy("save");
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const response = await fetch(`/api/admin/leads/${lead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        score: formData.get("score"),
        paymentStatus: formData.get("paymentStatus"),
        conceptStatus: formData.get("conceptStatus"),
        projectStatus: formData.get("projectStatus"),
        adminNotes: formData.get("adminNotes")
      })
    });
    setBusy("");
    setMessage(response.ok ? "已保存。" : "保存失败。");
    router.refresh();
  }

  async function generateConcepts() {
    setBusy("concepts");
    const response = await fetch(`/api/admin/leads/${lead.id}/concepts`, { method: "POST" });
    setBusy("");
    setMessage(response.ok ? "已生成概念方向和图像提示词，状态为待审核。" : "生成失败。");
    router.refresh();
  }

  async function generateAiContent() {
    setBusy("ai");
    const response = await fetch(`/api/admin/leads/${lead.id}/ai`, { method: "POST" });
    setBusy("");
    setMessage(response.ok ? "已生成跟进话术、项目Brief和交付检查表。" : "生成失败。");
    router.refresh();
  }

  async function reviewImage(imageId: string, action: "approve" | "redo" | "sent") {
    setBusy(imageId + action);
    const response = await fetch(`/api/admin/images/${imageId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action })
    });
    setBusy("");
    setMessage(response.ok ? "审核状态已更新。" : "审核失败。");
    router.refresh();
  }

  return (
    <>
      <form className="card" onSubmit={save}>
        <h2>线索管理</h2>
        <div className="status-grid">
          <SelectField label="客户意向评分" name="score" value={lead.score} options={scoreOptions} />
          <SelectField label="付款状态" name="paymentStatus" value={lead.paymentStatus} options={paymentStatuses} />
          <SelectField label="概念方案状态" name="conceptStatus" value={lead.conceptStatus} options={conceptStatuses} />
          <SelectField label="正式项目状态" name="projectStatus" value={lead.projectStatus} options={projectStatuses} />
        </div>
        <div className="field" style={{ marginTop: 14 }}>
          <label htmlFor="adminNotes">管理员备注</label>
          <textarea id="adminNotes" name="adminNotes" defaultValue={lead.adminNotes} />
        </div>
        <div className="admin-actions">
          <button className="button" type="submit" disabled={busy === "save"}>
            保存状态
          </button>
          <button className="button secondary" type="button" onClick={generateAiContent} disabled={busy === "ai"}>
            生成跟进话术 / Brief / 检查表
          </button>
          <button className="button warn" type="button" onClick={generateConcepts} disabled={busy === "concepts"}>
            生成概念方向
          </button>
        </div>
        {message ? <p className="muted">{message}</p> : null}
      </form>

      {lead.imageGenerations.length ? (
        <section className="card" style={{ marginTop: 18 }}>
          <h2>图像生成记录与人工审核</h2>
          <p className="notice">图像提示词或图像结果默认不自动发送给客户。只有管理员点击审核通过后，状态才会变为可发送。</p>
          <div className="grid">
            {lead.imageGenerations.map((image) => (
              <article className="card" key={image.id}>
                <p>
                  <span className="badge">
                    {image.status === "pending_review"
                      ? "待审核"
                      : image.status === "sendable"
                        ? "可发送"
                        : image.status === "sent"
                          ? "已发送"
                          : "需重做"}
                  </span>
                </p>
                <p className="prewrap">{image.prompt}</p>
                <p className="muted">反向限制：{image.negativePrompt}</p>
                <div className="admin-actions">
                  <button className="button" type="button" onClick={() => reviewImage(image.id, "approve")} disabled={busy === image.id + "approve"}>
                    审核通过
                  </button>
                  <button className="button secondary" type="button" onClick={() => reviewImage(image.id, "sent")} disabled={busy === image.id + "sent" || image.status !== "sendable"}>
                    标记已发送
                  </button>
                  <button className="button warn" type="button" onClick={() => reviewImage(image.id, "redo")} disabled={busy === image.id + "redo"}>
                    需重做
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
