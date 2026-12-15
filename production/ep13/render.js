// Usage: node render.js stills 0,3,7.2   -> build/still-<t>.png
//        node render.js video            -> build/frames.mp4 (silent), then mux separately
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const DIR = __dirname, OUT = path.join(DIR, 'build');
const TL = JSON.parse(fs.readFileSync(path.join(OUT, 'timeline.json'), 'utf8'));

async function page(browser) {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.addInitScript(tl => { window.TL = tl; }, TL);
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(DIR, 'index.html'));
  await p.waitForFunction(() => window.setFrame);
  if (errs.length) throw new Error(errs.join('\n'));
  return p;
}
(async () => {
  const mode = process.argv[2];
  const browser = await chromium.launch();
  if (mode === 'stills') {
    const p = await page(browser);
    for (const s of process.argv[3].split(',')) {
      const f = Math.round(parseFloat(s) * 24);
      await p.evaluate(f => window.setFrame(f), f);
      await p.screenshot({ path: path.join(OUT, `still-${s}.png`) });
    }
  } else {
    const total = Math.round(TL.duration * 24), N = 3;
    const pages = await Promise.all([...Array(N)].map(() => page(browser)));
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '24', '-c:v', 'png', '-i', '-',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', path.join(OUT, 'frames.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t0 = Date.now();
    for (let base = 0; base < total; base += N) {
      const shots = await Promise.all(pages.map(async (p, i) => {
        const f = base + i; if (f >= total) return null;
        await p.evaluate(f => window.setFrame(f), f);
        return p.screenshot({ type: 'png' });
      }));
      for (const b of shots) if (b && !ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r));
      if (base % 120 === 0) console.log(`frame ${base}/${total} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
