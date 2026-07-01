import { PriceCard } from "@/components/PriceCard";
import { PublicShell } from "@/components/PublicShell";

export default function PricingPage() {
  return (
    <PublicShell>
      <section className="page-title">
        <div className="container">
          <h1>服务价格</h1>
          <p>低价概念方案用于确认方向，正式包装设计才交付可生产文件。</p>
        </div>
      </section>
      <section className="section">
        <div className="container grid three">
          <PriceCard title="免费包装诊断" price="0元" items={["包装问题诊断", "视觉升级建议", "渠道优化建议", "初步报价区间"]} />
          <PriceCard
            title="概念方案"
            price="199元"
            highlight
            items={["1-3个概念方向", "概念效果图方向", "后台人工审核后可发送", "可抵扣正式设计费"]}
          />
          <PriceCard
            title="正式包装设计"
            price="3000-8000元"
            items={["设计师人工审查", "交付印刷PDF和展开图", "按复杂度、系列数量和交付范围报价"]}
          />
        </div>
      </section>
      <section className="section alt">
        <div className="container grid three">
          <article className="card">
            <h3>基础版</h3>
            <ul className="plain-list">
              <li>包装效果图</li>
              <li>包装展开图</li>
              <li>印刷PDF</li>
              <li>尺寸信息图</li>
              <li>1轮修改</li>
            </ul>
          </article>
          <article className="card">
            <h3>标准版</h3>
            <ul className="plain-list">
              <li>包装效果图</li>
              <li>包装展开图</li>
              <li>印刷PDF</li>
              <li>尺寸信息图</li>
              <li>包装文案</li>
              <li>工艺建议</li>
              <li>2轮修改</li>
            </ul>
          </article>
          <article className="card">
            <h3>高级版</h3>
            <ul className="plain-list">
              <li>系列包装方向</li>
              <li>效果图</li>
              <li>展开图</li>
              <li>印刷PDF</li>
              <li>尺寸信息图</li>
              <li>工艺建议</li>
              <li>印厂沟通说明</li>
              <li>3轮修改</li>
            </ul>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="container notice">
          概念方案不包含可生产源文件，不可直接用于印刷生产。AI生成图像仅作为概念方向，不作为最终生产文件。正式项目才交付可生产文件，所有正式文件必须经过人工审查后交付。
        </div>
      </section>
    </PublicShell>
  );
}
