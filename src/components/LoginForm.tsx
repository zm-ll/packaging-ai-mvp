"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: formData.get("password") })
    });

    if (!response.ok) {
      setError("密码不正确。");
      setLoading(false);
      return;
    }

    router.push("/admin/leads");
    router.refresh();
  }

  return (
    <form className="card" onSubmit={submit}>
      <h1>管理员登录</h1>
      <p className="muted">请输入后台密码。本地默认密码为 admin123，部署到 Vercel 时请配置 ADMIN_PASSWORD。</p>
      <div className="field">
        <label htmlFor="password">密码</label>
        <input id="password" name="password" type="password" required />
      </div>
      {error ? <p style={{ color: "#a33b2c" }}>{error}</p> : null}
      <button className="button" type="submit" disabled={loading}>
        {loading ? "登录中..." : "登录"}
      </button>
    </form>
  );
}
