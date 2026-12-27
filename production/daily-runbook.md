# Daily runbook (run by the daily scheduled task, ~08:17 UK)

Goal: tomorrow's episode is rendered, hosted and queued on Buffer before tomorrow's first slot (13:00 UK).

## Cadence: one video a week, every Sunday (Ryan, 27 Dec — overrides "daily" everywhere below)
After EP25 (Mon 28 Dec) there is **one episode per week, posted on Sunday** on LinkedIn, Threads and Instagram, using the Sun column of the slot table. Nothing on other days. The scheduled task fires on Saturdays (~08:17 UK) and makes Sunday's episode. Take the next row of the **Weekly Sunday queue** in `episodes/v5-comedy-first-format.md`.

## Story first, with a flash-forward hook (Ryan, 22 Dec — overrides older format notes)
Ryan's note on EP20 v1: "there's no actual story… it just feels like out of context clip". Every episode from now on is a short story, not a string of labelled lines:
- **Want + obstacles:** Ryan wants one clear thing (ship a button, survive on-call…). 3 obstacles, each caused by the one before. A payoff the story earned.
- **The hook IS the ending, cut off.** Open on the climax moment (same audio takes as the ending), and cut hard right before the payoff (tape-stop/glitch) to a "N DAYS/HOURS EARLIER" card. No separate POV/hook-text overlay.
- **Return to the same moment** at the end. Replay the exact same clip, and this time play through to the payoff.
- **A tag after the payoff** is welcome (EP20: "2,000 YEARS LATER", an old Ryan, the same young PM, the same question, "…Two days… tops."). Use our own title-card art, never a copy of a show's card.
- At least 2 locations. A day/time chip so viewers can track time. 30–45 s is fine if every beat moves the story.
- Keep title cards and key text out of the watermark badge's spots (y≈1010 and y≈1556).
- Reference: `production/ep20/` (v2).

