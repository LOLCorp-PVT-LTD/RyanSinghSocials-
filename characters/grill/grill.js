// Ms. Grill rig. Local origin = face centre near brow line.
const G={INK:'#141018',SKIN:'#E2AE8C',SKIN_SH:'#C68E6D',HAIR:'#2A1F2E',BLAZER:'#1E4D4A',BLAZER_SH:'#153836',SHIRT:'#F3E9D2',LIP:'#A33B3B'};
function grillHead(e='stern',talk=0,glint=0){
  const I=G.INK;
  const brL = e==='smug'?'-70,-34 -20,-44 -18,-38 -68,-28':'-72,-24 -20,-30 -18,-24 -70,-18';
  const brR = e==='smug'?'72,-50 20,-36 18,-30 70,-44':'72,-24 20,-30 18,-24 70,-18';
  let mouth;
  if(talk>0){const h=[0,8,18][talk];mouth=`<polygon points="-24,132 24,132 16,${136+h} -16,${136+h}" fill="#5A1E22" stroke="${I}" stroke-width="5"/>`;}
  else if(e==='smug') mouth=`<path d="M-26,136 L6,138 L30,126" fill="none" stroke="${G.LIP}" stroke-width="7" stroke-linejoin="round"/>`;
  else mouth=`<path d="M-26,134 L26,134" stroke="${G.LIP}" stroke-width="7"/>`;
  return `
  <polygon points="-34,-188 34,-188 48,-162 34,-136 -34,-136 -48,-162" fill="${G.HAIR}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="-90,-90 90,-90 96,40 84,150 40,196 -40,196 -84,150 -96,40" fill="${G.SKIN}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="56,40 96,40 84,150 40,196 22,196 64,130" fill="${G.SKIN_SH}"/>
  <polygon points="-98,-40 -92,-118 -40,-146 40,-146 92,-118 98,-40 80,-80 30,-100 -30,-100 -80,-80" fill="${G.HAIR}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="${brL}" fill="${G.HAIR}" stroke="${I}" stroke-width="3"/>
  <polygon points="${brR}" fill="${G.HAIR}" stroke="${I}" stroke-width="3"/>
  ${[-1,1].map(s=>`<polygon points="${s*22},6 ${s*44},-4 ${s*66},6 ${s*44},16" fill="#FBF6EC" stroke="${I}" stroke-width="3"/><rect x="${s*44-5}" y="1" width="10" height="10" fill="#2A1A12"/>`).join('')}
  <polygon points="-96,-14 -12,-6 -16,30 -80,32 -100,-30" fill="none" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>
  <polygon points="96,-14 12,-6 16,30 80,32 100,-30" fill="none" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M-12,0 L12,0" stroke="${I}" stroke-width="6"/>
  ${glint?`<polygon points="62,-34 70,-12 92,-4 70,4 62,26 54,4 32,-4 54,-12" fill="#fff" stroke="${I}" stroke-width="3" transform="translate(0,0) scale(${0.6+0.4*glint})"/>`:''}
  <path d="M-2,24 L-8,82 L6,90" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>
  ${mouth}`;
}
function grillBody(){
  const I=G.INK;
  return `
  <polygon points="-40,180 40,180 44,260 -44,260" fill="${G.SKIN_SH}" stroke="${I}" stroke-width="6"/>
  <polygon points="-200,280 200,280 230,700 -230,700" fill="${G.BLAZER}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="-60,250 60,250 30,420 -30,420" fill="${G.SHIRT}" stroke="${I}" stroke-width="6"/>
  <polygon points="-60,250 -110,290 -40,470 0,330" fill="${G.BLAZER_SH}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>
  <polygon points="60,250 110,290 40,470 0,330" fill="${G.BLAZER_SH}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>
  <polygon points="150,300 200,280 230,700 190,700" fill="${G.BLAZER_SH}"/>`;
}
function clipboard(x,y,rot=0){
  return `<g transform="translate(${x},${y}) rotate(${rot})"><polygon points="-90,-120 90,-120 96,130 -96,130" fill="#8B5A3C" stroke="${G.INK}" stroke-width="7"/><polygon points="-70,-96 70,-96 72,112 -72,112" fill="#FBF6EC" stroke="${G.INK}" stroke-width="4"/><rect x="-34" y="-138" width="68" height="30" fill="#C9CDD8" stroke="${G.INK}" stroke-width="5"/>${[-60,-30,0,30,60].map(yy=>`<path d="M-54,${yy} L54,${yy}" stroke="#8D93A6" stroke-width="5"/>`).join('')}</g>`;
}
