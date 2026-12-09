# RYAN BREAKS PROD — show bible (v0.2, proposal)

**Series title (working, swappable):** *Ryan Breaks Prod*. Every episode Ryan breaks something, and we all learn how it actually works.
**World:** *Byte Lane*, a London-flavoured street that lives inside the computer. Every part of tech is a place on the lane and every system is a character.
**Account:** @ryan.singh.co (Instagram, Threads) · Ryan Singh (LinkedIn)
**Logline:** Ryan, a London developer, survives one 30-second disaster at a time, with help (and a lot of sarcasm) from the server, the database and the robot who actually run the internet.

Why a street: every topic gets a *place* (interviews in Room 200, security at The Firewall), so the audience learns the map and recognises the show before it reads the account name.

**Why no famous or trending characters:** existing characters are copyrighted. Using them would break our "never copy" rule, and Instagram cuts recommendations for unoriginal content. So the cast is original but **trend-aware**: episodes riff on real current moments, slang and meme formats (POV, "tell me without telling me"), never on someone else's characters.

---

## 0. Brand stance: hand-coded, never vibe-coded

RyanSingh.co builds software the old-fashioned way: **Ryan writes and understands every line**. The show reflects that, and it must also stay true.

**On screen**
- Ryan never pastes AI-generated code and never asks an AI to "build it". When code appears, he types it, reads the docs and runs the tests.
- AI is still a content pillar, but we cover it as **understanding and scrutiny**: how it works, where it fails, how to check it. We don't use it as a shortcut.
- The vibe-coders in the show are **Uncle Ray and Botley**, and it always ends with Ryan fixing the code properly by hand. We laugh at the shortcut, never at the viewer.
- Recurring line (optional end tag or bio): **"Hand-coded. Never vibe-coded."**

**Keeping the claim honest**
- "Hand-coded" describes **the software Ryan builds**: client and product code. It's a claim only Ryan can make, so it must stay true of his work.
- The **videos themselves** are made with an AI-assisted pipeline: an AI assistant drafts the scripts and the animation code, and ElevenLabs generates the voices. We never claim the episodes are made without AI. That would be a misleading claim and against Instagram's AI-labelling guidance. Disclose this in the bio or a pinned post, e.g. "Cartoons produced with AI-assisted tools. Code written by hand."
- **Code shown on screen** (the snippets in the scripts) is drafted by an AI assistant. Before an episode ships, Ryan reviews and rewrites each snippet himself and runs it, so "every line on screen was checked by a human developer" is true.

---

## 1. Visual rules (non-negotiable)

| Rule | Spec |
|---|---|
| Line | Black ink `#141018`, variable weight: 11–13 px silhouettes, 6–8 px interior, 4–5 px detail (at 1080×1920). Line **boils** on twos: displacement re-seeded every 2 frames, 6 seed loop, scale 4–6. Never perfectly straight; never vector-clean. |
| Shapes | Angular, geometric, readable silhouette. Heads are hexagons, trapezoids, rectangles, never circles. No blobs, no puffy limbs, no rounded-rect mascots. |
| Colour | Flat cel fills. **One** shadow tone per material (no gradients, ever). Backgrounds are painted with a dry-brush displacement, one value darker/cooler than characters. |
| Eyes & brows | Big, expressive, carry 70% of the acting. Brows are filled black polygons that change shape per expression. |
| Texture | Paper grain overlay at 9% on every frame. |
| Timing | 24 fps, characters animated on twos (12 drawings/s), fast actions on ones. Anticipation → action → overshoot → settle on every major move. Smears on whip actions. Holds of 6–12 frames on punchlines. |
| Camera | Painted backgrounds as layers; trucks, pans, snap-zooms, dutch angles on panic, low angles for authority. Cuts on action. |
| Type | Burned-in captions: Inter Display Black, white/yellow fill, 22 px black stroke, max 4 words a line, centre safe zone (y 260–1500). In-world signs hand-lettered. |
| Banned | Rounded corporate mascots, SaaS illustration, gradients, 3D, anime/chibi, stock icons, floating vector shapes, any existing show's characters. |

Palette (brand):
`#141018` ink · `#FF7A2F` Ryan orange · `#FFD23F` caption yellow · `#7BF2C4` terminal mint · `#FF5A5F` alarm red · `#3A2F6B` Byte Lane night violet · `#F3E9D2` paper.

---

## 2. Cast

> **Rule (Ryan, 9 Dec): no Indian accents, Indian words or Indian cultural references anywhere in the show:** no "beta", "ji", "nani", "chai", 🙏, Hindi, IST, rupees, festivals or cricket references. Every voice is British or American. The audience is UK/US.

Voice IDs are ElevenLabs library voices. This is the **shortlist to audition before production**. You can play every preview on ElevenLabs for free; generating our own lines costs credits. All dialogue uses the most expressive model with emotion/audio tags (`[sighs]`, `[panicked]`, `[whispers]`, `[laughs]`) and one emotion note per line. A line that sounds flat or robotic is rewritten and regenerated, never shipped.

