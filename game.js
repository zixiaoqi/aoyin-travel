// 一轮只有一次出发。count 是已经寄出的信件数，也表示下一站的下标。
const $ = id => document.getElementById(id);
const key = "aoyin.world.3";
const N = stops.length;
const fresh = () => ({started:false, count:0, photographed:false, gear:0, read:[], found:[], petted:false, fed:false, reunited:false, homeTour:{}});
let state = fresh(), remember = true, mode = "", petIndex = 0, hintIndex = 0;
try { Object.assign(state, JSON.parse(localStorage.getItem(key) || "{}")); }
catch { remember = false; }
const here = () => stops[state.count];
const traveling = () => state.started && state.count<N;
const has = item => state.found.includes(item.icon);
const canHint = () => traveling() && state.count<2;
// 旧存档停在原站。已经开始找信物的玩家直接接着找。
delete state.due;
delete state.duration;
const legacyItems = {bread:"chocolate", rose:"lily"};
const previousFinds = state.found.map(id => legacyItems[id] || id);
state.found = traveling()?here().items.filter(t=>previousFinds.includes(t.icon)).map(t=>t.icon):[];
if(state.found.length)state.photographed=true;
const love = () => Math.min(5,state.count+Number(state.petted)+Number(state.fed));
const unread = () => state.count-state.read.length;
const firstUnread = () => stops.findIndex((_,i)=>i<state.count && !state.read.includes(i));
const personal = s => s.replaceAll("小煎饼",()=>nickname);
function save() {
  try { localStorage.setItem(key,JSON.stringify(state)); }
  catch { remember=false; }
  $("warning").hidden=remember;
}
// 按玩过的内容记录进度，先逛相册或先试衣服都可以。
function visitHome(activity){
  if(mode!=="home" || state.started || state.homeTour[activity])return false;
  state.homeTour[activity]=true;
  save();
  guide();
  return true;
}
function showInteraction(mood,action) {
  if(mode==="door") return;
  stickers.show($("reaction"),mood);
  const button = $("reply");
  button.hidden = false;
  const label = action || (mode==="home" ? "抱抱他" : "碰个爪");
  button.textContent = label;
  button.onclick = () => {
    if(state.homeTour.moods)visitHome("played");
    say(...replies[label]);
  };
}
function say(text,pose,mood,action) {
  $("line").textContent = personal(text);
  $("cat").innerHTML = catImage(pose);
  showInteraction(mood,action);
  guide();
  $("cat").classList.remove("pop");
  void $("cat").offsetWidth;
  $("cat").classList.add("pop");
}

