// 四季与归途｜常改的台词集中在这里，改完在 VS Code 保存、刷新网页。
(() => {
"use strict";
if(document.getElementById("ay-extra"))return;
// 每条叮嘱占一页。下方是随原图缩放的网页文字，原始 WebP 不参与重绘或重新压缩。
const wishes = [
  {key:"hug", label:"好好爱自己", w:1156, h:1156,
    alt:"幸福就是好好爱自己。把自己放在第一位。你已经足够好，也足够美。",
    cn:`
      <g fill="white"><rect x="78" y="79" width="985" height="111"/>
        <rect x="230" y="806" width="694" height="95"/>
        <rect x="78" y="914" width="891" height="94"/>
        <rect x="32" y="1018" width="1120" height="92"/></g>
      <text x="578" y="168" font-size="110" letter-spacing="7">幸福就是……</text>
      <text x="589" y="871" font-size="79">好好爱自己。</text>
      <text x="614" y="980" font-size="78" letter-spacing="6">把自己放在第一位</text>
      <text x="593" y="1082" font-size="68" letter-spacing="4">你已经足够好，也足够美。</text>`},
  {key:"care", label:"照顾好自己", w:1156, h:1156,
    alt:"幸福就是先照顾好自己。好好休息，记得多喝水，好好吃饭，坚持运动，找到内心的平静。自己的生活，自己做主。",
    cn:`
      <g fill="white">
        <rect x="69" y="36" width="1010" height="184"/>
        <rect x="631" y="269" width="184" height="171"/>
        <rect x="24" y="713" width="317" height="62"/>
        <path d="M384 495H810V560H686L669 583H637V568H537L530 585H384Z"/>
        <path d="M943 629H1108V769H930V699H943Z"/>
        <rect x="119" y="964" width="922" height="176"/>
      </g>
      <text x="578" y="105" font-size="82" letter-spacing="7">幸福就是</text>
      <text x="578" y="195" font-size="81" letter-spacing="6">先照顾好自己</text>
      <g fill="#bc0806" stroke="#bc0806" font-size="55">
        <text x="723" y="336">记得</text><text x="723" y="408">多喝水</text>
      </g>
      <text x="181" y="764" fill="#3854f0" stroke="#3854f0" font-size="60" letter-spacing="5">好好休息</text>
      <text x="591" y="556" class="ay-script" font-size="54" transform="rotate(-4 591 536)">找到内心的平静</text>
      <g fill="#b000e5" stroke="#b000e5" font-size="66">
        <text x="1016" y="684">好好</text><text x="1016" y="760">吃饭</text>
      </g>
      <defs>
        <linearGradient id="ay-kraft"><stop stop-color="#ca9c6a"/><stop offset="1" stop-color="#dbab77"/></linearGradient>
      </defs>
      <path fill="url(#ay-kraft)" d="M490 821L569 814L571 853L580 859L582 895L490 910L488 864L495 858Z"/>
      <path fill="#e2bf97" d="M489 818L565 810L571 816L490 837Z"/>
      <g transform="rotate(-8 533 861)" font-size="37">
        <text x="535" y="849">我的</text><text x="533" y="896">生活</text>
      </g>
      <path fill="white" d="M791 777V763H924V777Z"/>
      <path fill="#d0cac6" d="M788 785L806 777H925L931 800L930 826L889 829L869 814L861 810L854 828H788Z"/>
      <path fill="#d0cac6" d="M789 823H855V831L839 832L836 836H824L819 831H791Z"/>
      <path fill="white" d="M790 831H803V839H790ZM822 832H843V838H822Z"/>
      <path fill="#d0cac6" d="M809 853H910L908 902L810 902Z"/>
      <text class="ay-script" x="846" y="813" font-size="43">坚持</text>
      <text x="859" y="892" font-size="43" letter-spacing="3">运动</text>
      <text x="578" y="1026" font-size="75" letter-spacing="5">自己的生活</text>
      <text x="578" y="1115" font-size="77" letter-spacing="6">自己做主</text>`},
  {key:"treat", label:"犒劳自己", w:1152, h:2048,
    alt:"幸福就是给自己买件喜欢的东西。幸福也是去旅行，享受独处的时光，和你爱的人共度美好时光。好耶，快收拾行李吧！",
    cn:`
      <g fill="white">
        <rect x="128" y="40" width="882" height="107"/>
        <rect x="363" y="819" width="591" height="89"/>
        <rect x="325" y="915" width="581" height="89"/>
        <rect x="146" y="1073" width="895" height="109"/>
        <rect x="95" y="1836" width="183" height="42"/>
        <rect x="463" y="1822" width="144" height="57"/>
        <rect x="245" y="1881" width="579" height="54"/>
        <rect x="162" y="1937" width="754" height="59"/>
        <rect x="435" y="1995" width="128" height="45"/>
      </g>
      <text x="576" y="127" font-size="103" letter-spacing="7">幸福就是……</text>
      <text x="659" y="883" font-size="70" letter-spacing="5">给自己买件</text>
      <text x="676" y="978" font-size="70" letter-spacing="5">喜欢的东西。</text>
      <text x="576" y="1161" font-size="103" letter-spacing="7">幸福就是……</text>
      <path fill="#19bc8c" d="M137 1333L154 1321L181 1311L261 1313Q279 1320 281 1348L295 1350L309 1362H327Q339 1381 337 1398Q335 1409 309 1415L243 1447L228 1446L206 1407L192 1399L166 1392Z"/>
      <g fill="#fff" stroke="#075e47" stroke-width="6" paint-order="stroke" font-size="50" transform="rotate(-25 233 1376)">
        <text x="224" y="1363">自驾</text><text x="246" y="1419">旅行</text>
      </g>
      <defs>
        <linearGradient id="ay-berry"><stop stop-color="#6a303d"/><stop offset=".48" stop-color="#6e313f"/><stop offset="1" stop-color="#6c303e"/></linearGradient>
      </defs>
      <path fill="url(#ay-berry)" d="M362 1491H400L402 1500L470 1500L473 1475H688L694 1477L691 1491L710 1490L710 1500H770V1546H697V1550H516L476 1548L439 1546L440 1537L369 1535Z"/>
      <text x="577" y="1530" fill="white" stroke="#160709" stroke-width="8" paint-order="stroke" font-size="44">好耶，快收拾行李吧！</text>
      <text x="185" y="1868" font-size="37" transform="rotate(2 185 1855)">无信号</text>
      <g font-size="47" letter-spacing="3">
        <text x="574" y="1860">· 去旅行</text>
        <text x="574" y="1920">· 好好享受独处的时光</text>
        <text x="574" y="1979">· 和爱的人共度美好时光</text>
      </g>`}
];

// 照片与旅行记忆的搭配。随时可以翻阅，寄出对应的信后会显示「已寄来」。
const album = [
  ["spring","春","河口湖","fuji","有只蓝蝴蝶停在我帽檐上。我一动不敢动，怕你还没来得及看清它就飞走了。"],
  ["summer","夏","悉尼","sydney","这副墨镜够不够酷？你笑了就好。下雨的时候，把伞往自己那边多挪一点。"],
  ["autumn","秋","旧金山","sf","落叶钻进了耳朵。等我把它夹在信纸里，秋天就能先我一步去找你。"],
  ["winter","冬","南极半岛","ice","我已经裹得像个小毛球了。你也把手揣进兜里，等我回来牵。"]
];
const get=id=>document.getElementById(id);
const base=new URL(".",document.currentScript.src);
const img=name=>new URL(name+".webp",base).href;
const css=document.createElement("link");
css.rel="stylesheet";css.href=new URL("season.css",base).href;document.head.append(css);
const dlg=get("modal"), cat=get("cat"), stage=get("stage");
const storage="aoyin.seasons.1:"+location.pathname;
let prefs={};
try {prefs=JSON.parse(localStorage.getItem(storage)||"{}")||{};}catch{}
function keep(){
  try{localStorage.setItem(storage,JSON.stringify(prefs));return true;}catch{return false;}
}
const text=s=>s.replaceAll("小煎饼",()=>nickname);
const polar=()=>traveling()&&here().id==="ice";

// 角色的衣帽直接取自四张原图。下面的轮廓只控制游戏内的显示范围。
// 服装主体为单独的 SVG 图层。不会改写原文件。
const clothes = [
  {id:"suit", title:"日常西装", line:"领带系好了。小煎饼，出发前再抱一下？"},
  {
    id:"pine", title:"松石绒球", line:"围巾绕了两圈，你的手还可以藏进我的口袋。",
    w:729, h:1000, view:"66 126 598 604", color:"#328f90", light:"#78cdc6", edge:"#185459",
    cut:"M218 372 Q220 306 267 237 Q285 240 326 281 Q340 252 362 271 Q445 217 518 210 L524 188 L542 189 L551 174 L569 178 L581 169 L593 182 L614 193 L612 207 L620 219 L609 228 L611 241 L599 245 L594 261 L584 256 L562 272 L550 333 Q566 348 549 375 Q560 399 538 419 L540 431 L527 431 Q532 475 506 511 Q524 567 450 560 Q431 572 419 576 Q454 584 469 619 Q498 604 530 623 Q548 642 530 641 Q482 619 442 652 Q446 705 401 709 Q369 708 364 701 Q325 720 297 694 Q285 676 305 656 L316 622 Q294 642 281 623 Q277 602 296 596 Q295 589 300 577 L262 547 Q217 544 227 504 Q202 458 218 392 L205 420 L218 401 L199 387 Z",
    front:"M286 601 L304 568 Q323 586 348 582 Q395 584 422 563 L437 595 Q416 614 355 619 L347 665 L367 688 L352 698 L317 698 L326 664 L305 656 L316 617 Z",
    body:"translate(373 573) scale(.93)"
  },
  {
    id:"owl", title:"波万耳罩", line:"小狼我有四只耳朵，耳罩再厚也听得见你叫我。",
    w:1552,h:2048,view:"257 408 1038 1038",color:"#9b5870",light:"#e6adba",edge:"#66394b",
    cut:"M505 782 Q486 763 456 759 Q426 761 445 856 L405 875 Q365 778 343 819 Q327 897 361 989 L369 1065 Q344 1101 376 1113 Q436 1203 572 1107 Q614 1104 688 1155 Q611 1215 648 1250 Q668 1266 702 1243 L706 1295 Q616 1359 730 1403 Q790 1413 814 1384 Q882 1430 941 1356 Q967 1325 964 1304 Q1033 1237 1135 1271 Q1178 1278 1151 1240 Q1110 1198 1021 1217 Q996 1166 919 1142 L1007 1108 Q1175 1218 1230 1066 L1223 1019 Q1301 742 1231 759 L1184 839 L1151 815 L1155 718 L1131 712 Q1154 545 1095 450 Q1055 419 905 537 Q799 507 709 532 Q598 416 578 459 Q514 566 510 715 Z",
    body:"translate(827 1148) scale(1.78)",
    front:"M689 1115 Q828 1178 912 1127 L982 1156 Q878 1232 707 1174 Z",
    fur:true
  },
  {
    id:"mint",title:"薄荷蝴蝶结",line:"这个结是你系的。风再大也不舍得解开。",
    w:1552,h:2048,view:"264 381 1090 1090",color:"#77c7b5",light:"#d4f4e3",edge:"#2f796d",
    cut:"M499 659 Q458 505 524 425 Q591 409 695 496 Q813 431 947 494 Q1117 379 1176 490 Q1224 606 1150 696 Q1190 760 1162 768 Q1204 906 1127 933 Q1108 943 1079 904 Q1080 960 1085 977 Q1169 1034 1043 1102 Q988 1116 954 1137 Q1014 1176 1021 1217 Q1124 1200 1151 1242 Q1170 1283 1128 1266 Q1038 1230 957 1311 Q999 1368 880 1401 L858 1405 L846 1392 Q818 1402 812 1383 Q712 1440 670 1361 Q651 1332 684 1289 L650 1276 Q618 1266 638 1156 Q656 1128 690 1140 L604 1090 Q551 1098 526 1054 Q514 1011 537 984 Q499 926 503 830 L481 830 L502 811 Q418 800 499 659 Z",
    body:"translate(823 1146) scale(1.79)",
    front:"M645 1151 Q663 1121 736 1156 L826 1160 Q941 1081 951 1144 Q990 1261 930 1268 L887 1264 L939 1374 L864 1404 L801 1267 L744 1364 L688 1352 L678 1325 L694 1287 Q613 1295 645 1151Z"
  },
  {
    id:"cream",title:"奶油斗篷",line:"斗篷里暖和。小煎饼，你也靠过来一点。",
    w:1552,h:2048,view:"255 451 1020 1020",color:"#ebc7a1",light:"#ffefcf",edge:"#765647",
    cut:"M476 794 Q379 699 418 588 Q442 557 576 596 Q697 492 857 551 Q972 446 1006 535 Q1051 626 1038 664 Q1074 701 1122 740 Q1139 765 1125 791 Q1182 842 1138 878 Q1189 965 1129 1038 Q1104 1066 1091 1064 Q1087 1104 1045 1098 Q1007 1142 965 1134 L933 1140 Q1033 1198 960 1215 L929 1214 Q927 1260 875 1262 Q912 1380 862 1406 Q829 1427 806 1394 Q754 1461 693 1330 L684 1302 Q616 1364 534 1365 Q456 1363 441 1307 Q438 1256 477 1274 Q491 1326 557 1323 Q620 1314 686 1249 L734 1134 Q675 1151 647 1130 Q547 1154 509 1095 Q423 1048 445 975 Q407 919 447 841 Z",
    body:"translate(833 1130) rotate(12) scale(1.69)",
    front:"M723 1120 Q770 1096 814 1111 L846 1118 Q934 1111 931 1164 Q942 1208 879 1181 L897 1237 L870 1253 L816 1165 L793 1244 L769 1243 L789 1172 Q746 1223 728 1166 Z",cape:true
  }
];
let serial=0;
function portrait(c) {
  const uid="ayFit"+(++serial);
  const picture=clip=>`<image width="${c.w}" height="${c.h}" href="${img(c.id)}" clip-path="url(#${clip})"/>`;
  const jacket=c.cape?
   `<path fill="${c.color}" d="M-45 -1Q-89 46 -106 87Q-35 133 77 95Q54 31 29 -6Z"/>
    <path d="M-107 83Q-38 119 75 90L81 105Q-12 141 -113 99Z" fill="#fff8e9"/>
    <path d="M24 33L49 87M-44 37L-66 89" stroke="#c6967e"/>`:
   `<path fill="#f9dcbe" d="M-93 37Q-113 63 -92 73Q-78 77 -65 56L72 57Q96 87 102 52Q101 33 84 33Z"/>
    <path fill="${c.color}" d="M-46 1 Q-82 7 -100 41L-77 65L-65 53L-73 88 Q-4 106 70 88L63 51L80 65L100 42Q81 6 37 0Z"/>
    <path fill="none" d="M-64 49Q-2 62 63 49M-69 69Q-4 82 68 69M-88 28L-69 44M88 29L73 44" opacity=".55"/>
    <path stroke="${c.light}" d="M-56 30L-60 42M52 30L58 42M0 33V93M-66 84Q-9 98 65 84"/>
    <path fill="${c.light}" d="M-98 40L-73 61L-80 70L-105 49ZM96 37L73 60L82 68L105 46Z"/>
    ${c.fur?'<path fill="#fff6e7" d="M-70 12Q-62 -5 -48 9Q-12 22 49 -1Q61 -5 68 11Q53 37 28 27Q-15 47 -54 28Z"/>':""}
    <circle cx="9" cy="48" r="4" fill="#ffedab" stroke-width="2"/><circle cx="10" cy="69" r="4" fill="#ffedab" stroke-width="2"/>`;
  return `<svg data-look="${c.id}" class="ay-figure" role="img" aria-label="敖尹 · ${c.title}" viewBox="${c.view}">
    <defs>
      <clipPath id="${uid}"><path d="${c.cut}"/></clipPath>
      <clipPath id="${uid}a"><path d="${c.front}"/></clipPath>
    </defs>
    ${picture(uid)}
    <g transform="${c.body}" stroke="${c.edge}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${jacket}</g>
    ${c.fur?"":picture(uid+"a")}
  </svg>`;
}

const byId=id=>clothes.find(c=>c.id===id);
const winterLook=()=>clothes.slice(1).find(c=>c.id===prefs.ice)||clothes[1];
const normalLook=()=>byId(prefs.look)||clothes[0];
const chosen=()=>polar()?winterLook():normalLook();
const {photos,uploads}=cameraRoll;
const tripTab=album.length, uploadTab=album.length+1;

const marks = {
  camera:`<g stroke="#236863">
    <path d="M3 6h4l2-3h6l2 3h4q2 0 2 2v11q0 2-2 2H3q-2 0-2-2V8q0-2 2-2Z" fill="#77c9b0"/>
    <path d="M2 11h20v6H2Z" fill="#fff2cd" stroke="none"/>
    <circle cx="12" cy="13.5" r="5.5" fill="white"/><circle cx="12" cy="13.5" r="3.1" fill="#266763"/>
    <circle cx="13" cy="12.5" r="1" fill="#fff" stroke="none"/><path d="M18 8.5h2" stroke="#fff"/>
  </g>`,
  stickers:'<path d="M3 11V4l6 3a15 15 0 0 1 6 0l6-3v9c0 5-4 8-9 8s-9-3-9-8Z"/><path d="M8 12v1m8-1v1m-6 3q1 1 2 0 1 1 2 0"/>',
  wardrobe:`<g stroke="#256c62">
    <path fill="#7fd2ba" d="M8 3 3 5 1 11 5 13 7 10 7 21H17V10L19 13 23 11 21 5 16 3Z"/>
    <path fill="#fff7e3" d="M8 3H16Q16 9 12 9T8 3Z"/>
    <path stroke="#fffbe5" d="M9 18H15M12 12V13"/>
  </g>`,
  photos:`<g stroke="#98582c">
    <rect x="2" y="4" width="17" height="16" rx="2" fill="#ffc766" transform="rotate(-10 10 12)"/>
    <g transform="rotate(7 13 12)">
      <rect x="5" y="3" width="17" height="18" rx="2" fill="#fff9e5"/>
      <path stroke="none" fill="#a1dfed" d="M7 5H20V17H7Z"/>
      <circle stroke="none" fill="#ff9e42" cx="16.5" cy="8.5" r="2.3"/>
      <path stroke="none" fill="#479779" d="M7 15 11 10 15 14 18 12 20 14V17H7Z"/>
    </g>
  </g>`,
  heart:`<g stroke="#aa5142">
    <rect x="1.5" y="4.5" width="21" height="15" rx="3" fill="#ffc4aa"/>
    <path fill="#fff2cf" d="m2.5 6 9.5 7L21.5 6M3 18l6-5M21 18l-6-5"/>
    <path fill="#ea5e54" stroke-width="1" d="M12 16C3 11 9 6 12 10 15 6 21 11 12 16Z"/>
  </g>`
};
const badge=key=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">${marks[key]}</svg>`;
const menu=document.createElement("nav");
menu.id="ay-extra";menu.setAttribute("aria-label","敖尹的随身物品");
menu.innerHTML=`
  <button id="ay-dress" aria-haspopup="dialog"><span>${badge("wardrobe")}换装</span></button>
  <button id="ay-photos" aria-label="四季相册" aria-haspopup="dialog"><span>${badge("photos")}<span><i>四季</i>相册</span></span></button>
  <button id="ay-care" aria-label="敖尹的叮嘱" aria-haspopup="dialog"><span>${badge("heart")}<span><i>敖尹的</i>叮嘱</span></span></button>
  <button id="ay-snap" aria-label="旅途拍照" aria-haspopup="dialog"><span>${badge("camera")}拍照</span></button>`;
stage.prepend(menu);
get("reply").insertAdjacentHTML("beforebegin",`
  <button id="ay-stickers" aria-haspopup="dialog">${badge("stickers")}</button>`);
get("ay-stickers").append(moodTitle);
get("ay-dress").onclick=wardrobe;
get("ay-stickers").onclick=stickers.open;
get("ay-photos").onclick=async()=>{
  await cameraRoll.ready;
  if(dlg.open)return;
  const firstVisit=visitHome("album");
  seasons(photos.length ? tripTab : uploads.length ? uploadTab : 0);
  if(firstVisit)dlg.querySelector('.ay-tabs button[aria-pressed="false"]').dataset.tour="next";
};
get("ay-care").onclick=()=>care();
get("ay-snap").onclick=takePhoto;

function putOn(host,look){
  // 保留原游戏的 img 和点击事件。换回日常装后，原来的四个动作仍可用。
  if(!host)return;
  const old=host.querySelector(".ay-figure");
  if(old && old.dataset.look===look.id)return;
  old?.remove();
  host.classList.toggle("ay-dressed",look!==clothes[0]);
  if(look!==clothes[0])host.insertAdjacentHTML("beforeend",portrait(look));
}
function paint(){
  if(mode!=="door")putOn(cat,chosen());
  get("ay-dress").hidden=mode==="door";
  get("ay-snap").hidden=!traveling();
  if(mode==="home")paintWall();
  get("ay-dress").classList.toggle("ay-snow",polar());
  if(mode==="door"&&!get("ay-homecoming")){
    get("scene").innerHTML=`<div id="ay-homecoming">
      <img class="ay-blur" src="${img("door")}" alt="">
      <img class="ay-door" src="${img("door")}" alt="敖尹抱着礼物，已经等在家门口了">
      <span aria-hidden="true">叩 · 叩 · 叩</span>
    </div>`;
    get("line").textContent=nickname+"，开开门。两只爪子都捧着给你的礼物，腾不出手来啦。";
  }
  if(polar()&&mode==="away" && get("line").textContent===personal(here().pat)){
    get("line").textContent=nickname+"，我已经穿好厚外套了。你那边冷不冷？";
  }
}

// 换装先预览，再确认。在南极只允许保暖装。
function wardrobe(){
  const firstVisit=visitHome("wardrobe");
  const onIce=polar();
  let pick=chosen();
  modal(onIce?"南极的厚衣服":"敖尹的衣橱",`
    <div class="ay-hint">点下方的衣服试穿，选好后点「穿这套」。${onIce?"离开南极后会换回原装。":"到了南极会自动换上厚衣服。"}</div>
    <div class="ay-mirror"><div id="ay-preview"></div><div><b id="ay-name"></b><div id="ay-line"></div></div></div>
    <div class="ay-rack">${clothes.map((c,i)=>`<button class="ay-swatch" data-n="${i}" ${onIce&&!i?"disabled":""}>
      ${i?portrait(c):catImage(1)}<span>${c.title}</span></button>`).join("")}</div>
    <button id="ay-wear" class="primary">穿这套</button>
    <button class="reset" id="ay-makeSnow">设为南极穿搭</button>
    <div id="ay-default" class="ay-hint" role="status"></div>`);
  const buttons=dlg.querySelectorAll(".ay-swatch");
  function mark(){
    get("ay-default").textContent="南极穿搭 · "+winterLook().title;
  }
  function show(c){
    pick=c;
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(clothes[b.dataset.n]===c)));
    get("ay-preview").innerHTML=c===clothes[0]?catImage(1):portrait(c);
    get("ay-name").textContent=c.title;
    get("ay-line").textContent=text(c.line);
    get("ay-makeSnow").hidden=onIce||c===clothes[0];
    mark();
  }
  const rack=dlg.querySelector(".ay-rack");
  if(firstVisit)rack.dataset.tour="next";
  buttons.forEach((b,i)=>b.onclick=()=>{
    delete rack.dataset.tour;
    show(clothes[i]);
  });
  show(pick);
  get("ay-makeSnow").onclick=()=>{prefs.ice=pick.id;keep();mark();};
  get("ay-wear").onclick=()=>{
    if(mode==="door"){dlg.close();return;}
    if(onIce!==polar()){wardrobe();return;}
    prefs[onIce?"ice":"look"]=pick.id;
    keep();dlg.close();say(pick.line,1,"smile");paint();
  };
}