### RYAN — the developer (lead)
- **Role:** our viewer, and the face of RyanSingh.co. A Londoner, junior-to-mid dev, competent but always one deploy away from disaster. Learns something every episode.
- **Voice & attitude:** quick, warm, very London. Light slang, used sparingly so it lands ("bruv", "innit", "allow it", "nah, that's long"). His voice cracks upward when he panics. Home touches: a tea mug on the desk, calls from Mum at the worst moment.
- **Likeness:** drawn from Ryan Singh's own photo. Model sheet: `characters/ryan/ryan-model-sheet.png`; rig: `characters/ryan/ryan.js`.
- **Silhouette:** long angular face with a defined jaw and narrow chin; **short, textured hair swept up and back, clean silhouette, no stray strands**; short faded sides; **rimless rectangular glasses with a thin gunmetal top bar**; thick dark brows; light stubble on the jaw and upper lip; a relaxed half-smile by default.
- **Costume:** **olive utility shirt-jacket** (two flap chest pockets with buttons, worn open with the zip edges showing) over a **black tee**, with a **thin silver chain and small pendant**.
- **Palette:** skin `#C98B62` / shadow `#A86C48`; hair `#1B1720` / highlight `#3A3346`; jacket `#6E6B45` / `#565436`; tee `#1C1A22`; chain `#C9CDD8`; glasses bar `#3B3B44`. Brand orange `#FF7A2F` moves to captions, props and his trainers.
- **Expressions (standard set):** panic (tiny pupils, brows up and in), smug (half lids, one brow), realisation (huge eyes, mouth in an O), deadpan, grimace (teeth bar). Style-test fix: panic must read as fear, not anger (brows *up*, not down).
- **Movement:** jittery, over-anticipates, big takes (whole body squashes on surprise).
- **Voice (locked 2026-12-06):** *Adam – British Asian professional*, young, en-british, `RvkTdIwoi5JhIEEpMJ9q`. Chosen by Ryan. Lines are acted with emotion tags because the library sample is a calm documentary read; any line that comes out flat is rewritten and regenerated.
- **Catchphrase:** "Nah. Nah nah nah."

### BEN — the server (named after Big Ben)
- **Role:** runs production in The Basement. A tall, leaning server tower with a clock-face status dial. Has seen everything. Dry one-liners; secretly loves Ryan.
- **Silhouette:** leaning steel tower, black face-plate screen with mint pixel eyes behind heavy lids, a round status dial on top like a clock face, drive-bay "teeth", stick limbs.
- **Palette:** steel `#C9CDD8` / `#8D93A6`, screen `#1B1D2B`, eyes `#7BF2C4`, status LEDs red/mint.
- **Movement:** slow and heavy; LEDs blink as he speaks; the dial chimes when he's annoyed.
- **Voice:** *Cat – Droll and Dry* `54Cze5LrTSyLgbO6Fhlc`.
- **Catchphrase:** "Logged."

### NAN — the database
- **Role:** Ryan's grandmother-figure filing cabinet. Remembers *everything*, forgets nothing, judges everyone. Explains structure, indexes and transactions. Panics only when someone writes without a transaction.
- **Silhouette:** tall walnut filing cabinet, drawers as a striped torso, round glasses on a rectangle face, a knitted cardigan-style shawl, long thin arms holding index cards.
- **Palette:** walnut `#8B5A3C` / `#6B4029`, brass handles `#E0B24A`, shawl `#C2185B`.
- **Movement:** slow; drawers slide open when she thinks; snaps a drawer shut as a punchline.
- **Voice (recast 9 Dec):** *Beatrice – Mature Female Storyteller*, British, `kkPJzQOWz2Oz9cUaEaQd`.
- **Catchphrase:** "Love, I remember *everything*."

### DASH — the courier
- **Role:** a fast-talking London bike courier who carries requests and responses along The Wire. Explains HTTP, APIs, DNS and CDNs.
- **Silhouette:** tiny triangle body, giant curly-brace `{ }` helmet, envelope satchel, speed lines always.
- **Palette:** helmet `#3D7BFF`, satchel `#FFD23F`.
- **Movement:** smears, never fully stops, vibrates while waiting (a timeout means he falls asleep).
- **Voice:** *Harry – London, 20s* (cockney label) `kOVqQImaJYcrUxZmjqgl`.

### BAZ — the bouncer at The Firewall
- **Role:** guards The Firewall like a nightclub door. "Not on the list, not coming in." Suspicious of everyone, including Ryan. Cybersecurity episodes.
- **Silhouette:** block torso, square jaw, black bomber jacket, earpiece, a clipboard "allow list", a torch that doubles as a magnifier.
- **Palette:** bomber `#24305E`, badge `#E0B24A`.
- **Voice:** *Vinnie – Original London bloke* `TjO2L33VfWYPVuCxsbC4`.
- **Catchphrase:** "Not on the list."