// 玩法提示独立于敖尹的台词，互动后仍能看见下一步。
function guide(){
  let step,tip,target;
  if(mode==="away"){
    step="旅途留影";
    target="#ay-snap";
    tip="点上方「拍照」留住"+here().place+"的风景。";
  }else if(mode==="hunt"){
    const left=here().items.filter(t=>!has(t));
    const glowing=$("objects").querySelector(".glow");
    const hinted=glowing && left.find(t=>t.icon===glowing.dataset.object);
    step="找信物 "+state.found.length+"/"+here().items.length;
    if(canHint()){
      target=hinted?".find.glow":".targets button:enabled";
      if(hinted)tip="点画面里发光的"+hinted.name+"，把它收起来。";
      else if(left.length===1)tip="还差"+left[0].name+"！找到它就能收到敖尹的信。点下方名字看提示。";
      else tip="对照清单，点风景里的信物。找不到就点下方的名字看提示。";
    }
  }else if(mode==="door"){
    step="接他回家";
    target="#doorbell";
    tip="七封信都收到了！点画面里的敖尹，给他开门吧。";
  }else if(state.reunited){
    step="团圆了";
    if(!state.visitedWall){
      target="#ay-frames button";
      tip="点书柜上的任意相框，换上你和敖尹最喜欢的照片吧。";
    }else if(!state.reopenedLetters){
      target="#suitcase";
      tip="点行李箱，和敖尹一起重读旅途中寄来的七封信。";
    }else{
      tip="敖尹回家啦。摸摸头、换件衣服，或者一起翻翻四季相册吧。";
    }
  }else{
    const tour=state.homeTour;
    step="逛小屋";
    if($("reply").textContent==="擦擦嘴"){
      target="#reply";
      tip="嘴角还沾着一点巧克力，点「擦擦嘴」帮帮他吧。";
    }else if(!state.petted){
      target="#cat";
      tip="小煎饼，先陪敖尹在家玩一圈吧。点点他的头，看看他的表情。";
    }else if(!state.fed){
      target="#feed";
      tip="敖尹最喜欢巧克力了，喂他一块吧。";
    }else if(!tour.wardrobe){
      target="#ay-dress";
      tip="打开左边的衣柜，给敖尹试一套旅行穿搭。";
    }else if(!tour.album){
      target="#ay-photos";
      tip="点相框下的「四季相册」，翻翻你们在不同季节的合照。";
    }else if(!tour.wall){
      target="#ay-frames button";
      tip="点书柜上的任意相框，试着把喜欢的合照摆到墙上。";
    }else if(!tour.moods){
      target="#ay-stickers";
      tip="打开「"+moodTitle+"」，点「换一张」看看敖尹的其他表情。";
    }else if(!tour.played){
      target="#reply";
      tip="点「"+$("reply").textContent+"」回应敖尹，看看他又换了什么表情。";
    }else if(!tour.notes){
      target="#ay-care";
      tip="书柜上贴着一张黄色便签，去读读敖尹给你的叮嘱吧。";
    }else{
      step="准备出发";
      target="#suitcase";
      tip="小屋逛完啦！点行李箱，选一件礼物陪敖尹出发吧。";
    }
  }
  $("guide").hidden=!tip;
  $("guide").toggleAttribute("data-tour-home",!state.started && target!=="#suitcase");
  $("guide").dataset.target=target || "";
  $("guideStep").innerHTML=icon("hint")+step;
  $("guideText").textContent=personal(tip || "");
}
function modal(title,content) {
  const d = $("modal");
  d.innerHTML = '<button class="close" aria-label="关闭">×</button><h2 id="dialogTitle"></h2>'+content;
  $("dialogTitle").textContent=title;
  d.querySelector(".close").onclick = () => d.close();
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  d.querySelector(".close").focus();
}


