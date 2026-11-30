/* Cozy room editing and reviewed doll-derived characters; no rendering framework. */
(function (root) {
  root.DollTownFeatures = {
    mount(U) {
      const R = DollRoom,
        $ = (s) => document.querySelector(s),
        clone = (v) => JSON.parse(JSON.stringify(v));
      let draft = null,
        selected = "",
        revision = 0,
        drag = null,
        avatarRequest = null,
        pollTimer = 0;
      const panel = U.node("section", undefined, "room-editor");
      panel.hidden = true;
      panel.setAttribute("aria-label", "小屋家具编辑");
      $("#game").append(panel);
      const occupied = () => U.getState().players.map((p) => [p.x, p.y]);
      function cancel() {
        draft = null;
        drag = null;
        selected = "";
        panel.hidden = true;
        $("#game").classList.remove("editing");
        const s = U.getState();
        DollTown.configure(
          s.room,
          s.visiting?.room_layout || s.home?.room_layout,
        );
        window.dispatchEvent(new Event("resize"));
      }
      function updateItem(change) {
        const i = draft.items.find((i) => i.id === selected);
        if (!i) return;
        const next = { ...i, ...change };
        if (!R.fits(draft, next, occupied())) {
          U.toast("这里放不下，请留出家具和人物的空间。");
          return;
        }
        Object.assign(i, next);
        DollTown.configure(U.getState().room, draft);
        render();
      }
      function addItem(type) {
        if (draft.items.length >= 40) throw Error("房间最多摆放40件家具。");
        const item = R.place(
          draft,
          {
            type,
            id: "item-" + Date.now().toString(36),
            rotation: 0,
            tone: "cream",
          },
          occupied(),
        );
        if (!item)
          throw Error("暂时放不下，请先收纳一些家具；挂画和挂钟需要完整墙边。");
        draft.items.push(item);
        selected = item.id;
        DollTown.configure(U.getState().room, draft);
        render();
      }
      function library(category = "all", page = 0) {
        const box = U.open(
          "家具小集",
          "森间小筑 · 选一件喜欢的小物，放进自己的家",
        );
        $("#world-dialog").classList.add("furniture-library");
        const categories = [
          ["all", "全部"],
          ["living", "起居"],
          ["bedroom", "卧室"],
          ["study", "书房"],
          ["green", "绿意"],
          ["objects", "小物"],
          ["kitchen", "厨卫"],
        ];
        const tabs = U.node("div", undefined, "furniture-categories");
        for (const [key, label] of categories) {
          const b = U.button(label, () => library(key, 0));
          b.setAttribute("aria-pressed", String(key === category));
          tabs.append(b);
        }
        box.append(tabs);
        const items = Object.entries(R.catalog).filter(
            ([, v]) => category === "all" || v.category === category,
          ),
          pages = Math.max(1, Math.ceil(items.length / 6));
        const grid = U.node("div", undefined, "furniture-cards");
        for (const [type, spec] of items.slice(page * 6, page * 6 + 6)) {
          const card = U.button("", () => {
              addItem(type);
              $("#world-dialog").close();
            }),
            thumb = U.node("span", undefined, "furniture-thumb"),
            t = DollTownArt.thumbnail(type);
          card.setAttribute("aria-label", "添加" + spec.name);
          if (t) {
            thumb.style.backgroundImage = 'url("' + t.src + '")';
            thumb.style.backgroundSize = t.width + "px " + t.height + "px";
            thumb.style.backgroundPosition = t.left + "px " + t.top + "px";
          }
          card.append(
            thumb,
            U.node("strong", spec.name),
            U.node(
              "small",
              spec.mount === "wall"
                ? "靠墙摆放"
                : spec.small
                  ? "可放在桌柜上"
                  : spec.height === 0
                    ? "铺在家具下面"
                    : "自由摆放",
            ),
          );
          grid.append(card);
        }
        box.append(grid);
        const nav = U.node("div", undefined, "pagination"),
          prev = U.button("上一页", () => library(category, page - 1)),
          next = U.button("下一页", () => library(category, page + 1));
        prev.disabled = page === 0;
        next.disabled = page === pages - 1;
        nav.append(prev, U.node("span", page + 1 + " / " + pages), next);
        box.append(nav);
      }
      function render() {
        panel.replaceChildren();
        const heading = U.node("div", undefined, "editor-heading");
        heading.append(
          U.node("strong", "布置我的小家"),
          U.button("家具小集", () => library()),
          U.button("森间样板", async () => {
            U.useState(
              await U.worldCall("enter", {
                room: "home:" + U.getAccount().user.id,
              }),
              true,
            );
            draft = R.initial();
            selected = "";
            DollTown.configure(U.getState().room, draft);
            render();
            U.toast("已放入森间样板草稿；保存后生效，取消可还原。");
          }),
          U.button("取消", cancel),
          U.button(
            "保存",
            async () => {
              await U.worldCall("room-save", { layout: draft, revision });
              cancel();
              U.useState(await U.worldCall("heartbeat"), true);
              U.toast("家具位置与墙地配色已保存。");
            },
            true,
          ),
        );
        panel.append(heading);
        const row = U.node("div", undefined, "furniture-catalog");
        row.setAttribute("aria-label", "添加家具");
        for (const [type, spec] of Object.entries(R.catalog))
          row.append(
            U.button("+ " + spec.name, () => {
              if (draft.items.length >= 40)
                throw Error("房间最多摆放40件家具。");
              const p = R.place(
                draft,
                {
                  type,
                  id: "item-" + Date.now().toString(36),
                  rotation: 0,
                  tone: "cream",
                },
                occupied(),
              );
              if (!p) throw Error("房间暂时放不下，请先收纳一些家具。");
              draft.items.push(p);
              selected = p.id;
              DollTown.configure(U.getState().room, draft);
              render();
            }),
          );
        panel.append(row);
        const tools = U.node("div", undefined, "editor-tools"),
          i = draft.items.find((i) => i.id === selected);
        tools.append(
          U.node("span", i ? R.catalog[i.type].name : "点击家具选中，拖动摆放"),
        );
        function chooser(label, choices, value, fn) {
          const l = U.node("label", label),
            s = U.node("select");
          const labels = {
            cream: "奶油",
            sage: "鼠尾草",
            rose: "莓果",
            sky: "晴空",
            honey: "蜂蜜",
            oak: "浅橡木",
            walnut: "胡桃木",
            ivory: "象牙白",
            tile: "薄荷砖",
            terracotta: "陶土砖",
          };
          for (const c of choices) {
            const o = U.node("option", labels[c]);
            o.value = c;
            s.append(o);
          }
          s.value = value;
          s.onchange = () => U.run(null, () => fn(s.value));
          l.append(s);
          tools.append(l);
        }
        if (i) {
          tools.append(
            U.button("转向", () =>
              updateItem({ rotation: (i.rotation + 1) % 4 }),
            ),
            U.button("收纳", () => {
              draft.items = draft.items.filter((n) => n.id !== selected);
              selected = "";
              DollTown.configure(U.getState().room, draft);
              render();
            }),
          );
          chooser("家具", R.tones, i.tone, (v) => updateItem({ tone: v }));
        }
        chooser("墙面", R.walls, draft.wall, (v) => {
          draft.wall = v;
        });
        chooser("地板", R.floors, draft.floor, (v) => {
          draft.floor = v;
        });
        panel.append(tools);
        panel.append(
          U.node(
            "small",
            "拖动或用方向按钮微调。门口和人物不能被家具挡住；关闭编辑前记得保存。",
          ),
        );
        if (i) {
          const arrows = U.node("div", undefined, "editor-arrows");
          for (const [t, dx, dy] of [
            ["←", -1, 0],
            ["↑", 0, -1],
            ["↓", 0, 1],
            ["→", 1, 0],
          ])
            arrows.append(
              U.button(t, () => updateItem({ x: i.x + dx, y: i.y + dy })),
            );
          tools.append(arrows);
        }
      }
      async function decorate() {
        return U.ensure(async () => {
          if (U.getState().room !== "home:" + U.getAccount().user.id) {
            U.useState(
              await U.worldCall("enter", {
                room: "home:" + U.getAccount().user.id,
              }),
              true,
            );
          }
          $("#world-dialog").close();
          draft = clone(U.getState().visiting?.room_layout || R.initial());
          revision = U.getState().visiting?.layout_revision || 0;
          selected = "";
          U.pause();
          $("#game").classList.add("editing");
          panel.hidden = false;
          render();
          window.dispatchEvent(new Event("resize"));
        });
      }
      function pointer(e, hit, at) {
        if (!draft) return false;
        selected = hit?.itemId || selected;
        const i = draft.items.find((i) => i.id === selected);
        if (i) {
          drag = { id: i.id, dx: at[0] - i.x, dy: at[1] - i.y };
          U.canvas.setPointerCapture?.(e.pointerId);
        }
        render();
        return true;
      }
      U.canvas.addEventListener("pointermove", (e) => {
        if (!draft || !drag) return;
        const r = U.canvas.getBoundingClientRect(),
          at = U.getGeometry().at(e.clientX - r.left, e.clientY - r.top),
          i = draft.items.find((i) => i.id === drag.id),
          next = { ...i, x: at[0] - drag.dx, y: at[1] - drag.dy };
        if (R.fits(draft, next, occupied())) Object.assign(i, next);
      });
      for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
        U.canvas.addEventListener(type, () => {
          drag = null;
        });
      async function avatarDetail(jid) {
        const job = await U.read("world/avatar/" + jid),
          box = U.open(
            "我的娃娃角色",
            "由自己的四视图生成 · 确认后才会用于小镇",
          );
        box.append(
          U.node(
            "p",
            job.profile_name +
              " · " +
              ({
                queued: "等待生成",
                running: "正在生成",
                review: "请确认四个方向",
                failed: "生成未完成",
              }[job.status] || job.status),
          ),
        );
        if (job.error) box.append(U.node("p", job.error, "dialog-error"));
        if (job.status === "review") {
          const grid = U.node("div", undefined, "avatar-review");
          for (const [v, label] of [
            ["front", "正面"],
            ["left", "左侧"],
            ["back", "背面"],
            ["right", "右侧"],
          ]) {
            const f = U.node("figure");
            f.append(
              U.image(job.images[v], job.profile_name + "的Q版" + label),
              U.node("figcaption", label),
            );
            grid.append(f);
          }
          box.append(
            grid,
            U.node(
              "p",
              "请核对五官、发型、服装和方向。AI 可能简化细节；这里只生成四方向站姿，本地用轻微起伏表现行走。",
              "muted",
            ),
          );
          U.controls(box, [
            [
              "确认，设为我的角色",
              async () => {
                await U.write("world/avatar-use", {
                  job_id: jid,
                  confirmed: true,
                });
                U.useState(await U.worldCall("heartbeat"));
                $("#world-dialog").close();
                U.toast("角色已绑定；仅生成后的外观对小镇玩家可见。");
              },
              true,
            ],
          ]);
        } else if (["queued", "running"].includes(job.status)) {
          box.append(
            U.node(
              "p",
              "可以关闭窗口，稍后在“我的娃娃角色”查看。不会自动重复调用生图。",
              "muted",
            ),
          );
          clearTimeout(pollTimer);
          pollTimer = setTimeout(() => {
            if (
              $("#world-dialog").open &&
              $("#dialog-title").textContent === "我的娃娃角色"
            )
              U.run(null, () => avatarDetail(jid));
          }, 4500);
        }
        U.controls(box, [["返回角色列表", avatars]]);
      }
      async function avatars() {
        return U.ensure(async () => {
          cancel();
          clearTimeout(pollTimer);
          const a = await U.api("bootstrap"),
            data = await U.read("world/avatars"),
            box = U.open(
              "娃娃角色工坊",
              "原图与尺寸保持私密，确认后的Q版外观才用于小镇",
            );
          const profiles = a.profiles || [];
          box.append(
            U.node(
              "p",
              "用同一娃娃的正、左、背、右四张图，一次生成一致的 Q 版四方向角色。使用已配置的生图 API、精细画质，会消耗一次生成额度；无需本地 GPU。",
              "muted",
            ),
          );
          if (profiles.length) {
            const l = U.node("label", "选择已补齐四视图的娃娃档案"),
              select = U.node("select");
            for (const p of profiles) {
              const o = U.node("option", p.name);
              o.value = p.id;
              select.append(o);
            }
            l.append(select);
            box.append(l);
            U.controls(box, [
              [
                "用四视图生成Q版人物",
                async () => {
                  if (!avatarRequest || avatarRequest.profile !== select.value)
                    avatarRequest = {
                      profile: select.value,
                      key:
                        "avatar_" +
                        Array.from(
                          crypto.getRandomValues(new Uint8Array(16)),
                          (v) => v.toString(16).padStart(2, "0"),
                        ).join(""),
                    };
                  const job = await U.write(
                    "world/avatar-create",
                    { profile_id: select.value },
                    avatarRequest.key,
                  );
                  avatarRequest = null;
                  await avatarDetail(job.id);
                },
                true,
              ],
            ]);
          } else
            U.controls(box, [
              [
                "先建立娃娃四视图档案",
                () => {
                  $("#world-dialog").close();
                  document.querySelector("#my-wardrobe").click();
                },
              ],
            ]);
          for (const j of data.jobs)
            box.append(
              U.button(
                j.profile_name +
                  " · " +
                  ({
                    queued: "等待",
                    running: "生成中",
                    review: "查看四方向",
                    failed: "查看未完成原因",
                  }[j.status] || j.status),
                () => avatarDetail(j.id),
              ),
            );
          U.controls(box, [
            [
              "使用默认旅行者",
              async () => {
                await U.write("world/avatar-use", { job_id: "" });
                U.useState(await U.worldCall("heartbeat"));
                U.toast("已切回默认旅行者。");
              },
            ],
          ]);
        });
      }
      return {
        decorate,
        avatars,
        pointer,
        cancel,
        editing: () => !!draft,
        draft: () => draft,
        selected: () => selected,
      };
    },
  };
})(window);
