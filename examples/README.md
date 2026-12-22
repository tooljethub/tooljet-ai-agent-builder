# Examples

Real examples produced by this repository's own `builder.js` — no invented
output. Regenerate any of them with:

```js
const { buildAgent } = require("../builder.js");
const result = buildAgent({ /* inputs from the example */ });
console.log(result.prompt, result.config, result.embed);
```

- [ecommerce-support-agent.md](ecommerce-support-agent.md) — an e-commerce
  store assistant ("Shop Helper" for "Demo Store"): inputs, the exact
  generated system prompt, JSON config and embed code, plus how to test it
  before publishing.

Rules every example follows: bring your own API key through your server
secrets (never in public page code, chat, or this repo), the agent must
not invent prices/stock/policies, and uncertain or sensitive cases hand
off to a human. See [../docs/free-api-guide.md](../docs/free-api-guide.md).
