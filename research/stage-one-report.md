# Stage One research report: RyanSingh.co animated studio
Prepared 2026-12-06 · Platforms in scope: **Instagram (primary), Threads, LinkedIn**.

**Evidence rules used.** Every metric below was read from a platform page or a published study by the Nimble Web Search Agent (2 runs, 62 + 121 sources). I did not re-verify each number independently, so treat them as *reported*. Where a field wasn't visible (Reel duration, first frame, exact LinkedIn dates, Threads views), it is marked **Unknown**. **Observation** and **interpretation** are labelled separately. Reddit, Hacker News and GitHub were used only to find topics, never as performance evidence.

---

## 1. What the market looks like (observations)

| # | Observation | Source |
|---|---|---|
| O1 | Explainer accounts that use a **named, numbered series** reach far beyond their follower count. @tech.explain1 "Retro Engineering Ep 1/2": 734K and 844K plays, against 734K followers. | IG profile snapshot |
| O2 | **Question hooks about everyday objects** are the default for top tech explainers: "Can you put an AI model on a PS4?" 329K; "Can you hack an HDMI cable?" 502K. | @tech.explain1 |
| O3 | **Comment-to-DM gates** ("Comment 'X' and I'll DM you…") are used in nearly every niche and pump comments: @symonebeez got 11,028 comments on 200K plays. But they don't create reach by themselves: @devops__community got 6,188 plays on 106K followers. | IG snapshots |
| O4 | **Send-to-a-friend** hooks are appearing in the India tech niche: @geeksecurity_ "Share with your streak paglu friend" got 81.8K plays and 4,915 likes on 22.9K followers. | IG snapshot |
| O5 | **Niche in-jokes** outperform account size: @helpmeexitvi "pretty niche content please relate" (Kubernetes) got 110K plays on 37.6K followers. | IG snapshot |
| O6 | **Quick, concrete tool tips** reach well past their audience: @ikramrana.ai VS Code port forwarding got 163K plays on 35K followers. | IG snapshot |
| O7 | **Character-driven cartoon tech accounts:** none were found in either research run on Instagram, Threads or LinkedIn. The closest are animated or motion-graphics explainers (@futurewithfawzi 126K, @tech_wizzdom 532K, @coder.journey "teach programming using illustration" 34K) and stickman DevOps explainers. | Both runs |
| O8 | Threads tech accounts that work are **conversational**: @thepracticaldev posts near-daily "Tech Threads, what's…?" questions plus a weekly "What was your win?" ritual. @nixcraft's satirical take (115 likes) beat its straight news post (76 likes). | Threads profiles |
| O9 | LinkedIn high-engagement developer posts in the sample are **text with a diagram**. Alex Xu's "Most people are still mixing them up" (MCP/RAG/agents) got 8,703 likes. No native-video examples surfaced. LinkedIn shows no view counts. | MagicPost study, LinkedIn topic page |
| O10 | Late-2026 developer conversation is dominated by **AI agents and coding assistants** (GitHub trending, Hacker News: AI 49/163 front-page stories in Nov 2026). Career and layoff anxiety is the rising theme. | Topic discovery only |

**Interpretation.** The market has plenty of talking heads, list Reels and comment-gate funnels, but no recurring cartoon cast. Our defensible gap is **characters and places people recognise before they read the account name**, built on the same mechanics that are already proven: named series, question/challenge hooks, niche in-jokes, send prompts. We should *not* copy the comment-gate pattern. It inflates comments, Mosseri says comments aren't a top signal, and it reads as a funnel, which conflicts with "not an agency advert".

---

## 2. Hook analysis by category