## Steps
1. **Repo.** Work in `LOLCorp-PVT-LTD/RyanSinghSocials-` on `main`. Commits are authored by `RyanC0des` (`145003153+LOLCorp-PVT-LTD@users.noreply.github.com`). No co-author or session trailers.
2. **Pick tomorrow's episode.** From 19 Dec: every sketch follows **"The EP14 pattern" checklist** in `episodes/v5-comedy-first-format.md` (at least 6 of 8 boxes ticked), and the mix is mostly sketches. From 17 Dec (Ryan, 16 Dec): **v6 relatable-first rules** at the top of `episodes/v5-comedy-first-format.md`, and tomorrow's row of its **v6 slate**. In short: a moment the viewer has lived through, the payoff in frame 1 (cold open, no set-up before the first laugh), sketches 12–25 s, incidents ≤ 35 s, news ≤ 25 s, lesson light, human work roles, share line that names a person type. The v6 rules override the v5 rules and every older hook rule below (fear-led opener, answer at 20 s, re-hooks, gag rhythm) wherever they conflict. When the v6 slate runs out, write the next rows from the v6 bench in the same shape (Ryan, 16 Dec: use the bench ideas; don't ask him for stories, but use any he volunteers). The v5 notes that follow still apply where v6 says nothing:
   - Comedy reels don't need a fear-led opener or a 20 s answer.
   - Real incidents and news may name real companies, using only primary-source facts.
   - Length is 15–45 s by lane.
   - The look is simplified.

   The week-02 story slate is retired (W2-1 = EP08, W2-2 = EP09 was made and then pulled by Ryan before posting). When the v5 slate runs out, write the next 7 rows in the same mix (~4 comedy, 1 incident, 1–2 news) from fresh research. Never invent statistics, creators, links or view counts.
   - **News days:** search the last 48 h for the biggest developer or security story and confirm it with ≥ 2 credible sources (the company's own statement or advisory plus a reputable outlet). Cite them in the caption.
   - **Incident days:** script only from the primary post-mortem or regulator document. Cite it on screen and in the caption. No attack how-to.
3. **Research check (light).** A quick look at what's current for the topic, so captions aren't stale. Instagram / Threads / LinkedIn only.
4. **Voice.** ElevenLabs, `eleven_v4`, voice IDs from the bible (Ryan = Adam `RvkTdIwoi5JhIEEpMJ9q`). Emotion tags on every line. **One take per line (`generations_count: 1`)**, about 550 credits per episode. Check `account_get_usage` first, and stop if fewer than 2,000 credits remain.
4b. **Humour.** Follow the humour pass at the end of `episodes/week-01-scripts.md`: a gag every ~5 s, flat short punchlines, one background sight gag per scene, and an end button that loops on a laugh.
4a. **Hooks.** Use the v2 hook rules at the end of `episodes/week-01-scripts.md`:
    - Frame 1 is mid-action, with the stake readable on mute.
    - The first spoken words land within 1.5 s and say what's at stake for the viewer.
    - No character knowledge is needed to get it.
    - The loop stays open until 20 s or later.
    - Use a different hook pattern from yesterday's.

    - **Say "Ryan" (Ryan, 19 Dec).** Whenever another character talks *to* Ryan, at least one of their lines uses his name, "Ryan", in the spoken line (and so in the captions), ideally early in the video. E.g. "Ryan, this is how they teach us at uni." Check the script before voicing: if Ryan is in the episode and nobody says "Ryan", rewrite a line.
    - **No Indian accents, words or references (Ryan, 9 Dec).** Use the voices in the bible (all British/American). No "beta", "ji", "nani", "uncle-ji", "chai", 🙏, Hindi, IST, rupees/paise, festivals, cricket, Bollywood. Before voicing, grep the script for these; before posting, check the SRT and caption. The bakery is Ray's Bakes, the database is Nan, the owner is Uncle Ray.
    - **Lead with the fear (Ryan, 8 Dec).** The first spoken line and the hook text name what the viewer stands to lose, as a loss to *them*: their account, money, data, job, app, weekend or reputation. Second person, present tense, concrete. E.g. "Your password is already on a hacker's list." / "This one line could empty your shop's till." / "Your AI just shipped a bug to every customer." Pre-written week hooks that open on a joke or a character get rewritten into this shape, and the joke moves to the second beat.
    - **The fear must be true.** It's a real risk, stated as a risk ("could", "if"), never an invented statistic, a fake breach or incident, a named real company or person, or a claim the episode doesn't back up. The fix arrives by the end, so the viewer leaves safer, not just scared. No real-world tragedies, no health or safety scares, no "you'll be fired" doom about jobs or AI replacing people.

    - **Question + stake, answer late (9 Dec, from EP01 vs EP02 data).** Frame 1 asks something the viewer answers in their head (a quiz, "which one…", "why does…"). The answer lands at 20 s or later. See "Hook upgrades v3" in `episodes/week-01-scripts.md`.
    - **One lane:** developers and people learning to code. Security, AI and freelancing are framed for developers. No pure design or business episodes for now.
    - **Keep the question on screen** as a small sticky chip (top third) from 3 s until the answer lands. EP03's chart lost about half its viewers by ~10 s, as the middle started.
    - **Two re-hooks before the answer (Ryan, 10 Dec, from EP06's retention chart).** EP06 lost about half its viewers by ~10 s and then fell slowly to about a quarter at 30 s. EP03 looked the same. So the danger zone is 5–12 s, and the slow leak continues until the answer.
      - **Re-hook 1 at ~6–8 s, before the 10 s drop.** Do a hard pattern interrupt: a new shot or a punch-in, a sound hit, and one new on-screen line (≤ 6 words, also spoken) that raises the stakes or narrows the question. Examples: "Hint: it's not the code." / "Two are fine. One isn't." / a character confidently gives the wrong answer and gets buzzed: "Wrong. Still sure?"
      - **Re-hook 2 at ~14–17 s.** Show progress toward the answer and a reason to stay for it: a countdown on the chip ("ANSWER IN 5"), a step counter ("3/6"), or a wrong guess knocked out, so the viewer has one option left to doubt.
      - **The answer still lands at 20 s or later**, and each re-hook is paid off in the video. No fake teases ("you won't believe…"), no "wait for it", no invented numbers ("90% get this wrong").
      - Write the two re-hooks into the script's time table (time, spoken line, on-screen line, visual change, SFX) before voicing, and budget their seconds. Cut a middle line rather than drop a re-hook.
    - **Middle beats under 4 s each.** No character introductions. A new character's first line moves the story on.
    - **End on a comment question (Ryan, 9 Dec).** Last 3 s (about 27–30 s): a card with a *new* follow-up question on the same topic. Make it one people can answer in one word, a number or A/B/C, and that a viewer who just learned the lesson can get right. A character asks it out loud, e.g. Ms. Grill: "Your turn. Comments." **No separate end card (15 Dec, retention):** EP11's curve fell from ~50% to ~15% the moment its static end card appeared. So the question card replaces the lesson card *inside the scene* while the characters stay on, and the last beat is a character's punchline or reaction (ideally one that loops back to the hook). Order: answer → question (spoken + on screen) → final gag. Nothing static after the last joke; tail ≤0.5 s. Don't put the answer anywhere in the video or caption: Ryan replies to comments as they come in and posts the answer himself. Never "comment YES if…" or "comment for a link" (Instagram demotes engagement bait). The same question opens the caption's last line and is Threads item 1.
    - **End on a share line**, a reason to send it to one specific person, in both the last card and the caption. It must be *in the video*: one small line under the comment question on the in-scene question card. EP03 had it only in the caption and got 0 shares.

    For new weeks, write 3 hook options per episode, score them (fear stake clear on mute in 1 s, true, specific, different from yesterday's pattern), and use the best. Check it isn't "Did you know", "Stop scrolling" or a slow intro.
5. **Audio edit.** Copy `production/ep01/build_audio.py` and adapt the LINES/GAP tables. Sketch 12–25 s, news ≤ 25 s, incident ≤ 35 s (v6, 16 Dec). The audio script sets DUR to speech end + 0.7 s.
6. **Animate.** Copy `production/ep01/index.html` + `render.js`. Reuse the rigs in `characters/`. Build the episode's own set and props. Render stills first and look at them, then do the full render.
6a. **Finish + watermark (Ryan, 19 Dec): every video, no exceptions.** Don't mux by hand any more. From `production/epNN` run `../tools/finish.sh build/frames.mp4 build/mix.wav build/epNN.mp4`. It does the usual audio chain plus a ryansingh.co watermark burned into the pixels (re-encoded, never `-c:v copy`): a faint diagonal ryansingh.co pattern over the whole frame (over the characters too), a readable ryansingh.co badge that jumps between 4 spots every 3 s, and copyright metadata. Look at 3–4 stills of the finished file: if the badge hides on-screen text in this episode's layout, move the prop, not the watermark. Never publish a video without the watermark.
7. **QC gate** (`production/workflow.md`): length as planned for the lane, 1080×1920, 24 fps, H.264/AAC, −14 LUFS ±1. Hook text ≤ 6 words, readable muted. Captions match VO. Code on screen is correct, with ligatures off. No gradients. Fictional systems only. ryansingh.co watermark visible (pattern + moving badge). If Ryan is spoken to, someone says "Ryan".
8. **Host.** Copy the MP4, cover and SRT to `media/week-NN/` and push. **jsDelivr no longer works** for this repo: the repo is over its 50 MB package limit, and from 12 Dec it returns 403. Use the raw GitHub URL pinned to the commit SHA: `https://raw.githubusercontent.com/LOLCorp-PVT-LTD/RyanSinghSocials-/<sha>/media/week-NN/<file>.mp4`. Check it returns 200 with the right content-length. Then call Buffer `upload_asset` with that raw URL (and `name` = the file name). Since 15 Dec, `create_post` only takes video by asset id, so attach `{video: {id: <asset id>}}` to all three posts (the same id works for LI, the Threads item 2 and IG). If `upload_asset` returns a permissions error, the connector needs reconnecting: don't post, log it and tell Ryan.
9. **Schedule on Buffer** (org "My organization"). **Target audience: UK + US first, not India** (Ryan, 7 Dec). Buffer's account timezone is Asia/Kolkata, so always write `dueAt` with an explicit UK offset: `+00:00` in winter (GMT), `+01:00` from the last Sunday of March to the last Sunday of October (BST). Each slot is picked to land in UK daytime/evening AND US-East morning/lunch:

   | Channel | ID | Weekday (UK) | Sat (UK) | Sun (UK) | = US East |
   |---|---|---|---|---|---|
   | LinkedIn | `6b1593275ead0a865d34aadb` | 13:00 | 14:00 | 14:00 | 08:00 / 09:00 |
   | Threads | `6b1594065ead0a865d34b13d` | 15:00 | 15:00 | 15:00 | 10:00 |
   | Instagram reel | `6b1592fb5ead0a865d34a9a3` | 21:30 | 21:30 | 21:30 | 16:30 |

   - **Instagram time test (Ryan, 18 Dec):** reels now go out at 21:30 UK every day. EP14 went out at 22:15 UK and got ~1,000 views in its first hour. Log the actual IG send time and Ryan's first-hour views for each reel. After about 5 reels, compare them with the 18:00 ones and keep or revert.
   - **Writing for a UK/US audience:** UK/US spelling and references, £ or $, English-language hashtags only (no city or India-specific tags), no location tags. Keep the cast as it is (it's the show), but don't add India-only references to captions.
   - **Instagram:** `type: reel`, `shouldShareToFeed: true`, no AI content tag (Ryan's call, 6 Dec; don't set `isAiGenerated`). No `firstComment`, since the free plan rejects it, so put any bonus line in the caption.
   - **Threads:** a 2-item thread. Item 1 is the question (text only). Item 2 is a one-line lead-in plus the video.
   - **LinkedIn:** native video plus 900–1,200 characters, no links, max 3 hashtags.
   - Free plan limit: 10 scheduled posts. Only queue tomorrow's 3.
10. **Formats: no Stories, ever.** Instagram = Reel. Threads = text post or thread with the video. LinkedIn = native video post.
    **Polls (true/false episodes):** Buffer can't create polls, so the only poll is an optional Threads poll that Ryan posts himself at the Threads slot (give him the exact text). In that case, schedule the Threads video post 15 min after the reel, as the answer, instead of the 2-item thread.
11. **Caption rules.** Write like a person, not a brand. Use 0 emojis by default, and never more than 1. Don't use "Did you know", "Stop scrolling" or "Watch till the end". Use up to 5 specific hashtags on Instagram (5 is Instagram's hard cap; see 11a), max 3 on LinkedIn, and none on Threads. No agency pitch. Currency is British (£, pence) or US ($, cents). Never use rupees/paise. Never claim the videos are made without AI. "Hand-coded" refers only to Ryan's own software.
11a. **Search (SEO) on every post.** Researched on 6 Dec 2026. Most of the sources are marketing blogs, so treat the details as direction, not fact. The LinkedIn hashtag point comes from LinkedIn's own team.
    - **Pick one search phrase per episode** that people actually type, e.g. "JavaScript interview question", "floating point", "password hashing". Use plain words, not jargon-only terms.
    - **Instagram:**
      - Search reads the caption, the on-screen text and the spoken audio. Public posts from professional accounts can also be indexed by Google.
      - **The first line of the caption must contain the search phrase** in natural wording. It also works as the Google snippet.
      - Repeat the phrase and 1–2 related terms once more in the body. No keyword stuffing.
      - **Put the phrase on screen** too: a small topic label (e.g. "JAVASCRIPT INTERVIEW") from 0 s, alongside the hook text.
      - **Say it in the voice line** in the first 8 s, where it sounds natural.
      - **Hashtags (researched 14 Dec 2026, see `research/2026-12-14-hashtag-research.md`):**
        - Instagram's hard cap is **5** (Help Center + @creators, 18 Dec 2025). More than 5 means the caption won't post. Use exactly 5 when they're all relevant.
        - Hashtags categorise the reel and help search. They don't boost reach (Mosseri). Watch time, shares and sends do that. Don't promise growth from tags.
        - Mix: 1–2 comedy-lane tags + 2–3 topic tags + at most 1 broad tag. Put them in the caption, never in a comment.
        - Comedy-lane pool (active on Instagram's coding-humour page, Dec 2026): `#codingmemes #developermemes #codinghumor #programmermemes #devhumor #developerlife`
        - Topic pools: Git `#git #github`, DB `#database #sql`, DevOps `#devops #devopsengineer #sysadmin`, security `#infosec #cybersecuritytips #ethicalhacking`, web `#webdev #frontend #javascript`, careers `#softwareengineer #juniordeveloper`.
        - Seasonal (Dec only, if the episode really fits): `#adventofcode`.
        - Never use: #followforfollow, #like4like, #tagsforlikes, #mustfollow, #hacking (flagged as spam-adjacent), or giant generic tags (#tech, #technology, #love, #instagood). Rotate the sets; don't paste the same 5 every day.
      - Burned-in captions stay on.
    - **Threads:**
      - Set **one topic tag per post** with Buffer `metadata.threads.topic`. Use the most specific one people browse, e.g. "JavaScript", not "Tech".
      - Put the phrase in the first sentence. No hashtags in the text.
    - **LinkedIn:**
      - LinkedIn ranks posts by meaning. Its team says hashtags don't affect distribution, but people can click them to search.
      - Put the search phrase in the first 150 characters, before "see more". Keep 0–3 hashtags.
      - Set the video `title` to the search phrase.
    - **Profile (one-off, Ryan does this by hand):** put the keywords in the Instagram *name* field, which is searchable, e.g. "Ryan Singh | Coding Cartoons". Use the same wording in the bio.
12. **Log.** Append one line to `production/log.md`: date, episode, Buffer post IDs, credits used, any QC flags. Flag any on-screen code for Ryan's review.

## Comments and community (Ryan, 13 Dec)
Ryan wants comments answered. Buffer's MCP tools can't read or post comments: there's no Community or comments tool, only posts, ideas, tags, templates and metrics. So each daily run:
1. Calls `list_posts` with `status: ["sent"]`, `includeMetrics: true` for the last 7 days. If the metrics scope is refused, skip this and say so.
2. Lists every post with comments, by platform and episode, in the summary for Ryan.
3. Gives Ryan short, ready-to-paste replies for each episode's comment question, using the "Answer for comment replies" in that episode's log row. The tone is human and specific: thank them for the specific point, answer, add one extra tip. No emoji spam, no "check my bio", no links, nothing copy-pasted identically across many comments.
4. If Ryan pastes comments into the chat, draft a reply for each one. Never invent comments or reply counts.
