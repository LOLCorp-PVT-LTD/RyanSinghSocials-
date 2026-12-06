// Uncle Raj rig. Origin = centre of his (tiny) face. Huge inverted-triangle torso.
const RJ={INK:'#141018',SKIN:'#B5835A',SKIN_SH:'#946645',HAIR:'#D9D4CC',SUIT:'#5B2A86',SUIT_SH:'#46206A',VEST:'#C9A04A',TIE:'#E0B24A',SHIRT:'#F3E9D2'};
function rajHead(e='beam',talk=0){
  const I=RJ.INK;
  const eyes={beam:`<path d="M-34,-4 L-18,-12 L-4,-4 M4,-4 L18,-12 L34,-4" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`,
    shout:`<polygon points="-32,-8 -8,-10 -8,4 -32,4" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><polygon points="8,-10 32,-8 32,4 8,4" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><rect x="-24" y="-6" width="8" height="8" fill="${I}"/><rect x="16" y="-6" width="8" height="8" fill="${I}"/>`,
    offended:`<polygon points="-38,-16 -6,-18 -4,10 -36,12" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><polygon points="6,-18 38,-16 36,12 4,10" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><rect x="-24" y="-5" width="6" height="6" fill="${I}"/><rect x="18" y="-5" width="6" height="6" fill="${I}"/>`,
    suspicious:`<path d="M-34,-2 L-6,-4" stroke="${I}" stroke-width="6"/><polygon points="8,-10 32,-8 32,4 8,4" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><rect x="18" y="-6" width="8" height="8" fill="${I}"/>`};
  const brows={beam:'-36,-24 -6,-30 6,-30 36,-24',shout:'-36,-30 -6,-18 6,-18 36,-30',offended:'-40,-40 -6,-32 6,-32 40,-40',suspicious:'-36,-16 -6,-14 6,-34 36,-30'}[e].split(' ');
  let m;
  if(talk>0){const h=[0,10,22][talk];m=`<polygon points="-22,40 22,40 14,${46+h} -14,${46+h}" fill="#5A1E22" stroke="${I}" stroke-width="5"/>`;}
  else if(e==='beam') m=`<polygon points="-24,38 24,38 12,54 -12,54" fill="#5A1E22" stroke="${I}" stroke-width="5"/><polygon points="-20,39 20,39 18,44 -18,44" fill="#FBF6EC"/>`;
  else if(e==='offended') m=`<polygon points="-10,40 10,40 14,58 0,66 -14,58" fill="#5A1E22" stroke="${I}" stroke-width="5"/>`;
  else m=`<path d="M-18,46 L18,42" stroke="${I}" stroke-width="5"/>`;
  return `
  <polygon points="-56,-40 56,-40 60,30 44,70 0,84 -44,70 -60,30" fill="${RJ.SKIN}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="30,20 60,30 44,70 10,82" fill="${RJ.SKIN_SH}"/>
  <polygon points="-62,-30 -56,-56 -40,-50 -46,0 -62,4" fill="${RJ.HAIR}" stroke="${I}" stroke-width="5"/>
  <polygon points="62,-30 56,-56 40,-50 46,0 62,4" fill="${RJ.HAIR}" stroke="${I}" stroke-width="5"/>
  <path d="M-30,-56 L-10,-62 M8,-60 L26,-56" stroke="${I}" stroke-width="3"/>
  <path d="M${brows[0]} L${brows[1]} M${brows[2]} L${brows[3]}" stroke="${I}" stroke-width="9" stroke-linecap="square"/>
  ${eyes[e]}
  <path d="M-2,4 L-10,24 L4,28" fill="none" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>
  <polygon points="-34,30 -4,26 0,32 4,26 34,30 28,40 0,36 -28,40" fill="${RJ.HAIR}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>
  ${m}`;
}
function rajBody(){
  const I=RJ.INK;
  return `
  <polygon points="-40,76 40,76 44,110 -44,110" fill="${RJ.SKIN_SH}" stroke="${I}" stroke-width="6"/>
  <polygon points="-300,100 300,100 120,640 -120,640" fill="${RJ.SUIT}" stroke="${I}" stroke-width="10" stroke-linejoin="round"/>
  <polygon points="150,100 300,100 120,640 60,640" fill="${RJ.SUIT_SH}"/>
  <polygon points="-110,100 110,100 40,420 -40,420" fill="${RJ.VEST}" stroke="${I}" stroke-width="7"/>
  <polygon points="-50,100 50,100 0,170" fill="${RJ.SHIRT}" stroke="${I}" stroke-width="6"/>
  <polygon points="-14,150 14,150 22,330 0,360 -22,330" fill="${RJ.TIE}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>
  <polygon points="-110,100 -50,100 -30,300 -150,220" fill="${RJ.SUIT_SH}" stroke="${I}" stroke-width="6"/>
  <polygon points="110,100 50,100 30,300 150,220" fill="${RJ.SUIT_SH}" stroke="${I}" stroke-width="6"/>
  <polygon points="-90,640 -40,640 -44,720 -100,720" fill="${RJ.SUIT_SH}" stroke="${I}" stroke-width="7"/>
  <polygon points="40,640 90,640 100,720 44,720" fill="${RJ.SUIT_SH}" stroke="${I}" stroke-width="7"/>
  <polygon points="-120,712 -40,712 -36,744 -124,744" fill="${I}"/><polygon points="40,712 120,712 124,744 36,744" fill="${I}"/>`;
}
function rajArm(side=1, ang=0, phone=true){  // shoulder at (side*280,130)
  const I=RJ.INK;
  return `<g transform="translate(${side*280},130) rotate(${ang})">
   <polygon points="-40,-20 40,-20 30,240 -30,240" fill="${RJ.SUIT}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>
   <polygon points="-36,236 36,236 40,300 -40,300" fill="${RJ.SKIN}" stroke="${I}" stroke-width="7"/>
   ${phone?`<polygon points="-30,250 30,250 30,350 -30,350" fill="#2A2A33" stroke="${I}" stroke-width="6"/><rect x="-22" y="260" width="44" height="78" fill="#7BF2C4"/>`:''}</g>`;
}
