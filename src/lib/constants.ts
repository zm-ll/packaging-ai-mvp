export const categories = ["零食", "坚果", "茶饮", "咖啡", "地方特产", "其他"] as const;

export const salesChannelOptions = ["淘宝", "抖音", "小红书", "线下批发", "外贸", "其他"];
export const targetCustomerOptions = ["年轻人", "家庭", "儿童", "送礼", "海外客户", "其他"];
export const packagingStyleOptions = ["高级", "年轻", "简约", "国潮", "礼品感", "国际化", "其他"];

export const paymentStatuses = ["未付款", "已付款", "已退款"] as const;
export const conceptStatuses = ["未生成", "生成中", "待审核", "已通过", "已发送", "需重做"] as const;
export const projectStatuses = ["未转化", "已报价", "已成交", "设计中", "待客户确认", "已交付"] as const;
export const scoreOptions = ["高", "中", "低"] as const;

export const cases = [
  {
    title: "坚果礼盒升级",
    category: "坚果 / 送礼",
    before: "信息拥挤、礼品感不足",
    after: "统一主视觉、强化高端礼赠场景",
    color: "#2f6f5e"
  },
  {
    title: "地方特产年轻化",
    category: "地方特产 / 抖音",
    before: "土特产感强、线上识别弱",
    after: "保留产地记忆，加入更年轻的图形系统",
    color: "#d85c36"
  },
  {
    title: "外贸饼干国际化",
    category: "零食 / 外贸",
    before: "英文信息不完整、货架辨识度弱",
    after: "重做英文卖点层级，适配海外渠道",
    color: "#3458a4"
  },
  {
    title: "茶饮简约化",
    category: "茶饮 / 线下批发",
    before: "品类气质模糊、版面老旧",
    after: "建立系列色和清晰品名层级",
    color: "#927343"
  }
];
