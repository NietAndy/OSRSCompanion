/* 0.5.24.2: updaten kan ook op het inlogscherm als inloggen niet lukt. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let fouten=0;const eis=(n,ok,x)=>{console.log((ok?'OK    ':'FOUT  ')+n+(x?' '+x:''));if(!ok)fouten++;};
const ctx=await b.newContext({viewport:{width:1200,height:900}});
await ctx.addInitScript(()=>{window.__inst=0;window.osrsWin={titel(){},discordInfo:async()=>({ingesteld:true,verplicht:true,dagen:7}),discordLogin:async()=>({error:'Kon de Discord-server van de uitnodiging niet vinden.'}),
 updateCheck:async()=>({huidig:'0.5.24',nieuwste:'0.5.24.2',install:true,url:'https://x'}),updateInstall:async()=>{window.__inst++;return {ok:true,mode:'herstart'};},onUpdateVoortgang:()=>()=>{},updateOpen(){}};
 localStorage.setItem('osrs-gids-tour','1');});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.stack.split('\n').slice(0,3).join(' <- ')));
await p.goto('file://'+require('path').resolve(__dirname,'../app/index.html'));await p.waitForTimeout(2500);
eis('inlogscherm staat open (verplicht)',await p.evaluate(()=>{const s=document.getElementById('loginScr');return !!s&&!s.hidden;}));
eis('knop Controleer op updates staat op het inlogscherm',await p.locator('#loginScr #lgUpd').count()===1);
await p.click('#lgUpd');await p.waitForTimeout(400);
eis('nieuwe versie wordt getoond',/0\.5\.24\.2/.test(await p.textContent('#lgUpdT')));
eis('knop is nu Nu bijwerken',/Nu bijwerken/.test(await p.textContent('#lgUpdGo')));
await p.click('#lgUpdGo');await p.waitForTimeout(400);
eis('bijwerken is gestart',await p.evaluate(()=>window.__inst===1)&&/Klaar/.test(await p.textContent('#lgUpdT')));
eis('geen scriptfouten',errs.length===0,errs.join('|'));
await b.close();console.log(fouten?fouten+' test(s) mislukt':'Alles OK');process.exit(fouten?1:0);})();
