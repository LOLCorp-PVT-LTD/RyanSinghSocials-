# Week 01 — seven proposed episodes (Stage One draft v0.2, awaiting approval)

*v0.2: lead renamed Ryan (Londoner), cast renamed, Saturday and Sunday episodes added.*

Pace: dialogue timed at ~150 wpm plus action beats. Every script is 30.0 s on the frame clock; spoken words ≤ 70 so acting and holds have room.
Hook score = studio-script rubric (Specific / Tension / Viewer / Fast / True, 0–2 each). Keep ≥ 7.
Gates run on every script: Generic · Structureless · Interchangeable · Viral (studio-script `script-rules.md`). All five pass after the edits noted.

---

## EP01 · MON · INTERVIEW ACADEMY — "0.1 + 0.2"
**Category:** Technical interview prep (JavaScript / floating point) · **Label:** Evergreen · **Experiment:** hook type = *challenge*; CTA = comment your answer.

### Five hooks
| # | Approach | Hook (on-screen ≤ 6 words / spoken) | Score | Note |
|---|---|---|---|---|
| A | Curiosity gap | "Your computer can't add 0.1 and 0.2." | 7 | Strong but widely known phrasing |
| B | Relatable | Ryan, sweating: "Easy. True." *BZZZT* | 6 | Needs context to land |
| **C** | **Challenge** | Ms. Grill slams a card: **"True or false. Three seconds."** card: `0.1 + 0.2 === 0.3` | **9** | Viewer plays along → rewatch + comments |
| D | Unexpected visual | A calculator prints a receipt: `0.30000000000000004` | 7 | Great visual, weaker loop |
| E | Consequence | "This one line breaks shopping-cart totals." | 6 | Risks vague claim |

**Chosen: C.** Challenge hooks open a loop the viewer must close themselves (hook-anatomy: "does it open a loop?" yes; "is the payoff implied?" yes). The card is readable muted. Specific 2 · Tension 2 · Viewer 2 · Fast 2 · True 1→2 after body pays it off.

### Script
| Time | Picture | Sound / dialogue |
|---|---|---|
| 0.0–3.0 | **Frame 1:** extreme low angle, Ms. Grill's hand SLAMS a card onto the table: `0.1 + 0.2 === 0.3`. Lamp swings. Countdown 3·2·1 on the wall clock. | GRILL *(cold, precise)*: "True or false. Three seconds." Clock ticks ×3. |
| 3.0–8.0 | Ryan leans back, smug half-lids, finger-guns. Cut: red buzzer slams. Grill's glasses glint. Ryan's hair spikes droop one by one. | RYAN *(smug)*: "True, obviously. Easy one." BZZZT. GRILL: "False." |
| 8.0–20.0 | Grill flips the whiteboard. `0.1` turns into binary that never ends `0.000110011001100…` and runs off the board, out the door. Split panel: `1/3 = 0.3333…` in decimal. Then a receipt machine prints `0.30000000000000004`, the receipt unrolling over Ryan's head. | GRILL: "Computers store numbers in binary. And 0.1 in binary never ends, like one-third in decimal. So JavaScript keeps the closest value it can." RYAN *(muffled under receipt)*: "…oh no." |
| 20.0–26.0 | Sticky note slaps onto the whiteboard (save frame): `Math.abs(a - b) < Number.EPSILON` / `Money? Use integers (pence / cents).` | RYAN: "So how do I compare them?" GRILL: "Check the difference is tiny. And for money, count whole pence. " |
| 26.0–30.0 | Grill writes on clipboard. Ryan, deadpan, counts on his fingers. Card on table flips back to frame 1 (loop). | GRILL: "We were testing if you know how numbers really work." RYAN *[whispers]*: "Nah. Calculating my salary in pence now, innit." GRILL: "Interesting. Next." |

**Interview checklist:** question ✓ · what's tested (IEEE-754 floating point, comparisons) ✓ · correct answer (false; 0.30000000000000004) ✓ · visual demo ✓ · extra insight: `Number.EPSILON` only suits values near 1 — for bigger numbers scale the tolerance; same behaviour in Python, Java (double) ✓ (in caption + pinned comment).
**Accuracy check:** `0.1 + 0.2` → `0.30000000000000004`; `Math.abs(0.1+0.2-0.3)` ≈ 5.55e-17 < `Number.EPSILON` (2.22e-16) → true. ✓

---