function header() {
  $("passport").innerHTML=icon("book")+"信箱 <small>"+state.count+"/"+N+"</small>"+(unread()?'<i aria-label="新信"></i>':"");
  $("love").innerHTML='<span>♥</span> '+love()+'/5'+(love()===5?" · 私信":"");
  $("love").setAttribute("aria-label","好感度 "+love()+"/5");
  $("route").innerHTML=stops.map((s,i)=>i<state.count?"<b>✓ "+s.place+"</b>":traveling()&&state.count===i?"<strong>"+s.place+"</strong>":"<span>"+s.place+"</span>").join("<i></i>");
}
function panel(view,label,drawing){
  mode=view;
  $("stage").dataset.mode=mode;
  $("stage").setAttribute("aria-label",label);
  $("objects").replaceChildren();
  // 旅途心情只占用对话栏里的头像位置，回家再把气泡放回耳朵旁。
  const reaction=$("reaction");
  const onTrip=view==="away" || view==="hunt";
  reaction.hidden=true;
  reaction.className=onTrip?"mood-thumb":"sticker";
  if(onTrip) document.querySelector(".speech").prepend(reaction);
  else $("cat").after(reaction);
  $("reply").hidden=true;
  $("scene").innerHTML=drawing;
  $("location").innerHTML=icon("pin")+label;
  $("tray").replaceChildren();
  $("tray").hidden=view==="away";
  $("tray").className=view==="hunt"?"":"actions";
  $("cat").hidden=view==="door";
  $("cat").setAttribute("aria-label",view==="home"?"摸摸敖尹":"和敖尹说话");
  $("line").previousElementSibling.textContent="敖尹";
  header();
}
function home() {
  panel("home",state.reunited?"团圆了":"家中",room());
  say(state.reunited?reunion:welcome,state.reunited?2:1,state.reunited?"wings":"pout");
  $("tray").innerHTML=`
    <button id="pet"><span class="pink">♥</span>摸摸头</button>
    <button id="feed">${icon("chocolate")}<span>${state.fed?"吃饱了":"喂巧克力"}</span></button>
    <button id="pack" class="primary">${state.reunited?icon("letter")+"重读来信":icon("plane")+"收拾行李"}</button>`;
  $("pet").onclick=pet;
  $("feed").onclick=()=>{
    if(state.fed) return say("小煎饼，我吃饱啦，剩下的巧克力留给你。",1,"cycle","分他一半");
    state.fed=true;save();header();
    $("feed").querySelector("span").textContent="吃饱了";
    if(state.reunited) say("小煎饼，说好了，最后一格巧克力归你。张嘴，啊——",4,"pout","分他一半");
    else say("是我最喜欢的巧克力！小煎饼，帮我擦擦嘴角？",4,"pout","擦擦嘴");
  };
  $("pack").onclick=state.reunited?passport:pack;
  $("objects").innerHTML='<button id="suitcase"></button>';
  $("suitcase").setAttribute("aria-label",state.reunited?"打开行李箱重读来信":"打开行李箱收拾行李");
  $("suitcase").onclick=$("pack").onclick;
}
function pet(){
  if(mode!=="home"){ if(traveling()) say(here().pat,2,"cycle");return; }
  state.petted=true;save();header();
  const lines=state.reunited?["小煎饼，这次可以一直抱着我。","嗯，我在。你叫一声，我就应一声。","今天不赶车了。陪你晒晒太阳。"]:pets;
  const i=petIndex++;
  say(lines[i%lines.length],i%2?4:2,"cycle",i%2?"蹭蹭脸":"挠下巴");
}
function pack(){
  let selected=0;
  modal("绕地球一圈，再回家",`<p id="promise">七个地方，七封信。选一样东西，让我一路带着它。</p>
    <div id="gifts">${luggage.map(l=>`<button>${icon(l.icon)}${l.name}</button>`).join("")}</div>
    <div class="plan">${stops.map(s=>s.place).join(" → ")} → 家</div>
    <p class="sub">每到一站，先给敖尹拍张照，再找齐 3 件信物。收到他的信，就可以去下一站啦。慢慢玩，没有时间限制。</p>
    <button class="primary" id="go">送敖尹出发</button>`);
  $("promise").prepend(nickname+"，");
  const choices=document.querySelectorAll("#gifts button");
  function select(j){
    selected=j;
    choices.forEach((b,k)=>b.setAttribute("aria-pressed",String(j===k)));
  }
  select(0);
  choices.forEach((b,j)=>b.onclick=()=>{
    select(j);
    $("gifts").dataset.chosen="yes";
  });

  $("go").onclick=()=>{
    if(state.started) return;
    state.gear=selected;
    state.started=true;
    save();$("modal").close();away();
  };
}
function travelScene(view) {
  const s=here();
  panel(view,(state.count+1)+"/"+N+" · "+s.place,landscape(s.id));
  if(s.flag){
    const img=new Image();
    img.alt="";
    img.onload=()=>{ if(mode===view && here()===s) $("location").firstElementChild.replaceWith(img); };
    img.src=s.flag;
  }
}

