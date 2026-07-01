import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { getLead } from "@/lib/db";

export default async function SubmittedPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const lead = resolvedSearchParams.id ? await getLead(resolvedSearchParams.id) : null;

  return (
    <PublicShell>
      <section className="page-title">
        <div className="container">
          <h1>诊断报告已生成</h1>
          <p>我们已经收到你的需求。下面是免费诊断摘要，完整信息会进入后台线索系统。</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {!lead ? (
            <div className="card">
              <p>没有找到对应报告，请返回重新提交。</p>
              <Link className="button" href="/diagnosis">
                返回诊断页
              </Link>
            </div>
          ) : (
            <div className="grid three">
              <article className="card">
                <h3>当前包装可能存在的问题</h3>
                <ul className="plain-list">
                  {lead.diagnosisReport.problems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="card">
                <h3>推荐升级方向</h3>
                <ul className="plain-list">
                  {lead.diagnosisReport.upgradeDirections.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="card">
                <h3>下一步建议</h3>
                <p>{lead.diagnosisReport.nextStep}</p>
                <Link className="button" href="/contact">
                  咨询199元概念方案
                </Link>
              </article>
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
