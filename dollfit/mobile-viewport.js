// Keep the game at layout scale, including native dialogs and the account iframe.
// Leave single-finger scrolling, range controls and the joystick to their owners.
(() => {
  const capture = {capture:true, passive:false};
  const cancel = e => { if (e.cancelable) e.preventDefault(); };
  for (const name of ["gesturestart","gesturechange","gestureend"])
    document.addEventListener(name,cancel,capture);
  document.addEventListener("touchmove",e=>{
    if(e.touches.length>1)cancel(e);
  },capture);
  document.addEventListener("wheel",e=>{
    if(e.ctrlKey||e.metaKey)cancel(e);
  },capture);
  document.addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey)&&["=","+","-","0"].includes(e.key))cancel(e);
  },true);
})();
