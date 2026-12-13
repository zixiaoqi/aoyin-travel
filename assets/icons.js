// 纪念品与按钮共用的小图标，使用 64 × 64 的坐标。
const icons = {
  shell:'<path fill="#ffa284" d="M24 57L5 34Q-1 18 13 18Q14 7 24 11Q32 0 41 11Q54 6 54 19Q67 23 57 36L40 57Z"/><path d="M14 19L28 49L24 12M41 12L35 49L53 19M22 49H42" stroke="#9a5241"/>',
  sail:'<path d="M30 5V46" stroke-width="4"/><path d="M23 12L5 38H23Z" fill="#fffbd7"/><path d="M31 6L56 38H31Z" fill="#ff7058"/><path d="M4 45H60L48 56H16Z" fill="#ffd063"/>',
  ticket:'<path fill="#ffdc7a" d="M4 13H60V26Q47 33 60 38V51H4V38Q17 33 4 26Z"/><path d="M42 16V48" stroke-dasharray="4 5"/><path fill="#ed7655" d="M20 24L35 32L20 40Z"/>',
  bloom:'<path fill="#ff797a" d="M21 21Q32 -8 44 19Q71 19 50 40Q54 68 32 51Q7 69 14 40Q-6 16 21 21Z"/><circle cx="32" cy="33" r="9" fill="#ffdf61"/>',
  snow:'<g stroke="#366a97" stroke-width="11"><path d="M32 7V57M10 19L54 45M10 45L54 19"/></g><path stroke="#fcfcff" stroke-width="5" d="M32 7V57M10 19L54 45M10 45L54 19M26 11L32 17L38 11M26 53L32 47L38 53"/>',
  bell: '<path fill="#e9664e" d="M32 14C-5 36 8-9 31 10C59-8 64 33 32 14Z"/><circle cx="32" cy="36" r="21" fill="#ffcb49"/><path d="M12 35Q32 28 52 34M32 47V57"/><circle cx="32" cy="45" r="4" fill="#754231"/><path d="M20 26l6-4" stroke="white"/>',
  crane: '<path fill="#fffbed" d="M4 21L18 17L30 33L58 6L49 35L61 31L39 47L31 58L14 24Z"/><path fill="#ffb7a3" d="M29 36L43 43L31 58L16 12Z"/><path d="M31 56L30 38M41 43L49 35"/>',
  dango: '<path stroke-width="6" d="M12 56L49 11"/><circle fill="#92c986" cx="22" cy="42" r="11"/><circle fill="#fff2cf" cx="34" cy="29" r="11"/><circle fill="#ff92a0" cx="46" cy="16" r="11"/>',
  chocolate: `<g transform="rotate(-31 32 32)">
    <rect x="16" y="5" width="32" height="53" rx="3" fill="#9e573c"/>
    <path d="M32 6V32M17 19H47"/><path d="M21 14V10H27M37 14V10H43M21 27V24H27M37 27V24H43" stroke="#edaa75"/>
    <path d="M14 28L24 31L36 26L50 30V58H14Z" fill="#ed5853"/>
    <path d="M14 28L24 31L36 26L50 30V36L37 32L24 37L14 34Z" fill="#fff1cb" stroke-width="2"/>
    <path fill="#ffebc2" stroke="none" d="M32 53Q17 42 27 40Q30 39 32 43Q34 39 37 40Q47 42 32 53"/>
  </g>`,
  lily: `<g stroke="#325e46">
    <path fill="#7dbc6b" d="M21 60Q1 53 5 15Q26 31 21 60Z"/>
    <path fill="#56a46c" d="M20 60Q24 43 57 39Q47 58 20 60Z"/>
    <path stroke="#d9ed9b" stroke-width="2.5" d="M10 29L18 52M29 55L46 46"/>
    <path stroke-width="4" d="M21 58Q16 2 40 6Q49 7 51 13"/>
    <path d="M22 24Q28 17 34 23M21 38Q25 34 30 37"/>
    ${[[50,12],[37,21],[30,36]].map(([x,y])=>`<g transform="translate(${x} ${y}) rotate(-13)">
      <path fill="#fffef5" stroke="#42594e" stroke-width="2.7" d="M-8 9Q-8 0 0 0Q8 0 8 9L11 14Q9 17 5 15Q0 21-5 15Q-9 17-11 14Z"/>
      <path d="M-4 7L-5 11" stroke="#b8dcd5" stroke-width="3"/>
    </g>`).join("")}
  </g>`,
  letter: '<rect fill="#fff3cc" x="4" y="12" width="56" height="40" rx="5"/><path d="M6 15L32 36L58 15"/><path fill="#eb6354" d="M32 43Q13 23 32 28Q51 23 32 43Z"/>',
  star: '<path fill="#ffdf63" d="M32 3L41 22L61 25L46 39L50 59L32 49L13 59L17 39L3 25L23 22Z"/><path stroke="#fffbe2" d="M30 18L26 27L19 28"/>',
  gem: '<path fill="#61e0e3" d="M4 24L18 10H46L60 24L32 56Z"/><path fill="#49aaf2" d="M4 24H60L32 56Z"/><path fill="#b7fbff" d="M19 24L32 10L45 24L32 56Z"/>',
  jar: '<path fill="#f29459" d="M18 6H46L41 18Q63 30 44 57H20Q1 30 23 18Z"/><path fill="#5bc4be" d="M14 29H50V41H14Z"/><path d="M21 19H43M22 35H25M36 35H39"/>',
  book: '<rect x="10" y="5" width="44" height="54" rx="6"/><circle cx="32" cy="28" r="12"/><path d="M20 28H44M32 16Q22 28 32 40Q42 28 32 16M24 49H40"/>',
  pin: '<path d="M32 59Q11 36 11 24a21 21 0 1 1 42 0Q53 36 32 59Z"/><circle cx="32" cy="24" r="7"/>',
  plane: '<path fill="currentColor" d="M5 35L24 24L22 5L29 3L40 18L53 12Q62 10 59 19L43 31L42 54L35 59L29 38L16 43L12 55L7 57L6 44L1 38Z"/>',
  check: '<path stroke-width="8" d="M12 32L25 46L53 16"/>',
  hint: '<path d="M22 44Q22 39 17 34A19 19 0 1 1 47 34Q42 39 42 44ZM25 52H39M29 59H35M32 43V30L25 24M32 30L39 24"/>'
};
function icon(name) {
  const ui = ["book","pin","plane","check","hint"].includes(name);
  return `<svg aria-hidden="true" viewBox="0 0 64 64" stroke="${ui?'currentColor':'#603b34'}" stroke-width="${ui?4:3}" fill="none" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}


