import { DiagnosisForm } from "@/components/DiagnosisForm";
import { PublicShell } from "@/components/PublicShell";

export default function DiagnosisPage() {
  return (
    <PublicShell>
      <section className="page-title">
        <div className="container">
          <h1>免费包装诊断</h1>
          <p>填写产品和渠道信息，上传旧包装或产品图片，系统会生成一份包装升级诊断报告。</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <DiagnosisForm />
        </div>
      </section>
    </PublicShell>
  );
}
