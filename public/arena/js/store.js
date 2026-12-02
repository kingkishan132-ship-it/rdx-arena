
import {CONFIG} from "./config.js";
import {check} from "./achievements.js";

const K="rdx_arena_v1",def=()=>({name:"Player",xp:0,coins:{1:0,2:0,3:0},best:{},history:[],ach:[],days:[]});

function load(){
  try{return {...def(),...JSON.parse(localStorage.getItem(K))}}
  catch{return def()}
}

export const S=load();

export const save=()=>{
  try{localStorage.setItem(K,JSON.stringify(S))}
  catch{}
};

export const level=()=>Math.floor(S.xp/CONFIG.levelXp)+1;

export function accuracy(){
  const h=S.history.slice(0,20);
  return h.length?Math.round(h.reduce((a,x)=>a+x.accuracy,0)/h.length):0
}

export function stageProgress(st){
  const r=CONFIG.stages[st].req;
  if(!r)return[];
  const v={xp:S.xp,games:S.history.length,acc:accuracy()};
  return[["Total XP",v.xp,r.xp],["Completed games",v.games,r.games],["Average accuracy %",v.acc,r.acc]].map(([l,a,b])=>({l,a,b,p:Math.min(100,a/b*100)}))
}

export const unlocked=st=>stageProgress(st).every(x=>x.a>=x.b);

export const gradeOf=a=>a>=95?"S":a>=85?"A":a>=70?"B":a>=50?"C":"D";

export function record(g,r){
  const grade=gradeOf(r.accuracy);
  const rec={game:g.id,name:g.name,stage:g.stage,time:Date.now(),score:r.score,accuracy:r.accuracy,duration:r.duration,xp:r.xp,coins:r.coins,result:r.result,grade};
  S.history.unshift(rec);
  S.history=S.history.slice(0,100);
  S.xp+=r.xp;
  S.coins[g.stage]+=r.coins;
  const nb=r.score>(S.best[g.id]||0);
  if(nb)S.best[g.id]=r.score;
  const d=new Date().toISOString().slice(0,10);
  if(!S.days.includes(d))S.days.push(d);
  const newAch=check(S,unlocked(3));
  save();
  return{rec,nb,newAch}
}
