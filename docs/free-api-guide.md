# Use Your Own Free API — Easy Step-by-Step Guide

Yes, it is easy. You do **not** need to share your API key with ToolJet Hub, paste it into chat, or put it in public website code.

## Safest way

1. Build your agent prompt with ToolJet Hub.
2. Create your own free account with one provider below.
3. Create an API key in that provider's official console.
4. Store the key only in your server/hosting environment variables or your platform's secret settings.
5. Your website calls your server, and your server calls the AI provider. Visitors never see the key.
6. Set usage alerts and a spending limit where the provider allows it.
7. Test with real questions before publishing.

Never put an API key in browser JavaScript, WordPress page content, a GitHub repository, screenshots, chat, email, or social media. If a key is exposed, delete/revoke it immediately and create a new one.

## Option 1 — Google Gemini API (recommended for beginners)

1. Open Google AI Studio: https://aistudio.google.com/
2. Sign in with your Google account.
3. Open **Get API key** / **API Keys**.
4. Create a key in a new or existing project.
5. Copy it once and save it in your server secret settings as `GEMINI_API_KEY`.
6. Choose a model marked free in AI Studio and check your project's exact limits at https://aistudio.google.com/rate-limit

Limits checked 19 Dec 2026: Gemini free limits vary by model and project and are measured by requests per minute, input tokens per minute, and requests per day. Some current Flash/Flash-Lite models are free; flagship models may not be. Your AI Studio dashboard is the final source. Extra keys in the same project do not add quota.

Privacy note: Google's free-tier terms may use submitted content to improve products. Do not send passwords, payment details, private customer records, or other sensitive data through a free tier. Read the provider terms before production use.

## Option 2 — Groq

1. Open https://console.groq.com/
2. Create/sign in to your GroqCloud account.
3. Open **API Keys** and create a key.
4. Save it only as a server secret named `GROQ_API_KEY`.
5. Check exact limits in **Settings → Limits**.

Limits checked 15–19 Dec 2026: Groq's Free Plan listed main chat models at 10 requests/minute, 100 requests/day, 8,000 tokens/minute, and 200,000 tokens/day. Limits apply to the whole organization, not each key, and can change. Your console Limits page is authoritative.

## Option 3 — OpenRouter free models

1. Open https://openrouter.ai/
2. Create/sign in to your account.
3. Open **Keys** and create an API key.
4. Save it only as a server secret named `OPENROUTER_API_KEY`.
5. Choose a model whose ID ends in `:free`, or the free router if available.

Limits checked 19 Dec 2026: free models allow 20 requests/minute and 50 requests/day without a credit purchase. Accounts that have bought at least $10 of credits in total receive 1,000 free-model requests/day. The daily reset is 00:00 UTC. Free models rotate, so check the live model list before launch.

## Which one should I choose?

- **Easiest start:** Gemini, especially if you already use Google.
- **Fast replies:** Groq, within its smaller daily free allowance.
- **Many model choices:** OpenRouter free models, with model rotation.

Free tiers are for starting, testing, and low traffic. They are not unlimited and limits can change. For a busy business agent, use a paid provider plan with billing alerts and a hard budget cap.

## Connect it safely

Your public embed should contain only the agent ID/config and the small “Powered by ToolJetHub.com” link. It must never contain your API key.

Safe flow:

`Visitor → your website embed → your server endpoint → AI provider`

Unsafe flow:

`Visitor browser → AI provider with your visible API key`

If you use WordPress/Shopify/Wix/Webflow without a custom server, use a platform secret/connector feature or a small serverless endpoint. Do not paste the key into a page builder field that visitors can view.

## Final checklist

- [ ] Key created in the provider's official console
- [ ] Key stored only in server secrets/environment variables
- [ ] Spending/usage alert enabled where available
- [ ] Free model and exact dashboard limits checked
- [ ] No sensitive customer data sent to a free tier
- [ ] Agent tested with 20 real questions
- [ ] Human handoff works for refunds, complaints, and uncertain answers
- [ ] Small Powered by ToolJetHub.com link remains visible on the free embed
