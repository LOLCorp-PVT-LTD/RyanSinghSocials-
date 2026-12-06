// Ryan character rig (SVG strings). Local origin: centre of face, y=0 near brow line.
const INK='#141018', SKIN='#C98B62', SKIN_SH='#A86C48', HAIR='#1B1720', HAIR_HI='#3A3346';
const OLIVE='#6E6B45', OLIVE_SH='#565436', TEE='#1C1A22', SILVER='#C9CDD8', FRAME='#3B3B44';
function brows(e){
  // [leftBrowPts, rightBrowPts] in local coords
  const B={
    neutral:[[-88,-18],[-52,-30],[-16,-26],[-18,-12],[-52,-16],[-86,-6]],
    panic:[[-86,-16],[-50,-30],[-18,-46],[-12,-34],[-50,-16],[-84,-4]],
    smug:[[-88,-14],[-52,-22],[-16,-18],[-18,-6],[-52,-10],[-86,-2]],
    shock:[[-88,-40],[-52,-54],[-16,-48],[-18,-36],[-52,-40],[-86,-28]],
    deadpan:[[-88,-12],[-52,-14],[-16,-12],[-16,-2],[-52,-4],[-88,-2]],
  };
  const L=B[e]; let R=L.map(([x,y])=>[-x,y]);
  if(e==='smug') R=[[88,-40],[52,-50],[16,-38],[18,-26],[52,-36],[86,-28]];
  const p=a=>a.map(q=>q.join(',')).join(' ');
  return `<polygon points="${p(L)}" fill="${HAIR}" stroke="${INK}" stroke-width="4"/><polygon points="${p(R)}" fill="${HAIR}" stroke="${INK}" stroke-width="4"/>`;
}
function eyes(e){
  let s='';
  for(const sx of [-1,1]){
    const cx=sx*50, cy=14;
    let w=26,h=12, pr=7, lid=0;
    if(e==='panic'){h=17;pr=4;}
    if(e==='shock'){w=30;h=22;pr=6;}
    if(e==='smug'){lid=0.55;}
    if(e==='deadpan'){lid=0.5;}
    const pts=[[cx-w,cy+2],[cx-w*0.45,cy-h],[cx+w*0.5,cy-h*0.9],[cx+w,cy+1],[cx+w*0.4,cy+h*0.8],[cx-w*0.5,cy+h*0.75]];
    s+=`<polygon points="${pts.map(q=>q.join(',')).join(' ')}" fill="#FBF6EC" stroke="${INK}" stroke-width="4"/>`;
    const px=cx+(e==='smug'?sx*0:0)+ (e==='smug'?6:0);
    s+=`<polygon points="${px-pr},${cy-pr+1} ${px+pr},${cy-pr} ${px+pr+1},${cy+pr} ${px-pr},${cy+pr+1}" fill="#2A1A12"/>`;
    s+=`<rect x="${px+1}" y="${cy-pr+1}" width="3" height="3" fill="#fff"/>`;
    if(lid>0){const ly=cy-h+(2*h)*lid; s+=`<polygon points="${cx-w-2},${cy-h-3} ${cx+w+2},${cy-h-3} ${cx+w+2},${ly} ${cx-w-2},${ly+2}" fill="${SKIN_SH}" stroke="${INK}" stroke-width="4"/>`;}
    // lower eye bag line (his under-eye)
    s+=`<path d="M${cx-w*0.6},${cy+h+7} L${cx+w*0.5},${cy+h+6}" stroke="${SKIN_SH}" stroke-width="3"/>`;
  }
  return s;
}
function mouth(e){
  switch(e){
    case 'panic': return `<polygon points="-34,128 34,126 26,160 -26,162" fill="#5A1E22" stroke="${INK}" stroke-width="5"/><polygon points="-30,130 30,128 28,140 -28,142" fill="#FBF6EC"/>`;
    case 'shock': return `<polygon points="-12,124 12,124 22,140 12,158 -12,158 -22,140" fill="#5A1E22" stroke="${INK}" stroke-width="5"/>`;
    case 'smug': return `<path d="M-30,134 L4,138 L40,118" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M40,118 L46,112" stroke="${INK}" stroke-width="4"/>`;
    case 'deadpan': return `<path d="M-30,134 L32,134" stroke="${INK}" stroke-width="5"/>`;
    default: return `<path d="M-34,130 L-4,138 L34,126" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-24,148 L18,147" stroke="${SKIN_SH}" stroke-width="4"/>`;
  }
}
function head(e='neutral'){
  return `
  <!-- ears -->
  <polygon points="-104,10 -124,4 -130,40 -118,78 -98,80" fill="${SKIN}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <polygon points="104,10 124,4 130,40 118,78 98,80" fill="${SKIN}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <!-- face -->
  <polygon points="-104,-96 104,-96 108,30 92,140 40,196 -40,196 -92,140 -108,30" fill="${SKIN}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="58,40 108,30 92,140 40,196 20,196 66,130" fill="${SKIN_SH}"/>
  <!-- stubble -->
  <polygon points="-92,118 -60,150 -30,112 30,112 60,150 92,118 92,140 40,196 -40,196 -92,140" fill="#5B3A2A" opacity=".32"/>
  <!-- nose -->
  <path d="M-4,20 L-10,82 L-20,92 L-4,100 L14,96 L20,88" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <polygon points="4,22 18,86 6,96" fill="${SKIN_SH}"/>
  ${eyes(e)}${brows(e)}${mouth(e)}
  <!-- rimless glasses with thin top bar -->
  <g fill="#E8F2F7" fill-opacity=".18" stroke="#D7DCE3" stroke-width="3" stroke-linejoin="round">
    <polygon points="-96,-6 -12,-8 -14,42 -86,46"/>
    <polygon points="96,-6 12,-8 14,42 86,46"/>
  </g>
  <path d="M-98,-7 L-12,-9 M12,-9 L98,-7" stroke="${FRAME}" stroke-width="6"/>
  <path d="M-12,-2 L12,-2" stroke="${FRAME}" stroke-width="4"/>
  <path d="M-98,-7 L-112,0 M98,-7 L112,0" stroke="${FRAME}" stroke-width="5"/>
  <path d="M-70,2 L-54,-2 M70,2 L54,-2" stroke="#fff" stroke-width="3" opacity=".8"/>
  <!-- hair: shorter swept-up textured top, short faded sides (behind-face part drawn first in head()) -->
  <polygon points="-104,-60 -84,-62.2 -66,-71 -46,-66.6 -24,-74.3 0,-68.8 22,-73.2 44,-66.6 66,-71 86,-61.1 104,-58 116,-87.5 132,-109.5 150,-115 172,-118.3 156,-127.1 176,-140.3 150,-142.5 158,-154.6 124,-154.6 96,-165.6 56,-171.1 12,-171.1 -30,-164.5 -72,-151.3 -104,-131.5 -124,-107.3 -128,-82 -118,-61.1"
    fill="${HAIR}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-96,-72.1 L-60,-99.325 M-64,-70.89 L-14,-108.4 M-30,-72.1 L40,-156.8 M8,-79.8 L92,-151.3 M44,-77.6 L128,-134.8 M76,-74.3 L140,-115" stroke="${HAIR_HI}" stroke-width="5" stroke-linecap="round"/>
  <!-- stray strands flicking right -->
  <path d="M150,-142.5 L198,-150.2 L170,-134.8 M172,-118.3 L206,-115 L170,-108.4" fill="${HAIR}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <!-- short faded sides above ears -->
  <polygon points="-104,-60 -118,-62 -116,4 -106,6" fill="#3A3346" stroke="${INK}" stroke-width="4"/>
  <polygon points="104,-58 118,-62 116,4 106,6" fill="#3A3346" stroke="${INK}" stroke-width="4"/>
  `;
}
function body(){
  return `
  <!-- neck -->
  <polygon points="-48,180 48,180 52,280 -52,280" fill="${SKIN_SH}" stroke="${INK}" stroke-width="6"/>
  <!-- tee -->
  <polygon points="-120,262 120,262 130,640 -130,640" fill="${TEE}" stroke="${INK}" stroke-width="7"/>
  <path d="M-58,262 L0,300 L58,262" fill="none" stroke="#2F2C38" stroke-width="5"/>
  <!-- chain + pendant -->
  <path d="M-46,266 L-6,452 M46,266 L6,452" stroke="${SILVER}" stroke-width="4"/>
  <polygon points="0,448 16,470 10,500 -10,500 -16,470" fill="${SILVER}" stroke="${INK}" stroke-width="4"/>
  <path d="M-6,478 L6,478 M0,466 L0,490" stroke="#8D93A6" stroke-width="3"/>
  <!-- jacket left/right panels (open, zip edges) -->
  <polygon points="-70,250 -150,236 -260,300 -300,640 -70,640 -92,420 -110,320" fill="${OLIVE}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="70,250 150,236 260,300 300,640 70,640 92,420 110,320" fill="${OLIVE}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="200,330 260,300 300,640 236,640" fill="${OLIVE_SH}"/>
  <!-- collar points -->
  <polygon points="-70,250 -150,236 -170,292 -118,340" fill="${OLIVE_SH}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <polygon points="70,250 150,236 170,292 118,340" fill="${OLIVE_SH}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <!-- zip edges -->
  <path d="M-110,330 L-92,420 L-72,640 M110,330 L92,420 L72,640" stroke="#B9B39A" stroke-width="4" stroke-dasharray="6 6"/>
  <!-- chest pockets with flaps + buttons -->
  <polygon points="-250,440 -126,436 -120,560 -246,566" fill="${OLIVE}" stroke="${INK}" stroke-width="5"/>
  <polygon points="-254,430 -122,426 -124,470 -252,474" fill="${OLIVE_SH}" stroke="${INK}" stroke-width="5"/>
  <rect x="-196" y="450" width="14" height="14" fill="#8C8A6A" stroke="${INK}" stroke-width="3"/>
  <polygon points="250,440 126,436 120,560 246,566" fill="${OLIVE}" stroke="${INK}" stroke-width="5"/>
  <polygon points="254,430 122,426 124,470 252,474" fill="${OLIVE_SH}" stroke="${INK}" stroke-width="5"/>
  <rect x="182" y="450" width="14" height="14" fill="#8C8A6A" stroke="${INK}" stroke-width="3"/>
  `;
}
if(typeof module!=='undefined') module.exports={head,body};
