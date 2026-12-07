// Baz rig (bouncer at The Firewall). Origin = face centre. Block head, square jaw, bomber, earpiece.
const BZ={INK:'#141018',SKIN:'#A86F4C',SKIN_SH:'#8A5638',BOMBER:'#24305E',BOMBER_SH:'#1A2346',BADGE:'#E0B24A',HAIR:'#1B1720'};
function bazHead(e='stern',talk=0){
  const I=BZ.INK;
  let eyes='';
  for(const s of [-1,1]){
    const cx=s*44, cy=-4;
    if(e==='squint'){eyes+=`<path d="M${cx-18},${cy} L${cx+18},${cy}" stroke="${I}" stroke-width="7"/>`;continue;}
    eyes+=`<polygon points="${cx-16},${cy-6} ${cx+16},${cy-6} ${cx+14},${cy+8} ${cx-14},${cy+8}" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><rect x="${cx-5+(e==='side'?6:0)}" y="${cy-5}" width="10" height="11" fill="${I}"/>`;
  }
  const br={stern:[-70,-26,-16,-16,16,-16,70,-26],squint:[-70,-22,-16,-14,16,-14,70,-22],alarm:[-70,-38,-16,-30,16,-30,70,-38],side:[-70,-30,-16,-22,16,-30,70,-36]}[e]||[-70,-26,-16,-16,16,-16,70,-26];
  let m;
  if(talk>0){const h=[0,10,22][talk];m=`<polygon points="-36,70 36,70 30,${76+h} -30,${76+h}" fill="#5A1E22" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;}
  else if(e==='alarm') m=`<polygon points="-24,70 24,70 18,92 -18,92" fill="#5A1E22" stroke="${I}" stroke-width="6"/>`;
  else m=`<path d="M-34,76 L34,72" stroke="${I}" stroke-width="7"/>`;
  return `
  <polygon points="-112,-60 112,-60 116,40 100,110 60,136 -60,136 -100,110 -116,40" fill="${BZ.SKIN}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="70,30 116,40 100,110 60,136 40,136 80,90" fill="${BZ.SKIN_SH}"/>
  <polygon points="-100,110 -60,136 60,136 100,110 96,92 60,116 -60,116 -96,92" fill="#5B3A2A" opacity=".35"/>
  <polygon points="-112,-60 -104,-112 104,-112 112,-60 90,-74 -90,-74" fill="${BZ.HAIR}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="-124,-10 -112,-16 -112,40 -124,36" fill="${BZ.SKIN}" stroke="${I}" stroke-width="6"/>
  <polygon points="124,-10 112,-16 112,40 124,36" fill="${BZ.SKIN}" stroke="${I}" stroke-width="6"/>
  <rect x="116" y="0" width="16" height="22" fill="${I}"/>
  <path d="M124,22 L130,44 L118,60 L130,78 L120,100" fill="none" stroke="#3A3346" stroke-width="4"/>
  <path d="M${br[0]},${br[1]} L${br[2]},${br[3]} M${br[4]},${br[5]} L${br[6]},${br[7]}" stroke="${I}" stroke-width="12" stroke-linecap="square"/>
  ${eyes}
  <path d="M-2,4 L-12,46 L10,50" fill="none" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>
  ${m}`;
}
function bazBody(){
  const I=BZ.INK;
  return `
  <polygon points="-60,120 60,120 70,200 -70,200" fill="${BZ.SKIN_SH}" stroke="${I}" stroke-width="7"/>
  <polygon points="-220,190 220,190 250,700 -250,700" fill="${BZ.BOMBER}" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>
  <polygon points="140,200 220,190 250,700 170,700" fill="${BZ.BOMBER_SH}"/>
  <polygon points="-80,186 80,186 60,230 -60,230" fill="#C9542D" stroke="${I}" stroke-width="6"/>
  <path d="M0,230 L0,700" stroke="#B9B4C8" stroke-width="5" stroke-dasharray="10 8"/>
  <polygon points="-250,660 250,660 252,700 -252,700" fill="#C9542D" stroke="${I}" stroke-width="6"/>
  <g transform="translate(-130,300) rotate(-4)"><polygon points="-56,-26 56,-28 58,26 -54,28" fill="${BZ.BADGE}" stroke="${I}" stroke-width="6"/><text x="0" y="10" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="24" text-anchor="middle" fill="${I}">SECURITY</text></g>`;
}
function bazArm(side=1, ang=0, prop=''){ // shoulder at (side*200,240)
  const I=BZ.INK;
  return `<g transform="translate(${side*200},240) rotate(${ang})"><polygon points="-50,-20 50,-20 40,330 -40,330" fill="${BZ.BOMBER}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><polygon points="-44,320 44,320 48,350 -48,350" fill="#C9542D" stroke="${I}" stroke-width="5"/><polygon points="-40,348 40,348 46,410 10,428 -42,404" fill="${BZ.SKIN}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>${prop}</g>`;
}
function bazTorch(){ // drawn in hand space, pointing +y
  const I=BZ.INK;
  return `<g transform="translate(0,400)"><polygon points="-22,-30 22,-30 26,90 -26,90" fill="#3A3346" stroke="${I}" stroke-width="6"/><polygon points="-40,90 40,90 32,130 -32,130" fill="#B9B4C8" stroke="${I}" stroke-width="6"/></g>`;
}
