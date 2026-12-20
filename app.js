const PALS=[
{id:"ananas",name:"Ananas",move:"Pineapple",c:"#E2B100"},
{id:"mishmish",name:"Mishmish",move:"Apricot",c:"#E8743B"},
{id:"freiz",name:"Freiz",move:"Strawberry",c:"#D8232A"},
{id:"manga",name:"Manga",move:"Mango",c:"#8DB600"},
{id:"lemonada",name:"Lemonada",move:"Lemon and mint",c:"#2E8B4F"}];
const REWARDS=[
{id:"juice",icon:"🧃",name:"Free Bonjus pyramid",cost:5,limit:2,desc:"A free juice. Two a day, no more."},
{id:"stickers",icon:"⭐",name:"Pal sticker sheet",cost:8,desc:"All five Pals as stickers."},
{id:"mystery",icon:"🎁",name:"Mystery Pal surprise",cost:15,desc:"A secret gift from the Pals."}];
const MAX_JUICE=2,KEY="pyramidPalsClub";
let mem=null;
function load(){try{const r=localStorage.getItem(KEY);if(r)return JSON.parse(r)}catch(e){}return mem||{accounts:{},current:null}}
let S=load();
function save(){mem=S;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const today=()=>new Date().toLocaleDateString("en-CA");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const acc=()=>S.accounts[S.current];
const juiceToday=()=>acc().log.filter(l=>l.t==="redeem"&&l.reward==="juice"&&l.day===today()).length;
let toastT,lock=false,newIdx=-1,voucher=null,msg="";
function toast(t){const e=document.getElementById("toast");e.textContent=t;e.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("show"),2400)}
function palSvg(p){const f=["freiz","lemonada"].includes(p.id)?"#fff":"#114321";
return `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,8 93,88 7,88" fill="${p.c}" stroke="#114321" stroke-width="4" stroke-linejoin="round"/><polygon points="14,76 86,76 93,88 7,88" fill="#1E6B34" opacity=".85"/><circle cx="40" cy="52" r="5" fill="${f}"/><circle cx="60" cy="52" r="5" fill="${f}"/><path d="M38 63 Q50 76 62 63" fill="none" stroke="${f}" stroke-width="4.5" stroke-linecap="round"/></svg>`}
function renderWho(){const w=document.getElementById("who");
if(S.current&&acc()){w.innerHTML=`<span>Hi, ${esc(S.current)}!</span><button class="btn ghost" data-act="switch">Switch player</button>`}else w.textContent=""}
function login(){
const names=Object.keys(S.accounts);
document.getElementById("app").innerHTML=`<section class="card"><h2>Join the club</h2>
<p class="sub">Pick a nickname. Please don’t use your real name.</p>
<div class="row"><label for="nick" class="note" style="width:100%">Your nickname</label><input id="nick" maxlength="14" autocomplete="off" placeholder="Happy Pyramid"><button class="btn" data-act="join">Start collecting</button></div>
<p class="note" id="err" style="color:var(--red);min-height:1.4em">${esc(msg)}</p>
${names.length?`<h3 style="margin-top:8px;font-size:18px">Already playing?</h3><div class="accs">${names.map(n=>`<button class="btn" data-act="pick" data-n="${esc(n)}">${esc(n)}</button>`).join("")}</div>`:""}
</section>`;renderWho()}
function main(){const a=acc(),n=a.stamps.length,slots=Math.max(10,Math.ceil(n/5)*5),jt=juiceToday();
const book=Array.from({length:slots},(_,i)=>{const s=a.stamps[i];
if(!s)return `<div class="slot" aria-label="Empty stamp spot">${i+1}</div>`;
const p=PALS.find(x=>x.id===s.pal)||PALS[0];
return `<div class="stamp${i===newIdx?" new":""}" style="--c:${p.c};--r:${(i*37%13)-6}deg" title="${esc(p.name)} stamp">${palSvg(p)}</div>`}).join("");
const pals=PALS.map(p=>`<button class="pal" data-act="collect" data-id="${p.id}" aria-label="Tap ${p.name} to add a stamp">${palSvg(p)}<b>${p.name}</b><span>${p.move}</span></button>`).join("");
const rw=REWARDS.map(r=>{let dis=n<r.cost,note=dis?`Collect ${r.cost-n} more stamp${r.cost-n===1?"":"s"}`:"Ready to redeem!";
if(r.id==="juice"&&jt>=MAX_JUICE){dis=true;note="That’s your 2 juices for today. Come back tomorrow!"}
const meter=r.id==="juice"?`<div class="meter" aria-label="${jt} of ${MAX_JUICE} juices today">Juices today: ${Array.from({length:MAX_JUICE},(_,i)=>`<i class="${i<jt?"on":""}"></i>`).join("")} ${jt}/${MAX_JUICE}</div>`:"";
return `<div class="rw"><div class="ic">${r.icon}</div><b>${r.name}</b><p>${r.desc}</p><p><b>${r.cost} stamps</b></p>${meter}<button class="btn" data-act="redeem" data-id="${r.id}" ${dis?"disabled":""}>Redeem</button><p>${note}</p></div>`}).join("");
const log=a.log.slice(-8).reverse().map(l=>`<li><b>${l.t==="stamp"?"Stamp: "+esc(l.label):"Redeemed: "+esc(l.label)}</b><span>${esc(l.day)}</span></li>`).join("")||`<li><span>Nothing yet. Tap a Pal above to start!</span></li>`;
const v=voucher?`<section class="card voucher" aria-live="polite"><h2>Hooray! Your ${esc(voucher.label)} is ready</h2><div class="code">${esc(voucher.code)}</div><p class="note">Show this code at your school canteen, summer camp or dekene.</p><button class="btn" data-act="close">Done</button></section>`:"";
document.getElementById("app").innerHTML=`${v}
<section class="card"><h2>Which Pal did you find?</h2><p class="sub">Tap the Pal that was on your pack. It turns into a stamp!</p><div class="pals">${pals}</div></section>
<section class="card"><div class="row" style="justify-content:space-between"><div><h2>My stamp book</h2><p class="sub" style="margin:0">Every Pal you tap lands here.</p></div><div class="count" aria-label="${n} stamps">${n} stamp${n===1?"":"s"}</div></div><div class="book" style="margin-top:16px">${book}</div></section>
<section class="card"><h2>Rewards</h2><p class="sub">Spend stamps on treats. To keep it fun and fair, you can get 2 free juices a day.</p><div class="rewards">${rw}</div></section>
<section class="card"><h2>My activity</h2><ul class="log">${log}</ul></section>
<p class="note">Prototype for the BMKT303 project: stamps are saved on this device. At launch, each pack would carry a one-time code and the 2-juice limit would be checked on the server.</p>`;
renderWho();newIdx=-1}
function render(){S.current&&S.accounts[S.current]?main():login()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const act=b.dataset.act;
if(act==="join"){const v=document.getElementById("nick").value.trim().replace(/\s+/g," ");
if(!v){msg="Type a nickname first.";return login()}
if(!S.accounts[v])S.accounts[v]={stamps:[],log:[]};S.current=v;msg="";voucher=null;save();render()}
else if(act==="pick"){S.current=b.dataset.n;voucher=null;save();render()}
else if(act==="switch"){S.current=null;voucher=null;save();render()}
else if(act==="collect"){if(lock)return;lock=true;setTimeout(()=>lock=false,700);
const p=PALS.find(x=>x.id===b.dataset.id);b.classList.add("go");
setTimeout(()=>{const a=acc();a.stamps.push({pal:p.id,day:today()});a.log.push({t:"stamp",label:p.name,day:today()});newIdx=a.stamps.length-1;save();main();toast(p.name+" stamp added!")},450)}
else if(act==="redeem"){const r=REWARDS.find(x=>x.id===b.dataset.id),a=acc();
if(a.stamps.length<r.cost)return;
if(r.id==="juice"&&juiceToday()>=MAX_JUICE){toast("2 juices a day is the limit. See you tomorrow!");return main()}
a.stamps.splice(0,r.cost);const code="PP-"+Math.random().toString(36).slice(2,6).toUpperCase();
a.log.push({t:"redeem",reward:r.id,label:r.name,day:today(),code});voucher={label:r.name,code};save();main();window.scrollTo({top:0,behavior:"smooth"})}
else if(act==="close"){voucher=null;main()}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="nick")document.querySelector('[data-act="join"]').click()});
render();
