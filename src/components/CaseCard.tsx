import { cases } from "@/lib/constants";

type CaseItem = (typeof cases)[number];

export function CaseCard({ item }: { item: CaseItem }) {
  return (
    <article className="card case-card">
      <div>
        <div className="case-swatch" style={{ background: item.color }}>
          {item.category}
        </div>
        <h3>{item.title}</h3>
        <p className="muted">升级前：{item.before}</p>
      </div>
      <p>
        <strong>升级后：</strong>
        {item.after}
      </p>
    </article>
  );
}
