import { LeadFormData, ProductCategory } from "./types";

export function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function getStrings(formData: FormData, key: string) {
  return formData
    .getAll(key)
    .filter((value): value is string => typeof value === "string")
    .map((value) => value.trim())
    .filter(Boolean);
}

export function parseLeadForm(formData: FormData): LeadFormData {
  return {
    productName: getString(formData, "productName"),
    category: (getString(formData, "category") || "其他") as ProductCategory,
    salesChannels: getStrings(formData, "salesChannels"),
    targetCustomers: getStrings(formData, "targetCustomers"),
    priceBand: getString(formData, "priceBand"),
    desiredStyles: getStrings(formData, "desiredStyles"),
    hasPackageSize: getString(formData, "hasPackageSize"),
    hasLogo: getString(formData, "hasLogo"),
    needsEnglishPackaging: getString(formData, "needsEnglishPackaging"),
    budgetRange: getString(formData, "budgetRange"),
    expectedTimeline: getString(formData, "expectedTimeline"),
    wechat: getString(formData, "wechat"),
    phone: getString(formData, "phone"),
    email: getString(formData, "email"),
    notes: getString(formData, "notes")
  };
}
