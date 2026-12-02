
import * as memory from "./games/memory.js";
import * as maths from "./games/maths.js";
import * as target from "./games/target.js";
import {createChallenge} from "./games/challenge.js";

export const STAGES={
  1:{name:"Beginner Arena",icon:"🌱"},
  2:{name:"Intermediate Arena",icon:"⚡"},
  3:{name:"Elite Arena",icon:"👑"}
};

const G=(id,stage,icon,name,skills,desc,rules,mod)=>({
  id,stage,icon,name,skills,desc,rules,mod
});

export const GAMES=[
G("memory",1,"🧠","Memory Matrix",["Memory","Focus"],"Remember the glowing tiles and rebuild the pattern.",["Watch the glowing tiles for 2 seconds.","Tap the same tiles after they fade.","Each correct tile puts 10 virtual coins at risk.","Clearing a round banks them. A wrong tile is a bomb and ends the run, losing unbanked coins."],memory),
G("maths",1,"➗","Quick Maths",["Mathematics","Speed"],"Solve arithmetic against the clock as difficulty rises.",["You have 45 seconds.","Pick the correct answer from four options.","Faster correct answers earn a small speed bonus.","Difficulty increases as you answer correctly."],maths),
G("target",1,"🎯","Target Rush",["Reaction","Accuracy"],"Tap green targets fast. Never tap the red ones.",["You have 30 seconds.","Tap green targets before they shrink away.","Red targets are traps and cost points.","Speed increases as the round continues."],target),
G("word",1,"🔤","Word Sprint",["Vocabulary"],"Vocabulary and spelling challenges.",["Unscramble words before the clock runs out.","Choose the correct spelling from four options.","Build streaks for bonus points."],createChallenge("word",1)),
G("pattern",1,"🧩","Pattern Master",["Patterns"],"Predict the next item in a sequence.",["Study the number pattern.","Find the missing value.","Difficulty varies with each challenge."],createChallenge("pattern",1)),
G("sequence",1,"🔢","Sequence Challenge",["Short-term memory"],"Reproduce signals in the exact order.",["Memorise each short code.","Choose the matching answer.","Complete ten rounds before time expires."],createChallenge("sequence",1)),
G("logic",2,"🧮","Logic Breaker",["Logic"],"Multi-step logical puzzles.",[],createChallenge("logic",2)),
G("nexus",2,"🔣","Number Nexus",["Maths"],"Percentages, ratios and equations.",[],createChallenge("nexus",2)),
G("reflex",2,"⚡","Reflex Reactor",["Reflexes"],"Respond to rapidly changing signals.",[],createChallenge("reflex",2)),
G("cipher",2,"🔐","Cipher Quest",["Decoding"],"Educational substitution puzzles.",[],createChallenge("cipher",2)),
G("vault",2,"🗝️","Memory Vault",["Memory"],"Longer sequences with delayed recall.",[],createChallenge("vault",2)),
G("strategy",2,"♟️","Strategy Grid",["Strategy"],"Plan several moves ahead.",[],createChallenge("strategy",2)),
G("architect",3,"🏛️","Mind Architect",["Logic","Memory"],"Layered logical challenges.",[],createChallenge("architect",3)),
G("quantum",3,"🌀","Quantum Sequence",["Analysis"],"Multi-variable sequences.",[],createChallenge("quantum",3)),
G("tactical",3,"🛡️","Tactical Arena",["Strategy"],"Manage limited resources.",[],createChallenge("tactical",3)),
G("precision",3,"🔬","Precision Protocol",["Precision"],"Careless taps are penalised.",[],createChallenge("precision",3)),
G("neural",3,"🕸️","Neural Matrix",["Memory"],"Visual, numeric and sequential recall.",[],createChallenge("neural",3)),
G("elite",3,"🏆","Elite Trials",["All skills"],"Multi-skill examination with a final grade.",[],createChallenge("elite",3))
];
