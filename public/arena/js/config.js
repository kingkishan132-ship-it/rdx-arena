export const CONFIG={
  levelXp:100,
  stages:{
    1:{name:"Beginner Arena",icon:"🌱",req:null},
    2:{name:"Intermediate Arena",icon:"⚡",req:{xp:300,games:8,acc:70}},
    3:{name:"Elite Arena",icon:"👑",req:{xp:1500,games:30,acc:80}}
  }
};

try {
  const saved=JSON.parse(localStorage.getItem("rdx_admin_rules")||"null");
  if(saved) {
    for(const n of [2,3]) {
      if(saved[n]) CONFIG.stages[n].req={
        ...CONFIG.stages[n].req,
        ...saved[n]
      };
    }
  }
} catch {}
