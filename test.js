const {buildAgent,TEMPLATES}=require('./builder.js');
let n=0;function ok(c,m){n++;if(!c)throw new Error(m)}
for(let r=0;r<3;r++){
 const a=buildAgent({title:'Shop Helper',business:'Demo Store',description:'Sells shoes in Pakistan and UAE.',website:'https://example.com',type:'ecommerce',tone:'friendly',language:'English',tools:['ROAS Calculator']});
 ok(a.prompt.includes('Shop Helper'),'title');ok(a.prompt.includes('Never invent prices'),'guardrail');ok(a.prompt.includes('tooljethub.com'),'tool link');ok(a.embed.includes('Powered by'),'attribution');ok(a.config.type==='E-commerce Store Assistant','type');
 const b=buildAgent({});ok(b.prompt.includes('My Business Assistant'),'default');ok(Object.keys(TEMPLATES).length===6,'templates');
}
console.log(`PASS ${n} assertions x3`);