function away(){
  if(state.photographed)return hunt();
  travelScene("away");
  say(state.count===0?"小煎饼，你放的"+luggage[state.gear].name+"，我带着呢。":here().pat,3,"book");
}
function photoTaken(){
  if(!traveling() || state.photographed)return;
  state.photographed=true;
  save();
  hunt();
}
function inboxButton(){
  if(!$("mail"))return;
  $("mail").innerHTML=icon("letter")+(unread()?"未读 "+unread()+" 封":"看信箱");
  $("mail").onclick=()=>unread()?letter(firstUnread()):passport();
}
// 只有收齐本站清单中的每一件信物才能寄信。整站结算一次写入存档。
function finishStop(){
  if(!traveling() || !state.photographed || !here().items.every(has))return;
  const completed=state.count;
  state.count++;
  state.found=[];
  state.photographed=false;
  save();
  if(traveling())away();else doorstepView();
  letter(completed,true);
}
function doorstepView(){
  panel("door","七洲环游完成",doorstep());
  guide();
  $("line").textContent=nickname+"，听见敲门声了吗？是我呀。";
  $("objects").innerHTML=`<button id="doorbell" aria-label="给敖尹开门"><span></span></button>`;
  $("tray").innerHTML='<button id="mail"></button><button id="openDoor" class="primary">给敖尹开门</button>';
  inboxButton();
  $("openDoor").onclick=()=>{
    if(state.count!==N || state.reunited)return;
    state.reunited=true;
    state.petted=state.fed=false;
    save();home();reunionLetter();
  };
  $("doorbell").onclick=$("openDoor").onclick;
}
function hunt() {
  if(!traveling() || !state.photographed)return;
  const s=here();
  travelScene("hunt");
  for (const item of s.items.filter(t => !has(t))) {
    const btn = document.createElement("button");
    btn.className = "find";
    btn.dataset.object = item.icon;
    // 靠近画面顶部的信物从侧面指，给地点和拍照按钮留出空间。
    if(item.y<40)btn.dataset.arrowFrom=item.x<50?"right":"left";
    btn.style.left = item.x+"%";
    btn.style.top = item.y+"%";
    btn.innerHTML = icon(item.icon);
    btn.setAttribute("aria-label","拾取"+item.name);
    btn.onclick = () => pick(item,btn);
    $("objects").append(btn);
  }
  say(s.line,1,"hello");
  update();
}
function pick(item,btn) {
  if (mode!=="hunt" || !traveling() || !here().items.includes(item) || has(item)) return;
  btn.disabled=true;
  btn.className="find gone";
  setTimeout(()=>btn.remove(),500);
  state.found.push(item.icon);
  if(here().items.every(has))return finishStop();
  save();
  const remaining=here().items.length-state.found.length;
  const found=item.found || "找到"+item.name+"了！";
  say(found+"还差"+remaining+"件。",remaining===1?4:2,remaining===1?"pout":"wings","夸夸他");
  update();
}
function hint(item) {
  if(mode!=="hunt" || !canHint() || has(item))return;
  document.querySelectorAll(".glow").forEach(el=>el.classList.remove("glow"));
  const btn = $("objects").querySelector('[aria-label="拾取'+item.name+'"]');
  btn.classList.add("glow");
  say(item.hint || "顺着光圈看，那里是"+item.name+"。",4,hintIndex++%2?"wings":"pout");
}
function update() {
  const s=here();
  const tips=canHint();
  $("tray").innerHTML=(tips?"":`<strong class="find-progress" role="status">信物 ${state.found.length}/${s.items.length}</strong>`)+
    `<div class="targets" role="group" aria-label="${tips?"信物清单，点名称看提示":"信物清单"}"></div>`;
  for (const t of s.items) {
    const b = document.createElement("button");
    b.disabled = has(t) || !tips;
    b.className = has(t) ? "found" : "";
    b.innerHTML = icon(has(t)?"check":t.icon)+t.name;
    b.setAttribute("aria-label",t.name+(has(t)?"，已找到":"，未找到"));
    if (!b.disabled) {
      b.setAttribute("aria-label","提示"+t.name+"的位置");
      b.onclick = () => hint(t);
    }
    $("tray").querySelector(".targets").append(b);
  }
}

