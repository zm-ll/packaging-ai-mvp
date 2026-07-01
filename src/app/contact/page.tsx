import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";

export default function ContactPage() {
  return (
    <PublicShell>
      <section className="page-title">
        <div className="container">
          <h1>联系方式</h1>
          <p>你可以先提交免费诊断，也可以直接咨询概念方案和正式设计报价。</p>
        </div>
      </section>
      <section className="section">
        <div className="container grid three">
          <article className="card">
            <h3>微信</h3>
            <p className="muted">请在此处替换为你的微信号或二维码。</p>
            <strong>packaging-ai</strong>
          </article>
          <article className="card">
            <h3>电话</h3>
            <p className="muted">适合确认预算、时间和包装尺寸。</p>
            <strong>138-0000-0000</strong>
          </article>
          <article className="card">
            <h3>邮箱</h3>
            <p className="muted">适合发送旧包装、刀版、竞品参考。</p>
            <strong>hello@example.com</strong>
          </article>
        </div>
        <div className="container" style={{ marginTop: 18 }}>
          <Link className="button" href="/diagnosis">
            免费获取包装诊断
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
