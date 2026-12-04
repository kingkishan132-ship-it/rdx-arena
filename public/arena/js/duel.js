import {$,wait,rnd,pick,esc,countdown} from "./util.js";import {S} from "./store.js";
const NAMES=["NovaPilot","PixelFox","LunaPlays","ByteBaron","MindForge","AceRider","ZenCoder","QuickSilver","NeonOwl","IronMind","SkyWalker","EchoKing"];
const REF={logic:130,nexus:130,cipher:110,reflex:140,quantum:170,precision:150,architect:160};
const rf=(a,b)=>a+Math.random()*(b-a);
// Practice opponent. Real online matches need the backend (see docs/BACKEND.md).
export async function playMatch(view,g,{oppRating,label="1v1 Duel",hard=false}){
const opp={name:pick(NAMES)+rnd(10,99),rating:Math.max(800,Math.round(oppRating))},me=S.name;
view.innerHTML=`<section class="card mm"><p class="eb">${esc(label.toUpperCase())}</p><div class="radar"><i></i><i></i><i></i><b>\u2694\uFE0F</b></div><h2>Searching for an opponent\u2026</h2><p class="mu sm">Your rating ${S.duel.rating}</p></section>`;
await wait(1900);
view.innerHTML=`<section class="card mm"><p class="eb">OPPONENT FOUND</p><div class="vsrow"><div class="pl L"><span class="av">${esc(me[0]||"P")}</span><b>${esc(me)}</b><small class="mu">${S.duel.rating}</small></div><div class="vsx">VS</div><div class="pl R"><span class="av bot">${opp.name[0]}</span><b>${opp.name}</b><small class="mu">${opp.rating}</small></div></div><p class="mu sm">${g.icon} ${g.name} \u00B7 practice opponent (bot)</p></section>`;
await wait(1800);await countdown();
const h=S.history.filter(x=>x.game===g.id).slice(0,5),base=h.length?h.reduce((a,x)=>a+x.score,0)/h.length:(REF[g.id]||120);
const target=Math.max(30,Math.round(base*(hard?rf(.95,1.2):rf(.72,1.08))*(1+(opp.rating-S.duel.rating)/2000)));
view.innerHTML=`<div class="vs"><div><b>${esc(me)}</b><span id="ps">0</span></div><div class="vsb"><i id="pb"></i><i id="ob"></i></div><div style="text-align:right"><b>${opp.name}</b><span id="os">0</span></div></div><div id="gr"></div>`;
const t0=Date.now(),D=(g.dur||45)*1000,gr=$("#gr");
const iv=setInterval(()=>{const p=Math.min(1,(Date.now()-t0)/D),os=Math.round(Math.max(0,Math.min(1,p+.05*Math.sin(p*13)))*target),sc=$("#s",gr),ps=sc?parseInt(sc.textContent)||0:0,m=Math.max(target,ps,1)*1.1;
const a=$("#ps"),b=$("#os"),c=$("#pb"),d=$("#ob");if(!a)return;a.textContent=ps;b.textContent=os;c.style.width=ps/m*100+"%";d.style.width=os/m*100+"%"},120);
const r=await g.mod.play(gr);clearInterval(iv);
const win=r.score>=target,exp=1/(1+10**((opp.rating-S.duel.rating)/400)),delta=Math.round(24*((win?1:0)-exp));
return{r,win,opp,target,delta}}