// 一封信始终属于寄出它的那一站，不会被之后的进度覆盖。
function letter(i,foundAll=false) {
  if(i<0 || i>=state.count) return;
  const s=stops[i];
  const gift=s.items[0];
  if(!state.read.includes(i)){ state.read.push(i); save(); }
  header();inboxButton();
  modal(s.subject,`
    <div class="meta">第 ${i+1} 封 · ${s.region} ${s.place}</div>
    <div class="card" data-place="${s.id}">${landscape(s.id)}<div class="reading">${catImage(3)}</div>
      <div class="stamp">${s.place}<br>寄出</div></div>
    <div class="paper"><b id="salute"></b><p id="bodyText"></p>
      <div class="sign">想你的敖尹</div></div>
    <div class="reward">${icon(gift.icon)}随信寄来 · ${gift.name}
      ${gift.meaning?`<span class="meaning">${gift.meaning}</span>`:""}</div>
    <button id="next" class="primary">收好这封信</button>
    <button class="reset" id="allMail">查看全部来信</button>`);
  if(foundAll) {
    const badge = document.createElement("div");
    badge.className="mood-thumb";
    stickers.show(badge,"wings");
    $("modal").querySelector(".meta").append(badge);
    $("modal").querySelector(".stamp").textContent="找齐啦";
    $("modal").querySelector(".reward").insertAdjacentHTML("afterend",
      '<p class="sub letter-tip">'+(traveling()?"信物齐啦！收好信，去"+here().place+"拍照。":"七枚邮戳集齐啦！去门口接敖尹吧。")+'</p>');
  }
  $("salute").textContent=nickname+"：";
  $("bodyText").textContent=personal(s.letter)+(i===0?"\n\n"+luggage[state.gear].ps:"");
  $("allMail").onclick=passport;
  $("next").onclick=()=>{
    if(unread()) return letter(firstUnread());
    $("modal").close();
  };
  $("next").textContent=unread()?"读下一封未读信":traveling()?"收好信 · "+(state.photographed?"继续找信物":"去"+here().place):state.reunited?"收好信":"去门口接敖尹";
  offerLetterEnd($("next"));
}
// 短屏上收信按钮可能在可视区域外。等合照插入后，再判断是否需要跳转提示。
function offerLetterEnd(action){
  const dialog=$("modal");
  requestAnimationFrame(()=>{
    if(!dialog.open || !action.isConnected || dialog.scrollHeight<=dialog.clientHeight)return;
    const jump=document.createElement("button");
    jump.className="letter-end";
    jump.textContent="到信末 ↓";
    jump.onclick=()=>{
      dialog.scrollTop=dialog.scrollHeight;
      action.focus({preventScroll:true});
    };
    dialog.querySelector(".meta").append(jump);
  });
}
function reunionLetter(){
  if(!state.reunited)return;
  modal("这次，亲口告诉你",`
    <div class="meta">七大洲 · 回到家</div>
    <div class="paper"><b id="greeting"></b><p id="bodyText"></p>
    <div class="sign">就在你身边的敖尹</div></div>
    <button id="hug" class="primary">抱紧敖尹</button>`);
  $("greeting").textContent=nickname+"，";
  $("bodyText").textContent=keepsake+"\n\n"+luggage[state.gear].back;
  offerLetterEnd($("hug"));
  $("hug").onclick=()=>{
    $("modal").close();
    say("小煎饼，我也好想你。今晚就这么抱着，好吗？",2,"wings");
  };
}
function passport() {
  if(state.reunited && !state.reopenedLetters){
    state.reopenedLetters=true;save();guide();
  }
  modal("给"+nickname+"的信",`
    <p class="sub" id="summary"></p>
    <div id="letters"></div>
    <button id="resume" class="primary">合上信箱</button>
    <button id="reset" class="reset">重新开始</button>`);
  refreshMailbox();
  $("resume").onclick=()=>$("modal").close();
  $("reset").onclick=()=>{
    modal("重新开始这段故事？",'<p>本次环游的行程、信件和好感度会被清空。</p><button class="primary" id="keep">保留我的信</button><button class="reset" id="clear">确认清空并重新开始</button>');
    $("keep").onclick=passport;
    $("clear").onclick=()=>{
      $("modal").close();state=fresh();petIndex=hintIndex=0;save();home();
    };
  };
}
function refreshMailbox(){
  if(!$("modal").open || !$("letters"))return;
  $("summary").textContent=state.count+" 枚邮戳 · "+unread()+" 封未读　"+(traveling()?here().place+(state.photographed?" · 信物 "+state.found.length+"/"+here().items.length:" · 等你拍照"):state.reunited?"敖尹在家":state.started?"敖尹到门口了":"环游前的约定");
  $("letters").innerHTML=stops.map((s,i)=>`<button class="row" ${i>=state.count?"disabled":""}>
    <span><small>0${i+1} · ${s.region}</small>${s.place}</span>
    <em>${i<state.count?s.subject:""}</em>
    ${i<state.count?(state.read.includes(i)?"重读":"<b>未读</b>"):traveling()&&i===state.count?"在路上":"待寄出"}</button>`).join("")+
    (state.reunited?'<button class="row" id="again"><span>重逢</span><b>这次，亲口告诉你</b></button>':"");
  $("letters").querySelectorAll(".row").forEach((el,i)=>el.onclick=i===N?reunionLetter:()=>letter(i));
}
document.body.insertAdjacentHTML("afterbegin",catClips());
$("logo").innerHTML=icon("plane");
$("cat").onclick=pet;
$("passport").onclick=passport;
$("love").onclick=()=>{
  modal(love()===5?"敖尹藏在书里的信":"好感度 · "+love()+"/5",'<p id="note"></p>');
  $("note").textContent=love()===5?personal(secret):"出发前第一次摸头、第一次喂食各加一颗心。敖尹每寄出一封信也加一颗，五颗心就能读到他悄悄藏起来的信。";
};
$("help").onclick=()=>{
  modal("环游一圈，再回家",`
    <div class="plan" id="currentGuide"></div>
    <label class="arrow-setting"><input type="checkbox" id="arrowSetting">显示动画箭头，提示下一步点哪里</label>
    <p><b>在家</b>　摸摸头、喂巧克力，再试衣服、翻相册、摆照片。点猫脸换表情，点黄色便签读叮嘱。想出发时，点行李箱挑礼物。</p>
    <p><b>拍照</b>　每到一站先点上方「拍照」。照片会放进「四季相册」的「旅拍」里，找信物时也能继续拍。</p>
    <p><b>找信物</b>　每站都不限时。河口湖和悉尼可以点清单上的名字看提示。从旧金山起，清单只记录进度，自己找齐 3 件信物就能收信。</p>
    <p><b>收信</b>　找齐后读完来信，点「收好信」去下一站。右上角的信箱可以重读来信，集满五颗心还有一封私信。</p>
    <p><b>团圆</b>　收好第七封信，开门接敖尹。点小屋相框就能换上旅拍、四季合照或自己添加的照片。</p>
    <p><b>陪伴</b>　摸头或点对话旁的小爱心时，敖尹会轮换心情。点猫脸可以挑一张表情、添加新图或开关旅途心情。</p>
    <p class="sub">${remember?"用同一浏览器打开同一文件，就能接着上次的进度玩。照片只保存在本机，旅拍可以下载。":"浏览器限制了存档，请保持页面打开。"}</p>`);
  $("currentGuide").textContent=$("guide").hidden?here().place+" · "+$("guideStep").textContent:$("guideText").textContent;
};
save();
if(traveling() && here().items.every(has))finishStop();
else if(traveling())away();
else if(state.started&&!state.reunited)doorstepView();
else home();

