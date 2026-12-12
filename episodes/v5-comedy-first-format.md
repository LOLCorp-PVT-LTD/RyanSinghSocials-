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