// 相框只保存照片的稳定编号。刷新后，图片由相册重新生成本次页面的地址。
const seasonPhotos=album.map(([key,season,place])=>({ref:key,src:img(key),place,season}));
const frameNames=["左边","中间","右边"];
const frames=document.createElement("div");
frames.id="ay-frames";
frames.innerHTML=frameNames.map(name=>`<button aria-label="更换${name}相框的照片" aria-haspopup="dialog" title="更换${name}相框的照片"></button>`).join("");
get("playfield").append(frames);
Array.from(frames.children).forEach((button,i)=>{
  button.onclick=async()=>{
    await cameraRoll.ready;
    if(!dlg.open)editWall(i);
  };
});
function wallPhotos(refs=prefs.wall){
  const pool=[...photos,...uploads,...seasonPhotos];
  const pinned=frameNames.map((_,i)=>pool.find(p=>p.ref===refs?.[i]));
  const unused=pool.filter(p=>!pinned.includes(p));
  return pinned.map(p=>p || unused.shift());
}
function paintWall(){
  if(mode!=="home")return;
  const current=wallPhotos();
  document.querySelectorAll("#scene .wall-photo").forEach((slot,i)=>{
    const p=current[i];
    if(slot.getAttribute("href")===p.src)return;
    slot.setAttribute("preserveAspectRatio",p.season || p.uploaded ? "xMidYMid slice" : "xMinYMid slice");
    slot.setAttribute("href",p.src);
  });
}
cameraRoll.ready.then(paintWall);