## EP02 · TUE · DESIGN SCHOOL — "Make them ALL pop"
**Category:** UI/UX (visual hierarchy, choice overload) × business · **Label:** Evergreen · **Experiment:** hook type = *relatable client quote*; Trial Reel A/B with hook C.

### Five hooks
| # | Approach | Hook | Score |
|---|---|---|---|
| A | Curiosity | "Three buttons. Zero clicks." | 7 |
| **B** | **Relatable** | Uncle Ray bangs the desk: **"Make ALL the buttons pop!"** — homepage with 3 identical screaming red buttons | **9** |
| C | Challenge | "Spot the mistake. Three seconds." | 8 (→ Trial Reel variant) |
| D | Unexpected visual | Tiny cursor-customers freeze in front of the page, then walk out | 7 |
| E | Consequence | "Every 'important' button you add steals clicks from the one that matters." | 6 |

**Chosen: B**, because the line is something designers and agency owners have literally heard (self-recognition trigger → sends to colleagues). C runs as an Instagram **Trial Reel** to non-followers to compare.

### Script
| Time | Picture | Sound / dialogue |
|---|---|---|
| 0–3 | Uncle Ray fills the frame, fist slamming the desk; behind him a giant screen: Ray's Bakes homepage with three identical red buttons: ORDER NOW / OUR STORY / FRANCHISE. | UNCLE RAY *(booming)*: "Make ALL the buttons POP!" |
| 3–8 | Zara winces like the page physically hurts, cursor-beret drooping. Tiny cursor-people walk up to the page… and freeze, heads swivelling between buttons. | ZARA *(pained)*: "Uncle Ray. When everything shouts…" |
| 8–20 | Zara grabs the buttons like physical objects. ORDER NOW stays filled and big; OUR STORY becomes an outline; FRANCHISE shrinks to a text link. Before/after split with a wipe. The cursor-people now march straight to ORDER NOW. | ZARA: "…nobody hears anything. Equal choices make people stop and think. Give the page one hero. Make the rest quieter." |
| 20–26 | Sticky note (save frame): `1 screen = 1 primary action. Filled → outline → text link.` | UNCLE RAY *(suspicious)*: "Quieter… sells more?" ZARA: "Clearer sells more." |
| 26–30 | Uncle Ray tries to make Zara's scarf "pop"; Zara slaps his hand away. | ZARA: "Touch nothing." |

