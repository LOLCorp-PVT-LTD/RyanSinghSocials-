# Week 02 story slate: real developer problems (v4 "story" format)

Source: `research/2026-12-11-developer-pain-points.md` (Nimble web research, 11 Dec 2026, ~130 sources).
Why: EP03 and EP06 retention fell to ~50% by 8–10 s. Ryan asked for reels built on problems people actually have, told as stories.

## Rules for every v4 reel
- **One real problem from the research, told as one story.** A character is in the situation in the first second (POV / "It's 4:47 on a Friday…").
- **0–2 s:** the moment of panic on screen (error, red PR, Slack ping). No intro or title card.
- **Re-hook 1 at ~6–8 s:** it gets worse (second problem, a clock, the boss typing…).
- **Re-hook 2 at ~14–17 s:** the wrong fix is tried and fails.
- **Answer at ≥20 s:** the real fix, in one line of on-screen code or one rule. Ryan reviews any code.
- **Last 3 s:** a comment question about the viewer's own version of this story ("What's the worst thing you've pushed?").
- Only stats marked ✅ below may appear on screen or in captions, worded exactly as the source has them and with the source named. Everything else is background only.
- Fictional companies and systems only (Ray's Bakes etc.). Real threads are archetypes; never retell or copy a specific post.

## Stats approved for use (official sources)
| ✅ Stat | Source |
|---|---|
| 66% say their biggest AI frustration is "AI solutions that are almost right, but not quite" | Stack Overflow Developer Survey 2025 |
| 46% distrust AI accuracy, 33% trust it, 3% "highly trust" | Stack Overflow Developer Survey 2025 |
| "Amount of technical debt" is the #1 work frustration (62.4%) | Stack Overflow Developer Survey 2024 |
| 61% of junior developers find the job market challenging | JetBrains State of Developer Ecosystem 2025 |
| Entry-level software engineer hiring in the UK down 27% year on year | GOV.UK "A snapshot of entry-level hiring in the UK" |
| Unclear priorities or requirements is the top thing making the job difficult (16.6%) | Stack Overflow Developer Survey 2026 |

Not for screen (secondary or unverified): 387 applications / 2% callbacks, 73% "AI filter" suspicion, the 53% imposter-syndrome figure (only seen in a social post), and the burnout 73–83% aggregates.

## Slate (in suggested order)
| # | Working title | Pain point (research rank) | Story (0–2 s → re-hooks → fix) | Fix on screen | End question |
|---|---|---|---|---|---|
| W2-1 | "Friday, 4:47 PM" | Merge conflicts (#7) | Ryan opens a PR to go home → "This branch has conflicts" → RH1: `<<<<<<< HEAD` crawls out like a horror villain → RH2: he deletes the other side and the tests go red → fix | Keep both changes on purpose, run the tests, then commit | "Accept theirs, accept yours, or read both?" |
| W2-2 | "The key is on GitHub" | Committed secrets (#15) | Ryan pushes; a teammate replies "is that our API key?" → RH1: he deletes the file and pushes again, and the history still has it → RH2: the bill notification pings (fictional) → fix | Rotate the key first, then clean the history; add `.env` to `.gitignore` | "Delete the file, or rotate the key first?" |
| W2-3 | "First day. Prod is gone." | Broke production (#5 story trope) | A new starter at Ray's Bakes runs the setup script on the wrong database → RH1: the orders page empties → RH2: "we have backups" … that nobody has ever restored → fix | Juniors don't get delete rights to prod; test restoring your backups | "Whose fault: the junior or the setup?" |
| W2-4 | "50 comments" | Code review fear (#8) | Ryan's first PR: 50 comments → RH1: he starts rewriting everything → RH2: half the comments contradict each other → fix | Sort them: blocking / question / nit; fix the blocking ones, ask about the questions | "Worst review comment you've ever had?" |
| W2-5 | "Almost right" | AI code that's almost right (#1) | The AI writes the discount code in 3 seconds; it looks done → RH1: the demo is in 10 min → RH2: tests pass, but £0.10 off becomes £10 off → fix (✅ 66% stat) | Read the diff like a stranger wrote it; one test for the edge case | "Do you read every AI line?" |
| W2-6 | "The try/catch that didn't catch" | Async/await (#17) | The site crashes even though Ryan wrapped it in try/catch → RH1: the error escapes in slow motion → RH2: he adds a second try/catch and it still escapes → fix | The missing `await` | "Spot the bug: where's the missing word?" |
| W2-7 | "Works with the extension" | CORS (#12) | Frontend :3000 can't reach the API :8000, a wall of red → RH1: a CORS browser extension "fixes" it → RH2: production breaks for every customer → fix | The server sends `Access-Control-Allow-Origin`; the client can't fix it | "Frontend or backend: whose job is the CORS fix?" |

Bench (next weeks): technical debt "five-minute fix" (#4), unclear requirements "make it pop" (#14), the job hunt (#2, with the ✅ JetBrains/GOV.UK stats), LeetCode vs the real job (#10), force-push confession (#19), skill atrophy without the AI (#9).

## What to measure
For each v4 reel, log the 3 s hold, % still watching at 10 s, and average watch time from Ryan's IG Insights screenshots, next to the EP03/EP06 baseline (~50% gone by 8–10 s). Only the numbers Ryan reads off the screenshots are logged; nothing is estimated.
