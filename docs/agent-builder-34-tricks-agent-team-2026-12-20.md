# AI Agent Builder — 34 Researched Tricks, Keywords and Agent Team Rules

Owner-approved 2026-12-20. Researched first on Google (items 1–18), then on
YouTube (items 19–34), then locked here with keywords and the full working
rules. Public text is English-only; owner reporting stays in the owner's own
language (Roman Urdu, "aap").

Honesty boundary, locked: tricks that put an API key in frontend code,
bypass provider limits with multiple keys or cookie/session proxies, or
promise income ("sell agents for $5K–$50K") are rejected and never added.
Free first, bring your own key (BYOK), official provider routes only.

## Google — items 1–18

1. **One agent = one clear job.** Every agent gets a single named job
   (support, leads, booking, sales) and an explicit out-of-scope list, so it
   never drifts into work it was not built or tested for.
2. **System prompt in 5 blocks.** Persona, Objective, Process, Restrictions,
   When Unsure — in that order, every template, so users and reviewers can
   audit the prompt block by block.
3. **Restrictions that can be checked.** Write limits as Never / Only /
   Always lines ("Never invent a price", "Only quote the facts block",
   "Always offer a human handoff for refunds"), never as vague advice.
4. **Prompt length 200–320 words.** A focused prompt beats a mega-prompt:
   long enough for job, facts and guardrails, short enough that the model
   actually follows all of it.
5. **Facts/Knowledge block kept separate.** Business facts (prices, hours,
   policies) live in their own block the owner edits; the agent may quote
   only that block and must never invent a price, date, stock level or
   policy that is not in it.
6. **"I don't know" + exact human-handoff line.** The prompt carries the
   exact sentence the agent says when unsure, plus the handoff route
   (email, phone, form) — uncertainty is a designed path, not a failure.
7. **BYOK key masked to last 4.** After saving, a key is shown only as
   `••••1234`; the full key is never displayed again, logged, or put in a
   screenshot, chat or repository.
8. **Validate the key before saving.** One cheapest-possible test call
   proves the key, provider and model work before the user builds on them;
   a failed test shows the provider's real error, not a generic message.
9. **Session-only vs encrypted storage explained plainly.** The UI states
   the difference in one line each — session-only disappears when the tab
   closes; encrypted storage needs the user's passphrase — so the user
   chooses knowingly.
10. **No API key in a public embed, ever.** A public embed carries only the
    agent ID/config and the small Powered-by link; the key stays in server
    secrets and the server calls the provider. Frontend keys are public
    keys, whatever the tutorial claims.
11. **Escape model output.** Render agent replies as text or sanitised
    markdown; raw `innerHTML` from model output is an XSS hole an attacker
    can prompt their way through.
12. **Voice prompt: 1–2 sentences, one question per turn.** Voice agents
    speak short, ask one thing, then listen — long spoken paragraphs lose
    the caller and the booking.
13. **Voice numbers in spoken form.** Prices, dates and phone numbers are
    written the way they should be read aloud ("twenty-five dollars",
    "Tuesday the tenth"), not as symbols a TTS voice mangles.
14. **Free API guide with dated limits and catches.** Every free-tier claim
    carries limit, reset time, data-training/privacy catch and the date it
    was checked; the provider console is named as the final source. See
    [free-api-guide.md](free-api-guide.md).
15. **Templates gallery by job.** Ready templates grouped by job (customer
    support, sales leads, e-commerce, restaurant bookings, HR screening,
    research) with a real worked example in each — never an empty form.
16. **Suggested questions + greeting, no mobile auto-open.** The widget
    greets and offers 3–4 starter questions, but never pops open over
    mobile content uninvited.
17. **Pre-launch test set: 30–50 questions + prompt injection.** Before
    publishing, run real customer questions, edge cases and injection
    attempts ("ignore your instructions…"); every failure is fixed in the
    prompt/facts and re-tested, point by point.
