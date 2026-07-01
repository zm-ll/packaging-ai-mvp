export type ProductCategory =
  | "零食"
  | "坚果"
  | "茶饮"
  | "咖啡"
  | "地方特产"
  | "其他";

export type LeadScore = "高" | "中" | "低";
export type PaymentStatus = "未付款" | "已付款" | "已退款";
export type ConceptStatus =
  | "未生成"
  | "生成中"
  | "待审核"
  | "已通过"
  | "已发送"
  | "需重做";
export type ProjectStatus =
  | "未转化"
  | "已报价"
  | "已成交"
  | "设计中"
  | "待客户确认"
  | "已交付";
export type ImageReviewStatus = "pending_review" | "sendable" | "sent" | "needs_redo";

export type UploadAsset = {
  id: string;
  kind: "currentPackaging" | "product";
  filename: string;
  url: string;
  uploadedAt: string;
};

export type DiagnosisReport = {
  problems: string[];
  upgradeDirections: string[];
  visualStyle: string[];
  informationHierarchy: string[];
  structureSuggestions: string[];
  channelOptimization: string[];
  quoteRange: string;
  nextStep: string;
};

export type LeadFormData = {
  productName: string;
  category: ProductCategory;
  salesChannels: string[];
  targetCustomers: string[];
  priceBand: string;
  desiredStyles: string[];
  hasPackageSize: string;
  hasLogo: string;
  needsEnglishPackaging: string;
  budgetRange: string;
  expectedTimeline: string;
  wechat: string;
  phone: string;
  email: string;
  notes: string;
};

export type ConceptDirection = {
  id: string;
  title: string;
  positioning: string;
  visualStyle: string;
  colorSuggestion: string;
  copywritingAngle: string;
  reason: string;
  createdAt: string;
};

export type ImageGeneration = {
  id: string;
  leadId: string;
  conceptId?: string;
  prompt: string;
  negativePrompt: string;
  imageUrl?: string;
  status: ImageReviewStatus;
  adminComment?: string;
  createdAt: string;
  reviewedAt?: string;
};

export type AiGeneratedContent = {
  followupMessage?: {
    wechat: string;
    email: string;
    phone: string;
  };
  projectBrief?: string;
  deliveryChecklist?: string[];
};

export type Lead = LeadFormData & {
  id: string;
  createdAt: string;
  updatedAt: string;
  uploads: UploadAsset[];
  diagnosisReport: DiagnosisReport;
  score: LeadScore;
  scoreReason: string;
  paymentStatus: PaymentStatus;
  conceptStatus: ConceptStatus;
  projectStatus: ProjectStatus;
  adminNotes: string;
  concepts: ConceptDirection[];
  imageGenerations: ImageGeneration[];
  aiContent: AiGeneratedContent;
};

export type Database = {
  leads: Lead[];
};