function saveWall(draft){
  if(draft)prefs.wall=draft.map(p=>p.ref);
  else delete prefs.wall;
  const saved=keep();
  paintWall();
  return saved && !draft?.some(p=>p.ref.startsWith("blob:"));
}
function photoLabel(p){
  if(p.season)return p.season+"天 · "+p.place;
  return (p.place || "我的照片")+" · "+photoDate(p);
}
function frameButton(p,i){
  return `<button type="button" class="ay-frame" aria-label="${frameNames[i]}相框，${photoLabel(p)}">
    <img src="${p.src}" alt="" class="${p.look?"ay-landscape":""}">${frameNames[i]}</button>`;
}
// 首次选片后固定三张照片。选到已在墙上的一张时，交换对应的相框。
function replaceFrame(draft,i,photo){
  const other=draft.indexOf(photo);
  if(other>=0)draft[other]=draft[i];
  draft[i]=photo;
}
function editWall(index,group=0,back=null){
  visitHome("wall");
  if(state.reunited && !state.visitedWall){
    state.visitedWall=true;save();guide();
  }
  let draft=wallPhotos(), auto=!prefs.wall, list=[];
  const sources=[seasonPhotos,photos,uploads];
  modal("布置照片墙",`
    <div class="ay-frame-row"></div>
    <div class="ay-wall-tools"><span id="ay-wall-hint" role="status"></span>
      <button id="ay-auto">恢复自动</button></div>
    <div class="ay-tabs ay-sources"><button>四季合照</button><button>旅拍</button><button>我的照片</button></div>
    <div id="ay-options"></div>
    <div class="ay-photo-actions"><button id="ay-import">＋ 添加照片</button>
      ${back?'<button id="ay-cancelWall">返回相册</button>':""}</div>
    <button class="primary" id="ay-saveWall">保存照片墙</button>`);
  const row=dlg.querySelector(".ay-frame-row"), options=get("ay-options"), hint=get("ay-wall-hint");
  const tabs=dlg.querySelectorAll(".ay-sources button");
  function preview(){
    row.innerHTML=draft.map(frameButton).join("");
    Array.from(row.children).forEach((button,i)=>{
      button.setAttribute("aria-pressed",String(index===i));
      button.onclick=()=>{index=i;preview();row.children[i].focus({preventScroll:true});};
    });
    Array.from(options.children).forEach((button,i)=>{
      if(button.tagName==="BUTTON")button.setAttribute("aria-pressed",String(draft[index]===list[i]));
    });
    hint.textContent="为"+frameNames[index]+"的相框选一张照片";
    get("ay-auto").disabled=auto;
  }
  function chooseSource(j){
    tabs.forEach((button,n)=>button.setAttribute("aria-pressed",String(n===j)));
    list=sources[j].slice();
    options.innerHTML=list.length?list.map((p,i)=>`
      <button type="button" aria-label="${photoLabel(p)}" title="${photoLabel(p)}">
        <img src="${p.src}" alt="" loading="lazy" class="${p.look?"ay-landscape":""}">
        <span>${p.season?p.season+"天":p.place || "照片 "+(list.length-i)}</span></button>`).join(""):
      `<p>${j===1?"旅途中点「拍照」，就可以在这里选旅拍了。":"点下方的「添加照片」，选一张喜欢的图片。"}</p>`;
    options.querySelectorAll("button").forEach((button,i)=>button.onclick=()=>{
      replaceFrame(draft,index,list[i]);
      auto=false;
      get("ay-saveWall").dataset.changed="yes";
      preview();
    });
    options.scrollTop=0;
    preview();
  }
  tabs.forEach((button,j)=>button.onclick=()=>chooseSource(j));
  chooseSource(group);
  get("ay-auto").onclick=()=>{
    draft=wallPhotos([]);auto=true;get("ay-saveWall").dataset.changed="yes";preview();
    hint.textContent="自动展示最新旅拍，不足时用相册照片补齐。";
  };
  get("ay-saveWall").onclick=()=>{
    if(!saveWall(auto?null:draft)){
      hint.textContent="已换好，浏览器只能暂时保留这次布置。";
      return;
    }
    if(back)back();else dlg.close();
  };
  if(back)get("ay-cancelWall").onclick=back;
  enableImport((added,message)=>{
    if(added.length){
      replaceFrame(draft,index,added[0]);
      auto=false;
      get("ay-saveWall").dataset.changed="yes";
      chooseSource(2);
    }
    hint.textContent=message;
  });
}