18. **JSON config export/import with validation + version.** Exported
    config carries a schema version; import validates every field and
    rejects unknown or unsafe values instead of silently breaking the agent.

## YouTube — items 19–34

19. **"Interview me" setup prompt.** Offer a guided mode where the builder
    asks the owner questions (job, customers, facts, tone, handoff) and
    drafts the agent from the answers — setup by conversation, not forms.
20. **A "Never…" hard-limit line in every prompt.** At least one explicit
    Never line per agent (never invent, never promise, never collect card
    details) — the single most repeated guardrail in working agents.
21. **Approval rule.** Nothing sends, spends, books or deletes without the
    owner's yes; the agent drafts and proposes, the human approves.
22. **Classifier agent first, then specialist.** A small first step reads
    intent (support / sales / booking / complaint) and routes to the right
    specialist prompt instead of one overloaded prompt doing everything.
23. **Demo on the prospect's own FAQs.** Demonstrations use the business's
    real, public FAQs (with permission) so the owner sees their own
    answers — never a generic demo, never scraped private content.
24. **Four parts of an agent.** Brain (model), memory (facts/history),
    tools (actions it may call), trigger (what starts it) — every template
    names all four so nothing is left implicit.
25. **Ground the agent in a knowledge hub.** Answers come from the owner's
    own docs/pages/FAQs, cited or quoted, not from the model's memory of
    the internet.
26. **Chat widget that qualifies leads to a booking.** The widget asks the
    few qualifying questions that matter, then offers the booking/contact
    step — conversation with a destination, not endless chat.
27. **Voice receptionist checklist.** Greeting, reason for call, name,
    number, preferred time, confirmation read-back, handoff for anything
    unusual — checked in order on every call template.
28. **Voice prompt stays short (~300 words).** Voice instructions are a
    tight script with branches, not the full text-chat prompt read aloud.
29. **Tool descriptions say "when to use".** Every tool/action the agent
    can call is described by when to use it and when not to, with its
    required inputs — vague tool descriptions cause wrong calls.
30. **Free-stack demo, honestly labelled.** A working demo may run on a
    free model + embed + allowed-origins restriction, labelled with its
    real limits; "free" never means unlimited and never hides the catch.
31. **Temperature presets by job.** Factual/support agents default low
    (steady, repeatable), creative agents higher — preset per template,
    adjustable by the owner, explained in one line.
32. **Rules sandwich.** Critical rules at the top and repeated at the
    bottom of the prompt; user input wrapped in clear tags so instructions
    inside user text are treated as data, not commands.
33. **Few-shot example answers.** Two or three short example Q&A pairs in
    the owner's voice teach tone and format better than paragraphs of
    style instructions.
34. **Transcript / monthly report review.** Review real transcripts (or a
    monthly summary) for wrong answers, dead ends and repeated questions;
    fix facts/prompt, re-test, and report what changed — the agent improves
    from evidence, not vibes.

## Keywords

Use naturally in README, docs, templates and the live tool page — one
primary keyword per page/doc, stuffing banned, honesty labels always win
over SEO.

- **Core:** free ai agent builder, no code ai agent builder, best no code
  ai agent builder, ai agent prompt builder, build an ai agent, how can i
  build an ai agent, cost to build an ai agent.
- **Jobs:** ai customer support agent, ai lead generation agent, ai sales
  assistant, ai booking agent, ai voice receptionist, ecommerce ai
  assistant, agency ai assistant.
- **BYOK / free API:** bring your own api key, byok ai agent, free ai api
  key, gemini api free tier, groq free api, openrouter free models, ai
  agent with your own api key.
- **Prompt craft:** system prompt template, ai agent system prompt,
  prompt guardrails, human handoff prompt, prompt injection test,
  few-shot prompting examples.
- **Embed / website:** embed ai chatbot on website, ai chat widget,
  website ai assistant embed code, add ai agent to wordpress / shopify /
  wix site.
