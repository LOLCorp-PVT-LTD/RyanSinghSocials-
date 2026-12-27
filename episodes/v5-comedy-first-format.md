# v6 update (Ryan, 16 Dec 2026): relatable first, payoff in the first 1.5 s

**These rules override everything below wherever they conflict.**

Why (Ryan's IG Insights, 15–16 Dec): reels average 10–12 likes on ~200–320 views. People who watch don't dislike them; too few people see them, because hardly anyone sends them on (EP10: 2 shares on 320 views). Ryan: "Videos still don't feel relatable enough for the audience to share with their friends." The two retention charts show why:
- **EP11** held ~50% until 18.3 s, then fell to ~15% the moment the static end card appeared (fixed 15 Dec: no static end card).
- **EP12** lost ~60% in the first ~4 s. The opening was set-up ("Day one? Here's admin on the live database. Saves time."), and the first laugh came at 7.7 s. After 4 s the curve was flat.

## The rules
1. **Relatable first.** Start from a moment the viewer has lived through at work, not from a concept to teach. The test: *would someone send this to a named colleague and say "this is you"?* If not, pick another idea. Good sources: PMs, estimates, Slack, meetings, code review, deploys, on-call, interviews, legacy code, "works on my machine", reading your own old code. **Ryan's own real stories beat invented ones**: ask him for them and keep a backlog in this doc.
2. **Payoff in the first 1.5 s.** Frame 1 is the disaster or punchline already happening (cold open), then "how did we get here" if needed. A first-frame text line of ≤ 7 words names the situation, e.g. "POV: the PM says it's a quick change." No set-up lines before the first laugh. Never open on a character explaining something.
3. **Short.** Sketches 12–25 s: one situation, one escalation, one punchline. Incidents ≤ 35 s, news ≤ 25 s.
4. **Lesson light.** Two in three sketches carry at most one useful line (spoken as a punchline or a ≤ 6-word card), or none. About one in three videos per week is a proper teaching one (incident or how-to).
5. **Characters people recognise from work:** Ryan, Zara, plus human roles (the PM, the senior dev, QA, the client, the manager). Talking objects only as one-off sight gags. The old v5 characters (Prod, Staging, Nan, the Git bouncer) can cameo but don't carry a video.
6. **Share line names a person type and is part of the joke**: "Send this to the dev who said 'quick change' this week." Shown small on the in-scene question card and in the caption.
7. **Ending:** the question is shown during the final beat, the final punchline comes last, and there's no static card (runbook step 4a).
8. **The comment question** stays one-word / number / A-B-C, about the viewer's own experience ("How many files did your last 'quick change' touch?").
9. **Main metric:** shares per 100 views, then the 3 s hold. Likes follow reach. Log only numbers Ryan reads off his screen.

Unchanged: fictional companies (Ray's Bakes) in sketches, primary sources for incidents, ≥ 2 sources for news, no invented numbers, captions burned in, search phrase on screen and in the caption's first line, no Indian accents/words/references, no AI tag, one take per voice line.

## The EP14 pattern: copy this (Ryan, 18 Dec)

EP14 "It's a quick change" (posted 17 Dec) got **~1,000 views in its first hour** (Ryan, read off his screen). Earlier reels got ~200–400 in total. It's one data point, so measure the next few too, but **this is the shape to make more of.** What it did differently:

1. **A universal work moment with a villain everyone knows.** A PM asks for "one button". No concept to teach, no tech knowledge needed to laugh. Anyone who has worked with a PM, a client or a manager has lived it.
2. **The ending is the opening.** Frame 1 shows the disaster (Ryan buried in files, counter on 14) plus "POV: the PM said 'quick change'". The flashback explains how we got there, and the last line lands back where we started.
3. **Visible escalation you can read on mute.** A counter ticking up (1 → 3 → 6 → 9 → 12 → 14), a pile of files growing, a clock jumping from 09:00 to 17:40. Every escalation beat gets a sound hit and a number change.
4. **The rule of three, then a twist.** "Needs an API change. Which needs a migration. Which breaks the tests. Which—" cut off by the PM's "Ooh! And can it be blue?"
5. **Very short: 17 s.** One situation, one escalation, one punchline. It loops, and loops count as rewatches.
6. **The share line names the villain:** "Send this to your PM. Or don't." That's a tag-a-colleague reason built into the joke.
7. **A number question about the viewer:** "How many files did your last 'quick change' touch? 1–5 / 6–20 / lost count."
8. **Comedy-lane hashtags**, not topic tags: `#codingmemes #developermemes #programmermemes #developerlife #softwareengineer`.

**Checklist for every sketch from 19 Dec.** It should tick at least 6 of these 8:
- [ ] A work villain or situation (PM, client, manager, recruiter, QA, Friday 4:55, on-call).
- [ ] The cold open is the end state, with a POV line ≤ 7 words.
- [ ] A visible counter, meter or clock that escalates on screen.
- [ ] Three escalation beats, then a twist from the villain.
- [ ] 15–20 s (hard cap 25 s).
- [ ] The last line echoes the hook.
- [ ] The share line names the villain or a person type.
- [ ] A number or A/B/C question about the viewer's own experience.

**Mix from 19 Dec:** mostly sketches in this pattern (5–6 a week). Make news only when there's a big story, and in the same shape: a reaction, a villain (the old server), a twist (EP15). Incidents at most one a fortnight, with the 35 s cap. Bench sketches that fit the pattern well: "Two days, tops" (a day counter), "Got a minute?" (a clock), "On call for Christmas" (a pager-count), "The meeting that could've been an email" (a meeting timer), "Make it pop" (the client's revision counter: v1 → v2 → v14_FINAL_final).

## Slate: Thu 17 to Sun 20 Dec (replaces the v5 rows below)

| Day | Lane | Working title | Cold open (frame 1) | Story | Lesson (optional) | Question | Share line |
|---|---|---|---|---|---|---|---|
| Thu 17 | Sketch | "It's a quick change" | Ryan buried under a pile of files, a counter reads "FILES CHANGED: 14". PM, chirpy: "It's just one button!" Text: "POV: the PM says it's a quick change." | Flash back: PM asks for "one tiny button". Ryan: "Ten minutes." The button needs an API change, which needs a migration, which needs… Counter ticks up. Final beat: PM, "Oh, and can it be blue?" Ryan collapses. | Optional ≤ 6-word card: "Ask what it touches first." | "How many files did your last 'quick change' touch?" | "Send this to your PM. Or don't." |
| Fri 18 | News | "This week in tech" | Open on Ryan's (or the PM's) reaction to the headline, headline on screen. | Pick the week's biggest developer or security story (≥ 2 sources). One fast reaction, one "what you actually do about it" line. ≤ 25 s. | What to do, one line. | A one-word poll on the story. | "Send this to whoever needs to patch." |
| Sat 19 | Sketch (**Ryan's real story**, 16 Dec) | "I'm in the admin panel, mate" | Ryan, feet up, casual: "Ollie, I'm in the admin panel, mate." Ollie (junior dev): "How?" Ryan: "SQL injection." Text: "POV: the junior said your way was less secure." | Flash back (3 s): Ryan tells Ollie to stop putting raw form data into his queries. Ollie, confident: "This is how they teach us at uni. Isn't *your* way more open to SQL injection?" Ryan slowly turns to camera. "5 minutes later": the fictional Ray's Bakes admin page, "WELCOME, ADMIN". Final beat, next day: Ollie, proud: "Fixed it! I blocked the word SELECT." Ryan: "…Ollie." | One card: "Prepared statements. Not word filters." | "Did uni teach you prepared statements?" (yes / no / what are those) | "Send this to the junior who said 'it's fine'." |
| Sun 20 | Sketch (EP14 pattern; swapped in for Knight Capital, Ryan 18 Dec) | "Make it pop" | Ryan, hollow-eyed, at a screen showing a file called `logo_v14_FINAL_final2.png`; a revision counter reads "v14". Client on a video call, cheerful: "Love it! Can it pop more?" Text: "POV: the client wants it to pop." | Flash back to v1. The client asks for "more pop": v3 is bigger, v7 is neon, v11 has a lens flare and the counter climbs with each one. Three escalations, then the twist: the client says "Actually… can we go back to v1?" Final beat: Ryan sends v1 renamed `v15_FINAL.png`. The client: "PERFECT. See? It pops now." | None. | "How many revisions did your worst 'small tweak' take?" (1–3 / 4–10 / v-FINAL-final) | "Send this to whoever says 'make it pop'." |

## Slate: Mon 21 to Sun 27 Dec (v6, from the bench; Ryan, 16 Dec: "Use the bench ideas")

| Day | Lane | Working title | Cold open (frame 1) | Story | Lesson (optional) | Question | Share line |
|---|---|---|---|---|---|---|---|
| Mon 21 | Sketch | "Got a minute?" | Friday 4:55 pm, coat on, hand on the door. Slack pings: "got a minute?" Text: "POV: 4:55 on a Friday." | Ryan freezes, slowly takes the coat off. Cut to the clock: 7:40 pm. The manager: "Thanks! Oh, one more thing…" | None. | "What time did your last '1 minute' end?" | "Send this to whoever sends 'got a minute?'" |
| Tue 22 | Sketch | "Who wrote this?" | Ryan furious at awful code: "Who wrote this?!" Text: "POV: reading old code." | He runs git blame… it's him, six months ago. Final beat: he quietly closes the laptop and whispers "nobody needs to know." | Optional: "Leave a comment for future you." | "Ever blamed someone and it was you?" (yes / also yes) | "Send this to the dev who's been there." |
| Wed 23 | Sketch | "Two days, tops" | A calendar flips past weeks: "DAY 19". Ryan: "Nearly done." Text: "POV: your estimate." | Flash back: PM asks for an estimate, Ryan says "two days, tops." Each beat a new surprise (old library, missing tests, holiday). Final beat: the PM asks for an estimate on the next one, Ryan: "…two days." | Optional: "Estimate the unknowns, not just the code." | "Your worst estimate: how many times over?" (2× / 5× / don't ask) | "Send this to whoever asks for estimates." |
| Thu 24 | Sketch (Christmas Eve) | "On call for Christmas" | Christmas dinner, cracker pulled, the pager goes off. Text: "POV: on-call over Christmas." | Ryan fixing prod at the table in a paper crown, family watching. Final beat: fixed, he sits down, the pager goes again. | Optional: "Freeze deploys before the holidays." | "Are you on call this Christmas?" (yes / no / sadly yes) | "Send this to whoever's on call." |
| Fri 25 | — | **No post (Christmas Day).** | | | | | |
| Sat 26 | Incident | "How it went down: AWS S3 2017" | Open on the result: half the internet's images and sites broken (exact scope **only from AWS's own summary, 28 Feb 2017**). | One mistyped command during routine work removed more servers than intended; restart took hours. Step counter, ≤ 35 s. | Commands that limit how much they can remove; practise restarts. | "Does your team have guardrails on risky commands?" (yes / no / what guardrails) | "Send this to whoever has prod access." |
| Sun 27 | Sketch | "The leetcode interview" | Interviewer: "Reverse this binary tree on a whiteboard." Text: "POV: the interview vs the job." | Ryan sweats through it, gets hired. Day one: the ticket is "change the button colour". Final beat: he whispers "I reversed a tree for this." | None. | "Did your interview match the job?" (yes / not even close) | "Send this to someone job hunting." |

Sat 19 rules (Ryan's SQL-injection story): fictional site (Ray's Bakes) and a made-up junior called Ollie, never the real person's name. **No working attack on screen**: the login field shows a "[REDACTED]" sticker or blur, never a payload. Affectionate, not mocking juniors or universities: the joke is Ollie's confidence and the word-filter "fix". The lesson must be right: parameterised queries / prepared statements are the fix; input validation helps, but a blocklist of words isn't protection. Ryan reviews any on-screen code.

Ollie is now a recurring character (Ryan approved the redraw, 18 Dec): the overconfident junior dev. Always use his own rig, `characters/ollie/ollie.js` (`ollieHead(e, talk)` + `ollieBody()`; expressions neutral / smug / shock / deadpan): ginger curls, freckles, purple UNI hoodie, earbuds. Never a recoloured Ryan. Voice: Harry (`kOVqQImaJYcrUxZmjqgl`), caption colour `#9FD3FF`. Good for future "junior knows best" sketches.

Notes: Christmas Day is skipped (low reach and it's a holiday; Ryan can override). The Fri 18 news slot stays the only news this fortnight; if there's a big story the week of 21 Dec, swap it in for Wed 23 and push "Two days, tops" to the bench. Before each incident, check every number against the primary source.

Moved to the bench: Knight Capital 2012 incident (was Sun 20; numbers only from the SEC order, Oct 2013; use it as the fortnight's incident if there's no better one), try/catch lifeguard (missing `await`), CORS doorman. "Works on my machine" (was Sat 19, moved for Ryan's real story; use it when a sketch slot opens). Re-pitch them as relatable moments before using them (e.g. "the bug was a missing `await` the whole time").

## Weekly Sunday queue (Ryan, 27 Dec: one video per week, every Sunday; replaces the daily rows of the 28 Dec–3 Jan slate below after Mon 28)

| Sunday | Episode (details in the slate row below) |
|---|---|
| Sun 3 Jan | "Could've been an email" |
| Sun 10 Jan | "Force push at 6 pm" |
| Sun 17 Jan | "The missing await" (drop the New Year's Eve framing: make it a Friday-night deploy) |
| Sun 24 Jan | Incident: "How it went down: Knight Capital 2012" (facts only from the SEC order, Oct 2013) |
| Sun 31 Jan | "The CORS doorman" |

When the queue runs out, add the next Sundays from the bench in the same story-first shape.

## Slate: Mon 28 Dec to Sun 3 Jan (v6 + story-first, from the bench; written 27 Dec)

| Day | Lane | Working title | Hook (the ending, cut before the payoff) | Story (want → 3 linked obstacles) | Question | Share line |
|---|---|---|---|---|---|---|
| Mon 28 | Sketch | "Just nits" | THU 17:55, Ryan begging for an approval. Zara: "Ryan. One last comment. It's important…" CUT → "9 HOURS EARLIER". | Wants one quick review before the long weekend. Nit: rename `data` → renamed in 40 files. Nit: file too long, split it → diff is now 3,000 lines. Nit: "this PR's too big". Back to the hook: "…Have a lovely weekend." "Is that blocking?" "It's a nit." | "How many nits did your worst review get?" (1–5 / 20+ / I stopped counting) | "Send this to whoever leaves 'nit:'" |
| Tue 29 | Sketch | "Could've been an email" | A 60-minute meeting ends with "so, let's set up a follow-up." CUT → earlier. | Wants to finish one bug before lunch. A "quick sync" invite, then the sync needs a pre-sync, then the pre-sync runs over. | "How many meetings could have been an email this week?" | "Send this to whoever books the 'quick sync'" |
| Wed 30 | Sketch | "Force push at 6 pm" | 18:00, Ryan's finger over Enter on `--force`. Zara: "Ryan, don't—" CUT. | Wants a clean history before the holiday. A rebase conflict, then a second branch, then the shortcut. Payoff: someone else's work is gone; "git reflog" saves it. | "Ever force-pushed over someone's work?" (no / once / don't ask) | "Send this to whoever force-pushes" |
| Thu 31 | Sketch (New Year's Eve) | "The missing await" | 23:58, fireworks ready, the error log scrolling. CUT. | Wants to log off for the party. A "random" failure, a retry that hides it, a try/catch that catches nothing. Payoff: one missing `await`, found at 00:00. | "Longest you've hunted a one-word bug?" | "Send this to whoever's debugging tonight" |
| Fri 1 | — | **No post (New Year's Day)**, same as Christmas Day; Ryan can override. | | | | |
| Sat 2 | Incident | "How it went down: Knight Capital 2012" | Every fact and number only from the SEC order (Oct 2013), cited on screen. | Old code, a deploy that missed one server, a flag reused for something new. No trading how-to. | "Do your deploys check every server got the new code?" | "Send this to whoever runs deploys" |
| Sun 3 | Sketch | "The CORS doorman" | The browser bouncer refuses the request at the door. CUT. | Wants the front end to talk to his API. Blocked, tries a random fix, then a worse one. Payoff: the server has to allow the origin. Re-pitch as a relatable moment before making it. | "How long did your first CORS error take?" | "Send this to whoever's fighting CORS today" |

Bench (relatable): "Got a minute?" on Slack at 4:55 on a Friday; reading your own code from six months ago; the estimate vs reality; the 3 am on-call page; the meeting that could have been an email; interview LeetCode vs the actual job; the code review that's only "nit:"; force push at 6 pm; "make it pop".

---

# v5 format: comedy first, teach as a side effect (from 13 Dec 2026)

Why: every reel since the first has stalled at ~200 views or under (Ryan, 12 Dec). Research (`research/2026-12-12-competitor-format-research.md`) shows the dev/tech accounts that get reach lead with a joke, keep the screen simple, run named series, and ride real news. Ryan asked for: more humour, routine software-engineering and cyber-security problems, infographic breakdowns of real incidents, and real-world IT news.

## The three lanes (weekly mix: ~4 comedy, 1 incident, 1–2 news)

### 1. Comedy skit ("Ryan Breaks Prod")
- **One relatable software or security problem, one joke, and one useful line.** 15–26 s.
- **Personify the tech.** Characters so far:
  - **Prod:** a posh aristocrat server with a crown and monocle. Voice: Lord Alistair `erjfZbWOeOlXoejyglLN`.
  - **Staging:** a laid-back server in a backwards cap. Voice: Harry `kOVqQImaJYcrUxZmjqgl`.
  - **Nan the database.**
  - **Zara:** Ruby B `jUPSOpRcPt8GMPsWx5fy`.
  - New ideas: Git as a nightclub bouncer, CORS as a snobby doorman, the linter as a nagging aunt, On-call as a ringing phone with legs.
- **0–1 s:** "POV:" text or the situation already happening. No intro, and no fear-stat opener needed.
- **The teaching line comes from a character, as a punchline.** Example: "Staging, darling. The copy you're allowed to break." Show one lime info card with ≤ 10 words.
- **Gag rhythm:** setup, then escalation (something physically breaks or falls), then a second character, then the lesson as a punchline, then the question card.

### 2. "How it went down" (real incident infographic), 30–45 s
- Real, well-documented outages and breaches, told as an animated infographic: a timeline, a step counter ("1/4"), the one mistake, and the one lesson.
- **Facts only from the company's own public post-mortem, or a regulator or court document.** Name the source on screen ("Source: GitLab post-mortem, Feb 2017") and in the caption. Numbers must be exactly as the source states them.
- **Respectful tone.** Punch at the situation, not at named people. No blame beyond what the post-mortem says. No step-by-step attack instructions: explain what failed and how it was fixed or prevented.
- Candidates (re-check each against its primary source before scripting):
  - GitLab database deletion and failed backups (31 Jan 2017 post-mortem)
  - Knight Capital, Aug 2012 (SEC order, Oct 2013)
  - AWS S3 us-east-1 outage, 28 Feb 2017 (AWS summary: a mistyped command)
  - npm left-pad unpublish, Mar 2016 (npm blog)
  - CrowdStrike Falcon content update, 19 Jul 2024 (CrowdStrike root-cause analysis)
  - Cloudflare regex outage, 2 Jul 2019 (Cloudflare blog)

### 3. "This week in tech" (news), 20–30 s
- One real software or security story from the last 48 h that matters to developers. A fast animated reaction, with Ryan's take and what to do about it.
- **At least two credible sources** (the company's own statement or advisory plus a reputable outlet). Report only what is confirmed, and label anything unconfirmed as such. Sources go in the caption.
- No doom about jobs, no invented numbers, no named private individuals.

## Look (simplified)
- One focal object plus characters plus captions. No dense monitors or full code walls.
- Flat shapes, big expressive characters (2–3 at most), a plain backdrop, and a floor line.
- At most one info card on screen at a time. The search-phrase label stays top-left.
- Code only where the joke needs it, at most 2 lines. Ryan reviews it.

## Kept from earlier rules
- Captions burned in.
- The search phrase in the first caption line and on screen.
- An end comment-question card. Ryan answers in the comments, so the answer is never in the caption.
- A share line in the video.
- UK/US English, £/$.
- No Indian accents, words or references.
- Fictional companies for skits (Ray's Bakes).
- No AI tag. Never claim the videos are made without AI.
- One take per voice line.

## Slate: Mon 14 to Sun 20 Dec

| Day | Lane | Working title | Joke | Lesson | End question |
|---|---|---|---|---|---|
| Mon 14 | Comedy | "Not on the list" | Git is a nightclub bouncer. `.env` tries to sneak in with the payment key in its pocket. The bouncer checks `.gitignore`: "Name's not down." Ryan once let it in, and Staging still has nightmares. | Put `.env` in `.gitignore` before the first commit. | "First thing in your .gitignore?" |
| Tue 15 | Comedy | "Nan's day off" | A new starter at Ray's Bakes gets admin on the prod database "to save time". Nan the database faints. Backups turn out to be a box labelled "probably fine". | Least privilege for prod; test restoring your backups. | "Ever been given prod access on day one?" |
| Wed 16 | Incident | "How it went down: GitLab 2017" | An infographic with a step counter: a tired engineer, the wrong server, and backups that weren't working. They livestreamed the recovery. | Test restores, not just backups. | "When did you last test a restore?" |
| Thu 17 | Comedy | "The try/catch who wasn't watching" | try/catch is a lifeguard. The promise runs off without `await`, and the lifeguard is looking the other way. | The missing `await`. | "Spot the missing word." |
| Fri 18 | News | "This week in tech" | Pick the week's biggest developer or security story (two sources). Ryan reacts, Prod has opinions. | What developers should actually do about it. | A one-word poll on the story. |
| Sat 19 | Comedy | "The snobby doorman" | CORS is a posh doorman at the API: "You're from port 3000? Not without a note from the server." Ryan installs a browser extension, and it works only on his laptop. | The server sends `Access-Control-Allow-Origin`; the browser enforces it. | "Frontend or backend: whose job is the CORS fix?" |
| Sun 20 | Incident | "How it went down: Knight Capital 2012" | An infographic with a clock. One of eight servers didn't get the new code, and an old feature woke up. | Consistent deploys; delete dead code and flags. | "Do you remove old feature flags?" |

Bench:
- Comedy: AI code that's "almost right" (✅ SO 2025 66% stat allowed, with its source), the five-minute fix, "make it pop", force push, the linter as a nagging aunt, on-call.
- Incidents: AWS S3 2017, left-pad, CrowdStrike 2024, Cloudflare 2019.

## What to measure
For each reel, from Ryan's IG Insights: views, the 3 s hold, % still watching at 10 s, average watch time, shares and follows. Log only numbers Ryan reads off the screen. Compare lanes after two weeks and shift the mix towards the winner.