function enableImport(done){
  const button=get("ay-import");
  const input=document.createElement("input");
  input.type="file";input.multiple=true;input.hidden=true;input.id="ay-photo-files";
  input.accept="image/jpeg,image/png,image/webp,image/gif";
  button.after(input);
  button.onclick=()=>input.click();
  input.onchange=async()=>{
    const files=[...input.files],added=[];
    input.value="";
    button.disabled=true;
    button.textContent="正在添加…";
    for(const file of files){
      try{added.push(await cameraRoll.importPhoto(file));}catch{ /* 跳过无效图片，继续处理其余文件。 */ }
    }
    paintWall();
    if(!button.isConnected || !dlg.open)return;
    button.disabled=false;
    button.textContent="＋ 添加照片";
    const skipped=files.length-added.length;
    const temp=added.filter(p=>p.id===undefined).length;
    done(added,`已添加 ${added.length} 张。`+(skipped?`跳过 ${skipped} 张无效图片。`:"")+(temp?`${temp} 张仅本次可用。`:""));
  };
}

function photoDate(photo){
  return new Date(photo.time).toLocaleString("zh-CN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false});
}
async function takePhoto(){
  const shutter=get("ay-snap");
  if(shutter.disabled || !traveling())return;
  const trip=state, stop=here();
  shutter.disabled=true;
  try{
    const photo=cameraRoll.capture(chosen());
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
      get("playfield").animate([{opacity:1},{opacity:.36},{opacity:1}],{duration:240});
    }
    const saved=await photo;
    // 重拍时仍可捡信物。保存结束后只处理拍照时的那一站。
    if(state!==trip || here()!==stop){paintWall();return;}
    photoTaken();
    if(!dlg.open)showPhoto(saved,-1,true);
  }catch(error){
    console.error(error);
    if(!dlg.open)modal("这张没拍好","<p>画面没能保存。等场景加载好，再按一次拍照吧。</p>");
  }finally{shutter.disabled=false;}
}
function showPhoto(photo,letterIndex,freshShot=false){
  const tab=photo.uploaded?uploadTab:tripTab;
  const albumName=photo.uploaded?"我的照片":"旅拍";
  const back=()=>seasons(tab,letterIndex);
  modal(freshShot?"旅途留影":photo.uploaded?"我的照片":"我的旅拍",`
    <figure class="ay-polaroid ay-print">
      <img src="${photo.src}" alt="${photo.uploaded?"自选照片":`穿着${photo.look}的敖尹在${photo.place}`}">
      <figcaption>${photo.place || "我的照片"}<span>${photoDate(photo)}</span></figcaption>
    </figure>
    <p class="ay-photo-status" role="status"></p>
    <div class="ay-photo-actions">
      <button id="ay-backShots">返回相册</button>
      <button id="ay-pin">放上照片墙</button>
      ${photo.uploaded?"":`<a href="${photo.src}" download="敖尹在${photo.place}-${photo.time}.jpg">下载照片</a>`}
      <button id="ay-deleteShot">${photo.uploaded?"移除":"删除"}</button>
    </div>
    <button class="primary" id="ay-finishShot">${letterIndex>=0?"回到信里":freshShot?(state.found.length?"继续找信物":"收好照片，去找信物"):"合上相册"}</button>`);
  const status=dlg.querySelector(".ay-photo-status");
  status.textContent=photo.id===undefined?"浏览器未能保存，这张照片仅本次可见。":
    freshShot?"已存入「四季相册 · 旅拍」。"+(canHint()?"再找齐信物，就能收到信啦。":""):photo.uploaded?"这张照片保存在当前浏览器里。":"今日穿搭 · "+photo.look;
  get("ay-backShots").onclick=back;
  get("ay-pin").onclick=()=>{
    const draft=wallPhotos();
    modal("放上照片墙",`
      <img class="ay-pin-preview" src="${photo.src}" alt="要放到墙上的照片">
      <p class="ay-photo-status">点一个相框，替换里面的照片。</p>
      <div class="ay-frame-row">${draft.map(frameButton).join("")}</div>
      <button class="reset" id="ay-backPrint">返回照片</button>`);
    get("ay-backPrint").onclick=()=>showPhoto(photo,letterIndex,freshShot);
    dlg.querySelectorAll(".ay-frame").forEach((button,i)=>button.onclick=()=>{
      replaceFrame(draft,i,photo);
      const saved=saveWall(draft);
      showPhoto(photo,letterIndex,freshShot);
      dlg.querySelector(".ay-photo-status").textContent="已放进"+frameNames[i]+"的相框。"+(saved?"":"仅本次可见。");
    });
  };
  get("ay-finishShot").onclick=()=>letterIndex>=0?letter(letterIndex):dlg.close();
  get("ay-deleteShot").onclick=()=>{
    modal(photo.uploaded?"移除这张照片？":"删除这张旅拍？",`
      <p>将从「${albumName}」和照片墙中移除这张照片。${photo.uploaded?"设备里的原图会保留。":"删除后无法恢复。"}</p>
      <button id="ay-keepShot" class="primary">保留照片</button>
      <button id="ay-confirmDelete" class="reset">${photo.uploaded?"确认移除":"确认删除"}</button>`);
    get("ay-keepShot").onclick=()=>showPhoto(photo,letterIndex,freshShot);
    const confirm=get("ay-confirmDelete");
    confirm.onclick=async()=>{
      confirm.disabled=true;
      try{
        await cameraRoll.remove(photo);
        if(prefs.wall?.includes(photo.ref))saveWall(wallPhotos());
        else paintWall();
        if(dlg.open && confirm.isConnected)back();
      }catch{confirm.textContent="删除失败，点此重试";confirm.disabled=false;}
    };
  };
}