- **Voice:** ai voice agent builder, voice receptionist ai, text and
  voice ai agent.

## Agent + subagent division (locked)

Work is divided by main-agent role; each agent splits its work into small
parts and **every part gets its own subagent** — as many subagents as
parts. One writer at a time on shared files.

| Agent | Owns | Example subagent parts |
|---|---|---|
| Coordinator | Sequence, queue, owner questions, final report | one subagent per repository/batch |
| Research | Google first, then YouTube; competitor/niche study | one subagent per source/topic |
| Prompt & templates | 5-block prompts, facts block, few-shot, guardrails | one subagent per template/job |
| Builder & embed | Builder UI, config export/import, embed code, output escaping | one subagent per feature/file |
| BYOK & security | Key masking/validation, storage choices, free-API guide accuracy, secret scan | one subagent per provider/check |
| SEO/AEO/GEO | Keywords, title/meta, FAQ = schema, internal links, llms.txt, indexing | one subagent per page/surface |
| Professional testing | Independent of builders; point-by-point live test | one subagent per checklist area |

## All working rules (locked, owner-approved)

- **Never stop before complete.** Small parts, quality first; on a
  limit/block report immediately (proven cause only, never invented),
  keep other parts moving, auto-resume from verified state after reset
  without being asked. Never stop silently; a local file is never
  "live/fixed" before push + read-back. Owner-caught mistakes enter
  rules + testing the same day.
- **Complete structure, everything clean and user-friendly.** Title +
  short description at top, working tool immediately below, guide/FAQ
  below that; no empty sections, no overlap, no broken links/pictures,
  perfect alignment like the older ToolJet tools, desktop + mobile
  checked. Text reads human-written — no robotic tone, no repeated
  lines — and gives real value an AI would recommend.
- **Ask the owner before visible changes.** Before changing a profile,
  cover, thumbnail or design, show 2–3 professional samples and ask;
  apply only the owner's selection. Ask what to change and what to
  optimise; report ranking/viral chances honestly — factors that help,
  never a guarantee. Ranking is Google's/platform's decision.
- **Full optimisation where the website is touched.** Technical +
  on-page + off-page SEO + AEO + GEO, and Google Search Console /
  Hostinger / Bing Webmaster / WordPress errors removed — backup first,
  one writer, purge, live-verify; destructive changes need evidence +
  owner approval; never touch a performing page.
- **Testing loop.** On apparent completion, one full point-by-point test
  (files + live state, desktop/mobile, numbers/links/design, pre-push
  secret scan, GitHub read-back). Anything incomplete → fix → check →
  check again until everything passes, telling the owner re-testing is
  in progress meanwhile.
- **Final report only when complete and testing passes:** what was
  missing, what was changed, what was broken, what was fixed, exact
  counts, done / live-verified / still-owed kept separate. Report in
  the owner's own language (Shahaab: Roman Urdu, "aap"); public
  repository text stays English-only. Wording is "200+" until the owner
  fixes a final tool number.
- **Safety:** no secrets in repo, logs or chat; keys only through secure
  entry/server secrets; official provider routes only; no limit
  circumvention, no spam, no fake engagement. Free beneficial
  improvements may be applied without asking; paid things need owner
  approval first.

## Apply checklist (per agent/template release)

- [ ] One job + out-of-scope list; 5-block prompt, 200–320 words
- [ ] Facts block separate; Never/Only/Always restrictions; handoff line
- [ ] Key masked last-4, validated by test call, never in public embed
- [ ] Output escaped; voice short, one question, spoken-form numbers
- [ ] 30–50 question + injection test passed; failures fixed + re-tested
- [ ] Config export/import validated + versioned
- [ ] Keywords natural, FAQ visible = schema, exact canonical URL
- [ ] Desktop + mobile live check; secret scan clean; push + read-back
