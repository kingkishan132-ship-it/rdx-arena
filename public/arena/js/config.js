// Game rules. Tier requirements are intentionally hard so the Elite tier feels earned.
export const CONFIG={
  previewAll:false, // testing only: unlocks every tier
  levelXp:120,
  adminSalt:"rdx-arena-owner-v2",
  adminHash:"782d653729e2d1fb4daef137ec43f308b29c0fa4099675cedd254c3e1af956d1", // SHA-256(salt + passcode). Generate a new one in the Owner console.
  tiers:{
    1:{name:"Beginner Arena",coin:"Bronze",icon:"\uD83C\uDF31",color:"#e0954f",req:null,blurb:"Learn the basics and earn Bronze Coins."},
    2:{name:"Intermediate Arena",coin:"Silver",icon:"\u26A1",color:"#aebdd9",req:{xp:900,games:18,acc:80,great:5},blurb:"Face rivals in 1v1 duels and earn Silver Coins."},
    3:{name:"Elite Arena",coin:"Gold",icon:"\uD83D\uDC51",color:"#ffc83d",req:{xp:3500,games:45,acc:88,duels:8,rating:1150},blurb:"Auto-assigned tournament games. The hardest tier."}
  }
};