"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  categories,
  packagingStyleOptions,
  salesChannelOptions,
  targetCustomerOptions
} from "@/lib/constants";

function CheckGroup({ name, options }: { name: string; options: string[] }) {
  return (
    <div className="checks">
      {options.map((option) => (
        <label className="check-pill" key={option}>
          <input type="checkbox" name={name} value={option} />
          {option}
        </label>
      ))}
    </div>
  );
}

export function DiagnosisForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/leads", {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      setError(payload.error || "提交失败，请稍后再试。");
      setLoading(false);
      return;
    }

    const payload = await response.json();
    router.push(`/diagnosis/submitted?id=${payload.id}`);
  }

  return (
    <form className="card form-grid" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="productName">产品名称</label>
        <input id="productName" name="productName" required placeholder="例如：每日坚果礼盒" />
      </div>

      <div className="field">
        <label htmlFor="category">产品品类</label>
        <select id="category" name="category" required>
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="currentPackaging">当前包装图片上传</label>
        <input id="currentPackaging" name="currentPackaging" type="file" accept="image/*" />
      </div>

      <div className="field">
        <label htmlFor="productImage">产品图片上传</label>
        <input id="productImage" name="productImage" type="file" accept="image/*" />
      </div>

      <div className="field full">
        <label>销售渠道</label>
        <CheckGroup name="salesChannels" options={salesChannelOptions} />
      </div>

      <div className="field full">
        <label>目标客户</label>
        <CheckGroup name="targetCustomers" options={targetCustomerOptions} />
      </div>

      <div className="field">
        <label htmlFor="priceBand">产品价格带</label>
        <input id="priceBand" name="priceBand" placeholder="例如：19.9-39.9 元 / 盒" />
      </div>

      <div className="field">
        <label htmlFor="budgetRange">预算范围</label>
        <input id="budgetRange" name="budgetRange" placeholder="例如：3000-5000 元" />
      </div>

      <div className="field full">
        <label>希望的包装风格</label>
        <CheckGroup name="desiredStyles" options={packagingStyleOptions} />
      </div>

      <div className="field">
        <label htmlFor="hasPackageSize">是否已有包装尺寸</label>
        <select id="hasPackageSize" name="hasPackageSize">
          <option>否</option>
          <option>是</option>
          <option>不确定</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="hasLogo">是否已有logo</label>
        <select id="hasLogo" name="hasLogo">
          <option>否</option>
          <option>是</option>
          <option>需要优化</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="needsEnglishPackaging">是否需要英文包装</label>
        <select id="needsEnglishPackaging" name="needsEnglishPackaging">
          <option>否</option>
          <option>是</option>
          <option>不确定</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="expectedTimeline">期望完成时间</label>
        <input id="expectedTimeline" name="expectedTimeline" placeholder="例如：2周内 / 本月内" />
      </div>

      <div className="field">
        <label htmlFor="wechat">微信</label>
        <input id="wechat" name="wechat" placeholder="微信号" />
      </div>

      <div className="field">
        <label htmlFor="phone">电话</label>
        <input id="phone" name="phone" placeholder="手机号" />
      </div>

      <div className="field">
        <label htmlFor="email">邮箱</label>
        <input id="email" name="email" type="email" placeholder="name@example.com" />
      </div>

      <div className="field full">
        <label htmlFor="notes">备注</label>
        <textarea id="notes" name="notes" placeholder="补充产品卖点、竞品、渠道要求、生产限制等信息" />
      </div>

      <div className="field full notice">
        提交后会生成免费包装诊断报告。AI 生成图像仅作为概念方向，不作为最终生产文件；正式文件会由设计师人工审查后交付。
      </div>

      {error ? <p className="field full" style={{ color: "#a33b2c" }}>{error}</p> : null}

      <div className="field full">
        <button className="button" type="submit" disabled={loading}>
          {loading ? "正在生成诊断..." : "免费获取包装诊断"}
        </button>
      </div>
    </form>
  );
}
