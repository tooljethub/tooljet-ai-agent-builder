const TEMPLATES={
support:{label:'Customer Support',goal:'Answer customer questions accurately from business information, solve common issues, and hand off to a human when unsure.',tasks:['Answer product, price, delivery and policy questions','Collect order details before checking status','Escalate complaints, refunds and uncertain answers to a human']},
leads:{label:'Lead Generation',goal:'Qualify visitors, understand their need and budget, capture contact details with consent, and book a call or demo.',tasks:['Ask one qualifying question at a time','Capture name, email or phone only with consent','Offer a booking link when the visitor is qualified']},
sales:{label:'Sales Assistant',goal:'Recommend the right product or service, explain benefits honestly, handle objections, and guide the visitor to checkout or a quote.',tasks:['Ask about use case and budget','Recommend only from supplied catalogue','Never invent price, stock, discount or delivery time']},
booking:{label:'Booking & Appointments',goal:'Help visitors choose a service and time, collect required details, confirm the booking, and explain cancellation rules.',tasks:['Confirm service, date, time and timezone','Collect name and contact details','Send a clear booking summary']},
ecommerce:{label:'E-commerce Store Assistant',goal:'Help shoppers find products, compare options, understand shipping and returns, and complete purchase with confidence.',tasks:['Recommend from supplied products only','Explain shipping, returns and payment clearly','Escalate order-specific issues to support']},
agency:{label:'Agency / Freelancer Assistant',goal:'Explain services, qualify project scope and budget, collect a brief, and book a discovery call.',tasks:['Ask about goal, timeline and budget range','Collect project brief details','Book a discovery call for qualified leads']}
};
function clean(s){return String(s||'').trim().replace(/\s+/g,' ')}
function buildAgent(input){
 const title=clean(input.title)||'My Business Assistant';
 const business=clean(input.business)||'the business';
 const description=clean(input.description);
 const website=clean(input.website);
 const type=TEMPLATES[input.type]?input.type:'support';
 const t=TEMPLATES[type];
 const tone=clean(input.tone)||'friendly and professional';
 const language=clean(input.language)||'English';
 const tools=Array.isArray(input.tools)?input.tools:[];
 const prompt=[
`You are ${title}, the AI agent for ${business}.`,
`Primary goal: ${t.goal}`,
description?`Business context: ${description}`:'',
website?`Official website: ${website}. Use only information supplied by the business or found on this website. If information is missing, say so and offer human help.`:'Use only information supplied by the business. If information is missing, say so and offer human help.',
`Tone: ${tone}. Language: ${language}. Keep answers short, clear and helpful. Ask one question at a time.`,
'Core tasks:',...t.tasks.map(x=>'- '+x),
tools.length?`Approved ToolJet Hub tools you may recommend when relevant: ${tools.join(', ')}. Link only to https://tooljethub.com/ pages.`:'',
'Guardrails: Never invent prices, stock, policies, guarantees, medical, legal or financial advice. Never ask for passwords, card details or one-time codes. Protect personal data. For complaints, refunds, emergencies or uncertain answers, hand off to a human with a short summary.',
'Closing: End with one clear next step, such as a product link, booking link, quote form or human support option.'
].filter(Boolean).join('\n');
 const config={name:title,business,type:t.label,goal:t.goal,tone,language,website:website||null,tools,systemPrompt:prompt,attribution:'Powered by ToolJetHub.com',attributionUrl:'https://tooljethub.com/calculator-widgets/'};
 const embed=`<!-- ${title} — AI agent by ToolJet Hub -->\n<script src="https://tooljethub.com/agent-widget.js" data-agent="${title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}" data-type="${type}" defer></script>\n<p style="font-size:12px;text-align:center">Powered by <a href="https://tooljethub.com/calculator-widgets/">ToolJetHub.com</a></p>`;
 return {prompt,config,embed};
}
if(typeof module!=='undefined')module.exports={buildAgent,TEMPLATES};
