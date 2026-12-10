/* 0.5.25: drie nieuwe quests van Quest Month (A New Leaf, Rag and Bone Man III, The Graveyard). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let fouten=0;const eis=(n,ok,x)=>{console.log((ok?'OK    ':'FOUT  ')+n+(x?' '+x:''));if(!ok)fouten++;};
const ctx=await b.newContext({viewport:{width:1440,height:1000}});
await ctx.addInitScript(()=>{window.osrsWin={titel(){},discordInfo:async()=>({ingesteld:false}),discordLogin:async()=>({})};localStorage.setItem('osrs-gids-login','skip');localStorage.setItem('osrs-gids-tour','1');});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../app/index.html'));await p.waitForTimeout(2500);
const n=await p.evaluate(()=>QUESTS.length);eis('192 quests in de lijst',n===192,String(n));
const q=await p.evaluate(()=>['A New Leaf','Rag and Bone Man III','The Graveyard'].map(x=>QUESTS.find(y=>y.n===x)));
eis('alle drie staan erin',q.every(Boolean));
const namen=await p.evaluate(()=>QUESTS.map(x=>x.n));
const ontbreekt=q.flatMap(x=>x.q).filter(x=>!namen.includes(x));
eis('alle vereiste quests bestaan in de lijst',ontbreekt.length===0,ontbreekt.join(','));
eis('The Graveyard: Sailing 65 en Master',q[2].sk.Sailing===65&&q[2].d==='M');
eis('Nieuws opent zonder fout',await p.evaluate(()=>{window.OSRSShell.go('nieuws');return !document.getElementById('nieuws').hidden;}));
eis('geen scriptfouten',errs.length===0,errs.join('|'));
await b.close();console.log(fouten?fouten+' test(s) mislukt':'Alles OK');process.exit(fouten?1:0);})();