### GLITCH — the (fictional) attacker
- **Role:** a small gremlin in an oversized hoodie. Only ever attacks fictional systems on Byte Lane (Ray's Bakes, Byte Lane Bank). Always loses to the correct defence by the end.
- **Silhouette:** jagged hoodie outline, two glowing slit eyes, no visible face.
- **Palette:** hoodie `#2B2B2B`, eyes `#B6FF3B`.
- **Voice:** *Callum – Husky Trickster* `N2lVS1w4EtoT3dr4eOWO`.
- **Rule:** never shows a working exploit against anything real; every Glitch episode ends on prevention.

### BOTLEY — the AI robot
- **Role:** an eager, brilliant, overconfident AI assistant. Speaks in whatever slang is trending this week, often slightly wrong. Sometimes hallucinates with total confidence. AI episodes.
- **Silhouette:** CRT-monitor head on a thin swivel neck, antenna, accordion arms, one wheel.
- **Palette:** cream `#EDE3C8`, screen glow `#7BF2C4`.
- **Voice:** *Dr. Von Fusion* `yjJ45q8TVCrtMhEKurxY` (quirky and warm, deliberately NOT robotic).

### UNCLE RAY — the business owner
- **Role:** the loud, lovable owner of *Ray's Bakes*, a fictional bakery chain going digital. Has an opinion on everything, a WhatsApp forward for every situation, and a nephew (Ryan) to fix his website for free. Business, marketing, lead-gen and UX episodes.
- **Silhouette:** huge inverted-triangle torso, tiny head, gold tie over a sweater vest, tiny legs, phone always in hand.
- **Palette:** suit `#5B2A86`, tie `#E0B24A`.
- **Voice (recast 9 Dec):** *Simon – UK, London* (middle-aged London businessman) `ZPscCHzkUPfwf2Lb8iTN`.
- **Catchphrase:** "Just make it pop, son."

### ZARA — the designer
- **Role:** a UI/UX designer who feels spacing errors physically, like a stubbed toe. Before/after episodes. Zero patience for Uncle Ray.
- **Silhouette:** very long thin body, a beret shaped like a mouse cursor, rectangular glasses, a scarf that's a colour-swatch strip.
- **Palette:** black turtleneck `#1F1B2E`, multicolour swatch scarf.
- **Voice (recast 9 Dec):** *Ruby B – London, Playful, Warm* `jUPSOpRcPt8GMPsWx5fy`.

### MS. GRILL — the technical interviewer
- **Role:** strict, fair, unreadable. Runs Room 200 and hosts Interview Academy.
- **Silhouette:** tall rectangle head, cat-eye glasses that glint, tight bun, clipboard always.
- **Palette:** blazer `#1E4D4A`, glasses `#141018`.
- **Voice:** *Jessica Anne Bogart – Character and Animation* `flHkNRp1BlvT73UL6gyz`.
- **Catchphrase:** "Interesting. Wrong, but interesting."

---

## 3. Locations (recurring sets)

| Location | Used for | Look |
|---|---|---|
| **Floor 404** — Ryan's office | Dev, tools, humour | Cramped desk, three monitors, sticky notes, a dying plant named Prod. |
| **The Basement** — server room | DevOps, deploys | Violet night, rack lights, cables like vines (style test). |
| **Room 200** — interview room | Monday Interview Academy | Stark table, single hanging lamp, whiteboard, clock that ticks loudly. |
| **Kern & Co** — design studio | Design | Grid on the walls, giant swatches, a ruler-shaped door. |
| **The Firewall** — security control room | Wednesday security | Wall of monitors, literal brick wall gate, Baz's desk. |
| **Ray's Bakes** — fictional business | Business, marketing, UX | Bakery storefront + its awful website on a giant screen. |
| **The Wire** — the internet | Sunday "Dash Explains" | Neon cable highways, DNS phone-book tower, CDN warehouses. |

## 4. Recurring conventions (the brand's grammar)
- **Cold open on disaster.** Frame 1 is always mid-action, never an establishing shot or logo.
- **The "Logged." sting** — Ben's dry tag line closes Friday episodes.
- **Room 200 buzzer** — wrong answers get the red buzzer + Ms. Grill's glasses glint.
- **The takeaway card** — at ~22 s the payoff appears as a hand-lettered sticky note (the save-worthy frame).
- **Loop endings** where possible: the last frame visually rhymes with the first.
- **Series stamps** in the top-left corner after 3 s (never in the hook): `INTERVIEW ACADEMY`, `DESIGN SCHOOL`, `FIREWALL FILES`, `AI & GROWTH`, `FRIDAY DEPLOY`, `WEEKEND BANTS` (Sat), `DASH EXPLAINS` (Sun).
