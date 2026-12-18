// Ollie rig (eager junior dev, fresh out of uni). Origin = face centre, same scale as Ryan's rig.
// Round soft face, big round eyes, freckles, messy ginger curls with a fringe, no glasses, earbuds, oversized purple uni hoodie.
const OL={INK:'#141018',SKIN:'#F2C6A2',SKIN_SH:'#DDA582',CHEEK:'#F29B8E',FRECK:'#C9845E',HAIR:'#D9662B',HAIR_SH:'#B04A1C',HAIR_HI:'#F29A5C',HOOD:'#6B4BA8',HOOD_SH:'#523788',STRING:'#F3E9D2'};
function ollieHead(e='neutral',talk=0){
  const I=OL.INK;
  // eyes: big and round; smug = half-lidded with pupils up-right, shock = huge with tiny pupils
  let eyes='';
  for(const sx of [-1,1]){
    const cx=sx*46, cy=18;
    const r = e==='shock'?30:24, pr = e==='shock'?7:11;
    eyes+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFDF6" stroke="${I}" stroke-width="5"/>`;
    const px=cx+(e==='smug'?5:0), py=cy+(e==='smug'?-3:2);
    eyes+=`<circle cx="${px}" cy="${py}" r="${pr}" fill="#2F6E8F"/><circle cx="${px}" cy="${py}" r="${pr*0.55}" fill="${I}"/><circle cx="${px+pr*0.4}" cy="${py-pr*0.4}" r="3.5" fill="#fff"/>`;
    if(e==='deadpan'){
      const ly = cy;
      eyes+=`<path d="M${cx-r-3},${cy-r-3} L${cx+r+3},${cy-r-3} L${cx+r+3},${ly} Q${cx},${ly+6} ${cx-r-3},${ly} Z" fill="${OL.SKIN_SH}" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`;
    }
  }
  // brows: thin arches, high = eager
  const by = {shock:-44, smug:-26, deadpan:-20, neutral:-32}[e] ?? -32;
  const tilt = e==='smug'?8:0;
  const brows=`<path d="M-74,${by+6} Q-48,${by-10} -22,${by+2-tilt}" fill="none" stroke="${OL.HAIR_SH}" stroke-width="8" stroke-linecap="round"/>
    <path d="M74,${by+6-tilt*2} Q48,${by-10-tilt*2} 22,${by+2}" fill="none" stroke="${OL.HAIR_SH}" stroke-width="8" stroke-linecap="round"/>`;
  let m;
  if(talk>0){const h=[0,12,24][talk];m=`<path d="M-30,112 Q0,${118+h*1.6} 30,112 Z" fill="#7A2630" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><path d="M-22,114 L22,114" stroke="#fff" stroke-width="6"/>`;}
  else if(e==='smug') m=`<path d="M-40,104 Q4,146 46,96" fill="#7A2630" stroke="${I}" stroke-width="5"/><path d="M-34,107 Q4,122 40,101" fill="#fff"/>`;   // big proud grin
  else if(e==='shock') m=`<ellipse cx="0" cy="124" rx="16" ry="20" fill="#7A2630" stroke="${I}" stroke-width="5"/>`;
  else if(e==='deadpan') m=`<path d="M-24,118 L24,118" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
  else m=`<path d="M-26,112 Q0,128 26,112" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
  const freckles=[[-70,62],[-58,74],[-80,78],[-50,58],[70,62],[58,74],[80,78],[50,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="${OL.FRECK}"/>`).join('');
  return `
  <!-- ears + earbuds -->
  <ellipse cx="-104" cy="34" rx="18" ry="28" fill="${OL.SKIN}" stroke="${I}" stroke-width="6"/>
  <ellipse cx="104" cy="34" rx="18" ry="28" fill="${OL.SKIN}" stroke="${I}" stroke-width="6"/>
  <g fill="#fff" stroke="${I}" stroke-width="4"><rect x="-114" y="30" width="14" height="22" rx="7"/><rect x="100" y="30" width="14" height="22" rx="7"/></g>
  <!-- face: round and soft, small chin -->
  <path d="M-100,-70 Q-108,40 -84,110 Q-50,176 0,180 Q50,176 84,110 Q108,40 100,-70 Q0,-110 -100,-70 Z" fill="${OL.SKIN}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M70,0 Q100,30 84,110 Q60,160 20,178 Q62,120 70,0 Z" fill="${OL.SKIN_SH}" opacity=".7"/>
  <ellipse cx="-64" cy="72" rx="24" ry="14" fill="${OL.CHEEK}" opacity=".55"/><ellipse cx="64" cy="72" rx="24" ry="14" fill="${OL.CHEEK}" opacity=".55"/>
  ${freckles}
  <!-- button nose -->
  <path d="M-6,48 Q-14,74 0,80 Q14,78 12,70" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>
  ${eyes}${brows}${m}
  <!-- hair: messy ginger curls, fringe flopping over the forehead -->
  <path d="M-112,-10 Q-136,-40 -118,-70 Q-140,-104 -106,-124 Q-108,-160 -66,-160 Q-50,-192 -10,-178 Q20,-200 52,-176 Q92,-184 100,-146 Q138,-136 124,-98 Q146,-70 118,-44 Q126,-18 108,-6
    Q96,-46 74,-50 Q60,-28 30,-40 Q14,-20 -12,-38 Q-34,-20 -54,-42 Q-74,-24 -88,-48 Q-104,-36 -112,-10 Z"
    fill="${OL.HAIR}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-80,-120 Q-60,-138 -36,-128 M-6,-150 Q18,-164 40,-146 M62,-120 Q86,-126 100,-104 M-100,-80 Q-90,-96 -70,-92 M20,-96 Q40,-108 58,-92" fill="none" stroke="${OL.HAIR_HI}" stroke-width="6" stroke-linecap="round"/>
  <path d="M-40,-60 Q-30,-80 -10,-72 M40,-70 Q56,-84 72,-70" fill="none" stroke="${OL.HAIR_SH}" stroke-width="5" stroke-linecap="round"/>
  `;
}
function ollieBody(){
  const I=OL.INK;
  return `
  <polygon points="-44,170 44,170 48,270 -48,270" fill="${OL.SKIN_SH}" stroke="${I}" stroke-width="6"/>
  <!-- oversized hoodie with the hood bunched behind the neck -->
  <path d="M-150,250 Q-90,200 0,226 Q90,200 150,250 Q270,280 300,640 L-300,640 Q-270,280 -150,250 Z" fill="${OL.HOOD}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M150,250 Q270,280 300,640 L236,640 Q230,380 150,250 Z" fill="${OL.HOOD_SH}"/>
  <path d="M-110,236 Q0,300 110,236" fill="none" stroke="${OL.HOOD_SH}" stroke-width="16" stroke-linecap="round"/>
  <path d="M-30,262 L-38,380 M30,262 L38,380" stroke="${OL.STRING}" stroke-width="7" stroke-linecap="round"/>
  <circle cx="-38" cy="386" r="8" fill="${OL.STRING}" stroke="${I}" stroke-width="3"/><circle cx="38" cy="386" r="8" fill="${OL.STRING}" stroke="${I}" stroke-width="3"/>
  <!-- chest print -->
  <g transform="translate(0,470) rotate(-3)"><text x="0" y="0" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="74" fill="${OL.STRING}" text-anchor="middle">UNI</text></g>
  <!-- kangaroo pocket -->
  <path d="M-130,560 L130,560 L160,640 L-160,640 Z" fill="${OL.HOOD_SH}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>
  `;
}
