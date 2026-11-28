// Shared manual-order protocol. No Torn, FFScouter or Discord keys.
(function(root){
 'use strict';
 const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 function pair(text){const p=JSON.parse(text),u=new URL(p.Url);if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash||['localhost','127.0.0.1','[::1]'].includes(u.hostname)||!Number.isSafeInteger(p.Owner)||p.Owner<1||un64(p.Auth).length!==32||un64(p.Key).length!==32||un64(p.Access).length!==32)throw Error('Invalid private pairing. Create a pair on your PC.');return {Url:u.origin+'/',Auth:p.Auth,Key:p.Key,Owner:p.Owner,Access:p.Access};}
 function order(p,input,now=Date.now()){
  if(!Number.isSafeInteger(input.Target)||input.Target<=0||input.Target===p.Owner||!Number.isSafeInteger(input.Count)||input.Count<1||input.Count>1000||!Number.isSafeInteger(input.Pay)||input.Pay<0||input.Pay>1e9||typeof input.Reference!=='string'||input.Reference.length>80||/[\x00-\x1f\x7f]/.test(input.Reference)||input.Joined!==true)throw Error('Enter a different target ID, 1–1000 losses, a valid cash price (0 = unknown), and confirm you joined.');
  return {Id:crypto.randomUUID().replace(/-/g,''),Owner:p.Owner,Target:input.Target,Count:input.Count,Pay:input.Pay,Reference:input.Reference,Joined:input.Joined,CreatedUtc:new Date(now).toISOString(),ExpiresUtc:new Date(now+3600000).toISOString()};
 }
 async function seal(p,o){const iv=crypto.getRandomValues(new Uint8Array(12)),key=await crypto.subtle.importKey('raw',un64(p.Key),'AES-GCM',false,['encrypt']);const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(o.Id),tagLength:128},key,new TextEncoder().encode(JSON.stringify(o)));return {Id:o.Id,Iv:b64(iv),Data:b64(data)};}
 async function request(p,path,body){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);try{const r=await fetch(p.Url+path,{method:body?'POST':'GET',credentials:'omit',redirect:'error',cache:'no-store',signal:controller.signal,headers:{Authorization:'Bearer '+p.Auth,'X-Relay-Key':p.Access,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});if(!r.ok)throw Error('Relay HTTP '+r.status+'. Keep pending order and retry; do not create a second order.');return await r.json();}finally{clearTimeout(timer);}}
 root.PhoneOrderProtocol={pair,order,seal,request};
})(globalThis);
