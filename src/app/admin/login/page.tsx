import { redirect } from "next/navigation";
import { LoginForm } from "@/components/LoginForm";
import { isAdminPage } from "@/lib/auth";

export default async function AdminLoginPage() {
  if (await isAdminPage()) redirect("/admin/leads");

  return (
    <div className="login-box">
      <LoginForm />
    </div>
  );
}