| Category | What we observed working (hook line, plays) | Pattern | Our adaptation |
|---|---|---|---|
| Coding tips | "How cool is this? Let me know if you used to make border gradients the old way" (35.8K, @aniakubow) | Result first + nostalgia question | Show the broken result at frame 1, fix it on screen |
| Interview prep | "10 DSA + System Design Questions You MUST Prepare…" (281 comments, @jaiaroracodes); "Can you explain all 8 of these terms without googling?" (@techwithprateek) | Counted list / self-test challenge | **Challenge** hook: "True or false. Three seconds." (EP01) |
| UI/UX | "Stop adding pagination dots to your carousels" (288K, @zanderwhitehurst) | Stop-doing contrarian | Client quote + before/after (EP02) |
| Cybersecurity | "Your car is collecting an alarming amount of information about you" (194K); "Protect your personal photos part 2" (299K, @cybersecuritygirl) | Second-person warning / series part | Warning with a concrete, true stake; ends on prevention (EP03) |
| AI | "If you can understand a parrot, you can understand AI" (@nextbysophie); "The AI engineering roadmap I'd give you…" (140K, @jam.with.ai) | Analogy / authority roadmap | Absurd visual error + analogy (EP04) |
| Internet / how it works | "Why did we need 3 color cables? Welcome to Retro Engineering, Ep 2" (844K) | Question + named series | The Wire episodes, numbered |
| System design | "If I had to learn system design from scratch, here's where I'd start" (99K, @arjay_the_dev) | If-I-had-to | Nani "if you only learn one index…" |
| Business / SaaS | "Claude is eating the world!" (282K, @ishansharma7390) | Bold news statement | Uncle Raj reacts to the real trend, then gets corrected |
| Careers | "Your best work is under NDA, so your portfolio leads with the side project…" (11.6K, @ux.aneta) | Specific pain | Ryan career dilemmas |
| DevOps | "Most DevOps engineers rely entirely on managed services like EKS. But what happens…" (8.9K) | Contrarian what-if | "Friday Deploy" disasters |
| Dev humour | "This is pretty niche content please relate" (110K); "A frase mais cara da TI" (59K) | Niche in-joke / curiosity | "It worked on my machine" (EP05) |
| Dev tools | "Share a local dev server from VS Code as a live public link in seconds" (163K) | Concrete quick win | One-trick episodes |