// 除了春夏秋冬的合照，也可以从来信进入旅拍页，再回到同一封信。
function seasons(i=0,letterIndex=-1,message=""){
  const page=album[i];
  const list=(i===uploadTab?uploads:photos).slice();
  const visited=page && stops.slice(0,state.count).some(s=>s.id===page[3]);
  const content=page?`
      <figure class="ay-polaroid">
        <img src="${img(page[0])}" alt="${page[1]}天的小煎饼和敖尹">
        <figcaption>${page[1]} · ${page[2]}<span>${visited?"已寄来":"相册预览"}</span></figcaption>
      </figure>
      <p class="ay-copy" id="ay-words"></p>`:
    list.length?`<div class="ay-roll${i===uploadTab?" ay-own":""}">${list.map(photo=>`
      <button type="button" class="ay-shot">
        <img src="${photo.src}" alt="${photo.uploaded?"自选照片":photo.look+"的敖尹"}" loading="lazy">
        <b>${photo.place || "我的照片"}</b><small>${photoDate(photo)}</small>
      </button>`).join("")}</div>`:
    i===uploadTab?`<div class="ay-no-shots">${badge("photos")}点「添加照片」，从设备选图放进相册。照片仅保存在当前浏览器里。</div>`:
    `<div class="ay-no-shots">${badge("camera")}旅途中点「拍照」，就能把沿途的风景和敖尹一起留在这里。</div>`;
  modal("四季相册",`
    <div class="ay-tabs">${album.map((a,j)=>`<button aria-pressed="${j===i}">${a[1]}</button>`).join("")}
      <button id="ay-travel" aria-pressed="${i===tripTab}">旅拍${photos.length?" "+photos.length:""}</button>
      <button id="ay-mine" aria-pressed="${i===uploadTab}">我的</button>
    </div>
    ${content}
    <div class="ay-photo-actions">
      <button id="ay-import">＋ 添加照片</button>
      <button id="ay-arrange">${badge("photos")}布置照片墙</button>
    </div>
    <div class="ay-import-status" role="status"></div>
    <button class="primary" id="ay-albumBack">${letterIndex>=0?"回到信里":"合上相册"}</button>`);
  if(page)get("ay-words").textContent=nickname+"，"+page[4];
  dlg.querySelector(".ay-import-status").textContent=message || (list.length && !page?"点照片看大图，也能把它放上小屋的照片墙。":"");
  enableImport((added,status)=>seasons(added.length?uploadTab:i,letterIndex,status));
  get("ay-arrange").onclick=()=>editWall(0,page?0:i===tripTab?1:2,()=>seasons(i,letterIndex));
  dlg.querySelectorAll(".ay-shot").forEach((button,j)=>button.onclick=()=>showPhoto(list[j],letterIndex));
  dlg.querySelectorAll(".ay-tabs button").forEach((b,j)=>b.onclick=()=>seasons(j,letterIndex));
  get("ay-albumBack").onclick=()=>letterIndex>=0?letter(letterIndex):dlg.close();
}

