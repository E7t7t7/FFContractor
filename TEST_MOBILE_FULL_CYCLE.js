// Actual generated worker + host across full document replacements. Offline fixtures only.
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require(process.env.FF_PLAYWRIGHT_MODULE||'playwright');
let source=fs.readFileSync('FFContractor.user.js','utf8');
source=source.replace('// FF_TEST_EXPORT_POINT',`window.__fullMobileStart=async()=>{apiKey='0123456789ABCDEF';setSession(apiKey);activateLedger();claims=[{id:9,order_number:'FIXTURE',state:'active',target_player_id:2,slots_claimed:2,slots_delivered:0,expires_at:Math.floor(Date.now()/1000)+900}];buildPanel();opened=true;tab='Mobile Session';render();panel.querySelector('#ff-mobile-torn-key').value='0123456789ABCDEF';panel.querySelector('#ff-mobile-home-off').checked=true;panel.querySelector('#ff-mobile-heal').checked=true;for(const item of FFMobileCore.meds)panel.querySelector('#ff-mobile-item-'+item.id).checked=true;await startMobile(9);};`);
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.FF_BROWSER_EXECUTABLE?{executablePath:process.env.FF_BROWSER_EXECUTABLE}:{})});
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());let documents=0;
 await p.route('**/*',route=>{
  const path=new URL(route.request().url()).pathname;documents++;
  const shared=`<script uid="1" name="Fixture"></script><div id="sidebar"><a href="/profiles.php?XID=1">Fixture</a></div>`;
  let body='Fixture home';
  if(path==='/item.php')body=`<a class="medical-category-icon">Medical</a><ul><li data-item="67"><span class="name">First Aid Kit</span><span id="quantity"></span><button aria-label="Use First Aid Kit" onclick="heal()">Use First Aid Kit</button><span id="medical-result"></span></li></ul><script>function paint(){document.getElementById('quantity').textContent='x'+(localStorage.getItem('kits')||10)}function heal(){if(localStorage.getItem('hospital')!=='1')throw Error('Duplicate or unnecessary medicine');localStorage.setItem('hospital','0');localStorage.setItem('kits',String(Number(localStorage.getItem('kits')||10)-1));localStorage.setItem('medicalUntil',String(Math.max(Date.now(),Number(localStorage.getItem('medicalUntil')||0))+900000));localStorage.setItem('heals',String(Number(localStorage.getItem('heals')||0)+1));document.getElementById('medical-result').textContent='You use your First Aid Kit on your wounded leg.';paint()}paint()</script>`;
  if(path==='/page.php')body=`<button id="join" onclick="joinFight()">Start Fight</button><div class="playerArea_fixture"><div id="weapon_melee" role="button" aria-label="Attack with Pillow" onclick="pillow()"><img alt="Pillow">Pillow</div></div><div class="playerArea_fixture"><div id="weapon_melee" class="defender_fixture" role="button">Melee</div></div><div id="result"></div><script>let hits=0,joined=false;function joinFight(){if(joined)throw Error('Duplicate join');joined=true;document.getElementById('join').remove();localStorage.setItem('joins',String(Number(localStorage.getItem('joins')||0)+1));localStorage.setItem('energy',String(Number(localStorage.getItem('energy')||50)-25))}function pillow(){if(!joined)throw Error('Pillow before join');hits++;localStorage.setItem('pillow',String(Number(localStorage.getItem('pillow')||0)+1));if(hits===2){localStorage.setItem('losses',String(Number(localStorage.getItem('losses')||0)+1));localStorage.setItem('hospital','1');document.querySelectorAll('.playerArea_fixture').forEach(e=>e.remove());document.getElementById('result').textContent='Fixture lost to Target.';}if(hits>2)throw Error('Extra Pillow click')}if(localStorage.getItem('hospital')==='1'){document.getElementById('join').remove();document.querySelectorAll('.playerArea_fixture').forEach(e=>e.remove());document.getElementById('result').textContent='You cannot attack anyone while you are in hospital.';}</script>`;
  return route.fulfill({contentType:'text/html',body:'<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">'+shared+body});
 });
 await p.addInitScript(()=>{
  window.confirm=()=>true;
  window.PDA_httpGet=async url=>{
   const u=new URL(url),hospital=localStorage.getItem('hospital')==='1',profile={id:1,name:'Fixture',status:{state:hospital?'Hospital':'Okay',until:hospital?Math.floor(Date.now()/1000)+2280:0}};
   const obj=u.pathname.includes('/account/balance')?{player_id:1}:u.hostname==='ffscouter.com'?{claims:[{id:9,order_number:'FIXTURE',target_player_id:2,state:'active',slots_claimed:2,slots_delivered:0,expires_at:Math.floor(Date.now()/1000)+900}]}:{profile,bars:{energy:{current:Number(localStorage.getItem('energy')||50)}},perks:{},cooldowns:{medical:Math.max(0,Math.ceil((Number(localStorage.getItem('medicalUntil')||0)-Date.now())/1000))}};
   return {status:200,responseText:JSON.stringify(obj)};
  };
 });
 await p.addInitScript({content:'document.addEventListener("DOMContentLoaded",function(){'+source+'},{once:true});'});
 await p.goto('https://www.torn.com/index.php');await p.waitForFunction(()=>!!window.__fullMobileStart);await p.evaluate(()=>window.__fullMobileStart());
 try{await p.waitForFunction(()=>{const s=window.FFMobileLossCycle?.getState();return s?.stage==='complete'||s?.stage==='paused';},{},{timeout:90000});}catch(error){console.error('Last state',await p.evaluate(()=>window.FFMobileLossCycle?.diagnostics?.()));throw error;}
 const result=await p.evaluate(()=>({state:window.FFMobileLossCycle.getState(),losses:Number(localStorage.getItem('losses')||0),joins:Number(localStorage.getItem('joins')||0),pillow:Number(localStorage.getItem('pillow')||0),heals:Number(localStorage.getItem('heals')||0),session:JSON.parse(localStorage.getItem('ff-mobile-loss-host-v1'))}));
 assert.equal(result.state.stage,'complete',JSON.stringify(result.state));assert.equal(result.losses,2);assert.equal(result.joins,2);assert.equal(result.pillow,4);assert.equal(result.heals,2);assert.equal(result.session.local.length,2);assert(documents>=5,'No document navigation exercised');assert.deepEqual(errors,[]);
 console.log('MOBILE FULL CYCLE PASSED: actual generated host/worker, two fights with repeated Pillow hits, medical recovery, document reinjection and two distinct receipts. All pages/API responses synthetic; no live actions.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