**Pattern library (what we'll rotate; never the same formula twice in a row):**
1. **Challenge:** "True or false. Three seconds." / "Spot the mistake."
2. **Relatable quote:** a line the viewer has literally heard ("Make ALL the buttons pop", "It worked on my machine").
3. **Warning with a concrete stake:** a specific scene + a true consequence. No vague fear.
4. **Unexpected visual:** an error or disaster readable with the sound off at frame 1.
5. **Question about an everyday thing:** "Why does…?" / "What happens when…?"
6. **Analogy:** "If you understand a librarian, you understand indexes."
7. **Myth vs reality:** "Myth: AI looks things up. Reality: it predicts."
8. **Niche in-joke:** rewards insiders, gets sent to teammates.
9. **Named series stamp:** gives viewers a reason to follow (added after 3 s, never in the hook).

Muted-viewing rule (CreatorsJet 2026 taxonomy): every hook has three layers that work without sound (opening frame, ≤6-word on-screen text, first spoken line). Overused openers to avoid: "Watch till the end", "Stop scrolling", "Did you know?" (Insense).

Full creator list with links and metrics: `research/industry-intelligence.csv` (46 entries).

---

## 3. Platform playbooks

### Instagram (primary growth)
- **Signals (Mosseri, 2025–26):** watch time, likes per reach, sends per reach. Sends matter more for reaching non-followers. Comments are "not the most important part of value by a long shot" (Oct 2026). Originality is rewarded: 75% of US recommendations come from original posts. Watermarked re-uploads get less distribution. **Skip rate** (views skipped in the first 3 s) is now in Insights.
- **What we do:** 30 s Reels with no watermark. Frame 1 is mid-disaster. A takeaway sticky note at ~22 s is the save frame. Loop endings. A send CTA on episodes that suit it. 3–5 hashtags, for search only.
- **Trial Reels:** testing several is fine, but Mosseri warns against re-posting the *same* Reel as a trial repeatedly. We'll test hook variants (different first 3 s), at most 1–2 per week. Compare skip rate, then watch time, then sends.

### Threads (community)
- **Data:** the Tech/AI/Dev niche has the highest median ER of the listed niches at 5.24% (SociaVault, 18K accounts). Question posts +62% vs baseline, hot takes +55%, link posts −37%, promotional −54%. Replia (12K posts) puts open-ended questions at an 8.4% median, says replies in the first 30–90 min are the strongest signal, the ideal length is 100–250 characters, and engagement bait gets 62% less reach. Studies disagree on the denominator, so we'll treat all of this as direction only.
- **What we do:** a native question or hot take every weekday tied to the episode, with the video in a self-reply. Reply to everyone fast. A weekend ritual if daily posting is approved.
- **Gap:** no India-specific Threads timing study exists.

### LinkedIn (professional authority)
- **Data:** document carousels rank #1 for engagement in every study reviewed (Socialinsider 7.0% ER). Native video ranks #2, with 30–90 s and captions best (most people watch muted). Studies disagree on video's trend (+36% vs −36% YoY). External links in the body cut reach 40–70%. Hashtags have no measurable benefit. Engagement bait and pods were penalised by the March 2026 "Authenticity Update". The first 60 minutes decide whether a post spreads.
- **What we do:** native 30 s video plus a 900–1,200-character text post with a professional angle (what this means for engineers or founders). From week 3, a **weekly carousel experiment** (6 frames from the episode as a PDF document).

---

## 4. Posting times (IST) with sources

| Platform | Proposed slot | Evidence |
|---|---|---|
| Instagram Reel | **Mon–Fri 7:00 PM IST**, shifted to **6:00 PM** on IPL match days and moved ±1–2 h around festivals | FluxNote India: Reels 12–1 PM and 7–9 PM IST weekdays; Klipor India: educational 8:30 PM, Mon–Wed peak, Sunday worst for tech; Buffer 9.6M posts: Wed best day, evenings strongest |
| LinkedIn | **Mon–Fri 8:15 AM IST** | MagicPost India (220,220 posts, IST): best hour 8 AM; Mon 9 AM and Wed 8 AM top slots |
| Threads | **Mon–Fri 12:30 PM IST** (episode question); weekend 10:00 AM | SociaVault/Replia: 8–10 AM and 6–8 PM local, midday for tips/questions. No IST study found |
| Weekend Reels | **Sat 2:30 PM, Sun 12:30 PM IST** | Klipor India: cartoon/comedy peaks Sat–Sun 2–3 PM, Saturday is best for cartoon/comedy, Sunday is the weakest day for tech. That's why Saturday carries humour and Sunday a story-led explainer |
| Weekend LinkedIn | **Sat/Sun 12:00 PM IST** | MagicPost India: best weekend slot is Sunday noon (score 79/100). LinkedIn weekends are weaker, so we treat them as an experiment |

These are starting points. Mosseri says scheduling doesn't hurt reach, and guides warn generic "best times" go stale. From week 3 we replace them with our own Insights active hours.

---

## 5. Week 01 experiments

| Ep | Variable tested | Metric to read |
|---|---|---|
| EP01 | Challenge hook + "answer before the buzzer" | Comments per reach, rewatch rate |
| EP02 | Trial Reel A/B: client-quote hook vs "Spot the mistake" | Skip rate, then watch time |
| EP03 | Explicit **send** CTA | Sends per reach vs week average |
| EP04 | Unexpected-visual hook (error at frame 1) | Skip rate |
| EP05 | No CTA, loop ending | Average watch time > 100% (replays) |
| EP06 | Weekend humour slot (Sat 2:30 PM) | Reach and sends vs the weekday average |
| EP07 | Sunday story-led explainer | Saves per reach; whether Sunday is worth a full episode |

Weekly report: one file per platform (`our-performance-*.csv`), never combined.

---

## 6. Limitations (stated plainly)
1. **No Instagram analytics access by script.** Treg isn't connected, so the outliers and insta-audit skills couldn't run. Competitor numbers come from page snapshots taken by the research agent.
2. Reel **durations and first frames were not visible** for most posts. The hook analysis is based on caption/hook text, not frame analysis.
3. **Topic scores are editorial judgement.** Nothing measured our own audience's demand yet.
4. **Threads and LinkedIn studies are vendor-published** and partly contradict each other. They're cited as direction, not fact.
5. Several large accounts were found only through ranking aggregators (Feedspot), without post data. They're excluded from the pattern analysis.
