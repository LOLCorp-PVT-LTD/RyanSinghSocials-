const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/frame.html');await p.waitForTimeout(300);
await p.screenshot({path:'frame.png'});
for(let f=0;f<24;f++){await p.evaluate(f=>setFrame(f),f);await p.screenshot({path:`f${String(f).padStart(3,'0')}.png`});}
await b.close();})();