**Accuracy note:** no invented conversion numbers. Principle = visual hierarchy + choice overload (more equally weighted options → slower decisions, Hick's law). Stated as a design principle, not a guaranteed % uplift.

---

## EP03 · WED · FIREWALL FILES — "If a site can email you your password"
**Category:** Cybersecurity (password hashing, salting) · **Label:** Evergreen + always-relevant · **Experiment:** hook type = *warning*; CTA = **send** ("send this to the friend who uses one password everywhere") — tests sends per reach.

### Five hooks
| # | Approach | Hook | Score |
|---|---|---|---|
| **A** | **Warning** | Ryan reads an email: **"Your password is: ryan123"** → Baz's alarm: *"If a website can email you your password — that's a red flag."* | **9** |
| B | Curiosity | "Hackers stole the database. Got nothing." | 8 |
| C | Challenge | "Where does a website keep your password? Wrong. Nowhere." | 7 |
| D | Unexpected visual | Glitch opens the stolen PASSWORDS drawer — it's full of gibberish | 8 |
| E | Problem | "Reusing one password = one breach, every account." | 6 |

**Chosen: A** (warning hooks name a concrete scene + a stake; the email is readable muted). D's visual is reused at 8 s as the re-hook.

### Script
| Time | Picture | Sound / dialogue |
|---|---|---|
| 0–3 | Close-up phone in Ryan's hand: email "Forgot password? Your password is: ryan123". Red light sweeps; Baz's flashlight hits the screen. | BAZ *(gruff)*: "If a site can email you your password… that's a red flag." |
| 3–8 | The Firewall. Night. Glitch slips into the vault of a *different* site (Byte Lane Bank, fictional) and yanks Nan' PASSWORDS drawer. | GLITCH *[giggles]*: "Every password in the city." |
| 8–20 | Drawer opens: rows of gibberish (`$2b$12$…`). Glitch's eyes go wide. Nan explains: a password goes into a one-way blender (the hash) with a pinch of salt that is different for every user; at login the typed password is blended again and compared. Two users with "ryan123" → two totally different hashes. Glitch cranks a "guess machine" — it grinds painfully slowly. | NAN *(calm)*: "We never kept the password. Only a one-way scramble of it, salted differently for everyone. At login, we scramble what you type and compare." GLITCH *(cranking, wheezing)*: "Slow… slowww…" NAN: "Good hashes are slow on purpose." |
| 20–26 | Sticky note (save frame): `Good sites store salted hashes (bcrypt / Argon2). Emailed your real password? Change it. Never reuse it.` | BAZ: "If a site can send your real password back, it's stored readable. Change it. And never reuse it." |
| 26–30 | Glitch slinks off with the useless drawer; Ryan frantically typing new passwords. | RYAN *[panicked]*: "Nah nah nah. I used ryan123 for EVERYTHING." BAZ: "…Logged." *(Ben cameo from the doorway)* |

**Safety:** fictional systems only, no attack procedure shown, ends on prevention. **Accuracy:** emailing the original password implies plaintext or reversible storage; bcrypt/Argon2 are deliberately slow, salted password hashes.

---

## EP04 · THU · AI & GROWTH — "Uncle Ray vibe-coded his checkout"
**Category:** AI (LLM hallucination, why vibe coding breaks) × brand stance: **Ryan codes by hand** · **Label:** Trending (AI coding and "vibe coding" dominate late-2026 developer discussion: see research report) · **Experiment:** hook type = *unexpected visual*.

### Five hooks
| # | Approach | Hook | Score |
|---|---|---|---|
| A | Curiosity | "The AI wasn't lying. It was guessing." | 8 |
| **B** | **Unexpected visual** | Uncle Ray, beaming: **"Botley built my whole checkout!"** A customer taps PAY; the bakery's screen explodes: **`cart.applyDiscountMagic()` is not a function** | **9** |
| C | Challenge | "Real function or AI invention? You decide." | 8 (series idea: *Real or Hallucinated?*) |
| D | Relatable | "POV: your client vibe-coded the app and now it's your problem." | 8 |
| E | Myth vs reality | "Myth: AI looks things up. Reality: it predicts." | 7 |

**Chosen: B.** The red error is instantly readable to every developer, the absurd function name is the joke, and it sets up the brand stance: the vibe-coder is Uncle Ray, and **Ryan is the developer who writes it properly by hand**. D is the Trial Reel variant.

### Script
| Time | Picture | Sound / dialogue |
|---|---|---|
| 0–3 | **Frame 1:** Ray's Bakes, morning rush. Uncle Ray, chest out, beside a till screen. A customer taps PAY; the screen explodes red: `cart.applyDiscountMagic() is not a function`. Croissants fly. | UNCLE RAY *(proud)*: "Botley built my whole checkout!" SFX: crash, alarm. |
| 3–8 | Ryan arrives on his bike, takes one look, slowly turns to Botley (who is wearing a tiny "CEO" badge). | RYAN *(flat)*: "Botley. That function doesn't exist." BOTLEY *[gasps]*: "It sounded like it should!" |
| 8–20 | Inside Botley's screen: a word-slot machine. Each reel picks the likeliest next word: `cart.` `apply` `Discount` `Magic`. A dusty bookshelf labelled DOCS sits unopened in the corner. | RYAN: "It doesn't look things up. It predicts the most likely next words. Likely isn't the same as true. And nobody checked." |
| 20–26 | Ryan pulls the DOCS book off the shelf, sits down and types the fix himself, keystroke by keystroke: `cart.applyCoupon(code)`. A test runner ticks ✓. Sticky note (save frame): `AI writes likely. Developers check true. Read the docs → write it → test it.` | RYAN *(typing)*: "Read the docs. Write it. Test it." BOTLEY *(small voice)*: "…You typed all that?" RYAN: "Every line." |
| 26–30 | Uncle Ray, coupon in hand, turns back to Botley. Botley's reels start spinning again. Ryan lunges. | UNCLE RAY: "Botley, what's my profit this year?" BOTLEY *(proud)*: "Easy! Forty b—" RYAN: "NO." |

**Accuracy:** hallucination explained as next-token prediction that nobody checked against the docs or tests. `cart.applyCoupon` is fictional app code, labelled as such. **Stance:** the episode doesn't sneer at people who use AI; it shows why someone who understands the code has to own it.

---

## EP05 · FRI · FRIDAY DEPLOY — "It works on my machine"
**Category:** Developer humour × DevOps (containers) · **Label:** Evergreen meme + educational payoff · **Experiment:** hook type = *relatable meme quote*; CTA = none (loop ending).

### Five hooks
| # | Approach | Hook | Score |
|---|---|---|---|
| **A** | **Relatable** | Ryan, arms up, panicked: **"IT WORKED ON MY MACHINE."** (style-test frame) | **9** |
| B | Curiosity | "Why 'it works on my machine' stopped being an excuse." | 7 |
| C | Unexpected visual | Ryan stuffing his entire PC into a shipping box | 8 |
| D | Story drop | "Friday. 5:59 pm. Deploy button." | 8 |
| E | Challenge | "Your code works locally and dies in production. Why?" | 6 |

**Chosen: A**: the most-quoted developer line there is (self-recognition at 0 s); C is used as the 8 s re-hook.

### Script
| Time | Picture | Sound / dialogue |
|---|---|---|
| 0–3 | The Basement. Ben's screen flashes red, fans screaming. Ryan bursts in, arms up. Caption: IT WORKED ON MY MACHINE. | RYAN *[panicked]*: "Bruv. It worked on my machine!" |
| 3–8 | Ben, unimpressed, arms crossed, LEDs blink with each word. Wall clock: FRI 5:59 PM. | BEN *(droll)*: "You have Node 22. I have Node 18. And a different everything." |
| 8–20 | Ryan, pupils tiny, sprints off and returns dragging his whole desk, PC and plant into a giant shipping crate. Ben sighs. Dash zips in, opens a slim container instead: inside, a tiny version of Ryan's app, its runtime and its libraries, labelled IMAGE. | RYAN: "Then I'll ship my machine!" BEN: "[sighs] Close. Ship a container. Your app, its runtime, its libraries, packed into one image that runs the same everywhere." |
| 20–26 | Sticky note on the crate (save frame): `Dockerfile: FROM node:22 · COPY . . · RUN npm ci · CMD ["node","app.js"]`. The container slides into Ben; Ben's screen turns mint. | RYAN *(realisation)*: "Same image. Same result." BEN: "Same image." |
| 26–30 | Clock flips to 6:00 PM. Ryan reaches for the deploy button; Ben's arm blocks it. Hold. | BEN: "Still not deploying on a Friday." Beat. "Logged." |

**Accuracy:** containers package app + dependencies + runtime and share the host kernel (we don't claim "a whole computer"). The Dockerfile is a valid minimal Node example.

---

## EP06 · SAT · WEEKEND BANTS — "Just one small change"
**Category:** Developer humour × careers (scope creep, change requests) · **Label:** Evergreen · **Experiment:** weekend slot (weekend slot); hook type = *relatable quote*, but from the client side this time.

### Five hooks
| # | Approach | Hook | Score |
|---|---|---|---|
| A | Relatable | Uncle Ray, on WhatsApp: **"Just ONE small change, son."** Phone buzzes 47 times. | **9** |
| B | Curiosity | "The most expensive sentence in freelancing." | 8 |
| C | Unexpected visual | A tiny "small change" brick added to a tower; the whole website wobbles | 8 |
| D | Story drop | "Saturday. 11 pm. Final version. v7_FINAL_final2." | 7 |
| E | Challenge | "Spot the scope creep. Three seconds." | 6 |

**Chosen: A.** Every freelancer and agency dev has had this message, often from family, (self-recognition, then sent to friends). B is used as the 8 s re-hook text.

### Script
| Time | Picture | Sound / dialogue |
|---|---|---|
| 0–3 | **Frame 1:** Ryan on the sofa, Saturday, controller in hand. His phone vibrates across the table, WhatsApp bubbles stacking: *Uncle Ray: Just ONE small change, son*. | UNCLE RAY *(VO, booming, cheerful)*: "Son! Just ONE small change!" SFX: buzz ×5. |
| 3–8 | Ryan's laptop is open on Floor 404 (weekend lighting). The Ray's Bakes site sits on a giant Jenga-like tower of blocks: HOME, MENU, ORDER. | RYAN *(weary)*: "It's Saturday, Uncle." RAY: "Two minutes only!" |
| 8–20 | Each "small change" is a new block shoved into the tower: *add a chatbot*, *make logo bigger*, *also a French version*, *online payment*, *loyalty points*. The tower creaks and leans. Text card: **"The most expensive sentence in tech."** Ben peeks in, deadpan. Zara appears holding a clipboard labelled SCOPE. | RYAN: "Every 'small change' touches design, code, testing, and something that was working." ZARA: "That's scope creep. Write down what's included, and price anything new as new." |
| 20–26 | Sticky note (save frame): `Scope it: what's in, what's out. New request = new estimate. Change in writing.` | RYAN *(typing, confident)*: "Happy to, Uncle. That's a new piece of work, I'll send a quote." |
| 26–30 | Pause. Phone buzzes once: *Uncle Ray: Ok son. Family discount? 👍*. Ryan face-plants into a cushion. Ben: "Logged." | RYAN *[muffled groan]*: "Nahhh." |

**Accuracy / tone:** standard freelancing practice (written scope, change requests re-estimated). No invented statistics. Uncle Ray is affectionate, never mocked for his accent; the joke is the situation.

---

## EP07 · SUN · DASH EXPLAINS — "What happens when you type a URL"
**Category:** How the internet works / interview staple (DNS → TCP/TLS → HTTP → render) · **Label:** Evergreen · **Experiment:** we test a story-led explainer with a loop ending.

### Five hooks
| # | Approach | Hook | Score |
|---|---|---|---|
| **A** | **Question about an everyday thing** | Ryan types `raysbakes.com`, hits Enter: **"What actually happens in the next second?"** Dash's helmet fills the frame, engine revving. | **9** |
| B | Challenge | "Interview question: explain this in 30 seconds." | 8 |
| C | Unexpected visual | A courier on a bike with an envelope races down a glowing cable | 8 |
| D | Curiosity | "Your browser makes about four trips before you see a single pixel." | 7 (needs care: the count varies; not used) |
| E | Myth vs reality | "Myth: the website is 'on the internet'. Reality: it's on someone's computer." | 6 |

**Chosen: A.** An everyday-object question (the dominant pattern for explainer reach in our research); Dash's ride gives the 12 s middle a single traveling shot. B becomes the caption's first line for interview-prep viewers.

### Script
| Time | Picture | Sound / dialogue |
|---|---|---|
| 0–3 | **Frame 1:** extreme close-up of Ryan's finger slamming Enter on `raysbakes.com`. Smash cut to Dash on the start line, envelope in his teeth. | RYAN: "What actually happens… now?" DASH *(London, hyped)*: "Hold tight." |
| 3–8 | Dash pedals to the **DNS phone-book tower** on The Wire, flicks to "R", and gets an address on a tag: `203.0.113.7` (a documentation-only IP). | DASH: "First, the address. Names are for people. Computers need numbers. That's DNS." |
| 8–20 | He races to the Ray's Bakes server (Ben's cousin), knocks: a handshake (two fists bump), then a padlock clicks onto the envelope (TLS). He hands over `GET /` and receives a box marked HTML; he zooms back, and side-boxes (CSS, JS, images) chase after him. | DASH: "Knock knock: connect. Agree a secret code so nobody can read it: that's the padlock, HTTPS. Then ask: 'Homepage, please.' Get HTML back… and go back for the CSS, the JavaScript, the pics." |
| 20–26 | Ryan's browser assembles the page piece by piece like flat-pack furniture. Sticky note (save frame): `URL → DNS (address) → connect + TLS (padlock) → HTTP request → HTML → CSS/JS/images → render.` | RYAN *(impressed)*: "All that in under a second?" DASH: "On a good day." |
| 26–30 | The page finishes. Uncle Ray's photo loads last, massive. Ryan hits Enter again; Dash groans and pedals off. Loop. | DASH *[sighs]*: "Again? Bruv." |

**Accuracy:** simplified but correct order for a first visit (DNS lookup, possibly cached; TCP + TLS handshake, or QUIC with HTTP/3; HTTP request; parse HTML; fetch sub-resources; render). The IP is from the reserved documentation range (RFC 5737), so no real host is shown. The caption notes caching and HTTP/3 as the "extra mile" for interviews.

---

## Week variety check (studio-script rules)
- Hook types: Challenge → Relatable quote → Warning → Unexpected visual → Relatable meme → Relatable quote (client side, Sat) → Everyday question (Sun). EP05 and EP06 are both relatable, but one is a meme line and one is a client message with a different visual; flagged and accepted for the weekend humour slot.
- Types: Teach, Teach, Teach, Teach/Opinion, Story. Never the same type three times running in the strict sense; all carry a teach payoff by brand design (flagged — deliberate).
- Offer proximity: 0 for all five. No self-promotion in week 1 ✓

---

## Hook upgrades (v2, 6 Dec). These replace the 0–3 s row of each script.

**Why:** the v1 hooks leaned on characters that new viewers don't know yet (Uncle Ray, Botley, Dash), and most didn't state a stake for the viewer. Every v2 hook follows these rules:
- **Frame 1 is mid-action, with the stake readable on mute.**
- **The first spoken words land within 1.5 s** and say what's at stake for *you*.
- **No character knowledge needed.**
- **The loop stays open until the payoff** (20–26 s).

| Ep | Pattern | Frame 1 (on-screen text ≤ 6 words) | First spoken line (≤ 1.5 s to land) | Open loop |
|---|---|---|---|---|
| EP02 | Pattern interrupt + stake | Homepage with 3 identical screaming red buttons: BUY / BOOK / CALL. Cursor frozen in the middle. Text: **"WHY NOBODY CLICKS"** | ZARA: "Three buttons. All shouting. Zero clicks." | Which button should win, and why |
| EP03 | Warning with a true stake | Email on a phone: `Your password is: ryan123`. Red siren light sweeps across it. Text: **"THIS EMAIL IS A RED FLAG"** | BAZ: "If a website can send you this… change that password tonight." | Why it's a red flag, and what good sites do instead |
| EP04 | Pattern interrupt (error first) | Bakery checkout, customer's finger on PAY, screen cracks into red: `applyDiscountMagic() is not a function`. Text: **"THE AI MADE THIS UP"** | RYAN: "This function doesn't exist. The AI invented it." | How it happened, and Ryan typing the real fix by hand |
| EP05 | Story drop | Clock **FRI 5:59 PM**, server rack on fire, Ryan with arms up. Text: **"PROD IS DOWN. IT'S FRIDAY."** | RYAN: "It worked on my machine!" BEN (beat): "Your machine isn't production, mate." | Why it broke, and the container fix |
| EP06 | Relatable + escalation | Phone lock screen: **"Uncle Ray (47 messages)"**, buzzing off the table. Text: **"'JUST ONE SMALL CHANGE' #47"** | RYAN: "This 'small change' ate my whole Saturday." | How scope creep happens, and the fix that keeps family *and* weekends |
| EP07 | Challenge | Finger slams the Enter key, and time freezes mid-press. Text: **"NAME ALL 6 STEPS"** | DASH: "You hit Enter. Six things happen before the page loads. Name them before I finish." | The six steps, delivered as Dash's ride |

Notes:
- The "6 steps" in EP07 is our own simplified model (DNS, connect, TLS, request, response, render), not a statistic.
- EP04's checkout and lost order are fictional.
- Pattern rotation for the week: challenge (EP01), interrupt, warning, interrupt, story drop, relatable, challenge. EP02 and EP04 are both interrupts, so EP02 keeps the client-quote line ("Make ALL the buttons pop!") as its 8 s re-hook.

---

## Schedule change (6 Dec): everything moves up a day

EP01 went out on Sun 6 Dec.

| Ep | Day | Date | Slot |
|---|---|---|---|
| EP02 | Mon | 7 Dec | **13:00 UK**, all three channels, at Ryan's request |
| EP03 | Tue | 8 Dec | Standard slots |
| EP04 | Wed | 9 Dec | Standard slots |
| EP05 | Thu | 10 Dec | Standard slots |
| EP06 | Fri | 11 Dec | Standard slots |
| EP07 | Sat | 12 Dec | Standard slots |
| EP08 | Sun | 13 Dec | **New.** Write it in next week's batch. |

EP05 ("PROD IS DOWN. IT'S FRIDAY.") now airs on a Thursday. Keep the joke: the on-screen clock still says FRI, because it's a story about a Friday deploy.

## Humour pass (v2, 6 Dec): more jokes per episode

Rules:
- **A gag at least every ~5 s.**
- **The punchline is a flat, short reply** ("You have one bakery.").
- **One background sight gag per scene**, for rewatches.
- **A button at the end:** a final 2–3 s gag after the lesson, so the reel loops on a laugh.
- **The joke is never on the viewer.**

**EP02 (done):**
- Ray escalates with "Add fire! Add a video of ME!", and his WATCH RAY button gets yeeted out of the frame.
- "You shrank my FRANCHISE button?!" / "You have one bakery." The map shows "RAY'S BAKES: 1 LOCATION".
- End: Ray's hand sneaks the WATCH RAY button back on. Zara, sipping tea without looking: "Touch nothing."

**EP03 (password hashing):**
- **Glitch** cracks open the vault and finds only scrambled hashes. "…It's all gibberish." BAZ: "That's the point, bruv."
- **Sight gag:** Glitch's "HACKER" hoodie has a price tag still on it.
- **Button:** Ryan's new password is shown as `ryan1234`. Nan slaps a sticky note on it: "NO."

**EP04 (vibe-coded checkout):**
- **Botley:** "I am 100% confident!" A tiny disclaimer scrolls underneath at 4× speed.
- **Ryan types the fix:** "…You typed all that?" "Every line." Ray: "Can't the robot just…" Botley in the background: "I have invented a new function!"
- **Button:** Ray tries to tip Botley in cake.

**EP05 (works on my machine):**
- **Ben the server** wears a "DO NOT DEPLOY ON FRIDAY" mug.
- **Ryan's laptop** has a sticker: "certified works-on-my-machine".
- **Fix:** Ryan ships the laptop in a shipping container, then the real container appears.
- **Button:** Ben: "Deploying Monday then?" Ryan, already in his coat: "Deploying never."

**EP06 (scope creep):**
- **The "small changes" escalate:** logo bigger → logo spins → logo plays a jingle → "can it also do my taxes".
- **WhatsApp voice note** titled "47 min".
- **Button:** Ryan sends a written scope. Ray replies with a single thumbs-up, then "one more small thing".

**EP07 (type a URL):**
- **Dash** gets stuck in traffic at "DNS roundabout".
- **TLS** is a bouncer checking IDs (Baz cameo).
- **Button:** after the whole journey, the page that loads is Uncle Ray's homepage with the WATCH RAY button back on it.

---

## Hook upgrades v3 (9 Dec): question + stake, answer late. These replace the v2 0–3 s rows for EP05 onwards.

**Why (data from Buffer, 9 Dec):** EP01 (a quiz the viewer answers in their head) got 1,770 views and 14.9 s average watch. EP02 (a design joke with nothing to guess) got 195 views and 9.7 s. Instagram's Account Status shows Recommendation eligibility is fine, so the drop is the content: the opening seconds and the switches between topics.

**Rules for every hook from now on:**
- **Lane:** developers and people learning to code. Security, AI and freelancing are told from the developer's side.
- **Frame 1 asks the viewer something they answer in their head**, and says what they stand to lose if they get it wrong. The loss is true, and phrased as a risk (see the runbook's fear rule).
- **The answer is held back until 20 s or later.** Characters may tease it, but nobody says it.
- **The last line is a share line:** a reason to send it to one specific person.

| Ep | Frame 1 text (≤ 6 words) | First spoken line | Answer lands | Share line (caption + last card) |
|---|---|---|---|---|
| EP05 | **WORKS LOCALLY. DIES IN PROD. WHY?** (clock FRI 5:59 PM, server smoking) | RYAN: "It works on my laptop. Why does it die on the server? You've got twenty seconds." | ~21 s: "different versions of everything", then the container fix | "Send this to whoever deploys on Fridays." |
| EP06 | **WHICH REPLY COSTS YOUR WEEKEND?** Three reply bubbles: A "Sure, 2 mins!" B "What exactly?" C "Happy to, I'll send a quote." | RYAN: "One of these replies costs you your whole weekend. Pick one." | ~22 s: A. Then why C is the professional one | "Send this to the freelancer who just said 'sure, 2 mins'." |
| EP07 | **NAME ALL 6 STEPS** (finger frozen on Enter) | DASH: "Classic interview question. You hit Enter: name all six steps before I finish this ride." | Steps revealed one by one; the full list on the sticky note at ~22 s | "Save this for your next interview." |
| EP08 (new, Sun 13 Dec) | **WHAT DOES THIS RETURN?** `[10, 1, 2].sort()` | RYAN: "Get this wrong and your shop lists £10 between £1 and £2. What does it return?" | ~21 s: `[1, 10, 2]`. The default sort compares as strings. Fix: `.sort((a, b) => a - b)` | "Send this to the dev who's never passed sort a compare function." |

**EP08 outline ("The sort that lies", Interview Academy, Ms. Grill):**
- **0–3 s:** the quiz card, a buzzer countdown, Ryan sweating.
- **3–8 s:** Ryan says "1, 2, 10, obviously." Ms. Grill: "Obviously is not an answer." A price list on a fictional shop wobbles.
- **8–20 s:** the comparison happens as text: the cards "10", "1" and "2" get compared letter by letter, the way a dictionary would. Gag: the dictionary is Nan's.
- **20–26 s:** reveal `[1, 10, 2]`. Sticky note: `nums.sort((a, b) => a - b)` gives `[1, 2, 10]`.
- **26–30 s:** button. Ryan sorts his excuses list and it comes out alphabetical too.
- **Accuracy:** `Array.prototype.sort()` with no comparator converts the elements to strings and compares them in UTF-16 order. The code is correct as written, but Ryan reviews it before posting.

### Re-hooks (v3.2, 10 Dec): two per episode before the answer
EP06's retention chart (Ryan's screenshot, 10 Dec) dropped to about half by ~10 s, then leaked slowly to about a quarter at 30 s. 91% of views came from the Reels tab. Each episode now gets a pattern interrupt at ~6–8 s and a progress beat at ~14–17 s. Neither re-hook gives the answer away.

| Ep | Re-hook 1 (~6–8 s): spoken + on screen | Visual / SFX | Re-hook 2 (~14–17 s) | Visual / SFX |
|---|---|---|---|---|
| EP07 (URL) | DASH: "Step one already trips people up." Text: **STUCK AT STEP 1?** | Dash brakes hard at the DNS roundabout, then a punch-in and a horn | DASH: "Three down. Next one's got a padlock." Chip counter **3/6** | The step counter ticks, a padlock clunks onto the envelope, the camera whips to the server door |
| EP08 (sort) | RYAN: "1, 2, 10. Final answer." MS. GRILL: "Wrong. And so are your prices." Text: **WRONG. STILL SURE?** | Buzzer, red flash, the price list on the fictional shop reorders itself | MS. GRILL: "Look at the first character. Only the first." Chip **ANSWER IN 5** | The cards "10", "1" and "2" zoom to their first characters, then a ticking clock |

### End questions (v3.1, 9 Dec): the final 3 s card asks a new question for the comments

| Ep | Final card question (asked out loud) | Answer (only in Ryan's pinned reply, never in the video) |
|---|---|---|
| EP05 | "Your app needs Node 22. The server has Node 18. Will `npm ci` fix it? Yes or no?" | No. `npm ci` installs packages, not the Node runtime. Pin the version in the image (`FROM node:22`). |
| EP06 | "Client asks for 'one small change' on a Saturday. What do you say back first? A) Sure B) What exactly? C) Here's a quote" | B, then C. Find out the scope before you price it. |
| EP07 | "Step one: DNS. What does DNS turn `raysbakes.com` into?" | An IP address. |
| EP08 | "Now what does `[3, 20, 100].sort()` return?" | `[100, 20, 3]`: it compares "1", "2", "3" as text. |

---

## EP05 FINAL (v3, written 9 Dec for Thu 10 Dec): "Works on my machine"
**Search phrase:** "works on my machine" (+ Docker container). **Topic label:** DOCKER BASICS. **Hook text:** WORKS LOCALLY. DIES IN PROD. WHY? **Chip (3 s → 20 s):** WHY DOES IT DIE IN PROD?

| ~t | Line | Picture |
|---|---|---|
| 0.1 | RYAN *[panicked]*: "It works on my machine! So why is production on fire?" | The Basement. Ben smoking, red screen, clock FRI 5:59 PM. Hook text. |
| 3 | BEN *[droll]*: "Twenty seconds. Guess." | Ben's dial ticks a 20 s timer. |
| 4.7 | RYAN *[frantic]*: "Bad wifi? Cosmic rays? Mercury in retrograde?" | Guess cards fly in, each stamped NO. |
| 8 | RYAN *[determined]*: "Fine. I'll ship my whole laptop!" | Ryan drags his desk into a giant crate. |
| 10.4 | BEN *[dry]*: "Closer than you think." | Ben raises one pixel brow. |
| 12 | RYAN *[exasperated]*: "Same code. Same files. Same everything!" | Laptop vs Ben, side by side, matching file icons. |
| 14.8 | BEN *[flat]*: "Not the same everything." | Two spec cards flip face down; drumroll. |
| 20 | BEN: "Your laptop runs Node twenty-two. I run Node eighteen." | Cards flip: NODE 22 vs NODE 18, red ≠. |
| 23.7 | RYAN *[realising]*: "So ship the versions too?" | |
| 25.2 | BEN: "Ship a container. Same image, same result." | Slim container labelled IMAGE slides into Ben; screen turns mint. Sticky: `FROM node:22 / COPY . . / RUN npm ci / CMD ["node","app.js"]` |
| 27.6 | BEN: "Will npm ci fix it? Comments." | End card: "App needs Node 22. Server has Node 18. Will `npm ci` fix it? YES / NO" + "Send this to whoever deploys on Fridays." |

Sight gags: Ben's "DO NOT DEPLOY ON FRIDAY" mug; Ryan's laptop sticker "certified works-on-my-machine".
Answer for Ryan's reply: No. `npm ci` installs packages, not Node itself; pin Node in the image (`FROM node:22`).
