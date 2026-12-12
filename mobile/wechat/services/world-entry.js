// The same stops, character choices and per-account handoff on both clients.
(function(root) {
  const stops = {
    library: {label:"翻阅娃娃名片", section:"dolls"},
    greenhouse: {label:"看穿搭灵感", section:"looks"},
    board: {label:"看小镇活动", section:"events"},
    tailor: {label:"找手作定制", section:"makers"},
    "river-street": {label:"浏览衣铺", shop:true},
  };
  // Older saves only carry the doll's name. Never guess across duplicate names.
  function role(profile, profiles, jobs, home) {
    if (!profile) return null;
    const unique = profiles.filter(p=>p.name===profile.name).length===1;
    const matches = jobs.filter(job=>job.status==="review" && job.images?.front &&
      (job.profile_id ? job.profile_id===profile.id : unique && job.profile_name===profile.name));
    return matches.find(job=>job.id===home?.avatar_job_id) || matches[0] || null;
  }
  function change(job, home) {
    if (job) return home?.avatar_job_id===job.id && home.avatar_style==="profile" ? null : job.id;
    return home?.avatar_style==="profile" ? "default" : null;
  }
  const entry = {stops, role, change, key:id=>"dollfit-next-role:"+id};
  if (typeof module==="object" && module.exports) module.exports=entry;
  else root.TownEntry=entry;
})(typeof window==="object"?window:this);
