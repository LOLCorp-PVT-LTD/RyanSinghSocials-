// Zara rig. Origin = face centre. Very long thin body, cursor beret, swatch scarf.
const ZR={INK:'#141018',SKIN:'#9A6444',SKIN_SH:'#7E4F35',HAIR:'#17131C',TURTLE:'#1F1B2E',BERET:'#E8412C'};
const SWATCH=['#FF5A5F','#FFD23F','#7BF2C4','#3D7BFF','#FF7A2F','#C2185B'];
function zaraHead(e='deadpan',talk=0){
  const I=ZR.INK;
  let eyes='';
  for(const s of [-1,1]){
    const cx=s*34, cy=6;
    if(e==='pained' && s<0){eyes+=`<path d="M${cx-16},${cy} L${cx+14},${cy+4}" stroke="${I}" stroke-width="6"/>`;continue;}
    const lid = (e==='deadpan'||e==='smug')?0.5:0;
    eyes+=`<polygon points="${cx-16},${cy} ${cx-6},${cy-9} ${cx+12},${cy-8} ${cx+16},${cy+2} ${cx+4},${cy+8} ${cx-10},${cy+7}" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><rect x="${cx-4}" y="${cy-5}" width="9" height="9" fill="#2A1A12"/>`;
    if(lid) eyes+=`<polygon points="${cx-18},${cy-12} ${cx+18},${cy-12} ${cx+18},${cy-1} ${cx-18},${cy}" fill="${ZR.SKIN_SH}" stroke="${I}" stroke-width="4"/>`;
  }
  const br={deadpan:[-52,-20,-14,-20,14,-20,52,-20],pained:[-52,-14,-14,-30,14,-30,52,-14],smug:[-52,-22,-14,-18,14,-30,52,-36],firm:[-52,-26,-14,-16,14,-16,52,-26]}[e]||[-52,-20,-14,-20,14,-20,52,-20];
  let m;
  if(talk>0){const h=[0,8,18][talk];m=`<polygon points="-16,62 16,62 10,${66+h} -10,${66+h}" fill="#5A1E22" stroke="${I}" stroke-width="5"/>`;}
  else if(e==='smug') m=`<path d="M-18,66 L4,68 L20,58" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`;
  else if(e==='pained') m=`<path d="M-18,70 L-6,62 L6,70 L18,62" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`;
  else m=`<path d="M-16,66 L16,66" stroke="${I}" stroke-width="5"/>`;
  return `
  <polygon points="-74,-40 -60,-90 0,-104 60,-90 74,-40 80,60 56,70 -56,70 -80,60" fill="${ZR.HAIR}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="-54,-50 54,-50 58,40 36,96 0,112 -36,96 -58,40" fill="${ZR.SKIN}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="30,30 58,40 36,96 12,108" fill="${ZR.SKIN_SH}"/>
  <polygon points="-56,-48 0,-70 56,-48 50,-30 0,-46 -50,-30" fill="${ZR.HAIR}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>
  <g transform="translate(10,-108) rotate(-14)"><polygon points="0,-70 52,4 22,4 38,40 22,46 6,10 -16,30" fill="${ZR.BERET}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/></g>
  <path d="M${br[0]},${br[1]} L${br[2]},${br[3]} M${br[4]},${br[5]} L${br[6]},${br[7]}" stroke="${I}" stroke-width="8"/>
  ${eyes}
  <polygon points="-58,-10 -10,-10 -10,22 -58,22" fill="none" stroke="${I}" stroke-width="6"/>
  <polygon points="10,-10 58,-10 58,22 10,22" fill="none" stroke="${I}" stroke-width="6"/>
  <path d="M-10,2 L10,2" stroke="${I}" stroke-width="5"/>
  <path d="M0,20 L-6,46 L6,48" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>
  ${m}`;
}
function zaraBody(){
  const I=ZR.INK;
  let scarf='';
  SWATCH.forEach((c,i)=>{scarf+=`<polygon points="${-70+i*24},120 ${-46+i*24},120 ${-46+i*24},150 ${-70+i*24},150" fill="${c}" stroke="${I}" stroke-width="4"/>`;});
  SWATCH.slice(0,5).forEach((c,i)=>{scarf+=`<polygon points="40,${150+i*34} 74,${150+i*34} 74,${184+i*34} 40,${184+i*34}" fill="${c}" stroke="${I}" stroke-width="4"/>`;});
  return `
  <polygon points="-26,100 26,100 30,150 -30,150" fill="${ZR.TURTLE}" stroke="${I}" stroke-width="6"/>
  <polygon points="-110,150 110,150 96,900 -96,900" fill="${ZR.TURTLE}" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>
  <polygon points="50,150 110,150 96,900 60,900" fill="#2A2540"/>
  ${scarf}`;
}
function zaraArm(side=1, ang=0){ // shoulder at (side*100,170)
  const I=ZR.INK;
  return `<g transform="translate(${side*100},170) rotate(${ang})"><polygon points="-26,-10 26,-10 20,300 -20,300" fill="${ZR.TURTLE}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/><polygon points="-22,296 22,296 26,350 6,370 -24,346" fill="${ZR.SKIN}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/></g>`;
}