function care(leave=null){
  const isPacking=typeof leave==="function";
  const firstVisit=!isPacking && visitHome("notes");
  modal("敖尹的叮嘱",`
    <div class="ay-notes" role="tablist" aria-label="叮嘱">
      ${wishes.map((w,i)=>`<button type="button" role="tab" id="ay-tab-${w.key}"
        aria-selected="${!i}" aria-controls="ay-page-${w.key}" tabindex="${i?-1:0}">${w.label}</button>`).join("")}
    </div>
    <div class="ay-note-card">
      <div class="ay-note-head"><b class="ay-to"></b><span>点标签翻页 · 点图片放大</span></div>
    ${wishes.map((w,i)=>`<section role="tabpanel" id="ay-page-${w.key}" class="ay-page"
        aria-labelledby="ay-tab-${w.key}" ${i?"hidden":""}>
      <button type="button" class="ay-sheet" aria-label="放大查看${w.label}" aria-describedby="ay-alt-${w.key}"
          style="--ay-ratio:${w.w/w.h}">
        <img id="ay-alt-${w.key}" width="${w.w}" height="${w.h}" src="${img(w.key)}" alt="${w.alt}" draggable="false">
        <svg class="ay-cn" viewBox="0 0 ${w.w} ${w.h}" aria-hidden="true" focusable="false">${w.cn}</svg>
      </button>
    </section>`).join("")}
    </div>
    <button class="primary" id="ay-promise">${isPacking?"记住啦，去"+stops[0].place+"拍照":"记住啦，抱抱你"}</button>`);
  const to=dlg.querySelector(".ay-to");
  to.textContent="to "+nickname;
  const tabs=[...dlg.querySelectorAll(".ay-notes button")];
  const pages=[...dlg.querySelectorAll(".ay-page")];
  if(firstVisit)tabs[1].dataset.tour="next";
  function select(index){
    delete tabs[1].dataset.tour;
    tabs.forEach((tab,i)=>{
      tab.setAttribute("aria-selected",String(i===index));
      tab.tabIndex=i===index?0:-1;
      pages[i].hidden=i!==index;
    });
    tabs[index].focus({preventScroll:true});
    dlg.scrollTop=0;
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>select(i);
    tab.onkeydown=e=>{
      const n=tabs.length;
      const j={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];
      if(j===undefined)return;
      e.preventDefault();
      select(j);
    };
    const sheet=pages[i].querySelector(".ay-sheet");
    pages[i].onclick=e=>{
      if(!sheet.contains(e.target))return;
      // 放大时沿用同一个图文模块，避免拷贝照片或重复元素 ID。
      const zoom=document.createElement("dialog");
      zoom.id="ay-full";
      zoom.setAttribute("aria-label",wishes[i].label);
      zoom.innerHTML='<div class="ay-scroll" tabindex="0"></div><button class="close" aria-label="关闭大图">×</button>';
      const area=zoom.firstChild;
      const label=sheet.getAttribute("aria-label");
      area.append(to.cloneNode(true),sheet);
      sheet.setAttribute("aria-label","缩回图片");
      document.body.append(zoom);
      zoom.lastChild.onclick=()=>zoom.close();
      zoom.onclick=e=>{if(e.target===zoom||sheet.contains(e.target))zoom.close();};
      zoom.onclose=()=>{
        sheet.setAttribute("aria-label",label);
        pages[i].append(sheet);
        zoom.remove();
        if(dlg.open&&pages[i].isConnected)sheet.focus({preventScroll:true});
      };
      zoom.showModal();
      area.focus({preventScroll:true});
      area.scrollLeft=(area.scrollWidth-area.clientWidth)/2;
    };
  });
  get("ay-promise").onclick=isPacking?leave:()=>{
    dlg.close();
    if(mode!=="door")say("小煎饼，累了就靠一会儿。我陪你。",2,"wings");
  };
}


