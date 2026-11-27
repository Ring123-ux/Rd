(function (target) {
  "use strict";
  const stages = {
    inquiry: "等待报价",
    quoted: "等待确认",
    accepted: "已确认",
    pattern: "打版中",
    fabric: "选布中",
    sewing: "缝制中",
    shipped: "已寄出",
    completed: "已完成",
    cancelled: "已取消",
  };
  const kinds = {
    theme: "主题晒娃",
    poll: "设计投票",
    meetup: "同城娃聚",
    progress: "手作交流",
  };
  const availability = { open: "接单中", queued: "排期中", rest: "暂休" };
  const field = (key, label, type = "text", options = {}) => ({
    key,
    label,
    type,
    ...options,
  });
  const forms = {
    activity: {
      title: "晒作品 · 交流制作进度",
      action: "event-submit",
      fields: [
        field("text", "想和大家分享什么", "textarea", { max: 1000 }),
        field("photo", "作品或进度照片", "photo"),
      ],
    },
    reference: {
      title: "为我的娃参考设计",
      fields: [
        field("profile_id", "使用我的娃娃档案", "select", {
          source: "profiles",
          required: true,
        }),
        field("prompt", "设计描述", "textarea", { required: true, max: 5000 }),
        field("quality", "试穿画质", "select", {
          options: { low: "快速", medium: "均衡", high: "精细" },
          value: "high",
        }),
      ],
    },
    doll: {
      title: "让大家认识你的娃娃",
      action: "doll-save",
      fields: [
        field("profile_id", "选择娃娃档案", "select", {
          source: "profiles",
          required: true,
        }),
        field("name", "娃娃昵称", "text", { required: true, max: 40 }),
        field("brand", "品牌 / 自制作者", "text", { required: true, max: 60 }),
        field("model", "具体娃体型号", "text", { required: true, max: 80 }),
        field("body_version", "娃体版本 / 特殊体", "text", { max: 60 }),
        field("style", "喜欢的风格", "text", {
          max: 80,
          placeholder: "森系、学院风、古风",
        }),
        field("story", "它的小故事", "textarea", { max: 1000 }),
        field("cover", "公开展示照片", "photo"),
        field("visible", "公开这张娃娃名片", "switch", { value: true }),
      ],
    },
    look: {
      title: "分享一套穿搭",
      action: "post",
      fields: [
        field("text", "这套穿搭的故事", "textarea", { max: 1000 }),
        field("doll_id", "关联公开娃娃名片", "select", { source: "dolls" }),
        field("source", "内容类型", "select", {
          options: { real: "实物穿搭", ai: "AI 设计稿" },
          value: "real",
        }),
        field("brand", "娃体品牌", "text", { max: 60 }),
        field("model", "娃体型号", "text", { max: 80 }),
        field("style", "风格标签", "text", { max: 80 }),
        field("clothing_author", "衣服作者 / 来源", "text", { max: 80 }),
        field("fit", "实穿反馈", "textarea", {
          max: 400,
          placeholder: "腰部略松、抬臂顺畅、袖口偏紧……",
        }),
        field("closure", "穿脱方式", "text", {
          max: 120,
          placeholder: "背部魔术贴，需要拆手穿戴",
        }),
        field("photos", "穿搭照片，最多 3 张", "photos"),
        field("allow_reference", "允许娃友参考这套设计", "switch", {
          value: false,
        }),
      ],
    },
    maker: {
      title: "我的手作工作室",
      action: "maker-save",
      fields: [
        field("style", "擅长风格", "text", { required: true, max: 120 }),
        field("bodies", "熟悉的娃体型号", "text", { max: 200 }),
        field("intro", "介绍与制作特点", "textarea", { max: 1000 }),
        field("price_range", "参考价格区间", "text", {
          max: 80,
          placeholder: "例如：上衣 80～150 元，以实际报价为准",
        }),
        field("availability", "接单状态", "select", {
          options: availability,
          value: "open",
        }),
        field("schedule", "目前档期", "text", { max: 120 }),
        field("works", "选入作品集的动态", "multi", { source: "posts" }),
      ],
    },
    brief: {
      title: "让作者为它做件新衣",
      action: "request-create",
      fields: [
        field("maker_id", "选择手作作者", "select", {
          source: "makers",
          required: true,
        }),
        field("profile_id", "使用哪只娃娃的尺寸", "select", {
          source: "profiles",
          required: true,
        }),
        field("body_type", "娃体型号 / 特殊体补充", "text", { max: 200 }),
        field("title", "想做的衣服", "text", { required: true, max: 80 }),
        field("required_details", "必须保留的细节", "textarea", { max: 1200 }),
        field("acceptable_changes", "接受调整的部分", "textarea", { max: 600 }),
        field("material", "面料偏好", "text", { max: 300 }),
        field("budget", "预算范围", "text", { max: 80 }),
        field("needed_by", "期望完成日期", "date"),
        field("dressing", "穿脱与开合要求", "textarea", { max: 300 }),
        field("measurement_date", "实测记录日期", "date"),
        field("neck", "补充领围 · cm", "number"),
        field("head", "补充头围 · cm", "number"),
        field("hand", "补充手部周长 · cm", "number"),
        field("foot", "补充足长 · cm", "number"),
        field("photos", "服装参考图，最多 3 张", "photos"),
      ],
    },
    quote: {
      title: "确认制作方案与报价",
      action: "request-quote",
      fields: [
        field("price", "报价与费用说明", "text", { required: true, max: 80 }),
        field("material", "确定的面料与辅料", "textarea", {
          required: true,
          max: 300,
        }),
        field("schedule", "约定工期 / 完成日期", "text", {
          required: true,
          max: 200,
        }),
        field("confirmed_sizes", "确认的尺寸与松量", "textarea", {
          required: true,
          max: 1000,
        }),
        field("terms", "包含内容与修改约定", "textarea", {
          required: true,
          max: 1000,
        }),
      ],
    },
    progress: {
      title: "记录这一阶段的制作",
      action: "request-progress",
      fields: [
        field("note", "进度说明", "textarea", { max: 1000 }),
        field("photo", "制作进度照片", "photo"),
      ],
    },
    review: {
      title: "分享这次定制体验",
      action: "review",
      fields: [
        ...["fit", "craft", "communication", "delivery"].map((key, index) =>
          field(
            key,
            ["合身程度", "做工", "沟通", "交付时间"][index],
            "rating",
            { value: 5 },
          ),
        ),
        field("text", "评价内容", "textarea", { max: 600 }),
      ],
    },
    event: {
      title: "一起玩点有趣的",
      action: "event-create",
      fields: [
        field("title", "活动名称", "text", { required: true, max: 80 }),
        field("kind", "活动类型", "select", { options: kinds, value: "theme" }),
        field("group_id", "活动范围", "select", { source: "groups" }),
        field("description", "活动说明", "textarea", { max: 1500 }),
        field("deadline", "截止日期", "date", { required: true }),
        field("location", "地点 / 城市（选填）", "text", { max: 120 }),
        field("options", "投票选项，每行一项", "textarea", {
          max: 365,
          placeholder: "粉色配白色\n奶油黄配浅绿",
        }),
      ],
    },
  };
  function payload(kind, values) {
    const body = { ...values };
    if (kind === "brief") {
      body.extra_sizes = {};
      for (const key of ["neck", "head", "hand", "foot"]) {
        if (body[key] !== "" && body[key] !== undefined)
          body.extra_sizes[key] = Number(body[key]);
        delete body[key];
      }
    }
    if (kind === "look") {
      body.look = Object.fromEntries(
        [
          "doll_id",
          "source",
          "brand",
          "model",
          "style",
          "clothing_author",
          "fit",
          "closure",
          "allow_reference",
        ].map((key) => [key, body[key]]),
      );
      for (const key of Object.keys(body.look)) delete body[key];
    }
    if (kind === "event")
      body.options = (body.options || "")
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean);
    return body;
  }
  const exports = { forms, stages, kinds, availability, payload };
  if (typeof module === "object") module.exports = exports;
  else target.DollFitStudio = exports;
})(typeof window === "object" ? window : this);
