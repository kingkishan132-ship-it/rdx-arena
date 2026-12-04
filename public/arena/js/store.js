import {CONFIG} from "./config.js";import {check} from "./achievements.js";
const K="rdx_arena_v2",KA="rdx_admin_v1",XM={1:1,2:1.25,3:1.5};
const def=()=>({name:"Player",xp:0,coins:{1:0,2:0,3:0},best:{},history:[],ach:[],days:[],duel:{w:0,l:0,rating:1000,streak:0},tour:{played:0,champ:0},dev:false});
function ld(k,d){try{const p=JSON.parse(localStorage.getItem(k));return p?{...d,...p}:d}catch{return d}}
const has=(()=>{try{return !!localStorage.getItem(K)}catch{return false}})();
export const S=(()=>{const o=has?ld(K,def()):ld("rdx_arena_v1",def());o.duel={...def().duel,...o.duel};o.tour={...def().tour,...o.tour};o.coins={...def().coins,...o.coins};return o})();
export const A=ld(KA,{disabled:[],notice:"",req:{}});
export const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch{}};
export const saveA=()=>{try{localStorage.setItem(KA,JSON.stringify(A))}catch{}};
export const level=()=>Math.floor(S.xp/CONFIG.levelXp)+1;
export function accuracy(){const h=S.history.slice(0,15);return h.length?Math.round(h.reduce((a,x)=>a+x.accuracy,0)/h.length):0}
const req=t=>{const r=CONFIG.tiers[t].req;return r?{...r,...(A.req[t]||{})}:null};
export function stageProgress(t){const r=req(t);if(!r)return[];const v={xp:S.xp,games:S.history.length,acc:accuracy(),great:S.history.filter(h=>"SA".includes(h.grade)).length,duels:S.duel.w,rating:S.duel.rating};
const L={xp:"Total XP",games:"Games completed",acc:"Average accuracy % (last 15)",great:"S or A grades",duels:"Duel wins",rating:"Duel rating"};
return Object.keys(r).map(k=>({k,l:L[k],a:v[k],b:r[k],p:Math.min(100,v[k]/r[k]*100)}))}
export const real=t=>stageProgress(t).every(x=>x.a>=x.b)&&(t<3||real(2));
export const unlocked=t=>t===1||S.dev||CONFIG.previewAll||real(t);
export const gradeOf=a=>a>=95?"S":a>=85?"A":a>=70?"B":a>=50?"C":"D";
const U=()=>({2:real(2),3:real(3)});
export function record(g,r,meta={}){const grade=gradeOf(r.accuracy),xp=Math.round(r.xp*XM[g.stage]);let bonus=0;
if(meta.duel){const d=meta.duel;S.duel.rating=Math.max(100,S.duel.rating+d.delta);if(d.win){S.duel.w++;S.duel.streak++;bonus=g.stage===3?60:30}else{S.duel.l++;S.duel.streak=0;bonus=5}}
const rec={game:g.id,name:g.name,stage:g.stage,mode:meta.mode||"solo",time:Date.now(),score:r.score,accuracy:r.accuracy,duration:r.duration,xp,coins:r.coins+bonus,bonus,result:r.result,grade};
S.history.unshift(rec);S.history=S.history.slice(0,300);S.xp+=xp;S.coins[g.stage]+=rec.coins;const nb=r.score>(S.best[g.id]||0);if(nb)S.best[g.id]=r.score;
const d=new Date().toISOString().slice(0,10);if(!S.days.includes(d))S.days.push(d);const newAch=check(S,U());save();return{rec,nb,newAch,xp}}
export function award(t,coins,xp){S.coins[t]+=coins;S.xp+=xp;const n=check(S,U());save();return n}