// 配乐仍由 bgm.js 接管。仅处理已存在的弹窗，不覆盖游戏文件。
function inDialog(){
  if(!dlg.open)return;
  const go=get("go");
  if(go&&!go.dataset.ayReady){
    go.dataset.ayReady="yes";
    if(state.homeTour.notes){
      go.textContent="带上礼物，去"+stops[0].place+"拍照";
    }else{
      const send=go.onclick;
      go.textContent="收好行李，听听敖尹的叮嘱";
      go.onclick=()=>care(send);
    }
  }
  const card=dlg.querySelector(".card[data-place]");
  if(card&&!card.dataset.ayReady){
    card.dataset.ayReady="yes";
    const id=card.dataset.place;
    const si=album.findIndex(a=>a[3]===id);
    if(id==="ice")putOn(card.querySelector(".reading"),winterLook());
    if(si>=0){
      const more=document.createElement("button");
      more.className="ay-insert";
      more.innerHTML=`<img src="${img(album[si][0])}" alt="">${album[si][1]}日合照 · 打开看看<span>›</span>`;
      more.onclick=()=>seasons(si,stops.findIndex(s=>s.id===id));
      dlg.querySelector(".reward").after(more);
    }
  }
  if(get("hug")&&!get("ay-returnCard")){
    dlg.querySelector(".meta").insertAdjacentHTML("afterend",`<img id="ay-returnCard" src="${img("door")}" alt="敖尹带着礼物回家">`);
  }
}
new MutationObserver(inDialog).observe(dlg,{childList:true,attributes:true,attributeFilter:["open"]});
const watch=new MutationObserver(paint);
watch.observe(cat,{childList:true});
watch.observe(stage,{attributes:true,attributeFilter:["data-mode"]});
watch.observe(get("scene"),{childList:true});
paint();inDialog();
})();

