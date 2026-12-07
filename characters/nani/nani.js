// Nani rig (the database): tall walnut filing cabinet with a face panel, round glasses, silver bun, shawl.
// Origin = face centre. Cabinet spans y -150..900, x -200..200. drawer(k): 0..1 how far the PASSWORDS drawer is out.
const NN={INK:'#141018',WAL:'#8B5A3C',WAL_SH:'#6B4029',BRASS:'#E0B24A',SHAWL:'#C2185B',SHAWL_SH:'#8E1243',HAIR:'#D8D4DE',FACE:'#C48A62'};
function naniHead(e='calm',talk=0){
  const I=NN.INK;
  let eyes='';
  for(const s of [-1,1]){
    const cx=s*52, cy=-10;
    eyes+=`<polygon points="${cx-30},${cy-22} ${cx+30},${cy-22} ${cx+36},${cy} ${cx+30},${cy+22} ${cx-30},${cy+22} ${cx-36},${cy}" fill="#FBF6EC" stroke="${I}" stroke-width="6"/>`;
    if(e==='asleep') eyes+=`<path d="M${cx-18},${cy+2} L${cx},${cy+8} L${cx+18},${cy+2}" fill="none" stroke="${I}" stroke-width="5"/>`;
    else if(e==='smug') eyes+=`<path d="M${cx-20},${cy-4} L${cx+20},${cy-4}" stroke="${I}" stroke-width="5"/><rect x="${cx-5}" y="${cy-2}" width="10" height="10" fill="${I}"/>`;
    else eyes+=`<rect x="${cx-6}" y="${cy-7}" width="12" height="13" fill="${I}"/>`;
  }
  const br={calm:'M-80,-46 L-26,-40 M26,-40 L80,-46',smug:'M-80,-50 L-26,-38 M26,-44 L80,-56',stern:'M-80,-52 L-26,-34 M26,-34 L80,-52',asleep:'M-80,-42 L-26,-40 M26,-40 L80,-42'}[e];
  let m;
  if(talk>0){const h=[0,8,18][talk];m=`<polygon points="-26,62 26,62 18,${66+h} -18,${66+h}" fill="#5A1E22" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`;}
  else if(e==='smug') m=`<path d="M-28,64 L2,68 L30,56" fill="none" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;
  else if(e==='stern') m=`<path d="M-26,66 L26,66" stroke="${I}" stroke-width="7"/>`;
  else if(e==='asleep') m=`<polygon points="-10,60 10,60 8,74 -8,74" fill="#5A1E22" stroke="${I}" stroke-width="4"/>`;
  else m=`<path d="M-28,60 L0,70 L28,60" fill="none" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;
  return `
  <polygon points="-40,-150 40,-150 56,-196 0,-226 -56,-196" fill="${NN.HAIR}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="-200,-150 200,-150 200,120 -200,120" fill="${NN.WAL}" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>
  <polygon points="-160,-118 160,-118 160,104 -160,104" fill="${NN.FACE}" stroke="${I}" stroke-width="6"/>
  <polygon points="-160,-118 160,-118 160,-84 -160,-80" fill="${NN.HAIR}" stroke="${I}" stroke-width="5"/>
  <path d="${br}" stroke="${NN.HAIR}" stroke-width="10"/><path d="${br}" stroke="${I}" stroke-width="3" fill="none"/>
  ${eyes}
  <path d="M-16,-10 L16,-10" stroke="${I}" stroke-width="5"/>
  <path d="M0,10 L-8,40 L8,42" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>
  ${m}`;
}
function naniBody(drawer=0, labels=['RECIPES','PASSWORDS','GOSSIP']){
  const I=NN.INK;
  let s=`<polygon points="-200,120 200,120 206,900 -206,900" fill="${NN.WAL}" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>
  <polygon points="150,120 200,120 206,900 156,900" fill="${NN.WAL_SH}"/>`;
  labels.forEach((lab,i)=>{
    const y=160+i*240, out=(lab==='PASSWORDS'?drawer:0)*220;
    if(out>0) s+=`<polygon points="${-176-out*0.15},${y+200} ${176+out*0.15},${y+200} ${190+out*0.2},${y+200+out} ${-190-out*0.2},${y+200+out}" fill="${NN.WAL_SH}" stroke="${I}" stroke-width="7"/>`;
    s+=`<g transform="translate(0,${out})"><polygon points="-176,${y} 176,${y} 176,${y+210} -176,${y+210}" fill="${NN.WAL}" stroke="${I}" stroke-width="7"/>
     <polygon points="-70,${y+40} 70,${y+40} 70,${y+90} -70,${y+90}" fill="#F3E9D2" stroke="${I}" stroke-width="5"/>
     <text x="0" y="${y+76}" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="${lab.length>8?24:28}" text-anchor="middle" fill="${I}">${lab}</text>
     <polygon points="-60,${y+120} 60,${y+120} 50,${y+150} -50,${y+150}" fill="${NN.BRASS}" stroke="${I}" stroke-width="6"/></g>`;
  });
  return s;
}
function naniShawl(){
  const I=NN.INK;
  return `<polygon points="-222,-40 -170,-150 -120,-150 -150,40 -196,260 -236,250" fill="${NN.SHAWL}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="222,-40 170,-150 120,-150 150,40 196,260 236,250" fill="${NN.SHAWL}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="-200,110 200,110 214,170 0,200 -214,170" fill="${NN.SHAWL}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-196,170 L-160,186 M-120,182 L-80,192 M80,192 L120,182 M160,186 L196,170" stroke="${NN.BRASS}" stroke-width="5"/>`;
}
function naniArm(side=1, ang=0, prop=''){ // shoulder at (side*206,200); thin long arm
  const I=NN.INK;
  return `<g transform="translate(${side*206},200) rotate(${ang})"><polygon points="-12,0 12,0 10,330 -10,330" fill="${NN.WAL_SH}" stroke="${I}" stroke-width="6"/><polygon points="-26,326 24,326 30,372 0,388 -28,370" fill="${NN.FACE}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>${prop}</g>`;
}
