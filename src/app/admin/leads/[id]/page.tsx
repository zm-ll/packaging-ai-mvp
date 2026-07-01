import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AdminLeadEditor } from "@/components/AdminLeadEditor";
import { AdminShell } from "@/components/AdminShell";
import { isAdminPage } from "@/lib/auth";
import { getLead } from "@/lib/db";

function SectionList({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <ul className="plain-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

export default async function AdminLeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminPage())) redirect("/admin/login");

  const resolvedParams = await params;
  const lead = await getLead(resolvedParams.id);
  if (!lead) notFound();

  return (
    <AdminShell>
      <div className="section-head">
        <div>
          <h1>{lead.productName}</h1>
          <p>
            {lead.category} · {new Date(lead.createdAt).toLocaleString("zh-CN")}
          </p>
        </div>
        <Link className="button secondary" href="/admin/leads">
          返回列表
        </Link>
      </div>

      <div className="grid three" style={{ marginBottom: 18 }}>
        <article className="card">
          <h3>客户信息</h3>
          <p>微信：{lead.wechat || "未填写"}</p>
          <p>电话：{lead.phone || "未填写"}</p>
          <p>邮箱：{lead.email || "未填写"}</p>
        </article>
        <article className="card">
          <h3>需求信息</h3>
          <p>渠道：{lead.salesChannels.join("、") || "未填写"}</p>
          <p>客户：{lead.targetCustomers.join("、") || "未填写"}</p>
          <p>风格：{lead.desiredStyles.join("、") || "未填写"}</p>
        </article>
        <article className="card">
          <h3>准备情况</h3>
          <p>尺寸：{lead.hasPackageSize}</p>
          <p>Logo：{lead.hasLogo}</p>
          <p>英文包装：{lead.needsEnglishPackaging}</p>
        </article>
      </div>

      <AdminLeadEditor lead={lead} />

      <section className="section">
        <h2>客户上传图片</h2>
        {lead.uploads.length ? (
          <div className="image-grid">
            {lead.uploads.map((asset) => (
              <figure className="upload-preview" key={asset.id}>
                <img src={asset.url} alt={asset.kind === "currentPackaging" ? "当前包装" : "产品图片"} />
                <div>{asset.kind === "currentPackaging" ? "当前包装图片" : "产品图片"}</div>
              </figure>
            ))}
          </div>
        ) : (
          <p className="notice">客户未上传图片。</p>
        )}
      </section>

      <section className="section">
        <h2>AI诊断报告</h2>
        <div className="grid three">
          <SectionList title="当前包装可能存在的问题" items={lead.diagnosisReport.problems} />
          <SectionList title="推荐升级方向" items={lead.diagnosisReport.upgradeDirections} />
          <SectionList title="推荐视觉风格" items={lead.diagnosisReport.visualStyle} />
          <SectionList title="信息层级建议" items={lead.diagnosisReport.informationHierarchy} />
          <SectionList title="包装结构建议" items={lead.diagnosisReport.structureSuggestions} />
          <SectionList title="销售渠道优化建议" items={lead.diagnosisReport.channelOptimization} />
        </div>
        <div className="card" style={{ marginTop: 16 }}>
          <h3>初步报价区间</h3>
          <p>{lead.diagnosisReport.quoteRange}</p>
          <h3>下一步建议</h3>
          <p>{lead.diagnosisReport.nextStep}</p>
          <p className="muted">线索评分原因：{lead.scoreReason}</p>
        </div>
      </section>

      {lead.concepts.length ? (
        <section className="section">
          <h2>概念方向</h2>
          <div className="grid three">
            {lead.concepts.map((concept) => (
              <article className="card" key={concept.id}>
                <h3>{concept.title}</h3>
                <p><strong>定位：</strong>{concept.positioning}</p>
                <p><strong>视觉：</strong>{concept.visualStyle}</p>
                <p><strong>色彩：</strong>{concept.colorSuggestion}</p>
                <p><strong>文案：</strong>{concept.copywritingAngle}</p>
                <p className="muted">{concept.reason}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {lead.aiContent.followupMessage || lead.aiContent.projectBrief || lead.aiContent.deliveryChecklist ? (
        <section className="section">
          <h2>后台AI辅助内容</h2>
          <div className="grid three">
            {lead.aiContent.followupMessage ? (
              <article className="card">
                <h3>跟进话术</h3>
                <p className="prewrap">微信：{lead.aiContent.followupMessage.wechat}</p>
                <p className="prewrap">邮件：{lead.aiContent.followupMessage.email}</p>
                <p className="prewrap">电话：{lead.aiContent.followupMessage.phone}</p>
              </article>
            ) : null}
            {lead.aiContent.projectBrief ? (
              <article className="card">
                <h3>正式项目Brief</h3>
                <p className="prewrap">{lead.aiContent.projectBrief}</p>
              </article>
            ) : null}
            {lead.aiContent.deliveryChecklist ? (
              <article className="card">
                <h3>交付检查表</h3>
                <ul className="plain-list">
                  {lead.aiContent.deliveryChecklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ) : null}
          </div>
        </section>
      ) : null}
    </AdminShell>
  );
}
