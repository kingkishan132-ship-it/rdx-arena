import {$,f,esc,sha} from "./util.js";import {CONFIG} from "./config.js";import {S,A,save,saveA,gradeOf} from "./store.js";import {GAMES} from "./games.js";
const SES="rdx_owner_ok",LK="rdx_owner_lock";
export function admin(view){sessionStorage.getItem(SES)==="1"?dash(view):gate(view)}
function gate(view){view.innerHTML=`<section class="card intro"><p class="eb">RESTRICTED</p><h1>Owner console</h1><p class="mu">Enter the owner passcode to continue.</p><input class="nm" id="pw" type="password" autocomplete="off" placeholder="Passcode"><div class="acts"><button class="btn" id="go">Unlock</button></div><p class="mu sm" id="er"></p></section>`;
const go=async()=>{let L={};try{L=JSON.parse(localStorage.getItem(LK))||{}}catch{}if(Date.now()<(L.until||0)){$("#er").textContent="Too many attempts. Try again in a minute.";return}
let h="";try{h=await sha(CONFIG.adminSalt+$("#pw").value)}catch{$("#er").textContent="Secure context (https) required.";return}
if(h===CONFIG.adminHash){sessionStorage.setItem(SES,"1");try{localStorage.removeItem(LK)}catch{}admin(view)}else{L.n=(L.n||0)+1;if(L.n>=5){L.until=Date.now()+60000;L.n=0}try{localStorage.setItem(LK,JSON.stringify(L))}catch{}$("#er").textContent="Wrong passcode."}};
$("#go").onclick=go;$("#pw").onkeydown=e=>{if(e.key==="Enter")go()}}
const bars=d=>{const m=Math.max(1,...d.map(x=>x[1]));return `<svg viewBox="0 0 280 100" class="ch">${d.map((x,i)=>`<rect x="${i*40+6}" y="${80-x[1]/m*66}" width="28" height="${x[1]/m*66}" rx="6"/><text x="${i*40+20}" y="96">${x[0]}</text><text x="${i*40+20}" y="${75-x[1]/m*66}" class="v">${x[1]}</text>`).join("")}</svg>`};
const line=v=>v.length<2?'<p class="mu sm">Play more games to see a trend.</p>':`<svg viewBox="0 0 280 100" class="ch"><polyline points="${v.map((y,i)=>`${i/(v.length-1)*270+5},${88-y*.8}`).join(" ")}" fill="none" stroke-width="3"/></svg>`;
function dash(view){const H=S.history,n=H.length,avg=(a,k)=>a.length?Math.round(a.reduce((s,x)=>s+x[k],0)/a.length):0,day=t=>new Date(t).toISOString().slice(0,10);
const days=[...Array(7)].map((_,i)=>{const d=day(Date.now()-(6-i)*864e5);return[d.slice(5),H.filter(h=>day(h.time)===d).length]});
const gr={S:0,A:0,B:0,C:0,D:0};H.forEach(h=>gr[h.grade]++);
const rows=GAMES.filter(g=>g.mod).map(g=>{const h=H.filter(x=>x.game===g.id);return h.length?[g.name,"T"+g.stage,h.length,avg(h,"score"),avg(h,"accuracy")+"%",Math.max(...h.map(x=>x.score)),h.filter(x=>"SA".includes(x.grade)).length]:null}).filter(Boolean);
const flags=H.filter(h=>h.score/Math.max(1,h.duration)>14||(h.accuracy===100&&h.duration<8));
const tbl=(h,r)=>`<div class="tw"><table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(x=>`<tr>${x.map(y=>`<td>${esc(y)}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="${h.length}" class="mu">No data yet.</td></tr>`}</table></div>`;
view.innerHTML=`<div class="row"><div><p class="eb">OWNER CONSOLE</p><h1>Dashboard</h1></div><button class="btn ghost" id="lk">Lock</button></div>
<div class="notice">This static version only sees data stored in this browser. To see every player, connect the backend (docs/BACKEND.md). A passcode on a static site only hides the page; real security needs server-side auth.</div>
<div class="kpi"><div><span>GAMES PLAYED</span><b>${n}</b></div><div><span>TOTAL XP</span><b>${f(S.xp)}</b></div><div><span>AVG ACCURACY</span><b>${avg(H,"accuracy")}%</b></div><div><span>DUELS W/L</span><b>${S.duel.w}/${S.duel.l}</b></div><div><span>RATING</span><b>${S.duel.rating}</b></div><div><span>TOURNAMENT TITLES</span><b>${S.tour.champ}</b></div><div><span>BRONZE / SILVER / GOLD</span><b>${f(S.coins[1])} / ${f(S.coins[2])} / ${f(S.coins[3])}</b></div><div><span>ACTIVE DAYS</span><b>${S.days.length}</b></div></div>
<div class="admin-grid"><div class="card"><h3>Games per day</h3>${bars(days)}</div><div class="card"><h3>Accuracy trend</h3>${line(H.slice(0,20).reverse().map(h=>h.accuracy))}</div><div class="card"><h3>Grade distribution</h3>${bars(Object.entries(gr))}</div></div>
<h2 style="margin-top:18px">Performance by game</h2>${tbl(["Game","Tier","Plays","Avg score","Avg acc","Best","S/A"],rows)}
<h2 style="margin-top:18px">Suspicious runs (${flags.length})</h2>${tbl(["Game","Score","Accuracy","Seconds"],flags.map(h=>[h.name,h.score,h.accuracy+"%",h.duration]))}
<h2 style="margin-top:18px">Controls</h2><div class="admin-grid">
<div class="card"><h3>Enabled games</h3>${GAMES.filter(g=>g.mod).map(g=>`<label class="chk"><input type="checkbox" data-gd="${g.id}" ${A.disabled.includes(g.id)?"":"checked"}> ${g.icon} ${g.name}</label>`).join("")}</div>
<div class="card"><h3>Tier requirements</h3>${[2,3].map(t=>Object.entries({...CONFIG.tiers[t].req,...(A.req[t]||{})}).map(([k,v])=>`<label class="chk">T${t} ${k}<input class="nm" style="max-width:90px" type="number" data-rq="${t}:${k}" value="${v}"></label>`).join("")).join("")}<button class="btn" id="sv">Save requirements</button></div>
<div class="card"><h3>Announcement</h3><input class="nm" id="nt" maxlength="120" value="${esc(A.notice)}" placeholder="Shown on the Arena screen"><div class="acts"><button class="btn" id="sn">Publish</button></div><h3 style="margin-top:16px">Testing</h3><label class="chk"><input type="checkbox" id="dv" ${S.dev?"checked":""}> Unlock all tiers on this device</label></div>
<div class="card"><h3>Owner passcode hash</h3><p class="mu sm">Type a new passcode, copy the hash into adminHash in js/config.js, then redeploy.</p><input class="nm" id="np" type="password" placeholder="New passcode"><div class="acts"><button class="btn" id="gh">Generate</button></div><p class="mu sm" id="ho" style="word-break:break-all"></p></div>
<div class="card"><h3>Data</h3><div class="acts"><button class="btn ghost" id="ex">Copy JSON export</button><button class="btn ghost" id="rs">Reset this device</button></div></div></div>`;
$("#lk").onclick=()=>{sessionStorage.removeItem(SES);location.hash="#/"};
view.querySelectorAll("[data-gd]").forEach(c=>c.onchange=()=>{const i=c.dataset.gd;A.disabled=A.disabled.filter(x=>x!==i);if(!c.checked)A.disabled.push(i);saveA()});
$("#sv").onclick=()=>{A.req={};view.querySelectorAll("[data-rq]").forEach(i=>{const[t,k]=i.dataset.rq.split(":");(A.req[t]=A.req[t]||{})[k]=+i.value});saveA();$("#sv").textContent="Saved"};
$("#sn").onclick=()=>{A.notice=$("#nt").value.trim();saveA();$("#sn").textContent="Published"};
$("#dv").onchange=e=>{S.dev=e.target.checked;save()};
$("#gh").onclick=async()=>{$("#ho").textContent=await sha(CONFIG.adminSalt+$("#np").value)};
$("#ex").onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify({S,A},null,1));$("#ex").textContent="Copied"}catch{$("#ex").textContent="Copy blocked"}};
$("#rs").onclick=()=>{if(confirm("Erase all progress on this device?")){localStorage.clear();location.hash="#/";location.reload()}}}