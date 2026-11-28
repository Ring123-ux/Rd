/* Editorial illustrations only. Never copy private community records into this file. */
(function (target) {
  "use strict";
  const author = {
    id: "preview-editorial",
    display_name: "娃衣小筑 · 风格示例",
    avatar: "",
  };
  const themes = [
    {
      key: "garden",
      title: "把春天穿在身上",
      model: "六分比例示意",
      style: "森系",
      description:
        "奶油白花边、鼠尾草绿外搭与粉色裙摆。从喜欢的配色开始，慢慢搭配一套花园小衣裳。",
    },
    {
      key: "school",
      title: "放学后的小约定",
      model: "四分比例示意",
      style: "学院风",
      description:
        "复古莓色外套、米色衬衫与百褶裙。领结和袜边的色彩呼应，让日常搭配也有一点仪式感。",
    },
    {
      key: "moon",
      title: "给月亮写一封信",
      model: "六分比例示意",
      style: "礼服",
      description:
        "雾蓝薄纱和细小星点组成一件轻盈长裙。示意图展示配色与轮廓，具体材料与合身程度需和作者沟通。",
    },
  ];
  const looks = themes.map((theme) => ({
    id: "preview-look-" + theme.key,
    text: theme.title,
    description: theme.description,
    author,
    photos: ["assets/atelier/" + theme.key + ".svg"],
    saved: false,
    preview: true,
    look: {
      source: "preview",
      brand: "风格参考",
      model: theme.model,
      style: theme.style,
      clothing_author: "站内编辑示意",
      fit: "未做实物合身验证，不作为量体或裁衣依据。",
      closure: "穿脱与开合方式需按实际娃体确认。",
      allow_reference: false,
    },
  }));
  const dolls = [
    {
      id: "preview-doll-garden",
      name: "一张属于它的小名片",
      brand: "娃体参考",
      model: "六分比例示意",
      style: "森系",
      story:
        "真实名片可以填写品牌、型号、特殊体与小故事，再选择你愿意公开的一张照片。这里是功能示意，没有对应的真实玩家。",
      cover: looks[0].photos[0],
      posts: [looks[0], looks[2]],
    },
    {
      id: "preview-doll-school",
      name: "找到同娃体的朋友",
      brand: "娃体参考",
      model: "四分比例示意",
      style: "学院风",
      story:
        "按型号和风格寻找同好，交流穿搭与穿脱经验。实际娃体尺寸与关节结构以实测为准。这里是功能示意。",
      cover: looks[1].photos[0],
      posts: [looks[1]],
    },
  ].map((item) => ({
    ...item,
    owner: author,
    preview: true,
    mine: false,
    visible: true,
    followed: false,
  }));
  const makers = [
    {
      preview: true,
      user: {
        ...author,
        id: "preview-maker-guide",
        display_name: "一间手作工作室的模样",
      },
      style: "把想象，慢慢做成小衣裳",
      bodies: "展示作者熟悉的品牌与娃体型号",
      intro:
        "这里可查看作者作品、擅长风格和档期；带着设计图和实测尺寸发起咨询，确认材料、松量、工期与报价。此卡为功能示意，不代表真实作者或接单承诺。",
      availability: "preview",
      price_range: "价格以作者实际报价为准",
      schedule: "登录后查看作者填写的档期",
      portfolio: looks.map((look) => ({
        post_id: look.id,
        photo: look.photos[0],
        look: look.look,
      })),
      reviews: [],
      followed: false,
    },
  ];
  const events = [
    {
      id: "preview-event-guide",
      preview: true,
      title: "一起，做一套春日衣裳",
      kind: "theme",
      description:
        "主题晒娃、配色投票、同城娃聚，也可以在小群里分享制作进度。此处为活动功能示意，没有真实报名或投票记录。",
      date: "活动日期由发起人填写",
      location: "线上交流或自选城市",
      closed: true,
      choices: [],
      entries: [],
      participants: 0,
    },
  ];
  const collections = { dolls, looks, makers, requests: [], events };
  function list(section, params) {
    return (collections[section] || []).filter((item) => {
      const data = section === "looks" ? item.look : item;
      return (
        ["brand", "model", "style"].every(
          (key) =>
            !params.get(key) ||
            String(data[key] || "")
              .toLowerCase()
              .includes(params.get(key).toLowerCase()),
        ) &&
        (!params.get("source") || data.source === params.get("source"))
      );
    });
  }
  function find(kind, id) {
    return (
      collections[
        { doll: "dolls", look: "looks", maker: "makers", event: "events" }[kind]
      ] || []
    ).find((item) => (kind === "maker" ? item.user.id : item.id) === id);
  }
  target.DollFitPreview = {
    list,
    find,
    lookCount: looks.length,
    dollCount: dolls.length,
  };
})(typeof window === "object" ? window : this);
