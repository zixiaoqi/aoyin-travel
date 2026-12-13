// 箭头跟着可点击的元素走。主场景由 game.js 的文字提示指定目标，弹窗打开时接管引导。
(() => {
  const guideBar=document.getElementById("guide");
  const dialog=document.getElementById("modal");
  const pref="aoyin.arrows.1:"+location.pathname;
  let enabled=true, current=null;
  try{enabled=localStorage.getItem(pref)!=="off";}catch{}

  // 独立于本轮进度。重新开始故事也不重复介绍玩法说明入口。
  const notice=document.getElementById("helpNotice");
  const seenKey="aoyin.helpSeen.1:"+location.pathname;
  let seen=false;
  try{seen=localStorage.getItem(seenKey)==="yes";}catch{}
  if(!seen){
    notice.hidden=false;
    try{localStorage.setItem(seenKey,"yes");}catch{}
    document.getElementById("showHelp").onclick=()=>document.getElementById("help").click();
    document.addEventListener("click",()=>{notice.hidden=true;},{once:true});
  }

  function dialogTarget(){
    const find=selector=>dialog.querySelector(selector);
    const tour=find('[data-tour="next"]');
    if(tour)return tour;
    const action=find("#next, #hug");
    if(action){
      // 长信先指向「到信末」，当下方按钮进入视野时再指向按钮。
      const jump=find(".letter-end");
      if(jump && action.getBoundingClientRect().bottom>dialog.getBoundingClientRect().bottom)return jump;
      return action;
    }
    const gifts=find("#gifts");
    if(gifts)return gifts.dataset.chosen?find("#go"):gifts;
    const saveWall=find("#ay-saveWall");
    if(saveWall){
      if(saveWall.dataset.changed)return saveWall;
      return find("#ay-options:has(button)") || find("#ay-import");
    }
    return find("#ay-promise, #ay-finishShot, #ay-wear, #ay-albumBack, #useMood, .ay-pin-preview ~ .ay-frame-row, #letters .row:enabled");
  }

  function render(){
    const setting=document.getElementById("arrowSetting");
    if(setting)setting.checked=enabled;
    let next=null;
    if(enabled && !document.querySelector("dialog[open]:not(#modal)")){
      const selector=guideBar.dataset.target;
      next=dialog.open?dialogTarget():selector && document.querySelector(selector);
    }
    if(next===current)return;
    current?.removeAttribute("data-guided");
    current=next || null;
    if(current)current.setAttribute("data-guided","");
  }

  dialog.addEventListener("change",event=>{
    if(event.target.id!=="arrowSetting")return;
    enabled=event.target.checked;
    try{localStorage.setItem(pref,enabled?"on":"off");}catch{}
    render();
  });
  // 同一轮交互结束后再找目标，此时信物清单、衣柜和照片预览已经更新。
  const observer=new MutationObserver(render);
  observer.observe(guideBar,{childList:true,subtree:true});
  observer.observe(dialog,{childList:true,subtree:true,attributes:true,attributeFilter:["data-tour","data-chosen","data-changed"]});
  observer.observe(document.body,{attributes:true,subtree:true,attributeFilter:["open"]});
  dialog.addEventListener("scroll",render,{passive:true});
  new ResizeObserver(render).observe(dialog);
  render();
})();
