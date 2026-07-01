import {
  ConceptDirection,
  DiagnosisReport,
  ImageGeneration,
  Lead,
  LeadFormData,
  LeadScore
} from "./types";

function list(values: string[]) {
  return values.length ? values.join("、") : "未填写";
}

export async function generateDiagnosis(input: LeadFormData): Promise<DiagnosisReport> {
  // OpenAI 接入位置：
  // const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  // 将 input 作为结构化上下文传入模型，要求返回 DiagnosisReport JSON。
  const channels = list(input.salesChannels);
  const styles = list(input.desiredStyles);

  return {
    problems: [
      `${input.productName || "该产品"}当前包装可能缺少清晰的主卖点层级，消费者需要更快看懂品类、口味和差异化。`,
      `若主要销售渠道为${channels}，包装正面需要在小图浏览时保持强识别。`,
      "旧包装若图片、Logo、品名和卖点同时抢占视觉中心，会削弱货架和详情页的点击效率。"
    ],
    upgradeDirections: [
      `围绕${input.category}品类建立更明确的产品定位和核心卖点。`,
      `强化${list(input.targetCustomers)}人群的购买理由，例如健康、礼赠、便携或产地信任。`,
      "优先升级正面主视觉、品名层级、卖点表达和系列延展规则。"
    ],
    visualStyle: [
      `推荐采用${styles}方向，避免元素堆叠。`,
      "使用 1 个主识别图形、2-3 个辅助色和稳定的版式网格。",
      input.needsEnglishPackaging === "是"
        ? "英文信息需单独规划层级，避免中英文混排造成拥挤。"
        : "中文卖点应短句化，适合线上缩略图和货架远观。"
    ],
    informationHierarchy: [
      "第一层：品牌或产品名。",
      "第二层：口味、规格、核心卖点。",
      "第三层：产地、工艺、食用场景和背书信息。"
    ],
    structureSuggestions: [
      input.hasPackageSize === "是"
        ? "已有尺寸可先保持结构不变，降低打样和生产风险。"
        : "建议先确认袋型、盒型、容量和陈列方式，再进入正式设计。",
      "若用于礼赠，可增加外盒、腰封或提手结构；若用于电商，可优先优化正面展示面积。"
    ],
    channelOptimization: [
      channels.includes("抖音") || channels.includes("小红书")
        ? "短视频和种草渠道建议强化上镜效果、开箱记忆点和一句话卖点。"
        : "线下或批发渠道建议强化远距离识别和系列陈列统一性。",
      channels.includes("外贸")
        ? "外贸包装需检查英文品名、配料、净含量、条码和目标市场合规表达。"
        : "国内渠道需兼顾详情页首图、货架陈列和复购识别。"
    ],
    quoteRange: "概念方案 199 元；正式包装设计通常 3000-8000 元，按包装复杂度、系列数量和交付范围报价。",
    nextStep: "建议先购买 199 元概念方案，获得 1-3 个视觉方向和包装效果图思路，费用可抵扣正式设计费。"
  };
}

export async function scoreLead(input: LeadFormData): Promise<{ score: LeadScore; reason: string }> {
  let points = 0;
  if (input.budgetRange.includes("3000") || input.budgetRange.includes("5000") || input.budgetRange.includes("8000")) points += 2;
  if (input.expectedTimeline.includes("急") || input.expectedTimeline.includes("周")) points += 1;
  if (input.phone || input.wechat) points += 1;
  if (input.salesChannels.includes("外贸")) points += 1;
  if (input.hasLogo === "是" && input.hasPackageSize === "是") points += 1;

  if (points >= 4) {
    return { score: "高", reason: "预算、联系方式或项目准备度较完整，适合优先跟进。" };
  }
  if (points >= 2) {
    return { score: "中", reason: "已有一定需求信息，建议用概念方案推动进一步沟通。" };
  }
  return { score: "低", reason: "预算或项目信息仍不完整，需要先确认真实需求和决策时间。" };
}

