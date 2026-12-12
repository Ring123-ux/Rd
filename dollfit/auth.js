"use strict";
cloudUser = null;
const authDialog = document.getElementById("account-dialog");
const authButton = document.getElementById("account-link");
const logoutButton = document.getElementById("logout-button");
let testEntryConfigured = false;
let invitationRequired = true;
function showAccount() {
  if (!authDialog.open) authDialog.showModal();
}
function resetWorkbench() {
  current = null;
  profileOwnerId = null;
  references = [];
  closeOutfit();
  localStorage.removeItem("dollfit-active-profile");
  renderDesigns([]);
  $("#design-dialog").close();
  fillProfileForm(null);
  $("#design-form").reset();
  profileDialog.close();
  $("#reference-preview").replaceChildren();
  $("#references").value = "";
  $("#import-form").reset();
  $("#import-dialog").close();
  $("#import-error").textContent = "";
}
function accountState(b) {
  invitationRequired = b.invitation_required !== false;
  $('#account-mode option[value="register"]').textContent = invitationRequired ? "使用邀请码注册" : "注册账号";
  $("#account-mode").dispatchEvent(new Event("change"));
  cloudUser = b.user || null;
  if (!testEntryConfigured && b.test_entry) {
    const o = document.createElement("option");
    o.value = "play";
    o.textContent = "测试版 · 昵称进入";
    $("#account-mode").prepend(o);
    $("#account-mode").value = "play";
    testEntryConfigured = true;
    $("#account-mode").dispatchEvent(new Event("change"));
  }
  authButton.textContent = cloudUser
    ? "你好，" + (cloudUser.display_name || cloudUser.name)
    : b.test_entry ? "昵称进入 / 已有账号登录" : "登录 / 注册";
  logoutButton.hidden = !cloudUser;
  $("#test-tripo").hidden = !cloudUser?.admin;
  updateButtons();
}
authButton.onclick = (e) => {
  e.preventDefault();
  if (cloudUser) notify("当前账户：" + cloudUser.name);
  else showAccount();
};
$("#account-close").onclick = () => authDialog.close();
$("#account-mode").onchange = () => {
  const registering = $("#account-mode").value === "register";
  const play = $("#account-mode").value === "play";
  $("#account-password").parentElement.hidden = play;
  $("#account-password").required = !play;
  $("#account-username").setAttribute(
    "pattern",
    play ? ".{1,24}" : "[A-Za-z0-9_\\-]{3,32}",
  );
  $("#account-username").minLength = play ? 1 : 3;
  $("#account-username").maxLength = play ? 24 : 32;
  $("#account-username").placeholder = play
    ? "你的昵称，支持中文；本设备记住身份"
    : "网站用户名";
  $("#invite-label").hidden = !registering || !invitationRequired;
  $("#invite-code").required = registering && invitationRequired;
  $("#account-submit").textContent = registering ? "创建我的工作台" : "登录";
  if (play) $("#account-submit").textContent = "输入昵称，直接进入";
  $("#account-password").autocomplete = registering
    ? "new-password"
    : "current-password";
  $("#account-password").minLength = registering ? 6 : 1;
  $("#account-password").maxLength = registering ? 10 : 128;
  $("#account-password").placeholder = registering ? "6至10个字符" : "输入密码";
};
$("#account-form").onsubmit = async (e) => {
  e.preventDefault();
  const button = $("#account-submit");
  button.disabled = true;
  $("#account-error").textContent = "";
  try {
    await bootstrap();
    const result = await api("auth/" + $("#account-mode").value, {
      nickname: $("#account-username").value,
      username: $("#account-username").value,
      password: $("#account-password").value,
      invite_code: $("#invite-code").value,
    });
    const keepDraft =
      hasUnsavedDraft() && (!current || profileOwnerId === result.user.id);
    const resumeSave = pendingProfileSave && keepDraft;
    $("#account-password").value = "";
    $("#invite-code").value = "";
    if (!keepDraft) resetWorkbench();
    pendingProfileSave = false;
    const b = await bootstrap();
    await restoreActiveProfile(b.profiles, {
      keepDraft: keepDraft || entryMode === "profile",
    });
    authDialog.close();
    notify(
      keepDraft
        ? "已登录，你选择的照片和填写内容已保留。"
        : "已进入你的设计工作台。",
    );
    if (resumeSave) await saveProfile();
    else if(window.parent!==window && workbenchQuery.get("from")==="home" && entryMode==="account"){
      if(workbenchQuery.has("create")) {
        entryMode="profile";
        openProfile({create:true});
      } else window.parent.postMessage({type:"dollfit:close"},location.origin);
    }
  } catch (error) {
    $("#account-error").textContent = error.message;
  } finally {
    button.disabled = false;
  }
};
logoutButton.onclick = () =>
  action(async () => {
    await api("auth/logout", {});
    resetWorkbench();
    await bootstrap();
    notify("已退出登录。");
  });
window.addEventListener("dollfit-account-required", showAccount);

async function restoreActiveProfile(profiles, { keepDraft = false, preferredId } = {}) {
  if (current || !profiles.length) return;
  const last = localStorage.getItem("dollfit-active-profile");
  const choice =
    profiles.find((profile) => profile.id === preferredId) ||
    profiles.find((profile) => profile.id === last) ||
    profiles[0];
  const profile = await api("profile/" + choice.id);
  if (!current)
    useProfile(profile, {
      keepDraft: keepDraft || dirty || entryMode === "profile",
    });
}
if (entryMode === "profile") openProfile({ create: true });
if (entryMode === "account") showAccount();
bootstrap()
  .then(async (b) => {
    await restoreActiveProfile(b.profiles, {
      preferredId: workbenchQuery.get("profile"),
    });
    if (entryMode === "details" && current) openProfile();
  })
  .catch((error) => notify(error.message, true));
