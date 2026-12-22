# UI Patterns and Benchmark Notes (2026-12-22)

Pattern notes for this builder, written in our own words. Nothing here is
copied from the projects named, and none of them is part of this
repository's stack today: the builder is vanilla HTML/CSS/JS with no build
step. Re-verify licences before adopting anything.

## KokonutUI — AI-chat UI patterns (reference only)

[KokonutUI](https://github.com/kokonut-labs/kokonutui) is a React +
Tailwind + shadcn component registry; its free registry is MIT, while
**Kokonut Pro is paid and is not MIT — never copy Pro components.**
Patterns worth re-implementing in our own CSS/JS (now, vanilla; later, if
a React version is built):

- A single prominent prompt input with the primary action attached, so
  the next step is never ambiguous.
- Explicit tool/action approval states: proposed, approved, rejected —
  the user always sees what the agent is about to do.
- Citations/sources shown next to generated claims, not hidden in a log.
- A model selector that names cost/limits honestly instead of hiding them.

## Bklit UI — chart patterns (reference only)

[Bklit UI](https://github.com/bklit/bklit-ui) provides animated React
chart components (MIT) via a shadcn registry; **Bklit Studio is
proprietary — do not copy Studio.** For a future usage/analytics
dashboard, the transferable ideas are: animate chart entry once, keep the
final values readable without animation, and always pair a chart with its
data table. No chart library is added to the current vanilla page.

## Manus.ai — competitor benchmark (not a dependency)

Manus.ai is a paid autonomous AI agent service with limited free-tier
credits. It is not installable into this repository or a website, and it
offers no free API to embed. The honest comparison:

| | This builder | Manus-style paid agent |
|---|---|---|
| Cost model | Free prompt/config/embed; bring your own API key and pay your provider directly | Subscription/credits paid to the agent service |
| What you get | A system prompt, JSON config and embed code you own and can move | A hosted agent that runs tasks for you |
| Data | Your key stays in your server secrets; nothing is sent to us | Tasks and files go to the service — never give it accounts, secrets or customer data |
| Best for | Businesses that want a support/sales/booking assistant on their own site | Delegating open-ended research/office tasks |

Benchmark patterns worth learning from, in our own words: break a request
into visible steps, lead with the deliverable, and show the cost of a run
before it starts. No fake claims: this builder does not run autonomous
tasks, and the comparison above says so plainly.

## Animation on the current page

The demo page uses a small [anime.js](https://github.com/juliangarnier/anime)
(MIT, version pinned) feedback animation on the Build button: transform
only, no layout shift, skipped entirely when the visitor prefers reduced
motion, and a no-op if the library fails to load. One animation engine
per surface — Motion would only enter the picture with a React rebuild.
