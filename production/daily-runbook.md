# Daily runbook (run by the daily scheduled task, ~13:47 IST)

Goal: tomorrow's episode is rendered, hosted and queued on Buffer before tomorrow's first slot (08:15 IST).

## Steps
1. **Repo.** Work in `LOLCorp-PVT-LTD/RyanSinghSocials-` on `main`. Commits are authored by `RyanC0des` (`145003153+LOLCorp-PVT-LTD@users.noreply.github.com`). No co-author or session trailers.
2. **Pick tomorrow's episode** from `episodes/week-NN-scripts.md` (week 01: EP02 Tue … EP07 Sun). If the week runs out, write next week's 7 scripts first using the bible (`bible/show-bible.md`) and a fresh research pass. Never invent statistics, creators, links or view counts.
3. **Research check (light).** A quick look at what's current for the topic, so captions aren't stale. Instagram / Threads / LinkedIn only.
4. **Voice.** ElevenLabs, `eleven_v4`, voice IDs from the bible (Ryan = Adam `RvkTdIwoi5JhIEEpMJ9q`). Emotion tags on every line. **One take per line (`generations_count: 1`)**, about 550 credits per episode. Check `account_get_usage` first, and stop if fewer than 2,000 credits remain.
5. **Audio edit.** Copy `production/ep01/build_audio.py` and adapt the LINES/GAP tables. Must end ≤ 29.7 s.
6. **Animate.** Copy `production/ep01/index.html` + `render.js`. Reuse the rigs in `characters/`. Build the episode's own set and props. Render stills first and look at them, then do the full render.
7. **QC gate** (`production/workflow.md`): 30.0 s, 1080×1920, 24 fps, H.264/AAC, −14 LUFS ±1. Hook text ≤ 6 words, readable muted. Captions match VO. Code on screen is correct, with ligatures off. No gradients. Fictional systems only.
8. **Host.** Copy the MP4, cover and SRT to `media/week-NN/` and push. Use the jsDelivr URL pinned to the commit SHA, and check that it returns 200 `video/mp4`.
9. **Schedule on Buffer** (org "My organization"), times in IST (+05:30):

   | Channel | ID | Weekday | Sat | Sun |
   |---|---|---|---|---|
   | LinkedIn | `6b1593275ead0a865d34aadb` | 08:15 | 12:00 | 12:00 |
   | Threads | `6b1594065ead0a865d34b13d` | 12:30 | 10:00 | 10:00 |
   | Instagram reel | `6b1592fb5ead0a865d34a9a3` | 19:00 (18:00 on IPL days) | 14:30 | 12:30 |

   - **Instagram:** `type: reel`, `shouldShareToFeed: true`, `isAiGenerated: true` (AI voices). No `firstComment`, since the free plan rejects it, so put any bonus line in the caption.
   - **Threads:** a 2-item thread. Item 1 is the question (text only). Item 2 is a one-line lead-in plus the video.
   - **LinkedIn:** native video plus 900–1,200 characters, no links, max 3 hashtags.
   - Free plan limit: 10 scheduled posts. Only queue tomorrow's 3.
10. **Polls (true/false or A/B episodes).** Buffer can't create polls, so:
    - **Instagram Story:** render a Story image with the question and a clear area for the sticker. Schedule it 30 min before the reel as `type: story` with `schedulingType: notification`, so Ryan gets a reminder and adds the poll sticker himself.
    - **Threads:** don't schedule the morning question. Tell Ryan the exact poll text to post himself at the Threads slot. Then schedule a separate Threads post with the answer and the video, 15 min after the reel.
    - A poll episode uses 4 scheduled posts instead of 3.
11. **Caption rules.** Write like a person, not a brand. Use 0 emojis by default, and never more than 1. Don't use "Did you know", "Stop scrolling" or "Watch till the end". Use 3–5 specific hashtags on Instagram (topic + audience, e.g. `#javascript #codinginterview`), max 3 on LinkedIn, and none on Threads. No agency pitch. Never claim the videos are made without AI. "Hand-coded" refers only to Ryan's own software.
12. **Log.** Append one line to `production/log.md`: date, episode, Buffer post IDs, credits used, any QC flags. Flag any on-screen code for Ryan's review.