export async function generateConceptDirections(lead: Lead): Promise<ConceptDirection[]> {
  const now = new Date().toISOString();
  return [
    {
      id: crypto.randomUUID(),
      title: "专业质感升级方向",
      positioning: `突出${lead.category}的品质感和可信度，适合${list(lead.salesChannels)}渠道。`,
      visualStyle: `版式简洁、主卖点突出，结合${list(lead.desiredStyles)}中的核心气质。`,
      colorSuggestion: "深绿色、米白、金色或品牌主色作为基础组合。",
      copywritingAngle: "强调原料、产地、工艺和安心感。",
      reason: "适合从旧包装快速升级到更专业、更好卖的商业包装形象。",
      createdAt: now
    },
    {
      id: crypto.randomUUID(),
      title: "年轻社交传播方向",
      positioning: `面向${list(lead.targetCustomers)}，提升线上首图和短视频中的识别度。`,
      visualStyle: "更鲜明的色块、更大的产品名、更轻松的插画或产品场景。",
      colorSuggestion: "高饱和点缀色搭配干净底色，形成可记忆系列色。",
      copywritingAngle: "用一句轻量化口号表达食用场景和情绪价值。",
      reason: "适合抖音、小红书、淘宝等需要快速抓注意力的渠道。",
      createdAt: now
    },
    {
      id: crypto.randomUUID(),
      title: "外贸国际化方向",
      positioning: "建立更清楚的中英文信息层级，增强海外采购和货架展示信任。",
      visualStyle: "国际化版式、清晰品类符号、合规信息预留。",
      colorSuggestion: "克制主色配合高对比文字，兼顾远观和小图。",
      copywritingAngle: "突出品类、口味、规格、核心卖点和目标市场常见表达。",
      reason: "适合有外贸、跨境或海外客户需求的产品。",
      createdAt: now
    }
  ].slice(0, lead.salesChannels.includes("外贸") ? 3 : 2);
}

export async function generateImagePrompts(lead: Lead, concepts: ConceptDirection[]): Promise<ImageGeneration[]> {
  const now = new Date().toISOString();
  return concepts.map((concept) => ({
    id: crypto.randomUUID(),
    leadId: lead.id,
    conceptId: concept.id,
    prompt: [
      `食品包装概念效果图，产品名称：${lead.productName}`,
      `品类：${lead.category}`,
      `方向：${concept.title}`,
      `视觉风格：${concept.visualStyle}`,
      `色彩建议：${concept.colorSuggestion}`,
      "商业包装设计，正面包装展示，干净背景，高质量产品渲染，仅作为概念方向"
    ].join("；"),
    negativePrompt: "不要生成可直接印刷的刀版文件，不要包含虚假认证标识，不要模仿真实品牌商标，不要输出生产源文件",
    status: "pending_review",
    createdAt: now
  }));
}

export async function generateFollowupMessage(lead: Lead) {
  return {
    wechat: `您好，我看了您提交的${lead.productName}包装信息。初步判断包装可以从卖点层级、正面识别和${list(lead.salesChannels)}渠道适配上做升级。我们可以先做 199 元概念方案，给您 1-3 个方向，后续正式设计可抵扣这笔费用。`,
    email: `您好，\n\n感谢提交${lead.productName}的包装诊断需求。我们已生成初步诊断，建议先围绕视觉识别、信息层级和渠道适配进行升级。下一步可购买 199 元概念方案，获得包装升级方向和效果图思路；若进入正式设计，该费用可抵扣设计费。\n\n正式设计会由设计师人工审查，并交付可生产文件。`,
    phone: `先确认客户销售渠道、预算、期望时间和是否已有尺寸。重点说明：199 元概念方案只用于方向确认，不含生产源文件；正式设计 3000-8000 元，人工审查后交付印刷文件。`
  };
}

export async function generateProjectBrief(lead: Lead) {
  return [
    `项目名称：${lead.productName}包装升级设计`,
    `产品品类：${lead.category}`,
    `销售渠道：${list(lead.salesChannels)}`,
    `目标客户：${list(lead.targetCustomers)}`,
    `期望风格：${list(lead.desiredStyles)}`,
    `价格带：${lead.priceBand || "待确认"}`,
    `是否需要英文包装：${lead.needsEnglishPackaging}`,
    `包装尺寸：${lead.hasPackageSize === "是" ? "客户已有尺寸，需复核" : "需协助确认尺寸和结构"}`,
    `Logo：${lead.hasLogo === "是" ? "客户已有 Logo，需检查文件质量" : "需确认是否包含 Logo 优化或设计"}`,
    "交付范围：效果图、包装展开图、印刷 PDF、尺寸信息图；正式文件必须经人工审查后交付。",
    "限制说明：AI 图像仅作为概念方向，不作为最终生产文件。"
  ].join("\n");
}

export async function generateDeliveryChecklist(lead: Lead) {
  return [
    "确认最终包装尺寸、材质、工艺和印刷方式。",
    "检查品牌名、产品名、口味、规格、净含量、配料等信息。",
    lead.needsEnglishPackaging === "是" ? "检查英文品名、卖点和必要合规信息。" : "确认无需英文包装或只保留基础英文辅助信息。",
    "检查出血、刀线、安全距离、图片分辨率和色彩模式。",
    "导出包装效果图、展开图、印刷 PDF 和尺寸信息图。",
    "由设计师人工审查后再交付客户。",
    `记录客户确认状态：${lead.projectStatus}。`
  ];
}
