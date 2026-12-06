# Week 01 — distribution copy (one idea → three native executions)

Rules applied (platform-fluency, repurpose-engine, research report §5):
- **Instagram:** the Reel carries the story. The caption's first line is a second hook. The CTA asks for a **send** or a **save**, never a comment-gate bait. Hashtags: 3–5 for search only.
- **Threads:** never post the Reel link alone. Write a native text post (100–250 characters) that opens a question or takes a stance. The video goes in a self-reply. Reply to every answer within 90 minutes.
- **LinkedIn:** upload the video natively with a text post of 900–1,200 characters. The first 150 characters must land before "see more". No external link in the body. No more than 3 hashtags.
- **Offer proximity 0:** no agency or service pitch anywhere.

---

## EP01 · MON · "0.1 + 0.2"

**Instagram**
- Cover text: `TRUE OR FALSE?` + card `0.1 + 0.2 === 0.3`
- Caption:
  > True or false: 0.1 + 0.2 === 0.3 in JavaScript? Answer before the buzzer. 🛎️
  >
  > It's false. 0.1 has no exact binary form, the same way 1/3 has no exact decimal form, so you get 0.30000000000000004.
  > Compare with a tolerance. For money, store whole pence or paise (integers).
  >
  > Save this for your next interview. Interview Academy, every Monday.
  > #javascript #codinginterview #webdevelopment #programming
- Pinned comment: "Bonus: Number.EPSILON only works for values near 1. For bigger numbers, scale the tolerance. Python and Java doubles behave the same way."

**Threads** (native)
> Interview question I'd ask every junior: what does 0.1 + 0.2 === 0.3 return in JavaScript, and why?
>
> No googling. Answer below 👇

Self-reply 30 minutes later: the Reel and a one-line explanation.

**LinkedIn**
> An interview question that catches strong developers: is 0.1 + 0.2 === 0.3 true in JavaScript?
>
> It's false. The result is 0.30000000000000004.
>
> Why: computers store numbers in binary, and 0.1 has no finite binary form, the same way 1/3 has no finite decimal form. The language keeps the nearest value it can.
>
> What the interviewer is really testing:
> → that you know floating point is approximate
> → that you never compare floats with ===
> → that you never store money as floats (use integer minor units like paise or cents)
>
> We turned it into a 30-second cartoon from Room 200. Ms. Grill does not accept "obviously" as an answer.
>
> What's the trickiest "simple" question you've been asked in an interview?
>
> #javascript #softwareengineering #interviews

---

## EP02 · TUE · "Make them ALL pop"

**Instagram**
- Cover text: `MAKE THEM ALL POP!`
- Caption:
  > Every client has said it once. 😩
  >
  > When every button shouts, nobody clicks. Give each screen one hero action: filled → outline → text link.
  >
  > Send this to the designer who's heard "can you make it pop?" this week.
  > #uidesign #uxdesign #webdesign #designtips
- Trial Reel: same cut with hook C ("Spot the mistake. Three seconds."), shown to non-followers only.

**Threads**
> Designers: what's the client request you've heard so many times you could recite it in your sleep?
>
> Mine's "make ALL the buttons pop." 🫠

**LinkedIn**
> "Make ALL the buttons pop."
>
> If you build websites for businesses, you've heard this. It feels like it should increase clicks. Usually it does the opposite.
>
> When three actions look equally important, visitors have to stop and decide, and some leave instead. Hierarchy removes that decision:
> → one primary action per screen (filled)
> → secondary actions quieter (outline)
> → everything else as text links
>
> It's not about making things smaller. It's about making the next step obvious.
>
> Our cartoon designer Zara explains it to Uncle Raj in 30 seconds. He takes it about as well as real clients do.
>
> How do you push back on "make it pop"?
>
> #uxdesign #webdesign #productdesign

---

## EP03 · WED · "If a site can email you your password"

**Instagram**
- Cover text: `YOUR PASSWORD IS: ryan123` 🚩
- Caption:
  > If a website can email you your actual password, that's a red flag. 🚩
  >
  > Good sites never store your password. They store a salted, slow, one-way hash (bcrypt or Argon2) and compare scrambles at login.
  > If a site sent you your real password: change it, and don't reuse it anywhere.
  >
  > Send this to the friend who uses one password for everything.
  > #cybersecurity #passwords #infosec #techtips
- Pinned comment: "All systems in this episode are fictional. Firewall Files is about defence. Use a password manager and turn on 2FA."

**Threads**
> Hot take: "forgot password → here's your password" emails should be treated like a fire alarm.
>
> If a site can send it back, it can read it. Change it, and don't reuse it anywhere.

**LinkedIn**
> If a website can email you your existing password, it is storing it in a readable form.
>
> Properly built systems never keep the password itself. They keep a one-way hash:
> → salted (a unique random value per user, so identical passwords produce different hashes)
> → deliberately slow (bcrypt, scrypt, Argon2), so guessing at scale is expensive
> → compared at login by hashing what you type, never by decrypting
>
> For builders: if your "forgot password" flow sends the old password, fix the storage first, then switch to reset links.
> For everyone else: if you've received one, change that password and don't reuse it.
>
> This week's cartoon: Glitch breaks into a (fictional) vault and finds nothing useful.
>
> #cybersecurity #softwareengineering #security

---

## EP04 · THU · "The AI invented a function"

