import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/AdminShell";
import { isAdminPage } from "@/lib/auth";
import { listLeads } from "@/lib/db";

export default async function AdminLeadsPage() {
  if (!(await isAdminPage())) redirect("/admin/login");

  const leads = await listLeads();

  return (
    <AdminShell>
      <div className="section-head">
        <div>
          <h1>线索列表</h1>
          <p>查看客户提交、AI诊断、付款状态和项目转化状态。</p>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>产品</th>
            <th>品类</th>
            <th>评分</th>
            <th>付款</th>
            <th>概念方案</th>
            <th>正式项目</th>
            <th>提交时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {leads.length ? (
            leads.map((lead) => (
              <tr key={lead.id}>
                <td>
                  <strong>{lead.productName}</strong>
                  <div className="muted">{lead.wechat || lead.phone || lead.email}</div>
                </td>
                <td>{lead.category}</td>
                <td>
                  <span className="badge">{lead.score}</span>
                </td>
                <td>{lead.paymentStatus}</td>
                <td>{lead.conceptStatus}</td>
                <td>{lead.projectStatus}</td>
                <td>{new Date(lead.createdAt).toLocaleString("zh-CN")}</td>
                <td>
                  <Link className="button secondary" href={`/admin/leads/${lead.id}`}>
                    查看详情
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8}>
                <p className="muted">暂无线索。可以先从前台提交一条免费诊断。</p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </AdminShell>
  );
}
