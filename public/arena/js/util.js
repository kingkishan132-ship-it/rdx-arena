export const $=(s,r=document)=>r.querySelector(s);
export const wait=ms=>new Promise(r=>setTimeout(r,ms));
export const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
export const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
export const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
export const f=n=>Math.round(n).toLocaleString("en-US");
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
export function countUp(el,to,ms=900){if(!el)return;if(RM){el.textContent=f(to);return}const t0=performance.now();(function s(n){const t=Math.min(1,(n-t0)/ms);el.textContent=f(to*(1-Math.pow(1-t,3)));if(t<1)requestAnimationFrame(s)})(t0)}
export const pick=a=>a[Math.floor(Math.random()*a.length)];
export async function countdown(){const cd=document.createElement("div");cd.className="cd";document.body.appendChild(cd);for(const n of[3,2,1]){cd.innerHTML=`<span>${n}</span>`;await wait(650)}cd.remove()}
export const sha=async s=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,"0")).join("");