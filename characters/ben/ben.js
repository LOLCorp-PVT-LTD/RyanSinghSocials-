// Ben rig (the server): leaning steel tower, CRT-ish face-plate with mint pixel eyes behind heavy lids,
// clock-face status dial on top, drive-bay "teeth", stick limbs. Origin = centre of the face-plate.
const BN={INK:'#141018',STEEL:'#C9CDD8',STEEL_SH:'#8D93A6',SCREEN:'#1B1D2B',EYE:'#7BF2C4',RED:'#E8412C',LED_R:'#FF5A4A',LED_G:'#7BF2C4',BRASS:'#E0B24A'};
// e: droll | brow | smug | alarm | x (crashed). screen: fill colour of face-plate.
function benFace(e='droll',talk=0,screen=BN.SCREEN){
  const I=BN.INK, E=e==='x'?'#FFD0C8':BN.EYE;
  let s=`<polygon points="-130,-92 128,-98 134,92 -126,96" fill="${screen}" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>`;
  // scanlines
  for(let y=-80;y<90;y+=14) s+=`<line x1="-120" y1="${y}" x2="124" y2="${y-1}" stroke="#000" stroke-opacity="0.18" stroke-width="4"/>`;
  const eye=(cx,lid,up=0)=>{
    let p='';
    for(let k=0;k<3;k++) for(let j=0;j<3;j++) p+=`<rect x="${cx-24+k*16}" y="${-34+j*16-up}" width="14" height="14" fill="${E}"/>`;
    return p+(lid>0?`<rect x="${cx-30}" y="${-42-up}" width="60" height="${48*lid}" fill="${screen}"/>`+`<line x1="${cx-30}" y1="${-42-up+48*lid}" x2="${cx+30}" y2="${-42-up+48*lid}" stroke="${E}" stroke-width="5"/>`:'');
  };
  if(e==='x'){
    s+=`<path d="M-80,-34 L-40,6 M-40,-34 L-80,6 M40,-34 L80,6 M80,-34 L40,6" stroke="${E}" stroke-width="12"/>`;
  } else {
    const lidL={droll:0.55,brow:0.5,smug:0.6,alarm:0}[e]??0.5, lidR=e==='brow'?0.1:lidL;
    s+=eye(-58,lidL)+eye(58,lidR,e==='brow'?10:0);
    if(e==='brow') s+=`<rect x="34" y="-70" width="52" height="10" fill="${E}" transform="rotate(-10,60,-65)"/>`;
  }
  // mouth: pixel bar
  const mw=[56,24,70,40][talk]??56, mh=talk?14+talk*6:8;
  if(e==='smug') s+=`<path d="M-40,52 L20,56 L52,40" fill="none" stroke="${E}" stroke-width="9"/>`;
  else if(e==='alarm') s+=`<rect x="-30" y="38" width="60" height="34" fill="${E}"/>`;
  else s+=`<rect x="${-mw/2}" y="${50-mh/2}" width="${mw}" height="${mh}" fill="${E}"/>`;
  return s;
}
function benBody(o={}){
  const I=BN.INK, S=BN.STEEL, SH=BN.STEEL_SH, t=o.t||0;
  let s=`<polygon points="-170,-150 170,-160 182,620 -160,630" fill="${S}" stroke="${I}" stroke-width="10" stroke-linejoin="round"/>
  <polygon points="120,-156 170,-160 182,620 132,624" fill="${SH}"/>`;
  // drive bays (teeth)
  for(let k=0;k<4;k++){const y=150+k*86; s+=`<polygon points="-124,${y} 124,${y-3} 126,${y+58} -122,${y+61}" fill="#2B2F3E" stroke="${I}" stroke-width="7"/>
    <rect x="-100" y="${y+24}" width="120" height="10" fill="#4A5068"/>
    <circle cx="96" cy="${y+29}" r="9" fill="${(Math.floor(t*6)+k)%3?BN.LED_G:BN.LED_R}" stroke="${I}" stroke-width="4"/>`;}
  // status dial on top (clock face)
  const hh=o.hour??-60, mm=o.min??170;
  s+=`<circle cx="0" cy="-200" r="62" fill="#F3E9D2" stroke="${I}" stroke-width="9"/>
  ${[0,90,180,270].map(a=>`<line x1="${Math.sin(a*Math.PI/180)*46}" y1="${-200-Math.cos(a*Math.PI/180)*46}" x2="${Math.sin(a*Math.PI/180)*54}" y2="${-200-Math.cos(a*Math.PI/180)*54}" stroke="${I}" stroke-width="6"/>`).join('')}
  <line x1="0" y1="-200" x2="${Math.sin(hh*Math.PI/180)*28}" y2="${-200-Math.cos(hh*Math.PI/180)*28}" stroke="${I}" stroke-width="9" stroke-linecap="round"/>
  <line x1="0" y1="-200" x2="${Math.sin(mm*Math.PI/180)*44}" y2="${-200-Math.cos(mm*Math.PI/180)*44}" stroke="${BN.RED}" stroke-width="6" stroke-linecap="round"/>
  <rect x="-14" y="-152" width="28" height="18" fill="${SH}" stroke="${I}" stroke-width="6"/>`;
  // stick legs
  s+=`<path d="M-90,628 L-104,760 L-150,766 M90,626 L104,760 L150,766" fill="none" stroke="${I}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>`;
  return s;
}
function benArm(side=1,ang=0,prop=''){
  const I=BN.INK, x=side*176, y=210;
  return `<g transform="translate(${x},${y}) rotate(${ang})"><path d="M0,0 L${side*90},120 L${side*70},250" fill="none" stroke="${I}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
   <circle cx="${side*70}" cy="256" r="16" fill="${BN.STEEL}" stroke="${I}" stroke-width="7"/>${prop?`<g transform="translate(${side*70},256)">${prop}</g>`:''}</g>`;
}
function benMug(){ // "DO NOT DEPLOY ON FRIDAY" mug
  const I=BN.INK;
  return `<polygon points="-50,-70 50,-72 44,40 -44,42" fill="#F3E9D2" stroke="${I}" stroke-width="7"/><path d="M50,-50 C90,-50 90,20 46,18" fill="none" stroke="${I}" stroke-width="8"/>
  <text x="0" y="-38" font-family="Inter, sans-serif" font-weight="900" font-size="15" text-anchor="middle" fill="${BN.RED}">DO NOT</text>
  <text x="0" y="-16" font-family="Inter, sans-serif" font-weight="900" font-size="15" text-anchor="middle" fill="${I}">DEPLOY ON</text>
  <text x="0" y="6" font-family="Inter, sans-serif" font-weight="900" font-size="15" text-anchor="middle" fill="${BN.RED}">FRIDAY</text>`;
}
