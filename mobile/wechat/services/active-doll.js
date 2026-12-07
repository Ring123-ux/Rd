function storageKey(user) {
  return 'dollfit-active-profile:' + user.id;
}

function profilesOf(state) {
  return state?.user && Array.isArray(state.profiles) ? state.profiles : [];
}

function selectedDoll(state) {
  const profiles = profilesOf(state);
  if (!profiles.length) return null;
  const id = wx.getStorageSync(storageKey(state.user));
  return profiles.find(profile => profile.id === id) || profiles[0];
}

function selectDoll(state, id) {
  const profile = profilesOf(state).find(item => item.id === id);
  if (profile) wx.setStorageSync(storageKey(state.user), id);
  return profile || null;
}

function profileRoute(page, id) {
  return '/pages/' + page + '/index' + (id ? '?id=' + encodeURIComponent(id) : '');
}

module.exports = { profilesOf, selectedDoll, selectDoll, profileRoute };
