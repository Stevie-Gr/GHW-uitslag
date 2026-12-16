let playwright;try{playwright=require('playwright');}catch(_){playwright=require('C:/Users/grootest/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');}
const {chromium}=playwright;const path=require('path'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
// Serie aanpassen: aantal wedstrijden + beste X wijzigen, Eindstand na het ingestelde aantal, 'geen prijs' alleen voor beheerders.
(async()=>{
 const browser=await chromium.launch({channel:process.env.PW_CHANNEL||'msedge',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:360,height:800}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://**',r=>r.abort());
  await page.goto(pathToFileURL(path.join(__dirname,'..','index.html')).href);
  const open=(tab,admin)=>page.evaluate(([tab,admin])=>{isAdmin=admin;nav('serie',false);showSerieDetail('s1',tab,false);},[tab,admin]);
  await page.evaluate(()=>{
   const d=getData();
   d.vissers=[['a','Jan','Vries'],['b','Piet','Bos']].map(([id,voornaam,achternaam])=>({id,voornaam,achternaam}));
   d.competities=[{id:'s1',naam:'Kerstserie',type:'serie',telBeste:4,seizoen:'2026',vissers:['a','b']}];
   d.wedstrijden=[1,2].map(n=>({id:'w'+n,naam:'Kerstserie wedstrijd '+n,datum:'2026-11-2'+n,competitieId:'s1',serieWedstrijdNummer:n,gebruiktVakken:true,vakken:[{vakId:'v'+n,naam:'A',vissers:n===1?['a','b']:['a']}]}));
   d.uitslagen=[['w1','a'],['w1','b'],['w2','a']].map(([w,v])=>({id:w+v,wedstrijdId:w,visserId:v,gewicht:3000,afwezig:false}));
   saveData(d);
  });
  const stand=()=>page.evaluate(()=>serieStandNaam('s1'));
  assert.equal(await stand(),'Tussenstand');
  await open('uitslagen',false);
  assert.equal(await page.getByRole('button',{name:'Serie aanpassen'}).count(),0);
  await open('uitslagen',true);
  await page.getByRole('button',{name:'Serie aanpassen'}).click();
  await page.fill('#serie-edit-totaal','2');await page.fill('#serie-edit-beste','3');
  await page.locator('#serie-detail').getByRole('button',{name:'Opslaan'}).click();
  assert(/tussen 1 en 2/.test(await page.locator('#serie-edit-err').innerText()));
  await page.fill('#serie-edit-totaal','1');await page.fill('#serie-edit-beste','1');
  await page.locator('#serie-detail').getByRole('button',{name:'Opslaan'}).click();
  assert(/al 2 wedstrijden/.test(await page.locator('#serie-edit-err').innerText()));
  await page.fill('#serie-edit-totaal','2');await page.fill('#serie-edit-beste','2');
  await page.locator('#serie-detail').getByRole('button',{name:'Opslaan'}).click();
  assert.deepEqual(await page.evaluate(()=>{const s=getData().competities[0];return [s.wedstrijdenTotaal,s.telBeste]}),[2,2]);
  assert.equal(await stand(),'Eindstand');
  await open('punten',true);
  assert.equal(await page.locator('#serie-detail .geen-prijs').count(),1);
  assert(/Piet/.test(await page.locator('#serie-detail tr',{has:page.locator('.geen-prijs')}).innerText()));
  await open('punten',false);
  assert.equal(await page.locator('#serie-detail .geen-prijs').count(),0);
  // nog een wedstrijd te gaan: niemand is al afgevallen
  await page.evaluate(()=>{const d=getData();d.competities[0].wedstrijdenTotaal=3;saveData(d);});
  assert.equal(await stand(),'Tussenstand');
  await open('punten',true);
  assert.equal(await page.locator('#serie-detail .geen-prijs').count(),0);
  // financien volgt het aantal van de serie
  assert.equal(await page.evaluate(()=>FinanceCore.seriesProgress({competities:[{type:'serie',naam:'X',seizoen:'2026',wedstrijdenTotaal:2}],wedstrijden:[],uitslagen:[],vissers:[],finance:{entries:[],years:{}}},{id:'p',title:'X',date:'2026-11-21',totalMatches:6}).total),2);
  assert.deepEqual(errors,[]);
  console.log('PASS: serie aanpassen');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
