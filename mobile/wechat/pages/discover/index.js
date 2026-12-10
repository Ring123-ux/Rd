const social = require("../../services/social");
const api = require("../../services/dollfit");
const { choosePhoto, readPhoto } = require("../../services/photos");
const ui = require("../../services/studio-ui");

const SECTIONS = [
  { key: "dolls", title: "娃娃名片" },
  { key: "looks", title: "穿搭灵感" },
  { key: "makers", title: "手作工作室" },
  { key: "requests", title: "我的定制" },
  { key: "events", title: "一起玩" },
];

Page({
  data: {
    sections: SECTIONS,
    section: "dolls",
    cards: [],
    detail: null,
    editor: false,
    fields: [],
    pageFields: [],
    formPage: 0,
    formPages: 1,
    formTitle: "",
    busy: false,
    error: "",
    brand: "",
    model: "",
    style: "",
    following: false,
    saved: false,
    source: "",
    sourceLabels: ["全部内容", "实物穿搭", "AI 设计稿"],
    sourceIndex: 0,
    more: false,
    stages: ui.stages,
    kinds: ui.kinds,
    availability: ui.availability,
    photoPreviews: [],
    account: null,
  },

  onLoad(query) {
    this.query = query;
    this.local = query.local === "1";
    this.social = social.forMode(this.local);
    this.media = new Map();
    this.setData({
      section: SECTIONS.some((item) => item.key === query.section)
        ? query.section
        : "dolls",
      saved: query.saved === "1",
      following: query.following === "1",
    });
    this.initialise();
  },
  onUnload() {
    this.unloaded = true;
  },

  async initialise() {
    await this.run(async () => {
      this.account = await this.social.bootstrap();
      if(!this.account.features?.social_studio)throw Error("网站服务尚未更新，请先部署 GitHub 最新版本后再使用灵感馆。");
      if (!this.account.user) throw Error("请先在我的档案或社区登录。");
      this.setData({ account: this.account.user });
      if (this.query.same === "1" && this.query.profile) {
        const profile = this.account.profiles?.find(item => item.id === this.query.profile);
        if (profile) {
          const identity = await this.read("doll-draft/" + profile.id).catch(() => null);
          if (identity?.model) this.setData({ brand: identity.brand || "", model: identity.model });
        }
      }
      await this.load(false, this.query.same === "1" && !this.data.model);
      if (this.query.id)
        await this.openDetail({
          currentTarget: {
            dataset: { kind: this.detailKind(), id: this.query.id },
          },
        });
      if (this.query.reference)
        await this.reference({
          currentTarget: { dataset: { id: this.query.reference } },
        });
      if (this.query.action)
        await this.form(this.query.action, {
          profile_id: this.query.profile,
          job_id: this.query.job,
          group_id: this.query.group_id,
        });
    });
  },

  read(path) {
    return this.social.studioRead(path);
  },
  write(path, body, key) {
    return this.social.studioWrite(path, body, key);
  },
  async run(task) {
    if (this.data.busy) return;
    this.setData({ busy: true, error: "" });
    try {
      await task();
    } catch (error) {
      if (!this.unloaded) this.setData({ error: error.message });
    } finally {
      if (!this.unloaded) this.setData({ busy: false });
    }
  },

  detailKind() {
    return {
      dolls: "doll",
      looks: "look",
      makers: "maker",
      requests: "request",
      events: "event",
    }[this.data.section];
  },
  async load(append = false, recommended = false) {
    const params = ["brand", "model", "style"]
      .map((key) => key + "=" + encodeURIComponent(this.data[key]))
      .join("&");
    const extra =
      "&source=" +
      this.data.source +
      "&following=" +
      Number(this.data.following) +
      "&saved=" +
      Number(this.data.saved) +
      (this.query.group_id ? "&group_id=" + this.query.group_id : "") +
      (this.query.owner ? "&owner=" + this.query.owner : "");
    let result;
    if (this.data.section === "looks")
      result = await this.social.filteredFeed(
        params +
          extra +
          (append && this.cursor ? "&before=" + this.cursor : ""),
      );
    else
      result = await this.read(
        (recommended ? "recommendations" : this.data.section) +
          "?" +
          params +
          extra +
          "&bodies=" +
          encodeURIComponent(this.data.model),
      );
    const items =
      result[this.data.section === "looks" ? "posts" : this.data.section] || [];
    const cards = items.map((item) => this.card(item));
    this.cursor = result.next;
    this.setData({
      cards: append ? this.data.cards.concat(cards) : cards,
      more: !!this.cursor,
    });
    await this.hydrateCards();
  },

  card(item) {
    const section = this.data.section;
    const common = { ...item, kind: this.detailKind(), coverSrc: "" };
    if (section === "dolls")
      return {
        ...common,
        title: item.name,
        subtitle: item.owner.display_name + " · " + item.model,
        badge: item.same_body ? "同娃体" : item.style,
        cover: item.cover,
      };
    if (section === "looks")
      return {
        ...common,
        title: item.text || "一套新穿搭",
        subtitle: item.author.display_name,
        badge: item.look?.source === "ai" ? "AI 设计稿" : "实物分享",
        cover: item.photos[0],
        saved: !!item.saved,
      };
    if (section === "makers")
      return {
        ...common,
        id: item.user.id,
        title: item.user.display_name,
        subtitle: item.style,
        badge: ui.availability[item.availability],
        cover: item.portfolio[0]?.photo || item.user.avatar,
      };
    if (section === "requests")
      return {
        ...common,
        title: item.snapshot.title,
        subtitle: item.snapshot.doll_name,
        badge: item.status_label,
        cover: item.photos[0],
      };
    return {
      ...common,
      title: item.title,
      subtitle: item.description,
      badge: ui.kinds[item.kind],
      cover: "",
    };
  },
  async image(path) {
    if (!path) return "";
    if (this.media.has(path)) return this.media.get(path);
    const src = await this.social.photo(path);
    this.media.set(path, src);
    return src;
  },
  async hydrateCards() {
    await Promise.all(
      this.data.cards.map(async (item, index) => {
        try {
          const src = await this.image(item.cover);
          if (!this.unloaded && this.data.cards[index]?.id === item.id)
            this.setData({ ["cards[" + index + "].coverSrc"]: src });
        } catch (_) {}
      }),
    );
  },
  changeSection(event) {
    this.setData({
      section: event.currentTarget.dataset.section,
      detail: null,
    });
    this.run(() => this.load());
  },
  typeFilter(event) {
    this.setData({ [event.currentTarget.dataset.field]: event.detail.value });
  },
  changeSource(event) {
    const sourceIndex = Number(event.detail.value);
    this.setData({ sourceIndex, source: ["", "real", "ai"][sourceIndex] });
    this.run(() => this.load());
  },
  applyFilters() {
    this.run(() => this.load());
  },
  toggleSaved() {
    this.setData({ saved: !this.data.saved });
    this.run(() => this.load());
  },
  toggleFollowing() {
    this.setData({ following: !this.data.following });
    this.run(() => this.load());
  },
  recommendations() {
    this.run(() => this.load(false, true));
  },
  more() {
    this.run(() => this.load(true));
  },

  async openDetail(event) {
    const { kind, id } = event.currentTarget.dataset;
    const task = async () => {
      const item = await this.read(kind + "/" + id);
      this.detailId = id;
      this.detailType = kind;
      const detail = {
        ...item,
        kind,
        title:
          item.name ||
          item.title ||
          item.user?.display_name ||
          item.snapshot?.title ||
          "这一套穿搭",
        photoSources: [],
        rows: [],
        timeline: [],
      };
      if (kind === "doll") {
        detail.photoSources = [item.cover];
        detail.rows = [
          [
            "娃体",
            [item.brand, item.model, item.body_version]
              .filter(Boolean)
              .join(" · "),
          ],
          ["风格", item.style],
          ["小故事", item.story],
        ];
      } else if (kind === "look") {
        detail.photoSources = item.photos;
        detail.rows = [
          [item.look?.source === "ai" ? "AI 设计稿" : "实物分享", item.text],
          ["娃体", item.look?.model],
          ["风格", item.look?.style],
          ["衣服作者", item.look?.clothing_author],
          ["实穿反馈", item.look?.fit],
          ["穿脱方式", item.look?.closure],
        ];
      } else if (kind === "maker") {
        detail.photoSources = item.portfolio.map((work) => work.photo);
        detail.rows = [
          ["擅长风格", item.style],
          ["熟悉娃体", item.bodies],
          ["介绍", item.intro],
          ["接单状态", ui.availability[item.availability]],
          ["档期", item.schedule],
          ["参考价格", item.price_range],
        ];
      } else if (kind === "request") {
        detail.photoSources = item.photos;
        const s = item.snapshot;
        const names = Object.fromEntries(
          (this.account.measurement_fields || []).map((field) => [
            field.key,
            field.name,
          ]),
        );
        detail.rows = [
          ["当前进度", item.status_label],
          ["娃娃", s.doll_name + " · " + s.height_cm + "cm"],
          [
            "玩家填写的实测尺寸",
            Object.entries(s.measurements_cm)
              .map(([key, value]) => (names[key] || key) + " " + value + "cm")
              .join("，") || "尚未录入",
          ],
          [
            "补充尺寸",
            Object.entries(s.extra_sizes)
              .map(
                ([key, value]) =>
                  ({ neck: "领围", head: "头围", hand: "手围", foot: "足长" })[
                    key
                  ] +
                  " " +
                  value +
                  "cm",
              )
              .join("，"),
          ],
          ["实测记录日期", s.measurement_date],
          ["特殊体备注", s.notes],
          ["娃体型号 / 特殊体补充", s.body_type],
          ["必须保留", s.required_details],
          ["可调整", s.acceptable_changes],
          ["面料偏好", s.material],
          ["穿脱要求", s.dressing],
          ["预算", s.budget],
          ["期望日期", s.needed_by],
        ];
        detail.quoteRows = item.quote
          ? [
              ["报价", item.quote.price],
              ["面料", item.quote.material],
              ["确认尺寸与松量", item.quote.confirmed_sizes],
              ["约定工期", item.quote.schedule],
              ["制作与修改约定", item.quote.terms],
            ]
          : [];
        detail.timeline = item.progress.map((log) => ({
          ...log,
          title: ui.stages[log.status],
          time: social.formatTime(log.created_at),
          src: "",
        }));
        detail.nextStage =
          {
            accepted: "pattern",
            pattern: "fabric",
            fabric: "sewing",
            sewing: "shipped",
          }[item.status] || "";
      } else if (kind === "event") {
        detail.rows = [
          [ui.kinds[item.kind], item.description],
          ["截止日期", item.date],
          ["地点", item.location],
          ["参与人数", String(item.participants)],
        ];
      }
      detail.ownMaker = item.user?.id === this.account.user.id;
      detail.ownerSelf = item.owner?.id === this.account.user.id;
      detail.canCancel = ["inquiry", "quoted"].includes(item.status);
      detail.rows = detail.rows
        .filter((row) => row[1])
        .map(([label, value]) => ({ label, value: String(value) }));
      detail.photos = await Promise.all(
        detail.photoSources
          .filter(Boolean)
          .map(async (path) => ({ path, src: await this.image(path) })),
      );
      for (const log of detail.timeline)
        if (log.photo) log.src = await this.image(log.photo);
      if (kind === "event")
        detail.entries = await Promise.all(
          (item.entries || []).map(async (entry) => ({
            ...entry,
            src: entry.photo ? await this.image(entry.photo) : "",
          })),
        );
      this.setData({ detail });
      wx.pageScrollTo({ scrollTop: 0, duration: 0 });
    };
    if (this.data.busy) await task();
    else await this.run(task);
  },
  closeDetail() {
    this.setData({ detail: null });
  },
  preview(event) {
    const src = event.currentTarget.dataset.src;
    if (src) wx.previewImage({ current: src, urls: [src] });
  },

  newContent() {
    this.run(() =>
      this.form(
        {
          dolls: "doll",
          looks: "look",
          makers: "maker",
          requests: "brief",
          events: "event",
        }[this.data.section],
        {
          profile_id: this.query.profile,
          job_id: this.query.job,
          group_id: this.query.group_id,
        },
      ),
    );
  },
  workshop() {
    this.run(() => this.form("maker"));
  },
  editDoll() {
    this.run(() => this.form("doll", this.data.detail));
  },
  consult() {
    this.run(() =>
      this.form("brief", {
        maker_id: this.data.detail.user.id,
        profile_id: this.query.profile,
        job_id: this.query.job,
      }),
    );
  },
  async follow(event) {
    const value = this.data.detail;
    const kind = event.currentTarget.dataset.kind || "doll";
    await this.run(async () => {
      await this.write("follow", {
        kind,
        target_id:
          kind === "doll" ? value.id : value.user?.id || value.owner.id,
        followed:
          kind === "user" && this.detailType === "doll"
            ? !value.owner_followed
            : !value.followed,
      });
      await this.openDetail({
        currentTarget: {
          dataset: { kind: this.detailType, id: this.detailId },
        },
      });
    });
  },
  saveLook(event) {
    const id = event.currentTarget.dataset.id;
    const item =
      this.data.cards.find((row) => row.id === id) || this.data.detail;
    this.run(async () => {
      await this.write("save-look", {
        post_id: Number(id),
        saved: !(item.saved || item.look?.saved),
      });
      if (this.data.detail)
        await this.openDetail({
          currentTarget: { dataset: { kind: "look", id } },
        });
      else await this.load();
    });
  },
  async reference(event) {
    const task = async () => {
      const source = await this.read(
        "reference/" + event.currentTarget.dataset.id,
      );
      await this.form("reference", {
        prompt: source.prompt,
        references: source.references,
      });
    };
    if (this.data.busy) await task();
    else await this.run(task);
  },
  eventAction(event) {
    const kind = event.currentTarget.dataset.action,
      d = this.data.detail;
    const body =
      kind === "vote"
        ? { id: d.id, choice: Number(event.currentTarget.dataset.choice) }
        : { id: d.id, going: !d.going };
    this.run(async () => {
      await this.write(kind, body);
      await this.openDetail({
        currentTarget: { dataset: { kind: "event", id: d.id } },
      });
    });
  },
  contribute() {
    this.run(() => this.form("activity", { id: this.data.detail.id }));
  },
  requestForm(event) {
    const kind = event.currentTarget.dataset.form,
      d = this.data.detail;
    this.run(() =>
      this.form(kind, {
        id: d.id,
        revision: d.revision,
        status: d.nextStage,
        ...(kind === "review" ? d.review : {}),
      }),
    );
  },
  requestAction(event) {
    const d = this.data.detail,
      action = event.currentTarget.dataset.action;
    this.run(async () => {
      await this.write(action, {
        id: d.id,
        revision: d.revision,
        status: "completed",
      });
      await this.openDetail({
        currentTarget: { dataset: { kind: "request", id: d.id } },
      });
    });
  },

  async form(kind, initial = {}) {
    if (kind === "doll" && initial.profile_id)
      initial = {
        ...initial,
        ...(await this.read("doll-draft/" + initial.profile_id)),
      };
    if (kind === "maker" && !initial.style)
      try {
        initial = await this.read("maker/" + this.account.user.id);
      } catch (error) {
        if (error.status !== 404) throw error;
      }
    const [dolls, makers, groups, posts] = await Promise.all([
      this.read("dolls?mine=1"),
      this.read("makers"),
      this.social.groups(),
      this.social.member(this.account.user.id),
    ]);
    const sources = {
      profiles: (this.account.profiles || []).map((v) => ({
        value: v.id,
        label: v.name,
      })),
      dolls: dolls.dolls
        .filter((v) => v.visible)
        .map((v) => ({ value: v.id, label: v.name })),
      makers: makers.makers
        .filter((v) => v.user.id !== this.account.user.id)
        .map((v) => ({ value: v.user.id, label: v.user.display_name })),
      groups: groups.groups.map((v) => ({ value: v.id, label: v.title })),
      posts: posts.posts.map((v) => ({
        value: v.id,
        label: v.text.slice(0, 30) || "我的图片动态",
      })),
    };
    const spec = ui.forms[kind];
    this.formKind = kind;
    this.initial = initial;
    this.formKey = social.keyFor("studio");
    const fields = spec.fields.map((field) => {
      const options =
        field.type === "rating"
          ? [1, 2, 3, 4, 5].map((value) => ({ value, label: value + " 分" }))
          : field.source
            ? sources[field.source]
            : Object.entries(field.options || {}).map(([value, label]) => ({
                value,
                label,
              }));
      if (field.type === "select")
        options.unshift({
          value: "",
          label: field.key === "group_id" ? "社区公开活动" : "请选择",
        });
      const value =
        initial[field.key] ?? field.value ?? (field.type === "multi" ? [] : "");
      return {
        ...field,
        value,
        options: options.map((option) => ({
          ...option,
          checked:
            field.type === "multi" &&
            value.map(String).includes(String(option.value)),
        })),
        optionLabels: options.map((option) => option.label),
        optionIndex: Math.max(
          0,
          options.findIndex((option) => String(option.value) === String(value)),
        ),
        previews: [],
      };
    });
    this.setData({
      editor: true,
      fields,
      formTitle: spec.title,
      formPage: 0,
      formPages: Math.ceil(fields.length / 4),
      error: "",
    });
    this.formPage(0);
  },
  formPage(page) {
    this.setData({
      formPage: page,
      pageFields: this.data.fields
        .slice(page * 4, page * 4 + 4)
        .map((field, index) => ({ ...field, index: page * 4 + index })),
    });
  },
  nextPage() {
    this.formPage(this.data.formPage + 1);
  },
  previousPage() {
    this.formPage(this.data.formPage - 1);
  },
  closeEditor() {
    this.setData({ editor: false, error: "" });
  },
  updateField(event) {
    const index = Number(event.currentTarget.dataset.index),
      field = this.data.fields[index];
    let value = event.detail.value;
    if (field.type === "select" || field.type === "rating")
      value = field.options[Number(value)].value;
    if (field.type === "multi") value = value.map(Number);
    const fields = this.data.fields.map((item, i) =>
      i === index
        ? {
            ...item,
            value,
            optionIndex: ["select", "rating"].includes(field.type)
              ? Number(event.detail.value)
              : item.optionIndex,
          }
        : item,
    );
    if (field.type === "multi")
      fields[index].options = field.options.map((option) => ({
        ...option,
        checked: value.map(String).includes(String(option.value)),
      }));
    this.setData({ fields });
    this.formPage(this.data.formPage);
  },
  chooseWork(event) {
    const index = Number(event.currentTarget.dataset.index),
      field = this.data.fields[index];
    if (!field.options.length) return;
    const start = field.choicePage || 0,
      options = field.options.slice(start, start + 5);
    const labels = options.map(
      (option) =>
        (field.value.includes(Number(option.value)) ? "✓ " : "") + option.label,
    );
    if (field.options.length > 5) labels.push("下一组作品 →");
    wx.showActionSheet({
      itemList: labels,
      success: (result) => {
        if (result.tapIndex === options.length) {
          field.choicePage = start + 5 >= field.options.length ? 0 : start + 5;
          this.chooseWork(event);
          return;
        }
        const value = Number(options[result.tapIndex].value);
        field.value = field.value.includes(value)
          ? field.value.filter((id) => id !== value)
          : field.value.concat(value);
        this.setData({ fields: this.data.fields });
        this.formPage(this.data.formPage);
      },
    });
  },
  async chooseFieldPhoto(event) {
    const index = Number(event.currentTarget.dataset.index);
    if (this.data.busy) return;
    await this.run(async () => {
      const file = await choosePhoto();
      if (!file) return;
      const image = await readPhoto(file),
        field = this.data.fields[index];
      const photos =
        field.type === "photos"
          ? (Array.isArray(field.value) ? field.value : []).concat(image)
          : image;
      if (Array.isArray(photos) && photos.length > 3)
        throw Error("最多添加 3 张照片。");
      const fields = this.data.fields.map((item, i) =>
        i === index
          ? {
              ...item,
              value: photos,
              previews:
                field.type === "photos"
                  ? field.previews.concat(file.path)
                  : [file.path],
            }
          : item,
      );
      this.setData({ fields });
      this.formPage(this.data.formPage);
    });
  },
  clearFieldPhoto(event) {
    const index = Number(event.currentTarget.dataset.index);
    this.setData({
      fields: this.data.fields.map((item, i) =>
        i === index
          ? { ...item, value: item.type === "photos" ? [] : "", previews: [] }
          : item,
      ),
    });
    this.formPage(this.data.formPage);
  },
  async submitForm() {
    await this.run(async () => {
      const values = { ...this.initial };
      for (let i = 0; i < this.data.fields.length; i++) {
        const field = this.data.fields[i],
          value = field.value;
        if (
          field.required &&
          (value === "" || value === null || value === undefined)
        ) {
          this.formPage(Math.floor(i / 4));
          throw Error("请填写" + field.label);
        }
        if (!["photo", "photos"].includes(field.type) || field.previews.length)
          values[field.key] = value;
        else delete values[field.key];
      }
      if (this.formKind === "reference") {
        if (this.local)
          throw Error("请切换到线上社区后，为正式娃娃档案生成设计。");
        const job = await api.submitDesign(
          {
            profile_id: values.profile_id,
            prompt: values.prompt,
            references: values.references,
            quality: values.quality,
            new_outfit: true,
            outfit_name: "参考穿搭设计",
          },
          this.formKey,
        );
        wx.navigateTo({ url: "/pages/outfit/index?id=" + job.id });
        this.setData({ editor: false });
        return;
      }
      const body = ui.payload(this.formKind, values);
      const result =
        this.formKind === "look"
          ? await this.social.publishLook(body, this.formKey)
          : await this.write(
              ui.forms[this.formKind].action,
              body,
              this.formKey,
            );
      this.setData({ editor: false });
      wx.showToast({ title: "已保存" });
      if (this.formKind === "brief") {
        this.setData({ section: "requests" });
        await this.load();
        await this.openDetail({
          currentTarget: { dataset: { kind: "request", id: result.id } },
        });
      } else if (this.formKind === "activity")
        await this.openDetail({
          currentTarget: { dataset: { kind: "event", id: result.id } },
        });
      else if (["quote", "progress", "review"].includes(this.formKind))
        await this.openDetail({
          currentTarget: { dataset: { kind: "request", id: result.id } },
        });
      else await this.load();
    });
  },
});
