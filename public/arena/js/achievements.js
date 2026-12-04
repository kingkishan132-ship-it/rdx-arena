export const ACH=[
{id:"first",name:"First Victory",icon:"\uD83C\uDFC1",desc:"Complete your first game",ok:s=>s.history.length>=1},
{id:"mem",name:"Memory Expert",icon:"\uD83E\uDDE0",desc:"Score 100+ in Memory Matrix",ok:s=>(s.best.memory||0)>=100},
{id:"speed",name:"Speed Demon",icon:"\u26A1",desc:"Score 150+ in Target Rush",ok:s=>(s.best.target||0)>=150},
{id:"math",name:"Quick Thinker",icon:"\u2797",desc:"Score 200+ in Quick Maths",ok:s=>(s.best.maths||0)>=200},
{id:"perfect",name:"Perfect Accuracy",icon:"\uD83C\uDFAF",desc:"Finish a game with 100% accuracy",ok:s=>s.history.some(h=>h.accuracy===100)},
{id:"cons",name:"Consistency Champion",icon:"\uD83D\uDCC5",desc:"Play on 3 different days",ok:s=>s.days.length>=3},
{id:"duel1",name:"First Blood",icon:"\u2694\uFE0F",desc:"Win a 1v1 duel",ok:s=>s.duel.w>=1},
{id:"streak",name:"On Fire",icon:"\uD83D\uDD25",desc:"Win 3 duels in a row",ok:s=>s.duel.streak>=3},
{id:"silver",name:"Silver Rank",icon:"\uD83E\uDD48",desc:"Unlock the Intermediate Arena",ok:(s,u)=>u[2]},
{id:"elite",name:"Elite Challenger",icon:"\uD83D\uDC51",desc:"Unlock the Elite Arena",ok:(s,u)=>u[3]},
{id:"champ",name:"Arena Champion",icon:"\uD83C\uDFC6",desc:"Win an Elite Tournament",ok:s=>s.tour.champ>=1}];
export function check(s,u){const n=[];for(const a of ACH)if(!s.ach.includes(a.id)&&a.ok(s,u)){s.ach.push(a.id);n.push(a)}return n}