# Production workflow (Stage Two, runs only after approval)

## Weekly cycle
| Day | Step | Skills / tools | Output |
|---|---|---|---|
| Thu (week −1) | Research batch: trends, competitors, our metrics | Nimble agent, trend-radar, hook-anatomy, content-autopsy | Database rows, ranked topics |
| Fri | 5 scripts, 5 hooks each, gates | studio-script, hook-anatomy, video-formats | `episodes/week-NN-scripts.md` |
| Sat | Approval of scripts (Ryan) | | Locked scripts |
| Sat | Voice: one ElevenLabs take per line, emotion-tagged; replace flat lines | ElevenLabs Creative (credits quoted first) | `production/epNN/vo/*.mp3` |
| Sun | Storyboard, animatic timed to VO, then full animation | Frame-pure HTML/SVG rig + boil (social-ad / explainer-video method) | `epNN/index.html` |
| Sun | Render, SFX, music, mix to −14 LUFS, burned-in captions + .srt | Playwright, ffmpeg, ElevenLabs SFX, audio-acquisition | `epNN.mp4`, `.srt`, cover |
| Sun | QC gate (below), then schedule | Buffer MCP | Scheduled posts |
| Daily | Reply to comments/replies within 90 min of posting | read-the-room | |
| Mon | Per-platform reports (separate) | content-autopsy | `our-performance-*.csv` + report |

## Animation method
- Each character is an SVG rig (head, brows, eyes, mouth set, torso, limbs) drawn as angular polygons with variable-width ink paths.
- **Line boil:** `feTurbulence` re-seeded every 2 frames (6-seed loop), displacement scale 4–6. Dry-brush filter on backgrounds; paper grain at 9%.
- **Timing:** 24 fps. Poses held on twos. Anticipation → action → overshoot → settle. Smears on whip moves. 6–12-frame holds on punchlines.
- **Mouths:** visemes driven by the voice track's amplitude and word timings (ElevenLabs alignment or a forced-alignment pass), snapped to twos.
- **Every frame is a pure function of time.** `verify.py`-style checks screenshot keyframes before the full render.

## Voice (ElevenLabs): no robotic reads
- Use the most expressive model. Every line carries one emotion note plus audio tags (`[sighs]`, `[panicked]`, `[whispers]`, `[laughs]`).
- Write for the ear: contractions, fragments, interruptions ("Easy! Forty b—"/"NO.").
- One generation per line. If a line sounds flat, rewrite the text or the tag rather than blindly regenerate (each generation costs credits).
- Lines are cut tight in the edit; 2–4 frames of overlap for interruptions.
- Estimated use: about 3.5–4.5K characters a week for 7 episodes (about 15–19K a month), within the 40K monthly Starter allowance, leaving room for retakes.

## QC gate (nothing is scheduled until all pass)
1. Exactly 30.0 s, 1080×1920, 24 fps, H.264 + AAC, loudness −14 LUFS ±1.
2. Frame 1 is mid-action. Hook text ≤ 6 words, inside the safe zone (y 260–1500), readable muted.
3. Captions match the VO word for word. No typos in code.
4. Accuracy note checked, and code runs (where applicable).
5. Style: no gradients, no rounded mascots, line boil visible, palette respected.
6. Safety: fictional systems only. Security episodes end on prevention.
7. No watermark. Original audio, or licensed audio documented.
8. **Hand-coded check:** Ryan has reviewed, rewritten where needed, and run every code snippet that appears on screen or in captions. Nothing on screen shows Ryan using AI to write code (see bible §0).
9. **Honest AI disclosure:** the account bio or a pinned post says the cartoons use AI-assisted tools (voices, animation pipeline). Never claim the videos are made without AI.

## Publishing (Buffer)
- Channels: Instagram ryan.singh.co, Threads ryan.singh.co, LinkedIn Ryan Singh.
- Times in IST (see the research report §4). 7 episodes × 3 channels = 21 posts a week, plus weekend Threads rituals. The free plan holds only 10 scheduled posts at a time, so we'd need rolling batches every 2–3 days or a paid plan.
- Reels need the MP4 at a public URL that Buffer can fetch. **Hosting is decided:** `media/` in this public repo, linked through jsDelivr pinned to the commit (see `media/README.md`). Tested 2026-12-06: it returns HTTP 200 with `content-type: video/mp4`.
