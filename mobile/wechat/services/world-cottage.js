/* Account-owned companion settings used by the 2D town. */
module.exports = {
  async openPet() {
    if (this.data.busy) return;
    try {
      if (!this.live) {
        await this.join();
        if (!this.live) return;
      }
      if (this.netOffline)
        throw Error("宠物设置需要联网，猫咪仍可陪你在当前场景走动。");
      this.stopJoystick();
      this.motion.pause();
      this.setData({ busy: true });
      const data = await this.api.worldRead("pet").catch(error => {
        if (error.status !== 404) throw error;
        return this.api.worldRead("cottage");
      });
      this.setData({
        sheet: "pet",
        petSettings: data.pet,
        petCoat: ["honey", "cream", "gray"].indexOf(data.pet.coat),
        petCoatLabels: ["奶糖橘", "奶油白", "雾灰色"],
      });
    } catch (error) {
      this.fail(error);
    } finally {
      this.setData({ busy: false });
    }
  },
  changePetCoat(e) {
    this.setData({ petCoat: Number(e.detail.value) });
  },
  async savePet(e) {
    if (this.data.busy) return;
    this.setData({ busy: true });
    try {
      const v = e.detail.value;
      const result = await this.api.worldWrite("cottage-pet", {
        owner_id: this.account.user.id,
        action: "settings",
        name: v.name,
        coat: ["honey", "cream", "gray"][this.data.petCoat],
        enabled: v.enabled.includes("yes"),
        follow: v.follow.includes("yes"),
      });
      this.setData({ petSettings: result.pet });
      this.apply(await this.world("heartbeat"));
      this.closeSheet();
      wx.showToast({ title: "猫咪设置已保存", icon: "none" });
    } catch (error) {
      this.fail(error);
    } finally {
      this.setData({ busy: false });
    }
  },
  async interactPet(e) {
    if (this.data.busy) return;
    this.setData({ busy: true });
    try {
      const result = await this.api.worldWrite("cottage-pet", {
        owner_id: this.account.user.id,
        action: e.currentTarget.dataset.action,
      });
      this.setData({ petSettings: result.pet });
      wx.showToast({
        title:
          e.currentTarget.dataset.action === "feed"
            ? "给猫咪添了一份饭"
            : "呼噜呼噜，好喜欢你",
        icon: "none",
      });
    } catch (error) {
      this.fail(error);
    } finally {
      this.setData({ busy: false });
    }
  },
};
