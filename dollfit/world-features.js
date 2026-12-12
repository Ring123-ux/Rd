/* Local room editing. Character selection lives on the home page. */
(function (root) {
  root.DollTownFeatures = {
    mount(U) {
      const R = DollRoom,
        $ = (s) => document.querySelector(s),
        clone = (v) => JSON.parse(JSON.stringify(v));
      let draft = null,
        selected = "",
        revision = 0;
      const panel = U.node("section", undefined, "room-editor");
      panel.hidden = true;
      panel.setAttribute("aria-label", "小屋家具编辑");
      $("#game").append(panel);
      const occupied = () => DollTown.occupied(U.getState().players);
      function cancel() {
        draft = null;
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
        if(draft.items.length>=40) throw Error("房间最多摆放40件家具。");
        const item=R.landing({...U.getState(), visiting:{room_layout:draft}},
          {type,id:"item-"+Date.now().toString(36),rotation:0,tone:"cream"}, occupied());
        if (!item) throw Error("身边空间不足。请先走到空地，挂画需靠墙。");
        draft.items.push(item);
        selected=item.id;
        DollTown.configure(U.getState().room,draft);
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
            U.button("+ " + spec.name, () => addItem(type)),
          );
        panel.append(row);
        const tools = U.node("div", undefined, "editor-tools"),
          i = draft.items.find((i) => i.id === selected);
        tools.append(
          U.node("span", i ? R.catalog[i.type].name : "走近后再添置或收纳"),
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
      }
      async function decorate() {
        return U.ensure(async () => {
          if (U.getState().room !== "home:" + U.getAccount().user.id) {
            await U.enter("home:" + U.getAccount().user.id);
            if (U.getState().room !== "home:" + U.getAccount().user.id) return;
          }
          if (U.getState().players.find(p=>p.user.id===U.getAccount().user.id)?.carrying)
            throw Error("请先放下手里的家具。");
          $("#world-dialog").close();
          draft = clone(U.getState().visiting?.room_layout || R.initial());
          revision = U.getState().visiting?.layout_revision || 0;
          selected = U.nearbyItem()?.id || "";
          U.pause();
          $("#game").classList.add("editing");
          panel.hidden = false;
          render();
          window.dispatchEvent(new Event("resize"));
        });
      }
      return {
        decorate,
        cancel,
        editing: () => !!draft,
        draft: () => draft,
        selected: () => selected,
      };
    },
  };
})(window);
