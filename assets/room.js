// 敖尹的小屋。画布与旅行场景相同，宽 960、高 520。
function room() {
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const books=many(5,i=>`<rect x="${686+i*13}" y="${209+i%3*8}" width="12" height="${55-i%3*8}" rx="2" fill="${['#729799','#ea8b60','#e7b751','#6e9e83','#d3624e'][i]}"/><path d="M${687+i*13} 252h10" stroke="#fff0c8" stroke-width="3"/>`);
  const wardrobe=`<g stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="132" cy="432" rx="116" ry="14" fill="#95512e" opacity=".25"/>
    <path d="M53 392H78L72 433H51ZM184 392H209L211 433H190Z" fill="#99553b"/>
    <rect x="33" y="165" width="196" height="246" rx="12" fill="#cc7b4a" stroke="#975137" stroke-width="5"/>
    <path d="M31 176Q25 176 25 167V159Q25 152 33 152H62Q132 110 200 152H229Q237 152 237 159V169Q237 176 229 176Z" fill="#efa961" stroke="#975137" stroke-width="5"/>
    <path d="M35 160H64Q132 121 198 160H228" fill="none" stroke="#ffda91" stroke-width="5"/>
    <path d="M131 143L135 151L144 155L135 158L131 167L127 158L118 155L127 151Z" fill="#fff0bb"/>
    ${many(2,i=>`<g transform="translate(${43+90*i} 183)">
      <rect width="86" height="158" rx="8" fill="#a9d6b7" stroke="#96523a" stroke-width="4"/>
      <path d="M9 147V40A34 31 0 0 1 77 40V147Z" fill="#80baa2" stroke="#548c78" stroke-width="3"/>
      <path d="M13 142V43A30 29 0 0 1 73 43" stroke="#c3e6c5" stroke-width="3" fill="none"/>
      <circle cx="${i?16:70}" cy="105" r="8" fill="#8d5530"/>
      <circle cx="${i?16:70}" cy="103" r="6.5" fill="#ffd76e"/>
      <path d="M${i?14:68} 100h3" stroke="#fff6cc" stroke-width="3"/>
    </g>`)}
    <g stroke="#fff7d2" stroke-width="5" fill="none">
      <path d="M123 214a8 8 0 1 1 12 7q-4 2-4 8l40 20q6 6-2 7H93q-8-1-2-7l40-20"/>
    </g>
    <rect x="43" y="351" width="176" height="48" rx="6" fill="#f4b773" stroke="#9e5938" stroke-width="4"/>
    <path d="M51 358H211" stroke="#ffda94" stroke-width="4"/>
    <path d="M113 372Q131 389 149 372" stroke="#9b5a33" stroke-width="7" fill="none"/>
    <circle cx="113" cy="372" r="5" fill="#ffe49a"/><circle cx="149" cy="372" r="5" fill="#ffe49a"/>
  </g>`;
  const shelf=many(3,i=>{
    return `<g transform="translate(${670+i*81} 92) rotate(${i===1?-3:4})">
      <rect x="-3" y="-3" width="68" height="76" rx="4" fill="#bd7a4b"/>
      <rect width="62" height="70" rx="3" fill="#fff9e5"/>
      <rect x="5" y="5" width="52" height="52" fill="${['#aedfdb','#ffd4c4','#f7ce84'][i]}"/>
      <image class="wall-photo" x="5" y="5" width="52" height="52" preserveAspectRatio="xMinYMid slice"/>
      </g>`;
  });
  return `<svg class="view" viewBox="0 0 960 520" aria-hidden="true">
    <defs>
      <linearGradient id="skyRoom" x2="0" y2="1"><stop stop-color="#85d7ef"/><stop offset="1" stop-color="#fff5ce"/></linearGradient>
      <linearGradient id="paper" x2=".2" y2="1"><stop stop-color="#fff3cd"/><stop offset="1" stop-color="#ffdda5"/></linearGradient>
      <pattern id="wall" width="45" height="54" patternUnits="userSpaceOnUse"><path d="M20 5L24 13L20 21L16 13Z" fill="#dda772" opacity=".22"/></pattern>
      <pattern id="panels" width="43" height="100" patternUnits="userSpaceOnUse"><rect width="43" height="100" fill="#8ab8a1"/><path d="M0 0V100" stroke="#649882" stroke-width="5"/><path d="M4 0V100" stroke="#afd2ad" stroke-width="3"/></pattern>
    </defs>
    <path fill="url(#paper)" d="M0 0H960V520H0Z"/><path d="M0 0H960V330H0Z" fill="url(#wall)"/>
    <path d="M0 290H960V382H0Z" fill="url(#panels)"/><path d="M0 298H960M0 381H960" stroke="#527e6d" stroke-width="14"/><path d="M0 292H960M0 375H960" stroke="#b8d7b1" stroke-width="8"/>
    <path d="M0 387H960V520H0Z" fill="#e9ae76"/>
    ${many(4,i=>`<path d="M0 ${393+i*36}H960" stroke="#c38257" stroke-width="3"/><path d="M0 ${397+i*36}H960" stroke="#ffd595" stroke-width="4"/>`)}
    ${many(9,i=>`<path d="M${i*125} 387l${(i-4)*29} 133" stroke="#bd8055" stroke-width="3"/>`)}
    <rect x="147" y="36" width="445" height="242" rx="8" fill="url(#skyRoom)" stroke="#a96945" stroke-width="16"/>
    <circle cx="472" cy="104" r="40" fill="#fff3b2"/>
    <path d="M173 123Q181 100 222 108Q250 58 300 98Q336 88 348 123ZM391 149Q417 121 440 139Q493 97 537 149Z" fill="#fffef0"/>
    <path d="M149 179Q203 121 316 184T588 162V269H149" fill="#86c1ab"/>
    <path d="M149 209Q213 180 299 211Q452 167 590 211V273H149" fill="#5b9a86"/>
    ${many(8,i=>`<g transform="translate(${161+53*i} ${207-i%3*10})"><rect width="54" height="70" fill="${['#ffdb9e','#fff2cd','#ffc7a3'][i%3]}"/><path d="M-3 0L26 -24L57 0Z" fill="${i%2?'#ba5a47':'#5e7f8b'}"/><path d="M10 15H20M32 15H42" stroke="#708985" stroke-width="14"/></g>`)}
    <path d="M364 36V271M150 159H587" stroke="#fff1cb" stroke-width="13"/>
    <path d="M121 280H618" stroke="#9a6249" stroke-linecap="round" stroke-width="24"/><path d="M120 274H620" stroke="#ebac71" stroke-linecap="round" stroke-width="14"/>
    <path d="M119 23H617" stroke="#975b40" stroke-linecap="round" stroke-width="12"/>
    ${[0,1].map(i=>`<g transform="${i?'translate(731 0) scale(-1 1)':''}">
      <path d="M125 25L235 25Q225 137 177 183Q202 253 197 290Q163 311 99 286L125 184Z" fill="#e98466"/>
      <path d="M164 29Q167 124 146 183L134 292M197 25Q193 129 164 184Q187 264 167 293" stroke="#ffb587" stroke-width="14" fill="none"/>
      <path d="M125 184L180 182" stroke="#f7d470" stroke-width="18" stroke-linecap="round"/>
      </g>`).join("")}
    <path d="M175 280L513 282L823 499L285 479Z" fill="#fffabe" opacity=".23"/>
    <rect x="645" y="164" width="269" height="15" rx="5" fill="#a46846"/><rect x="642" y="159" width="275" height="11" rx="5" fill="#e6a46c"/>
    <g stroke="#623d35" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="none">${shelf}</g>
    <path d="M632 0Q756 134 965 14" stroke="#856050" fill="none" stroke-width="3"/>
    ${many(7,i=>`<g transform="translate(${663+i*45} ${26+45*Math.sin(i*.48)})"><circle r="14" fill="#ffd562" opacity=".38"/><circle r="7" fill="#fffbe4"/></g>`)}
    <rect x="656" y="259" width="242" height="127" rx="9" fill="#ab704e"/>
    <rect x="645" y="254" width="264" height="16" rx="6" fill="#d98956"/><rect x="647" y="254" width="260" height="7" rx="4" fill="#f1b46e"/>
    ${many(2,i=>`<rect x="667" y="${278+i*49}" width="218" height="42" rx="6" fill="#edaa69"/><circle cx="774" cy="${298+i*49}" r="7" fill="#a1603f"/><circle cx="774" cy="${296+i*49}" r="6" fill="#fff1c3"/>`)}
    ${books}
    <g transform="translate(165 38) scale(.85)">
    <circle cx="833" cy="215" r="32" fill="#79beb5" stroke="#675555" stroke-width="5"/><path d="M815 191L837 190L847 203L828 224L814 213ZM846 220L860 213L850 237L837 239Z" fill="#eee298"/>
    <path d="M805 185Q773 234 833 253M833 246V254H813H853" stroke="#735343" stroke-width="6" fill="none"/>
    </g>
    <ellipse cx="451" cy="441" rx="275" ry="60" fill="#ad6651"/><ellipse cx="451" cy="437" rx="274" ry="60" fill="#dc7858"/>
    <ellipse cx="451" cy="437" rx="250" ry="48" stroke="#ffe4ae" stroke-dasharray="10 8" stroke-width="5" fill="none"/><ellipse cx="451" cy="437" rx="221" ry="40" fill="#f5986f"/>
    ${wardrobe}
    <g transform="translate(685 370) rotate(4)"><rect x="46" y="-17" width="60" height="26" fill="none" stroke="#754634" stroke-width="9" rx="7"/><rect width="163" height="96" fill="#bb7041" stroke="#874e34" stroke-width="5" rx="15"/><rect x="4" y="4" width="147" height="85" fill="#f5b741" rx="12"/><path d="M28 0V91M130 0V91" stroke="#995639" stroke-width="13"/><path d="M5 27H155" stroke="#ae642e" stroke-width="4"/><path d="M28 18V35M130 18V35" stroke="#ffe39c" stroke-width="16"/><g transform="translate(74 50) rotate(-16)" color="#fff9db"><circle r="27" fill="#2a9485" stroke="#fff1c8" stroke-width="4"/><g transform="translate(-17 -17) scale(.55)">${icons.plane}</g></g></g>
  </svg>`;
}


