# Skills map — RyanSingh.co studio

Status as of 2026-12-06. "Read" means the SKILL.md (and listed references) were read in full this session.
"Executed" means its workflow or scripts were actually run, not just consulted.

| Skill | Pack | Purpose here | Workflow step | Read | Executed | Limits / missing dependencies |
|---|---|---|---|---|---|---|
| hook-anatomy | scrollmark | Hook patterns + 3-question strength test | Hook research, hook ranking | Yes (+ IG, LinkedIn refs) | Yes — applied to every proposed hook | No Threads reference exists in any pack |
| platform-fluency | scrollmark | IG / LinkedIn signals, native vs cross-post | Platform plans | Yes (+ IG, LinkedIn refs) | Yes — used for distribution plan | Refs dated 2026-03-17; no Threads file |
| trend-radar | scrollmark | Trend lifecycle stage + template extraction | Topic scoring (Trending/Emerging labels) | Yes | Yes — lifecycle labels on topics | — |
| content-autopsy | scrollmark | Post-mortems, metric layers | Weekly report, Database B | Yes | Not yet — no published posts | Needs our own analytics |
| repurpose-engine | scrollmark | One idea → native executions | IG Reel → Threads / LinkedIn | Yes | Yes — distribution drafts | — |
| read-the-room | scrollmark | Comment/reply tone | Community management | Skimmed | Not yet | Needs live comments |
| voice-matching | scrollmark | Consistent brand voice | Captions | Skimmed | Partly — brand voice defined in bible | No creator recordings (brand is cartoon-voiced) |
| video-formats | scrollmark | Scene grammars (Explainer, Boil) | Storyboards | Yes (+ boil, explainer) | Yes — Explainer grammar adapted to character comedy | `gen_boil` needs pip engine; we use our own boil method |
| brand-kit | scrollmark | Lock captions/cards/palette in files | Style bible | Yes | Yes — bible written to files | `video-studio styles` engine not installed; values hand-written |
| video-production | scrollmark | Pipeline order + QC gates | Production stage | Yes | Partly — QC rules adopted | Engine (`build_props`, `render`) not installed; Remotion licence not needed for our path |
| agent-interview | scrollmark | Decision questions | Approval questions | Skimmed | Yes — approval questions | — |
| audio-acquisition | scrollmark | Voice, music, SFX, loudness | Stage 2 audio | Size-checked | Not yet | ElevenLabs MCP is connected (voices/SFX) |
| studio-script | Melvynx | Hook formulas (22), script rules, hook score, gates, humanize | Scripts + hooks | Yes (+ hooks, script-rules, viral-research) | Yes — hook score 0-10 + quality gates run on all scripts | `voice.md`/`swipe.md` didn't exist → created as `bible/voice.md`; viral mode needs yt-dlp (YT only) or Treg for IG |
| insta-audit | Melvynx | Our IG analytics | Database B | Size-checked | Not yet | Needs Treg account (paid for others' data; free for own) |
| outliers | Melvynx | Competitor outlier reels (3x median) | Hook research | Size-checked | **No** — blocked | Needs Treg; without it IG view counts are not readable by script |
| publish | Melvynx | Publish via Treg | Distribution | Size-checked | No | We publish via **Buffer MCP** instead |
| social-ad | Neel Shah | Frame-pure HTML film, 1080x1920, captions, score, verify.py, MP4 export | Stage 2 render engine | Read first ~120 lines + grep | Partly — its frame-pure HTML method used in style test | No character animation; we add our own rig/boil layer |
| explainer-video | Neel Shah | Same engine, explainer pacing | Stage 2 | Size-checked | No | Same |
| short-editing / youtube-editing / clips / broll / steal | Melvynx | Talking-head editing | — | No | — | Not relevant: no camera footage in this brand |
| editor-* (10) | scrollmark | Scrollmark editor | — | No | — | Need Scrollmark editor; not used |

## Tools outside the skills
- **Nimble Web Search Agent** — multi-source research runs (2 runs this batch).
- **WebSearch** — spot verification of algorithm/posting-time claims.
- **Buffer MCP** — scheduling. Org "My organization": Instagram (ryan.singh.co, business), LinkedIn (Ryan Singh), Threads (ryan.singh.co). Plan limit: **10 scheduled posts at a time, 3 channels.**
- **Chromium + Playwright + ffmpeg + ImageMagick + Node 22** — available. Blender, Inkscape, potrace, yt-dlp, GPU: not available.
- **ElevenLabs MCP** — voices, SFX, music (spends user credits — quote first).
