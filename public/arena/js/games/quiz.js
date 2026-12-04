import {$,wait,rnd,shuffle} from "../util.js";import {burst,shake} from "../fx.js";
const pick=a=>a[Math.floor(Math.random()*a.length)],L="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const WORDS=["BRAIN","SMART","LOGIC","POWER","MATCH","QUICK","SOLVE","THINK","FOCUS","SKILL","SPEED","LEVEL","CLEAR","PLANET","SCHOOL","FRIEND","GARDEN","WINTER","BRIDGE","CASTLE"];
const NAMES=["Asha","Ravi","Meera","Karan","Priya","Arjun","Neha","Dev"];
function nums(r,sp=10){const s=new Set([r]);let g=0;while(s.size<4&&g++<200){const d=r+rnd(-sp,sp);if(d>=0)s.add(d)}let k=1;while(s.size<4)s.add(r+sp+k++);return shuffle([...s].map(String))}
const wordsOpts=w=>{const s=new Set([w]);while(s.size<4)s.add(pick(WORDS));return shuffle([...s])};
export const WORD=[
{name:"Vocabulary",gen:()=>{const w=pick(WORDS),i=rnd(0,w.length-1),s=new Set([w[i]]);while(s.size<4)s.add(L[rnd(0,25)]);return{text:w.slice(0,i)+"_"+w.slice(i+1),r:w[i],opts:shuffle([...s])}}},
{name:"Spelling",gen:()=>{const w=pick(WORDS),s=new Set([w]);let g=0;while(s.size<4&&g++<100){const i=rnd(0,w.length-2);s.add([w.slice(0,i)+w[i+1]+w[i]+w.slice(i+2),w.slice(0,i)+w.slice(i+1),w.slice(0,i)+w[i]+w.slice(i)][rnd(0,2)])}while(s.size<4)s.add(w+L[rnd(0,25)]);return{text:"Correct spelling?",r:w,opts:shuffle([...s])}}}];
export const PAT=[{name:"Pattern",gen:lv=>{const t=rnd(0,2),d=rnd(2,5+lv);let a=rnd(1,9),s=[],r;
if(t===0){for(let i=0;i<4;i++)s.push(a+d*i);r=a+d*4}else if(t===1){const m=rnd(2,3);a=rnd(1,4);for(let i=0;i<4;i++)s.push(a*m**i);r=a*m**4}else{for(let i=0;i<4;i++)s.push(a+d*i*(i+1)/2);r=a+d*10}
return{text:s.join(", ")+", ?",r,opts:nums(r,Math.max(4,Math.round(r/5)))}}}];
export const LOGIC=[
{name:"Logic",gen:()=>{const n=shuffle(NAMES).slice(0,4),t=Math.random()<.5;return{text:`${n[0]} is taller than ${n[1]}. ${n[1]} is taller than ${n[2]}. Who is the ${t?"tallest":"shortest"}?`,r:t?n[0]:n[2],opts:shuffle(n)}}},
{name:"Logic",gen:()=>{const k=rnd(3,7),s=new Set();while(s.size<3)s.add(rnd(2,12)*k);let x;do x=rnd(10,90);while(x%k===0);const a=shuffle([...s,x]);return{text:"Odd one out: "+a.join(", "),r:x,opts:shuffle(a.map(String))}}},
{name:"Logic",gen:lv=>{const m=rnd(2,4),c=rnd(1,9),x=rnd(2,12+lv*3),r=x*m+c;return{text:`Rule: multiply by ${m}, then add ${c}. Input ${x}. Output?`,r,opts:nums(r,8)}}}];
export const NEXUS=[
{name:"Maths",gen:()=>{const p=pick([10,20,25,50,75]),b=rnd(2,20)*20,r=p*b/100;return{text:`${p}% of ${b} = ?`,r,opts:nums(r,Math.max(5,Math.round(r/4)))}}},
{name:"Maths",gen:lv=>{const x=rnd(2,12+lv*3),a=rnd(2,9),c=rnd(1,15);return{text:`${a}x + ${c} = ${a*x+c}.  x = ?`,r:x,opts:nums(x,6)}}},
{name:"Maths",gen:()=>{const k=rnd(2,9),a=rnd(2,7),b=a+rnd(1,6),r=b*k;return{text:`Ratio ${a} : ${b}. If the first is ${a*k}, the second is?`,r,opts:nums(r,8)}}}];
export const CIPHER=[
{name:"Cipher",gen:lv=>{const w=pick(WORDS),s=rnd(1,3+lv),c=[...w].map(ch=>String.fromCharCode((ch.charCodeAt(0)-65+s)%26+65)).join("");return{text:`Letters moved forward by ${s}. Decode: ${c}`,r:w,opts:wordsOpts(w)}}},
{name:"Cipher",gen:()=>{const w=pick(WORDS.slice(0,15)),r=[...w].reduce((a,c)=>a+c.charCodeAt(0)-64,0);return{text:`A=1, B=2, C=3\u2026 Sum of ${w}?`,r,opts:nums(r,8)}}}];
export const QUANT=[
{name:"Sequence",gen:()=>{const v=[rnd(1,5),rnd(2,6)];for(let i=2;i<6;i++)v.push(v[i-1]+v[i-2]);return{text:v.slice(0,5).join(", ")+", ?",r:v[5],opts:nums(v[5],Math.max(5,Math.round(v[5]/6)))}}},
{name:"Sequence",gen:()=>{const k=rnd(-3,5),v=[2,3,4,5,6].map(n=>n*n+k);return{text:v.slice(0,4).join(", ")+", ?",r:v[4],opts:nums(v[4],6)}}},
{name:"Sequence",gen:()=>{const s=rnd(2,9),a=rnd(2,7),v=[s];for(let i=1;i<6;i++)v.push(i%2?v[i-1]+a:v[i-1]*2);return{text:v.slice(0,5).join(", ")+", ?",r:v[5],opts:nums(v[5],Math.max(6,Math.round(v[5]/5)))}}}];
export const quiz=o=>root=>new Promise(res=>{
const DUR=o.dur;let score=0,ok=0,n=0,streak=0,best=0,qs=0,dead=false,ans="",lock=false,tt=0,cat="";const by={},t0=Date.now();
root.innerHTML=`<div class="gm"><div class="gstats"><div><span>SCORE</span><b id="s">0</b></div><div><span>STREAK</span><b id="st">0</b></div><div><span>TIME</span><b id="t">${DUR}</b></div></div><div class="gbar"><i id="pg" style="width:100%"></i></div><div class="qcard"><div class="mu sm" id="c"></div><div class="qt" id="q"></div></div><div class="opts" id="o"></div></div>`;
const set=(i,v)=>{const e=$("#"+i,root);if(e)e.textContent=v};
function ask(){const g=pick(o.gens),q=g.gen(Math.min(4,Math.floor(ok/4)));cat=g.name;ans=String(q.r);lock=false;qs=Date.now();set("c",cat.toUpperCase());
const e=$("#q",root);e.style.animation="none";void e.offsetWidth;e.style.animation="";e.style.fontSize=q.text.length>16?"clamp(18px,5vw,24px)":"";e.textContent=q.text;
$("#o",root).innerHTML=q.opts.map(v=>`<button data-v="${v}">${v}</button>`).join("")}
$("#o",root).onclick=async e=>{const b=e.target.closest("button");if(!b||lock||dead)return;lock=true;n++;const r=b.getBoundingClientRect(),c=by[cat]=by[cat]||{ok:0,n:0};c.n++;
if(b.dataset.v===ans){ok++;c.ok++;streak++;best=Math.max(best,streak);tt+=Date.now()-qs;score+=o.pts+Math.max(0,Math.round(5-(Date.now()-qs)/1000))+(streak>=5?5:0);b.classList.add("good");burst(r.left+r.width/2,r.top,16,140,100,4)}
else{streak=0;b.classList.add("bad");[...$("#o",root).children].find(x=>x.dataset.v===ans).classList.add("good");shake($("#o",root))}
set("s",score);set("st",streak>=3?streak+" \uD83D\uDD25":streak);await wait(o.pause||420);if(!dead&&root.isConnected)ask()};
const iv=setInterval(()=>{if(!root.isConnected){dead=true;clearInterval(iv);return}const left=Math.max(0,DUR-(Date.now()-t0)/1000);set("t",Math.ceil(left));$("#pg",root).style.width=left/DUR*100+"%";if(left<=0){dead=true;clearInterval(iv);finish()}},100);
async function finish(){await wait(300);const accuracy=n?Math.round(ok/n*100):0,avg=ok?(tt/ok/1000).toFixed(1):"0",cs=Object.keys(by);
res({score,accuracy,duration:DUR,coins:ok*o.coin,xp:10+ok*o.xp+(accuracy>=90&&n>=8?10:0),result:"Time up",breakdown:[`${ok} correct out of ${n} answered`,`Average correct answer time: ${avg}s`,`Best streak: ${best}`,...(cs.length>1?[`By skill: ${cs.map(k=>`${k} ${by[k].ok}/${by[k].n}`).join(", ")}`]:[]),`Score = ${o.pts} per correct + speed bonus + streak bonus`,`Coins = ${o.coin} per correct answer`]})}
ask()});
export const ARCH=[
{name:"Layers",gen:()=>{const m=rnd(2,4),c=rnd(1,9),x=rnd(2,8),r=(x*m+c)*m+c;return{text:`f(x) = ${m}x + ${c}. What is f(f(${x}))?`,r,opts:nums(r,Math.max(6,Math.round(r/6)))}}},
{name:"Layers",gen:()=>{const a=rnd(3,9),k=rnd(2,4),d=rnd(1,8),b=a*k+d,r=b-a;return{text:`A = ${a}. B = A x ${k} + ${d}. C = B - A. C = ?`,r,opts:nums(r,8)}}}];
export const GENS={WORD,PAT,LOGIC,NEXUS,CIPHER,QUANT,ARCH};
export const word=quiz({dur:45,gens:WORD,pts:10,coin:5,xp:3}),pattern=quiz({dur:45,gens:PAT,pts:10,coin:5,xp:3});
export const logic=quiz({dur:50,gens:LOGIC,pts:15,coin:9,xp:4}),nexus=quiz({dur:50,gens:NEXUS,pts:15,coin:9,xp:4}),cipher=quiz({dur:50,gens:CIPHER,pts:15,coin:9,xp:4});
export const architect=quiz({dur:55,gens:[...ARCH,...QUANT.slice(0,1),...LOGIC.slice(2)],pts:25,coin:14,xp:6});
export const quantum=quiz({dur:55,gens:QUANT,pts:25,coin:14,xp:6}),elite=quiz({dur:90,gens:[...LOGIC,...NEXUS,...CIPHER,...QUANT],pts:25,coin:14,xp:6});