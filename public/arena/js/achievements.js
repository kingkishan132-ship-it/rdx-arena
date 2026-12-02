
export const ACH=[
{id:"first",name:"First Victory",icon:"🏁",desc:"Complete your first game",ok:s=>s.history.length>=1},
{id:"mem",name:"Memory Expert",icon:"🧠",desc:"Score 100+ in Memory Matrix",ok:s=>(s.best.memory||0)>=100},
{id:"speed",name:"Speed Demon",icon:"⚡",desc:"Score 150+ in Target Rush",ok:s=>(s.best.target||0)>=150},
{id:"math",name:"Quick Thinker",icon:"➗",desc:"Score 200+ in Quick Maths",ok:s=>(s.best.maths||0)>=200},
{id:"perfect",name:"Perfect Accuracy",icon:"🎯",desc:"Finish a game with 100% accuracy",ok:s=>s.history.some(h=>h.accuracy===100)},
{id:"cons",name:"Consistency Champion",icon:"📅",desc:"Play on 3 different days",ok:s=>s.days.length>=3},
{id:"elite",name:"Elite Challenger",icon:"👑",desc:"Unlock Stage 03",ok:(s,u3)=>u3}];

export function check(s,u3){
  const n=[];
  for(const a of ACH)
    if(!s.ach.includes(a.id)&&a.ok(s,u3)){
      s.ach.push(a.id);
      n.push(a);
    }
  return n;
}
