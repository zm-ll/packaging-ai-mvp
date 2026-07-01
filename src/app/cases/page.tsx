import { CaseCard } from "@/components/CaseCard";
import { PublicShell } from "@/components/PublicShell";
import { cases } from "@/lib/constants";

export default function CasesPage() {
  return (
    <PublicShell>
      <section className="page-title">
        <div className="container">
          <h1>案例展示</h1>
          <p>第一版使用概念案例展示包装升级的常见商业方向，后续可替换为真实项目。</p>
        </div>
      </section>
      <section className="section">
        <div className="container grid four">
          {cases.map((item) => (
            <CaseCard item={item} key={item.title} />
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
