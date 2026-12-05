let playwright;try{playwright=require('playwright');}catch(_){playwright=require('C:/Users/grootest/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');}
const {chromium}=playwright;const path=require('path'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
// Iedereen 0 gram: loting plek 1-3 invoeren en tonen, zonder punten te veranderen.
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:360,height:800}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('dialog',d=>d.dismiss());
  await page.route('https://**',r=>r.abort());
  await page.goto(pathToFileURL(path.join(__dirname,'..','index.html')).href);
  const voor=await page.evaluate(()=>{
   const d=getData();
   d.vissers=[['a','Jan','Vries'],['b','Johan','Bos'],['c','Theo','Dam'],['e','Kees','Eik']].map(([id,voornaam,achternaam])=>({id,voornaam,achternaam}));
   d.competities=[{id:'l',naam:'__los__',type:'los'}];
   d.wedstrijden=[{id:'w',naam:'St Nicolaaswedstrijd',datum:'2026-12-05',competitieId:'l',vakken:[]}];
   d.uitslagen=d.vissers.map((v,i)=>({id:'u'+v.id,wedstrijdId:'w',visserId:v.id,stekNummer:String(i+1),gewicht:0,afwezig:false}));
   saveData(d);
   const p=berekenPuntenWedstrijd('w',getData());
   openInvoer('w',false);gaVerderVanuitControle();
   return p;
  });
  await page.evaluate(()=>{setNulLoting(0,'v:a');setNulLoting(1,'v:b');setNulLoting(2,'v:c');opslaanUitslag(false);});
  const na=await page.evaluate(()=>({p:berekenPuntenWedstrijd('w',getData()),top:getNulLotingTop(getData().wedstrijden[0],getData()),
   img:JSON.stringify(getUitslagImageSections(getData().wedstrijden[0],getData()))}));
  assert.deepEqual(na.p,voor);
  assert.deepEqual(na.top.map(e=>e.naam),['Jan Vries','Johan Bos','Theo Dam']);
  assert.deepEqual(JSON.parse(na.img).flatMap(x=>x.rows.map(r=>r.place)),[1,2,3,4]);
  await page.evaluate(()=>{nav('los',false);showLosDetail('w',false);});
  assert.deepEqual(await page.locator('#los .rank:visible, [id^=los] .rank:visible').allInnerTexts(),['1','2','3','4']);
  if(process.env.SHOTS){await page.screenshot({path:process.env.SHOTS+'/scherm.png',fullPage:true});
   await page.evaluate(()=>openUitslagImagePreview('w'));
   const [dl]=await Promise.all([page.waitForEvent('download'),page.evaluate(()=>downloadUitslagImage())]);await dl.saveAs(process.env.SHOTS+'/beeld.png');}
  await page.evaluate(()=>{nav('welcome');renderWelcomeDashboard();});
  assert((await page.locator('.wh-uitslag').innerText()).includes('Theo Dam'));
  // gewicht boven 0: loting vervalt
  assert.equal(await page.evaluate(()=>{const d=getData();d.uitslagen[0].gewicht=100;return getNulLotingTop(d.wedstrijden[0],d).length;}),0);
  assert.deepEqual(errors,[]);
  console.log('PASS: loting bij 0 gram');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