// 门外只放行李和七张行李贴。开门之后才呈现敖尹回家的画面。
function doorstep(){
  return `<svg class="view" viewBox="0 0 960 520" aria-hidden="true">
  <defs>
    <linearGradient id="twilight" x2="0" y2="1"><stop stop-color="#354362"/><stop offset="1" stop-color="#b08080"/></linearGradient>
    <radialGradient id="lantern"><stop stop-color="#ffffc7" stop-opacity=".9"/><stop offset="1" stop-color="#ffd178" stop-opacity="0"/></radialGradient>
    <pattern id="bricks" width="148" height="86" patternUnits="userSpaceOnUse"><path d="M0 0H148M0 43H148M74 0V43M0 43V86" fill="none" stroke="#fff2d9" opacity=".12" stroke-width="4"/></pattern>
  </defs>
  <path fill="url(#twilight)" d="M0 0H960V520H0Z"/><path fill="url(#bricks)" d="M0 0H960V450H0Z"/>
  <rect x="0" y="448" width="960" height="72" fill="#483a4e"/>
  <path d="M318 448V174A162 162 0 0 1 642 174V448Z" fill="#236362" stroke="#372e40" stroke-width="28"/>
  <path d="M330 448V174A150 150 0 0 1 630 174V448Z" fill="none" stroke="#ffbf71" stroke-width="7"/>
  <circle cx="480" cy="139" r="81" fill="url(#lantern)"/>
  <circle cx="480" cy="139" r="61" fill="#ffdf8d" stroke="#703d33" stroke-width="9"/>
  <path d="M480 80V198M420 139H540" stroke="#703d33" stroke-width="9"/>
  <rect x="397" y="239" width="166" height="139" rx="8" fill="#204e50" stroke="#40887a" stroke-width="5"/>
  <circle cx="594" cy="277" r="16" fill="#ffb757" stroke="#673749" stroke-width="6"/>
  <path d="M328 448H632L853 520H106Z" fill="#ffdb81" opacity=".34"/>
  <path d="M322 445H638" stroke="#ffe48e" stroke-width="9"/>
  <ellipse cx="474" cy="478" rx="206" ry="27" fill="#dc7968"/>
  <ellipse cx="474" cy="478" rx="174" ry="19" fill="none" stroke="#ffd396" stroke-width="3" stroke-dasharray="10 7"/>
  ${[218,741].map(x=>`<g transform="translate(${x} 175)"><circle r="146" fill="url(#lantern)"/><path d="M-25 -40H25L20 31H-20Z" fill="#fff4c1" stroke="#483342" stroke-width="6"/><path d="M-36 -41L0 -75L36 -41ZM-32 30H32L0 51Z" fill="#483342"/></g>`).join("")}
  <g transform="translate(148 431)"><path d="M-57 -110L-34 10H37L56 -110Z" fill="#bf6551"/>${[0,1,2,3,4,5].map(i=>`<path transform="rotate(${-80+i*30} 0 -91)" d="M0 -90Q-59 -150 2 -193Q43 -131 0 -90Z" fill="${i%2?"#407c72":"#5d9875"}"/>`).join("")}</g>
  <g transform="translate(684 356) rotate(4)">
  <rect x="46" y="-23" width="74" height="40" rx="9" fill="none" stroke="#513441" stroke-width="10"/>
  <rect width="172" height="107" rx="14" fill="#e79b48" stroke="#613b35" stroke-width="7"/>
  <path d="M26 0V108M148 0V108" stroke="#965238" stroke-width="13"/>
  ${stops.map((s,i)=>`<g transform="translate(${14+i%4*40} ${11+Math.floor(i/4)*44}) scale(.55)" stroke="#663f38" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[s.items[0].icon]}</g>`).join("")}</g>
  </svg>`;
}
