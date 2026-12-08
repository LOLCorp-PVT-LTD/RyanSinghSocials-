// Botley rig (eager, overconfident AI assistant). Origin = screen centre.
// CRT head on a thin swivel neck, antenna, accordion arms, one wheel. screen(): optional SVG drawn inside the screen instead of the face.
const BT={INK:'#141018',CREAM:'#EDE3C8',CREAM_SH:'#CFC3A2',GLOW:'#7BF2C4',SCREEN:'#10302A',RED:'#E8412C'};
function botleyFace(e='happy',talk=0){
  const I=BT.INK,G=BT.GLOW;
  const eye=(cx)=>({happy:`<path d="M${cx-18},6 L${cx},-12 L${cx+18},6" fill="none" stroke="${G}" stroke-width="10" stroke-linejoin="miter"/>`,
    gasp:`<rect x="${cx-16}" y="-26" width="32" height="32" fill="${G}"/>`,
    small:`<rect x="${cx-7}" y="-10" width="14" height="14" fill="${G}"/>`,
    proud:`<rect x="${cx-20}" y="-8" width="40" height="10" fill="${G}"/>`,
    spin:`<text x="${cx}" y="8" font-family="JetBrains Mono, monospace" font-weight="800" font-size="40" text-anchor="middle" fill="${G}">$</text>`}[e]);
  let m;
  if(talk>0) m=`<rect x="-26" y="${30}" width="52" height="${8+talk*10}" fill="${G}"/>`;
  else if(e==='gasp') m=`<rect x="-14" y="30" width="28" height="28" fill="none" stroke="${G}" stroke-width="7"/>`;
  else if(e==='small') m=`<path d="M-12,40 L12,40" stroke="${G}" stroke-width="6"/>`;
  else m=`<path d="M-34,30 L-20,46 L20,46 L34,30" fill="none" stroke="${G}" stroke-width="8"/>`;
  return eye(-48)+eye(48)+m;
}
function botleyHead(e='happy',talk=0,screen=null,t=0){
  const I=BT.INK;
  const scan=[...Array(9)].map((_,i)=>`<path d="M-140,${-96+i*24} L140,${-96+i*24}" stroke="#0B241F" stroke-width="4"/>`).join('');
  return `
  <path d="M30,-150 L70,-240" stroke="${I}" stroke-width="7"/><polygon points="62,-256 84,-250 80,-228 58,-234" fill="${BT.RED}" stroke="${I}" stroke-width="5"/>
  <polygon points="-190,-150 190,-160 200,140 -186,150" fill="${BT.CREAM}" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>
  <polygon points="150,-158 190,-160 200,140 160,142" fill="${BT.CREAM_SH}"/>
  <polygon points="-150,-118 150,-124 154,104 -146,110" fill="${BT.SCREEN}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>
  ${scan}
  <g>${screen!==null?screen:botleyFace(e,talk)}</g>
  <rect x="120" y="116" width="18" height="18" fill="${BT.RED}" stroke="${I}" stroke-width="4"/><rect x="150" y="116" width="18" height="18" fill="${BT.GLOW}" stroke="${I}" stroke-width="4"/>`;
}
function botleyBody(badge=''){
  const I=BT.INK;
  let s=`<path d="M0,150 L0,300" stroke="${I}" stroke-width="16"/><path d="M0,150 L0,300" stroke="${BT.CREAM_SH}" stroke-width="8"/>
  <polygon points="-110,290 110,284 120,470 -114,476" fill="${BT.CREAM}" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>
  <polygon points="-70,330 70,328 72,380 -68,382" fill="#2B2B33" stroke="${I}" stroke-width="5"/>
  <rect x="-54" y="342" width="16" height="16" fill="${BT.GLOW}"/><rect x="-28" y="342" width="16" height="16" fill="${BT.RED}"/><rect x="-2" y="342" width="16" height="16" fill="#FFD23F"/>
  <path d="M0,476 L0,540" stroke="${I}" stroke-width="14"/>
  <polygon points="-56,540 56,540 70,596 56,652 -56,652 -70,596" fill="#2B2B33" stroke="${I}" stroke-width="8"/><circle cx="0" cy="596" r="16" fill="${BT.CREAM}" stroke="${I}" stroke-width="5"/>`;
  if(badge) s+=`<g transform="translate(60,430) rotate(-6)"><polygon points="-42,-20 42,-22 44,20 -40,22" fill="#E0B24A" stroke="${I}" stroke-width="5"/><text x="0" y="10" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="24" text-anchor="middle" fill="${I}">${badge}</text></g>`;
  return s;
}
function botleyArm(side=1, ang=0){ // shoulder at (side*110,320); accordion segments
  const I=BT.INK;
  let zig='M0,0'; for(let k=1;k<=8;k++) zig+=` L${k%2?18:-18},${k*24}`;
  return `<g transform="translate(${side*110},320) rotate(${ang})"><path d="${zig}" fill="none" stroke="${I}" stroke-width="14" stroke-linejoin="miter"/><path d="${zig}" fill="none" stroke="${BT.CREAM_SH}" stroke-width="6"/>
   <polygon points="-24,190 24,190 30,226 10,236 -10,236 -30,226" fill="${BT.CREAM}" stroke="${I}" stroke-width="6"/></g>`;
}
