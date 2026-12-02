import {$,f,esc,wait,countUp} from "./util.js";
import {CONFIG} from "./config.js";
import {S,save,level,accuracy,unlocked,stageProgress,record} from "./store.js";
import {GAMES,STAGES} from "./games.js";
import {ACH} from "./achievements.js";
import {confetti} from "./fx.js";
const view=$("#view");let stageTab=1;
const bar=p=>`<div class="bar"><i style="--p:${p}" data-w="${p}"></i></div>`;
const animBars=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll(".bar i[data-w]").forEach(i=>i.style.width=i.dataset.w+"%")));
const fmtDate=t=>new Date(t).toLocaleString([], {day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});

function arena(){const into=S.xp%CONFIG.levelXp;
view.innerHTML=`<section class="hero"><div class="rise"><p class="eb">PLAY 路 IMPROVE 路 COMPETE 路 RISE</p><h1>Welcome back, ${esc(S.name)}</h1><p class="mu">Train memory, speed and logic. No deposits. No betting. Just skill.</p></div>
<div class="card rise" style="--i:1"><div class="row"><b>Level ${level()}</b><span class="mu"><span id="xp">0</span> XP</span></div>${bar(into/CONFIG.levelXp*100)}<p class="mu sm" style="margin:0">${into}/${CONFIG.levelXp} XP to Level ${level()+1}</p></div></section>
<div class="tabs">${[1,2,3].map(s=>`<button class="tab ${s===stageTab?"on":""}" data-s="${s}">${STAGES[s].icon} Stage 0${s}${unlocked(s)?"":" 馃敀"}</button>`).join("")}</div><div id="stage"></div>`;
countUp($("#xp"),S.xp);animBars();
view.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{stageTab=+b.dataset.s;arena()});
const st=stageTab,open=unlocked(st),disabled=JSON.parse(localStorage.getItem("rdx_admin_disabled")||"[]"),list=GAMES.filter(g=>g.stage===st);
$("#stage").innerHTML=(open?"":`<div class="card rise" style="margin-bottom:14px"><h2>馃敀 ${CONFIG.stages[st].name} is locked</h2><p class="mu">Unlock it with proven performance, not coins.</p>${stageProgress(st).map(r=>`<div class="req"><div class="row"><b>${r.l}</b><span class="mu sm">${f(r.a)} / ${f(r.b)}</span></div>${bar(r.p)}</div>`).join("")}</div>`)
+`<div class="grid">${list.map((g,i)=>`<article class="card gc rise ${g.mod&&open&&!disabled.includes(g.id)?"":"soon"}" style="--i:${i}"><div class="ic">${g.icon}</div><h3>${g.name}</h3><p class="mu sm">${g.desc}</p><div class="sk">${g.skills.map(s=>`<span>${s}</span>`).join("")}</div>
<div class="row"><span class="mu sm">${S.best[g.id]!=null?"Best "+f(S.best[g.id]):"No score yet"}</span><button class="btn" data-g="${g.id}" ${g.mod&&open&&!disabled.includes(g.id)?"":"disabled"}>${!g.mod?"Coming soon":disabled.includes(g.id)?"Disabled":open?"Play":"Locked"}</button></div></article>`).join("")}</div>`;
animBars();view.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>intro(GAMES.find(g=>g.id===b.dataset.g)))}

function intro(g){view.innerHTML=`<section class="card intro rise"><p class="eb">STAGE 0${g.stage} 路 ${g.skills.join(" 路 ").toUpperCase()}</p><h1>${g.icon} ${g.name}</h1><p class="mu">${g.desc}</p><h2>Rules</h2><ol>${g.rules.map(r=>`<li>${r}</li>`).join("")}</ol><p class="mu sm">Rewards are virtual progression coins and XP only. They have no cash value.</p><div class="acts"><button class="btn" id="go">Start game</button><button class="btn ghost" id="bk">Back</button></div></section>`;
$("#bk").onclick=arena;$("#go").onclick=()=>launch(g)}

async function launch(g){const cd=document.createElement("div");cd.className="cd";document.body.appendChild(cd);
view.innerHTML=`<div id="gr"></div>`;for(const n of[3,2,1]){cd.innerHTML=`<span>${n}</span>`;await wait(650)}cd.remove();
const r=await g.mod.play($("#gr"));result(g,r)}

