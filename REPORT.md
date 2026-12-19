# Report — AI Agent Builder tool + repository (2026-12-19)

## Video check
Reel by Vedanshi Kaushik, caption “AI agent in 10s...”: enter business website, select customer support or lead generation, create agent, embed on website/WhatsApp, no coding. Platform name is gated behind comment/DM; transcript does not name it. Do not copy claims like “10 seconds” or earnings promises.

## Can we build it? Yes — both tool + repository
1. Website tool: user gives title, business name, description, website, agent type, tone, language. AI recommendations/prompt builder returns professional system prompt, JSON config and embed code.
2. Repository: open templates, builder logic, BYOK API route, embed widget, examples. Users build with our tools/repo; embed keeps small Powered by ToolJetHub.com backlink.
3. Own API: use existing ToolJet AI endpoint for “AI Improve Prompt” with daily limit; repository users can bring their own key and pay provider directly. Never expose our key in browser/repo.

## Market
Chatbase/Voiceflow/Botpress style builders charge monthly by credits/conversations; free tiers are small/trial. Open-source BYOK builders exist, so differentiation is: 204 specialist calculators + embed widgets + business templates + free prompt builder + backlink distribution.

## Free or paid? Recommendation: FREE first, paid later
Free wins now: more users, embeds, backlinks, repeat visits, Q&A/social distribution, trust. Paid too early kills adoption and Pakistan payout is still a friction.
Free: prompt builder, 6 templates, config, embed, small attribution, limited AI improvements.
Paid later only after demand: remove branding, WhatsApp, lead inbox/CRM, analytics, human handoff, team seats, higher limits, done-for-you setup.

## Built package
- index.html — professional tool, title+short description top, tool immediately below, guide/free-vs-paid/8 FAQ below, old design tokens, no offers schema.
- builder.js — 6 templates (support, leads, sales, booking, e-commerce, agency), guardrails, config, embed with attribution.
- test.js — PASS 21 assertions x3.
- repo/README.md + repo/AI-RULES.md — repository scaffold ready to publish as tooljethub/tooljet-ai-agent-builder.

## Deploy owed (parent browser)
Create GitHub repo + push, deploy website tool page, wire AI endpoint with limit, registry/search/llms/Rank Math, backup, purge, live desktop+mobile verify, Q&A/social posts. Do not claim live until verified.
