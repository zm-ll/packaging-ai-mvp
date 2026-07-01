import Link from "next/link";
import { CaseCard } from "@/components/CaseCard";
import { PriceCard } from "@/components/PriceCard";
import { PublicShell } from "@/components/PublicShell";
import { cases } from "@/lib/constants";

const flow = ["提交需求", "AI诊断", "概念方案", "正式设计", "文件交付"];

export default function HomePage() {
  return (
    <PublicShell>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>让你的产品包装看起来更专业、更好卖</h1>
            <p>
              上传旧包装或产品信息，获得AI辅助包装升级诊断。适合食品、零食、茶饮、地方特产和外贸产品。正式项目由设计师审查，交付可生产包装文件。
            </p>
            <div className="hero-actions">
              <Link className="button" href="/diagnosis">
                免费获取包装诊断
              </Link>
              <Link className="button secondary" href="/pricing">
                查看服务价格
              </Link>
            </div>
          </div>
          <div className="hero-board" aria-label="包装概念示意">
            <div className="mock-pack">
              <span>AI + 设计师审查</span>
              <strong>
                食品包装
                <br />
                升级概念
              </strong>
              <p>诊断报告 / 概念方向 / 正式可生产文件</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>概念案例</h2>
              <p>用于展示包装升级的典型方向，帮助客户快速理解服务价值。</p>
            </div>
            <Link href="/cases" className="button secondary">
              查看更多
            </Link>
          </div>
          <div className="grid four">
            {cases.map((item) => (
              <CaseCard item={item} key={item.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>服务流程</h2>
              <p>从低门槛诊断到正式设计交付，每一步都有人工确认边界。</p>
            </div>
          </div>
          <div className="flow">
            {flow.map((item, index) => (
              <div className="flow-step" key={item}>
                <b>{index + 1}</b>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>价格结构</h2>
              <p>免费诊断降低首次沟通门槛，概念方案帮助客户进入正式项目。</p>
            </div>
          </div>
          <div className="grid three">
            <PriceCard title="免费包装诊断" price="0元" items={["AI辅助诊断报告", "升级方向建议", "初步报价区间"]} />
            <PriceCard
              title="概念方案"
              price="199元"
              highlight
              items={["1-3个概念方向", "图像提示词/概念效果图进入后台审核", "费用可抵扣正式设计费"]}
            />
            <PriceCard
              title="正式包装设计"
              price="3000-8000元"
              items={["设计师人工审查", "交付可生产文件", "按复杂度和系列数量报价"]}
            />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
