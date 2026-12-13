// 画面坐标是 960 × 520。前景、背景和可以点击的物品分开绘制。
function landscape(id) {
  const repeat = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const path = (d,c)=>`<path d="${d}" fill="${c}"/>`;
  const dot = (x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const box = (x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
  const group = (x,y,z,body)=>`<g transform="translate(${x} ${y}) scale(${z})">${body}</g>`;
  const gradient = (k,a,b)=>`<linearGradient id="${id+k}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const fill = k=>"url(#"+id+k+")";
  const colors = {
    sydney:["#71c7f1","#ffefc8","#378bad","#7cdacc"],
    sf:["#97bdd1","#fff3d3","#5093a9","#8dc3bf"],
    rio:["#f6948e","#ffda8b","#559caa","#79d8ca"],
    ice:["#42508d","#ffa2ad","#4079aa","#92cfe3"],
    fuji: ["#78d1ef","#fff7ce","#66bed0","#b3ebdc"],
    paris:["#ffa899","#ffe9b8","#82babb","#ffd9af"],
    giza: ["#77619f","#ffb17c","#d47666","#ffcf8c"]
  }[id];
  const cloud = (x,y,z)=>group(x,y,z,path("M0 30Q8 14 28 19Q49 -23 79 10Q101 3 108 21Q131 19 143 30Z","#fffdf0"));
  const birds = (x,y)=>group(x,y,1,'<path d="M0 8Q10 5 16 14Q19 2 30 0M44 24Q51 18 58 25Q59 16 70 14" stroke="#526775" stroke-width="3" fill="none" stroke-linecap="round"/>');
  const town = (x,y,s,num)=>group(x,y,s,repeat(num,i=>{
    const h=18+i*29%34;
    return group(i*32,-h,1,box(0,0,32,h,["#fff0c7","#ffe1b8","#fff6df"][i%3])+path("M-3 0L4 -10H27L35 0Z",i%3?"#687689":"#ce735d")+box(6,6,6,9,"#859497")+box(19,6,6,9,"#859497")+box(13,h-12,7,12,"#ad7961"));
  }));
  const hedge = (x,y,n,color)=>repeat(n,i=>dot(x+20*i,y-i*5%11,16+i*3%9,color));
  const water = box(0,308,960,212,fill("sea")) + '<g opacity=".55">'+repeat(61,i=>box((137*i)%970,313+(37*i)%124,8+(i*17)%57,2+i%3,"#fffedd",3))+'</g>';
  const deck = box(0,435,960,85,"#be7358")+repeat(3,i=>box(0,438+29*i,960,25,i%2?"#e7a776":"#f1bc86",3)+box(0,438+29*i,960,4,"#ffdb9e"))+repeat(10,i=>path(`M${i*114} 435l${(i-4)*14} 88h-4Z`,"#b67253"))+repeat(34,i=>box(i*89%941,447+i*17%68,20+i%7*4,3,"#c5845b77",2));
  const post = x=>box(x,355,38,104,"#915444",7)+box(x+3,360,22,96,"#c78660",6)+box(x-2,352,42,13,"#ffda9d",7)+repeat(3,i=>box(x-4,371+i*7,46,7,"#f1c28c",4));
  const flower = (x,y,s,c)=>group(x,y,s,repeat(5,i=>`<g transform="rotate(${i*72})">${dot(0,-7,5.5,c)}</g>`)+dot(0,0,3,"#ffce69"));
  const blossom = (x,y,s)=>group(x,y,s,repeat(14,i=>dot((i*31)%110,(i*57)%63,22+(i*9)%11,["#ee91a5","#ffaab7","#ffc3cb"][i%3]))+repeat(7,i=>flower((i*83)%120,(i*38)%57,.6+(i%3)*.25,i%2?"#ffe5e3":"#ffdbdd")));
  const pagoda = group(843,295,1,box(-6,-207,12,200,"#7d5041")+dot(0,-209,6,"#ebaf43")+repeat(3,i=>group(0,-i*50,1-i*.11,box(-42,-57,84,60,"#df5d43")+box(-36,-49,72,45,"#ffce91")+repeat(5,j=>box(j*16-34,-54,6,50,"#ab493d"))+box(-53,-13,106,10,"#893e39")+path("M-76 -65Q-53 -52 0 -96Q56 -50 76 -65L63 -49H-63Z","#344f60")+path("M-76 -65Q-50 -52 0 -96Q-32 -51 -76 -65","#5e8e91")+box(-62,-50,124,6,"#f3864e"))));
  const fuji = dot(714,112,59,"#fff2b6")+cloud(245,60,1.1)+cloud(560,141,1.5)+birds(618,59)
    +path("M133 301Q393 220 459 99L535 99Q634 232 821 301Z","#7299be")
    +path("M259 285L464 104L405 224L437 214L391 293ZM528 110L602 237L542 205L568 268L468 287Z","#8cb5d0")
    +path("M354 198Q421 157 459 99L535 99Q571 148 630 191L556 164L565 189L511 148L496 177L477 143L434 186L443 157Z","#fffdf2")
    +path("M0 220Q200 170 365 265Q414 236 489 271Q702 186 960 213V331H0Z","#6baaac")
    +hedge(0,296,50,"#539291")+town(280,301,.72,24)+pagoda+hedge(0,320,49,"#477974")+water
    +path("M394 311H613L554 342H571L523 375H479L458 355H474Z","#ffffff44")
    +group(654,335,.82,path("M0 0H95L80 14H16Z","#ac5246")+box(45,-75,4,75,"#5e696c")+path("M42 -71V-6H4Z","#fff9dd")+path("M52 -63V-6H89Z","#ffb468"))
    +path("M0 352Q75 268 331 295L280 322L0 368ZM960 215Q782 248 748 331L960 351Z","#315f61")
    +hedge(807,318,10,"#6a9f6d")+blossom(877,249,.84)+blossom(817,280,.57)+blossom(193,263,.54)
    +path("M-30 390Q63 215 51 0H94L98 103Q246 139 399 0H422Q303 143 95 137Q89 244 62 412Z","#604647")
    +path("M0 239Q96 179 178 177Q72 212 0 288Z","#84574e")
    +blossom(0,32,1.6)+blossom(124,35,1.3)+blossom(221,6,1.24)+blossom(319,-11,.95)+blossom(410,-31,.85)+blossom(-12,137,1.2)+blossom(893,-5,1.1)
    +deck+post(36)+post(885)+repeat(26,i=>`<ellipse cx="${(i*117+41)%960}" cy="${(i*79+25)%520}" rx="7" ry="3.5" transform="rotate(${i*35} ${(i*117+41)%960} ${(i*79+25)%520})" fill="#ffd1db"/>`);
  const tower = group(540,92,.85,
    '<g fill="none" stroke="#644957" stroke-linejoin="round"><path d="M0 0V21M0 25L-38 179L55 218M0 25L38 179L-55 218M-10 98L33 158H-33L10 98Z" stroke-width="6"/><path stroke-width="17" d="M-107 269Q-19 182 -3 28H3Q19 182 107 269M-80 244Q0 154 80 244"/></g>'
    +repeat(3,i=>box(-20-i*26,47+i*79,40+i*52,11,"#624958",4))+dot(0,0,5,"#fff8cf"));
  const paris = dot(349,150,69,"#fff5bd")+cloud(577,71,1.7)+cloud(213,109,.83)+birds(388,74)
    +town(-30,310,2,17)+town(30,310,1.3,22)+tower+hedge(0,305,50,"#757a5d")+water
    +path("M0 280H960V378H906Q802 246 692 378H640Q527 246 409 378H353Q238 246 100 378H0Z","#ac7063")
    +box(0,280,960,16,"#f7c08a")+repeat(25,i=>box(i*40,258,5,22,"#895e58"))+box(0,253,960,6,"#895e58")
    +group(412,384,1,box(26,-21,99,21,"#fff2c2")+repeat(6,i=>box(34+i*15,-18,10,12,"#689c9b"))+path("M0 0H175L153 16H15Z","#b2443f"))
    +deck+path("M-8 -5H149V410L0 447ZM960 -5H853V435L960 451Z","#efb37f")
    +repeat(2,i=>group(i?865:16,36,1,box(0,0,91,134,"#895366",46)+box(41,0,9,134,"#f7cca1")+box(0,55,91,10,"#f7cca1")+box(-12,123,117,18,"#aa6156")+hedge(0,116,5,"#658866")+repeat(8,j=>flower(j*13,103+j%3*8,.68,j%2?"#fc9085":"#ffdc82"))))
    +group(757,433,1,box(-7,-268,14,273,"#4f4650")+box(-24,-12,48,17,"#4f4650",5)+path("M-36 -316H36L20 -244H-20Z","#4f4650")+path("M-26 -307H26L14 -256H-14Z","#ffedab")+path("M-46 -312L0 -352L46 -312Z","#4f4650")+dot(0,-354,7,"#4f4650"))
    +repeat(7,i=>box(778+i*29,-16,29,76,i%2?"#fff4d7":"#df6155",14));
  const pyramid = (x,y,s)=>group(x,y,s,path("M-202 0L0 -222L183 0Z","#ffcc83")+path("M0 -222L183 0H37Z","#ab5953")+path("M0 -222L-35 -183L12 -193Z","#ffe7a6")+repeat(30,i=>box(i*31%125-145+i%4*2,-10-i*53%Math.max(13,55+(i*31%125)),17,4,"#d9985880")));
  const palm = (x,y,s)=>group(x,y,s,path("M-65 296Q-51 107 0 0Q-29 119 -21 296Z","#633e43")+repeat(7,i=>`<g transform="rotate(${i*40-118})">${path("M0 0Q43 -108 163 -54Q110 -57 88 -29L87 -49Q67 -30 47 -15L49 -29Z",i%2?"#326365":"#254b58")}</g>`));
  const giza = dot(727,148,80,"#ffe6a1")+repeat(54,i=>dot((i*131+i*i*23)%960,(i*59+13)%199,1+i%3,"#fff7c7"))
    +path("M0 302Q434 219 960 293V520H0Z","#c67268")+pyramid(297,308,.74)+pyramid(744,309,.57)+pyramid(534,331,1.1)
    +path("M0 309Q262 271 589 346Q835 384 960 300V520H0Z","#f7a55f")
    +path("M0 328Q472 476 960 331V520H0Z","#c07159")
    +palm(888,143,.82)+palm(95,117,1.21)+path("M0 400Q343 352 640 400T960 380V520H0Z","#fbc888")
    +repeat(55,i=>box((i*57+i*i*8)%960,432+i*29%90,4+i%10,4,"#cc825577",3))
    +group(708,460,.9,path("M-202 -43H110L185 28H-279Z","#b64949")+repeat(8,i=>path(`M${i*44-213} 0l20 -17l20 17l-20 17Z`,i%2?"#efc080":"#77b4b0")));
  const stroke=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const skyline=(x,y,z)=>group(x,y,z,repeat(16,i=>group(i*29,0,1,
    box(0,-55-(i*53)%129,31,192,["#708fa0","#7fa5b0","#628494"][i%3])
    +repeat(4,j=>box(4,-46-(i*53)%129+j*12,21,4,"#cae3de")))));
  const sydney=dot(717,103,56,"#fff3b7")+cloud(376,44,1.4)+cloud(81,75,.86)+birds(805,118)
    +skyline(0,318,.77)+path("M330 297Q566 228 960 254V325H300Z","#4f9986")
    +stroke("M-50 261Q113 29 393 266","#455e66",12)+stroke("M-52 261Q165 96 398 266","#536d78",8)
    +repeat(12,i=>box(8+i*29,177+Math.pow(i-4,2)*1.25,5,101,"#526c74"))
    +box(0,249,441,17,"#46717d")+water
    +group(428,304,.96,box(-57,-35,505,42,"#bb775b")+box(-61,-9,513,12,"#f1b36f")
      +repeat(5,i=>group(i*78,-35,[.67,1,.8,.51,.39][i],
        path("M0 0L-75 -176Q54 -162 124 0Z","#fffbea")
        +path("M0 0Q-35 -158 -75 -176Q23 -146 46 0Z","#d7e4e6")
        +path("M32 0Q73 -91 173 -99L126 0Z","#f6f2da")
        +path("M47 0Q117 -80 173 -99L131 0Z","#a9c7d1")
        +path("M-2 0Q63 -38 111 0Z","#4c6f80"))))
    +group(90,366,1.2,path("M0 0H174L147 27H15Z","#f1a239")+box(15,-32,123,31,"#fff0bc")+repeat(6,i=>box(22+i*19,-26,12,13,"#49717f"))+box(9,-37,132,7,"#297065"))
    +deck+post(22)+post(877);
  const red="#b64c3c";
  const towerSF=x=>group(x,54,1,
    box(-18,0,14,285,red)+box(9,0,14,285,red)+repeat(5,i=>box(-14,16+i*47,36,9,"#eb6f45"))
    +box(-23,275,51,20,"#705246")+box(-19,0,6,275,"#ee704d"));
  const sf=dot(480,124,73,"#fffadb")+cloud(100,71,1)+cloud(709,110,1.45)+skyline(570,323,.71)
    +path("M0 143Q92 149 180 223T611 310H0Z","#62928a")+water
    +stroke("M-20 185Q128 196 234 65Q486 348 738 65Q867 194 975 176",red,7)
    +repeat(23,i=>{const x=246+i*21,h=208-143*((x-486)/252)**2;return box(x,h,3,252-h,red);})
    +towerSF(231)+towerSF(735)+box(0,242,960,16,red)+box(0,241,960,5,"#f78f56")
    +'<g opacity=".45">'+cloud(93,224,2.6)+cloud(585,246,2.1)+'</g>'
    +path("M0 331Q34 270 260 376L562 452H0ZM960 342Q738 319 622 490H960Z","#417766")
    +hedge(0,357,10,"#789360")+hedge(732,401,14,"#90a360")
    +path("M0 408L960 399V520H0Z","#eab778")+box(0,401,960,12,"#fff2ba")
    +group(642,324,.68,box(0,0,192,129,"#a04339",11)+box(-11,-9,216,19,"#5b4740",9)+box(0,69,192,35,"#eda348")
      +repeat(6,i=>box(9+i*30,18,24,39,"#ffecb3",3))+dot(33,136,16,"#534448")+dot(158,136,16,"#534448"));
  const rio=dot(680,176,69,"#fff1a1")+cloud(304,87,1)+birds(602,69)
    +path("M0 310Q132 90 234 233T402 210Q476 97 567 210Q723 343 960 133V327Z","#827493")
    +path("M306 310Q527 283 554 223Q593 156 639 268Q717 311 960 220V311Z","#436b79")
    +path("M689 302Q745 293 767 154Q788 60 839 154Q878 283 960 294Z","#4e6472")
    +path("M753 260Q798 186 799 117Q770 121 753 260","#788c89")
    +town(32,314,1.32,11)+water+stroke("M0 24L814 132","#554656",4)
    +group(435,83,1,box(0,0,5,34,"#534353")+box(-37,25,77,56,"#d94a40",14)+box(-31,33,65,25,"#ffd288",6)+box(-2,31,6,29,"#a64641"))
    +path("M0 365Q146 319 291 398Q589 499 960 351V520H0Z","#fff6d1")
    +path("M0 382Q146 330 288 408Q585 518 960 361V520H0Z","#ffcc84")
    +palm(94,119,1.08)+palm(890,204,.93)+hedge(817,417,8,"#377266")
    +repeat(7,i=>flower(805+i*25,413-i%3*13,.85,"#ff8e85"));
  const penguin=(x,y,z)=>group(x,y,z,
    path("M0 0Q-59 11 -33 55L-73 111L-40 98Q-44 165 5 164Q56 163 44 98L79 117L36 54Q60 5 0 0Z","#263451")
    +'<ellipse cx="3" cy="98" rx="33" ry="59" fill="#fffdf1"/>'
    +dot(-11,34,17,"#fffdf1")+dot(14,34,17,"#fffdf1")+dot(-11,32,4,"#393451")+dot(14,32,4,"#393451")
    +path("M-9 43L15 43L3 52Z","#fa9d43")+box(-35,154,32,13,"#f29e56",7)+box(8,154,32,13,"#f29e56",7));
  const ice=dot(574,124,51,"#fff1d2")+repeat(39,i=>dot((i*71+i*i*7)%960,(137*i)%227,i%3+1,"#fffbfb"))
    +path("M0 201L104 126L207 186L301 98L471 267L649 174L684 198L810 101L960 238V338H0Z","#c7cbe9")
    +path("M0 259L123 151L278 270L405 204L472 229L533 197L668 273L796 134L960 251V344H0Z","#859dc4")
    +path("M0 259L123 151L97 248L125 237L114 312H0ZM625 298L796 134L748 228L779 217L688 313Z","#fff6f7")
    +water+path("M4 276L67 251L145 257L185 323H0ZM364 333L404 267L484 302L551 333Z","#d8f6fb")
    +path("M404 267L426 331H364ZM68 251L105 324H0Z","#93d0e6")
    +path("M0 357Q307 415 502 388T960 373V520H0Z","#e4f6fb")
    +path("M0 472Q246 501 514 467T960 436V520H0Z","#c1e7f6")
    +penguin(692,288,.93)+penguin(774,329,.7)
    +repeat(10,i=>dot(668+i*25,459+(i%2)*13,6,"#89c4df"));
  return `<svg class="view" viewBox="0 0 960 520" aria-hidden="true">
    <defs>${gradient("sky",colors[0],colors[1])+gradient("sea",colors[2],colors[3])}</defs>
    ${box(0,0,960,520,fill("sky"))}${({fuji,paris,giza,sydney,sf,rio,ice})[id]}</svg>`;
}


