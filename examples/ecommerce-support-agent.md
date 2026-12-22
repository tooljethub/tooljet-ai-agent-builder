# Example: E-commerce Support Agent

A complete worked example. The prompt, config and embed code below are the
exact output of `buildAgent()` in [`../builder.js`](../builder.js) for the
inputs shown — regenerate them yourself to verify.

## Inputs

| Field | Value |
|---|---|
| Agent title | Shop Helper |
| Business name | Demo Store |
| Business description | Sells shoes online with delivery, returns and size guidance. |
| Website | https://example.com |
| Agent type | E-commerce Store Assistant |
| Tone | friendly and professional |
| Language | English |
| Approved tools | ROAS Calculator, Profit Margin Calculator |

## Generated system prompt

```text
You are Shop Helper, the AI agent for Demo Store.
Primary goal: Help shoppers find products, compare options, understand shipping and returns, and complete purchase with confidence.
Business context: Sells shoes online with delivery, returns and size guidance.
Official website: https://example.com. Use only information supplied by the business or found on this website. If information is missing, say so and offer human help.
Tone: friendly and professional. Language: English. Keep answers short, clear and helpful. Ask one question at a time.
Core tasks:
- Recommend from supplied products only
- Explain shipping, returns and payment clearly
- Escalate order-specific issues to support
Approved ToolJet Hub tools you may recommend when relevant: ROAS Calculator, Profit Margin Calculator. Link only to https://tooljethub.com/ pages.
Guardrails: Never invent prices, stock, policies, guarantees, medical, legal or financial advice. Never ask for passwords, card details or one-time codes. Protect personal data. For complaints, refunds, emergencies or uncertain answers, hand off to a human with a short summary.
Closing: End with one clear next step, such as a product link, booking link, quote form or human support option.
```

## Generated JSON config

```json
{
  "name": "Shop Helper",
  "business": "Demo Store",
  "type": "E-commerce Store Assistant",
  "goal": "Help shoppers find products, compare options, understand shipping and returns, and complete purchase with confidence.",
  "tone": "friendly and professional",
  "language": "English",
  "website": "https://example.com",
  "tools": [
    "ROAS Calculator",
    "Profit Margin Calculator"
  ],
  "attribution": "Powered by ToolJetHub.com",
  "attributionUrl": "https://tooljethub.com/calculator-widgets/"
}
```

(The full config also carries the `systemPrompt` field with the prompt
above; it is omitted here only to avoid printing it twice.)

## Generated embed code

```html
<!-- Shop Helper — AI agent by ToolJet Hub -->
<script src="https://tooljethub.com/agent-widget.js" data-agent="shop-helper" data-type="ecommerce" defer></script>
<p style="font-size:12px;text-align:center">Powered by <a href="https://tooljethub.com/calculator-widgets/">ToolJetHub.com</a></p>
```

## Test it before publishing

1. Ask 20 real customer questions (sizes, delivery times, returns).
2. Confirm the agent never invents a price, stock level or policy — if the
   answer is not in your supplied facts, it must say so and offer a human.
3. Confirm order-specific, refund and complaint cases hand off to support.
4. Connect your own API key only through your server/hosting secret
   settings — never in the embed, public page code, chat, or a repository.
   See [../docs/free-api-guide.md](../docs/free-api-guide.md).