function result(g,r){const {rec,nb,newAch}=record(g,r);document.getElementById("lv").textContent=`Lv ${level()} 路 ${f(S.xp)} XP`;
view.innerHTML=`<section class="card res"><p class="eb">${esc(g.name).toUpperCase()} 路 RESULT</p><div class="grade g${rec.grade}">${rec.grade}</div><h2>${r.result}</h2>
<div class="rgrid"><div><span>SCORE</span><b id="a1">0</b></div><div><span>ACCURACY</span><b>${r.accuracy}%</b></div><div><span>STAGE ${g.stage} COINS</span><b id="a2">0</b></div><div><span>XP EARNED</span><b id="a3">0</b></div></div>
${nb?'<p class="nb">馃弳 New personal best!</p>':""}<ul class="bd">${r.breakdown.map(x=>`<li>${x}</li>`).join("")}</ul>
${newAch.map(a=>`<div class="ncs">${a.icon} Achievement unlocked: <b>${a.name}</b></div>`).join("")}
<div class="acts" style="justify-content:center"><button class="btn" id="again">Play again</button><button class="btn ghost" id="bk">Back to Arena</button></div></section>`;
countUp($("#a1"),r.score);countUp($("#a2"),r.coins);countUp($("#a3"),r.xp);if("SAB".includes(rec.grade))confetti();
$("#again").onclick=()=>launch(g);$("#bk").onclick=arena}

function profile(){const bests=GAMES.filter(g=>g.mod);
view.innerHTML=`<h1 class="rise">Player profile</h1><div class="card rise" style="--i:1;margin-bottom:16px"><label class="mu sm">Player name</label><br><input class="nm" id="nm" maxlength="18" value="${esc(S.name)}"></div>
<div class="stats4 rise" style="--i:2"><div><span>LEVEL</span><b>${level()}</b></div><div><span>TOTAL XP</span><b>${f(S.xp)}</b></div><div><span>GAMES PLAYED</span><b>${S.history.length}</b></div><div><span>AVG ACCURACY</span><b>${accuracy()}%</b></div></div>
<h2>Virtual coin balances</h2><div class="stats4 rise" style="--i:3">${[1,2,3].map(s=>`<div><span>STAGE ${s} COINS</span><b>馃獧 ${f(S.coins[s])}</b></div>`).join("")}</div>
<h2>Personal bests</h2><div class="stats4">${bests.map(g=>`<div><span>${g.name.toUpperCase()}</span><b>${f(S.best[g.id]||0)}</b></div>`).join("")}</div>
<h2>Achievements</h2><div class="ach">${ACH.map((a,i)=>`<div class="card rise ${S.ach.includes(a.id)?"":"off"}" style="--i:${i}"><span class="ic">${a.icon}</span><div><b>${a.name}</b><div class="mu sm">${a.desc}</div></div></div>`).join("")}</div>
<p class="mu sm" style="margin-top:16px">Coins and XP are virtual progression units with no cash value.</p>`;
$("#nm").onchange=e=>{S.name=e.target.value.trim()||"Player";save()}}

function history(){view.innerHTML=`<h1 class="rise">Game history</h1><p class="mu">Every result and exactly how it was rewarded.</p><div class="list">${S.history.length?S.history.map((h,i)=>`<div class="card rise" style="--i:${Math.min(i,8)}"><div><b>${esc(h.name)}</b><div class="mu sm">${fmtDate(h.time)} 路 ${h.duration}s 路 ${h.accuracy}% accuracy</div></div><div style="text-align:right"><div class="mu sm">Score ${f(h.score)} 路 +${h.coins} coins 路 +${h.xp} XP</div></div><span class="g g${h.grade}">${h.grade}</span></div>`).join(""):'<div class="card">No games yet. Play one from the Arena.</div>'}</div>`}

function leaderboard(){const rows=GAMES.filter(g=>g.mod).map(g=>[g,S.best[g.id]||0]);
view.innerHTML=`<h1 class="rise">Leaderboard</h1><div class="card rise" style="--i:1;margin-bottom:14px"><b>Your verified results on this device</b><p class="mu sm" style="margin:6px 0 0">Global rankings need a secure backend that validates every score. Until that exists, no fake or sample players are shown here.</p></div>
<div class="list">${rows.map(([g,s],i)=>`<div class="card rise" style="--i:${i+2}"><span>${g.icon} <b>${g.name}</b></span><b>${f(s)}</b></div>`).join("")}</div>`}

function fair(){view.innerHTML=`<h1 class="rise">Fair play</h1><div class="card fair rise" style="--i:1"><p>RDX Arena is a skill-development platform. It is <b>not</b> a betting, gambling or deposit-based service.</p>
<ul><li class="no">鉂� No deposits, no coin purchases, no cash-out.</li><li class="no">鉂� No staking coins on outcomes or other players.</li><li>鉁� Rewards are virtual coins and XP earned through performance.</li><li>鉁� Scoring rules are shown before and after every game.</li><li>鉁� Higher stages unlock through proven accuracy, not by spending.</li></ul>
<p class="mu sm">Prototype note: scores are stored on your device. Production versions must validate scores on a secure backend and review any future prize feature against applicable Indian laws.</p></div>`}