**Instagram**
- Cover text: `applyDiscountMagic() is not a function`
- Caption:
  > The AI wasn't lying. It was guessing. 🤖
  >
  > Language models predict the most likely next words. Likely isn't the same as true.
  > Give it the docs → ask for sources → run the tests.
  >
  > Save this before you paste your next AI answer into production.
  > #ai #coding #chatgpt #programming

**Threads**
> AI Threads question: what's the first thing you check when an AI hands you code?
>
> Mine: does the function it called actually exist. 😅

*(This question format was observed on @thepracticaldev. Our wording is our own, and it's tied to the episode.)*

**LinkedIn**
> An AI assistant once gave me cart.applyDiscountMagic(). Confident, well formatted, and completely made up.
>
> That's not the model lying. Language models generate the most likely next words. A plausible function name is "likely". Whether it exists in your codebase is a different question, and one the model can't answer without your code or docs.
>
> What reduces this in practice:
> → give the model the real docs or files (grounding)
> → ask it to cite where each API comes from
> → run tests before trusting anything
>
> AI writes likely. You check true.
>
> Our robot Botley learns this the hard way in 30 seconds.
>
> #ai #softwaredevelopment #engineering

*(The first line is framed as the cartoon's scenario. Before posting, Ryan should edit it into a real first-person experience or phrase it as "Our robot Botley once…", so nothing claims an experience that didn't happen.)*

---

## EP05 · FRI · "It works on my machine"

**Instagram**
- Cover text: `IT WORKED ON MY MACHINE`
- Caption:
  > Every developer has said it at least once. 🫠
  >
  > Fix: ship a container, not your laptop. Your app, its runtime and its libraries in one image that runs the same everywhere.
  >
  > Tag the teammate who deploys on Fridays. Actually, send it to them. 👀
  > #docker #devops #programmerhumor #developers

**Threads**
> Confession thread: what's the worst "it works on my machine" you've ever caused?
>
> Wrong Node version counts. Deploying at 5:59 PM on a Friday counts double.

**LinkedIn**
> "It works on my machine" is a statement about environments, not code.
>
> Your laptop has a specific runtime version, OS libraries and config. Production has different ones. The bug lives in the difference.
>
> Containers close that gap by packaging the app with its runtime and dependencies into one image. The image that passed your tests is the one that runs in production.
>
> A minimal Node example:
> FROM node:22
> COPY . .
> RUN npm ci
> CMD ["node","app.js"]
>
> Still not deploying on a Friday, though.
>
> #devops #docker #softwareengineering

---

## EP06 · SAT · "Just one small change"

**Instagram** (Sat 2:30 PM IST)
- Cover text: `BETA, JUST ONE SMALL CHANGE 🙏`
- Caption:
  > Every developer has an Uncle Raj. 📱
  >
  > Scope creep is when "small changes" keep landing on a fixed job. Write down what's in, what's out, and quote anything new as new.
  >
  > Send this to the dev who's fixing a family website for free this weekend.
  > #freelancing #webdeveloper #developerlife #programmerhumor

**Threads** (Sat 10:00 AM IST)
> Weekend confession: what's the "small change" request that ate your entire Saturday?
>
> Family requests count double. 🙏

**LinkedIn** (Sat 12:00 PM IST)
> "Just one small change" is the most expensive sentence in client work.
>
> Each change touches design, code, testing, and sometimes something that already worked. One at a time they look free. Together they're a second project.
>
> What keeps it fair for both sides:
> → a written scope: what's included and what isn't
> → new requests get a new estimate before work starts
> → changes agreed in writing, not in a voice note
>
> This weekend's cartoon: Ryan vs Uncle Raj's 47 WhatsApp messages.
>
> How do you handle change requests without souring the relationship?
>
> #freelancing #projectmanagement #softwaredevelopment

---

## EP07 · SUN · "What happens when you type a URL"

**Instagram** (Sun 12:30 PM IST)
- Cover text: `WHAT HAPPENS WHEN YOU PRESS ENTER?`
- Caption:
  > Classic interview question, explained by a London bike courier. 🚲
  >
  > URL → DNS finds the address → connect + TLS (the padlock) → HTTP request → HTML → CSS/JS/images → the page renders.
  >
  > Interview extra mile: mention DNS caching and HTTP/3 (QUIC).
  > Save this one for interview week.
  > #webdevelopment #networking #codinginterview #howtheinternetworks
- Pinned comment: "The IP in the video is from a range reserved for documentation, so it doesn't point at any real site."

**Threads** (Sun 10:00 AM IST)
> Sunday question for the devs: in an interview, how deep do you go on "what happens when you type a URL"?
>
> I stop at render. Some people start at the keyboard interrupt. 😅

**LinkedIn** (Sun 12:00 PM IST)
> "What happens when you type a URL and press Enter?" is still one of the best interview questions, because there's no single right depth.
>
> The core path:
> → DNS turns the name into an address (often from cache)
> → the browser connects and negotiates TLS, which is where the padlock comes from
> → it sends an HTTP request and gets HTML back
> → it fetches CSS, JavaScript and images, then renders the page
>
> Good candidates give that path in 30 seconds. Great ones then pick one step and go deep: caching, HTTP/3, rendering.
>
> Our courier Dash does the trip in this week's cartoon.
>
> #webdevelopment #softwareengineering #interviews

---

## Weekend Threads rituals (in addition to the episode posts)
- **SAT evening:** "What broke this week?" Community ritual. Reply to everyone.
- **SUN evening:** a "this or that" poll ("Monorepo or polyrepo?") plus a teaser frame of Monday's card.
