// Glitch rig (fictional attacker). Origin = hood-opening centre. Oversized jagged hoodie, slit eyes, no face.
const GL={INK:'#141018',HOOD:'#2B2B2B',HOOD_SH:'#1E1E1E',EYE:'#B6FF3B',VOID:'#07070A'};
function glitchHead(e='sly'){
  const I=GL.INK;
  const eyes={
    sly:`<polygon points="-50,-6 -10,0 -14,10 -48,4" fill="${GL.EYE}"/><polygon points="50,-6 10,0 14,10 48,4" fill="${GL.EYE}"/>`,
    wide:`<polygon points="-50,-20 -12,-20 -12,16 -50,16" fill="${GL.EYE}"/><polygon points="50,-20 12,-20 12,16 50,16" fill="${GL.EYE}"/><rect x="-36" y="-6" width="10" height="10" fill="${GL.VOID}"/><rect x="26" y="-6" width="10" height="10" fill="${GL.VOID}"/>`,
    strain:`<path d="M-50,-10 L-14,2 L-50,12" fill="none" stroke="${GL.EYE}" stroke-width="8"/><path d="M50,-10 L14,2 L50,12" fill="none" stroke="${GL.EYE}" stroke-width="8"/>`,
    sad:`<polygon points="-50,6 -12,-4 -14,6 -48,14" fill="${GL.EYE}"/><polygon points="50,6 12,-4 14,6 48,14" fill="${GL.EYE}"/>`,
  }[e]||'';
  return `
  <polygon points="-120,60 -130,-40 -96,-120 -40,-160 20,-170 70,-150 110,-104 132,-30 122,70" fill="${GL.HOOD}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="60,-150 110,-104 132,-30 122,70 90,60 100,-40" fill="${GL.HOOD_SH}"/>
  <polygon points="-84,50 -92,-30 -60,-96 0,-112 60,-96 92,-30 84,50 0,70" fill="${GL.VOID}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>
  ${eyes}`;
}
function glitchBody(walk=0){
  const I=GL.INK, l=walk?16*Math.sin(walk):0;
  return `
  <path d="M-50,300 L${-56+l},400 L-80,404 M50,300 L${56-l},400 L80,404" fill="none" stroke="${I}" stroke-width="16" stroke-linejoin="round"/>
  <polygon points="-130,50 130,50 160,180 140,310 -140,310 -160,180" fill="${GL.HOOD}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="-70,200 70,200 64,270 -64,270" fill="${GL.HOOD_SH}" stroke="${I}" stroke-width="5"/>
  <text x="0" y="160" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="46" text-anchor="middle" fill="${GL.EYE}" transform="rotate(-3)">HACKER</text>`;
}
function glitchArm(side=1, ang=0, tag=false){ // shoulder at (side*130,90)
  const I=GL.INK;
  const t=tag?`<path d="M-10,250 L-30,300" stroke="#B9B4C8" stroke-width="3"/><g transform="translate(-40,330) rotate(18)"><polygon points="-40,-28 34,-28 46,0 34,28 -40,28" fill="#FBF6EC" stroke="${I}" stroke-width="4"/><circle cx="30" cy="0" r="5" fill="${I}"/><text x="-4" y="10" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="26" text-anchor="middle" fill="${I}">£19.99</text></g>`:'';
  return `<g transform="translate(${side*130},90) rotate(${ang})"><polygon points="-40,-20 40,-20 52,260 -52,260" fill="${GL.HOOD}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><polygon points="-30,256 30,256 22,296 -22,296" fill="${GL.VOID}" stroke="${I}" stroke-width="5"/>${t}</g>`;
}