function admin(){
 const disabled=()=>JSON.parse(localStorage.getItem("rdx_admin_disabled")||"[]");
 const totalCoins=Object.values(S.coins).reduce((a,b)=>a+b,0);
 const rows=S.history.slice(0,50);
 view.innerHTML=`<section class="rise"><p class="eb">LOCAL CONTROL CENTRE</p><h1>鈿欙笍 Admin Panel</h1><p class="mu">Inspect and manage this browser's RDX Arena prototype data.</p>
 <div class="stats4"><div><span>PLAYERS ON THIS DEVICE</span><b>1</b></div><div><span>GAMES PLAYED</span><b>${S.history.length}</b></div><div><span>TOTAL XP</span><b>${f(S.xp)}</b></div><div><span>VIRTUAL COINS</span><b>${f(totalCoins)}</b></div></div>
 <div class="card" style="margin-bottom:14px"><h2>馃懁 Player inspection</h2><div class="stats4"><div><span>PLAYER NAME</span><b>${esc(S.name)}</b></div><div><span>LEVEL</span><b>${level()}</b></div><div><span>AVG ACCURACY</span><b>${accuracy()}%</b></div><div><span>ACHIEVEMENTS</span><b>${S.ach.length}/${ACH.length}</b></div></div></div>
 <div class="card" style="margin-bottom:14px"><h2>馃幃 Game control</h2><p class="mu sm">Enable or disable games on this device.</p><div class="list">${GAMES.map(g=>`<div class="row" style="padding:9px 0;border-bottom:1px solid var(--ln)"><span>${g.icon} ${g.name} <small class="mu">路 Stage ${g.stage}</small></span><button class="btn ${disabled().includes(g.id)?"ghost":""}" data-toggle="${g.id}">${disabled().includes(g.id)?"Enable":"Disable"}</button></div>`).join("")}</div></div>
 <div class="card" style="margin-bottom:14px"><h2>馃弳 Stage unlock requirements</h2><p class="mu sm">Edit requirements locally. These do not affect other users.</p>${[2,3].map(n=>`<div class="req"><b>Stage ${n} 鈥� ${CONFIG.stages[n].name}</b><div class="stats4"><label>XP<input class="nm" type="number" id="rx${n}" value="${CONFIG.stages[n].req.xp}"></label><label>Games<input class="nm" type="number" id="rg${n}" value="${CONFIG.stages[n].req.games}"></label><label>Accuracy %<input class="nm" type="number" id="ra${n}" value="${CONFIG.stages[n].req.acc}"></label></div></div>`).join("")}<button class="btn" id="saveRules">Save stage rules</button></div>
 <div class="card" style="margin-bottom:14px"><h2>馃Ь Recent game records</h2>${rows.length?`<div class="list">${rows.map(h=>`<div class="row" style="padding:9px 0;border-bottom:1px solid var(--ln)"><div><b>${esc(h.name)}</b><div class="mu sm">${fmtDate(h.time)} 路 ${h.accuracy}% 路 Stage ${h.stage}</div></div><div style="text-align:right"><b>${f(h.score)} pts</b><div class="mu sm">+${h.coins} coins / +${h.xp} XP</div></div></div>`).join("")}</div>`:'<p class="mu">No records yet.</p>'}</div>
 <div class="card"><h2>馃洜锔� Data tools</h2><div class="acts"><button class="btn ghost" id="exportData">Export player JSON</button><button class="btn ghost" id="resetData">Reset local player data</button></div><p class="mu sm">Admin access is not password-secured. This is a local prototype panel, not a production admin system. Never use it to validate public scores or manage real users.</p></div></section>`;
 view.querySelectorAll("[data-toggle]").forEach(b=>b.onclick=()=>{let d=disabled(),id=b.dataset.toggle;d=d.includes(id)?d.filter(x=>x!==id):[...d,id];localStorage.setItem("rdx_admin_disabled",JSON.stringify(d));admin()});
 $("#saveRules").onclick=()=>{[2,3].forEach(n=>{CONFIG.stages[n].req={xp:Math.max(0,+$("#rx"+n).value||0),games:Math.max(0,+$("#rg"+n).value||0),acc:Math.min(100,Math.max(0,+$("#ra"+n).value||0))}});localStorage.setItem("rdx_admin_rules",JSON.stringify({2:CONFIG.stages[2].req,3:CONFIG.stages[3].req}));alert("Stage requirements saved on this device.")};
 $("#exportData").onclick=()=>{const blob=new Blob([JSON.stringify({player:S,config:CONFIG,disabled:disabled()},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="rdx-arena-admin-export.json";a.click();URL.revokeObjectURL(url)};
 $("#resetData").onclick=()=>{if(confirm("Reset all local RDX Arena player progress? This cannot be undone.")){localStorage.removeItem("rdx_arena_v1");location.reload()}};
}

const routes={"":arena,profile,history,leaderboard,"fair-play":fair,admin};
function render(){const k=location.hash.replace(/^#\/?/,"");(routes[k]||arena)();document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#/"+k));
document.getElementById("lv").textContent=`Lv ${level()} 路 ${f(S.xp)} XP`;scrollTo(0,0)}
addEventListener("hashchange",render);render();