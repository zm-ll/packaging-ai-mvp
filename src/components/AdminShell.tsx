import Link from "next/link";
import { LogoutButton } from "./LogoutButton";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-layout">
      <aside className="admin-side">
        <h2>包装后台</h2>
        <p style={{ color: "#aebdb7", lineHeight: 1.7 }}>线索、诊断报告、概念方案和人工审核。</p>
        <Link href="/admin/leads">线索列表</Link>
        <Link href="/">返回前台</Link>
        <LogoutButton />
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
