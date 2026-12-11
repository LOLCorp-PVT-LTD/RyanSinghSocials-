// Dash rig: London bike courier. Origin = ground point between the wheels. Flat colours, ink outlines.
const DS={INK:'#141018',HELM:'#3D7BFF',HELM_SH:'#2A5BD0',SKIN:'#E0A47A',BODY:'#FF7A2F',BODY_SH:'#D85F1C',BAG:'#FFD23F',BIKE:'#E8412C',TYRE:'#2A2533',PAPER:'#F3E9D2'};
function dashFace(e='hype',talk=0){
  const I=DS.INK;
  const eyes={hype:`<polygon points="-26,-8 -8,-10 -8,6 -26,6" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><polygon points="8,-10 26,-8 26,6 8,6" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><rect x="-18" y="-5" width="7" height="7" fill="${I}"/><rect x="14" y="-5" width="7" height="7" fill="${I}"/>`,
    smug:`<path d="M-26,-2 L-8,-4 M8,-4 L26,-2" stroke="${I}" stroke-width="6"/>`,
    shock:`<circle cx="-16" cy="-2" r="11" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><circle cx="16" cy="-2" r="11" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><rect x="-19" y="-5" width="6" height="6" fill="${I}"/><rect x="13" y="-5" width="6" height="6" fill="${I}"/>`};
  let m;
  if(talk>0){const h=[0,8,18][talk];m=`<polygon points="-16,22 16,22 10,${28+h} -10,${28+h}" fill="#5A1E22" stroke="${I}" stroke-width="4"/>`;}
  else if(e==='smug') m=`<path d="M-14,26 L4,24 L16,16" fill="none" stroke="${I}" stroke-width="5"/>`;
  else if(e==='shock') m=`<polygon points="-8,22 8,22 6,36 -6,36" fill="#5A1E22" stroke="${I}" stroke-width="4"/>`;
  else m=`<polygon points="-16,20 16,20 8,32 -8,32" fill="#5A1E22" stroke="${I}" stroke-width="4"/>`;
  return `<polygon points="-40,-34 40,-38 44,40 -36,44" fill="${DS.SKIN}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>${eyes[e]||eyes.hype}${m}`;
}
function dashHelmet(){
  const I=DS.INK;
  // giant curly-brace helmet: a dome with { } cheek guards
  return `<polygon points="-70,-30 -56,-86 0,-108 56,-86 70,-30 50,-40 -50,-40" fill="${DS.HELM}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
   <polygon points="-40,-92 20,-104 30,-90 -30,-80" fill="${DS.HELM_SH}"/>
   <text x="-78" y="34" font-family="JetBrains Mono, DejaVu Sans Mono, monospace" font-weight="900" font-size="120" fill="${DS.HELM}" stroke="${I}" stroke-width="7" paint-order="stroke" text-anchor="middle">{</text>
   <text x="78" y="34" font-family="JetBrains Mono, DejaVu Sans Mono, monospace" font-weight="900" font-size="120" fill="${DS.HELM}" stroke="${I}" stroke-width="7" paint-order="stroke" text-anchor="middle">}</text>`;
}
function dashBike(spin=0){
  const I=DS.INK;
  const wheel=(x)=>`<g transform="translate(${x},-62)"><circle r="62" fill="none" stroke="${DS.TYRE}" stroke-width="16"/><circle r="62" fill="none" stroke="${I}" stroke-width="4"/>
    ${[0,60,120].map(a=>`<line x1="${-56*Math.cos((a+spin)*Math.PI/180)}" y1="${-56*Math.sin((a+spin)*Math.PI/180)}" x2="${56*Math.cos((a+spin)*Math.PI/180)}" y2="${56*Math.sin((a+spin)*Math.PI/180)}" stroke="${I}" stroke-width="4"/>`).join('')}<circle r="9" fill="${I}"/></g>`;
  return `${wheel(-120)}${wheel(120)}
   <polyline points="-120,-62 -30,-62 40,-150 -60,-150 -120,-62" fill="none" stroke="${DS.BIKE}" stroke-width="14" stroke-linejoin="round"/>
   <polyline points="-120,-62 -30,-62 40,-150 -60,-150 -120,-62" fill="none" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>
   <line x1="40" y1="-150" x2="120" y2="-62" stroke="${DS.BIKE}" stroke-width="14"/><line x1="40" y1="-150" x2="120" y2="-62" stroke="${I}" stroke-width="4"/>
   <path d="M30,-170 L60,-196 L96,-192" fill="none" stroke="${I}" stroke-width="9" stroke-linecap="round"/>
   <polygon points="-90,-164 -40,-168 -40,-156 -88,-152" fill="${I}"/>`;
}
// dash(x,y,s,e,talk,{t,lean,env}) — t drives wheel spin and vibration
function dash(x,y,s,e='hype',talk=0,o={}){
  const I=DS.INK, t=o.t||0, lean=o.lean??-6, vib=Math.sin(t*60)*2;
  const lines=o.speed===false?'':[0,1,2].map(k=>`<line x1="${-200-k*30}" y1="${-120-k*50}" x2="${-330-k*40}" y2="${-120-k*50}" stroke="${DS.PAPER}" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`).join('');
  return `<g transform="translate(${x},${y+vib}) scale(${s})">${lines}${dashBike(t*720)}
   <g transform="rotate(${lean},-40,-160)">
    <polygon points="-80,-160 20,-164 -10,-300" fill="${DS.BODY}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="-40,-210 0,-212 -10,-290" fill="${DS.BODY_SH}"/>
    <polygon points="-120,-250 -60,-256 -56,-190 -116,-186" fill="${DS.BAG}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-100,-250 L-20,-290" stroke="${I}" stroke-width="6"/>
    <path d="M-10,-250 L40,-200 L66,-196" fill="none" stroke="${I}" stroke-width="10" stroke-linecap="round"/>
    <path d="M-40,-164 L-30,-110 L-36,-70" fill="none" stroke="${I}" stroke-width="10" stroke-linecap="round"/>
    <g transform="translate(0,-360)">${dashFace(e,talk)}${dashHelmet()}</g>
    ${o.env?`<g transform="translate(-86,-218) rotate(-8)"><polygon points="-34,-22 34,-24 36,22 -32,24" fill="${DS.PAPER}" stroke="${I}" stroke-width="5"/><path d="M-34,-22 L0,4 L34,-24" fill="none" stroke="${I}" stroke-width="4"/></g>`:''}
   </g></g>`;
}
