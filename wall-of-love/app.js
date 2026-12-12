var S=[
{n:"Arjun Ravi",r:"Performance marketer",t:["Commission"],q:"Picked it because 0% commission — I charge for audits and Meeticulous doesn’t take a cut of my work.",f:1},
{n:"Pranav Kadoo",r:"Architect",t:["Payments"],q:"Clients book site-visit slots straight off my link and pay upfront. No more chasing dates over WhatsApp."},
{n:"Yukta Bawankar",r:"Physiotherapist",t:["Reminders"],q:"My patients forget appointments easily. The automatic reminder texts have honestly been a lifesaver."},
{n:"Eureka CoWorking",r:"Coworking space",t:["Setup"],q:"People book cabins and desks themselves now."},
{n:"Muktanjali Koche",r:"Fashion designer",t:["Payments","Reminders"],q:"Automations, payments and reminders in one place. I finally stopped doing booking admin after work hours."},
{n:"Ankit Madke",t:["Setup","Payments"],q:"Set up my booking page in one evening. Slots fill on their own and payment’s sorted before the call."},
{n:"Vinay Daware",t:["Reminders"],q:"Reminders go out automatically now. My no-shows have dropped and I barely touch the admin side."},
{n:"Ragini Dhurve",t:["Setup","Payments"],q:"Simple to set up and my clients find it easy to book. Payments come in without any follow-up from me."},
{n:"Anshul Urkude",t:["Payments"],q:"Clean, fast, and does exactly what I need — booking and payment in one place, nothing extra to manage."},
{n:"Atish Gupta",t:["Setup"],q:"Since moving to Meeticulous, scheduling just runs in the background. Hours back every week that used to go into coordinating slots by hand."},
{n:"Tanishka Chadha",t:["Payments"],q:"My clients love how easy it is to pick a slot and pay in one go. Proud to run my bookings on a Made-in-India tool."},
{n:"Sakshi Chore",t:["Setup"],q:"The booking link looks professional and the whole flow just works. Setup took minutes, not a weekend."},
{n:"gabbarsays",t:["Setup"],q:"My booking page is live!",c:1},
{n:"samikshathamke",t:["Reminders"],q:"No more no-shows.",c:1},
{n:"prajwalgajbhiye",t:[],q:"Everything in one place.",c:1},
{n:"surajkokate",t:["Payments"],q:"Slots fill. Payment sorted.",c:1}];
var THEMES=["Payments","Reminders","Setup","Commission"];
function ini(n){var p=n.split(" ");return (p[0][0]+(p[1]?p[1][0]:p[0][1]||"")).toUpperCase()}
function card(s,v,link){var cl="card"+(v?" "+v:"");
 return '<figure class="'+cl+'">'+(v==="feat"?'<div class="metric">0% commission</div>':'')+
 '<blockquote><p>“'+s.q+'”</p></blockquote><figcaption><span class="av" aria-hidden="true">'+ini(s.n)+'</span><span><b>'+s.n+'</b><small>'+(s.r||"Host on Meeticulous")+'</small></span></figcaption>'+
 (v==="compact"||!s.t.length?'':'<div class="tags">'+s.t.map(function(t){return '<span class="tag">'+t+'</span>'}).join("")+'</div>')+
 (link?'<a class="more" href="#components">View booking page</a>':'')+'</figure>'}
function stat(n,l){return '<div class="stat"><b>'+n+'</b><span>'+l+'</span></div>'}
function cnt(t){return S.filter(function(s){return s.t.indexOf(t)>-1}).length}
var stats=stat(S.length,"host stories")+stat(cnt("Payments"),"mention getting paid")+stat(cnt("Reminders"),"mention reminders");
document.getElementById("stats").innerHTML=stats;
var F=S.filter(function(s){return s.f})[0];
document.getElementById("featured").innerHTML=card(F,"feat");
var cur="All";
function chip(t,sel){return '<button type="button" class="chip" aria-pressed="'+(t===sel)+'" data-t="'+t+'">'+t+'</button>'}
function render(){
 document.getElementById("chips").innerHTML=["All"].concat(THEMES).map(function(t){return chip(t,cur)}).join("");
 var main=S.filter(function(s){return !s.c&&!s.f&&(cur==="All"||s.t.indexOf(cur)>-1)});
 if(cur==="Commission"){main=S.filter(function(s){return s.t.indexOf("Commission")>-1})}
 document.getElementById("wall").innerHTML=main.map(function(s){return card(s)}).join("");
 var q=S.filter(function(s){return s.c});
 document.getElementById("quick").innerHTML=q.map(function(s){return card(s,"compact")}).join("");
 document.getElementById("quickwrap").hidden=cur!=="All";
 document.getElementById("featured").hidden=cur!=="All"&&cur!=="Commission";
 document.getElementById("count").textContent=cur==="All"?"Showing all stories":"Showing stories about "+cur.toLowerCase();
}
document.getElementById("chips").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;cur=b.dataset.t;render();var x=document.querySelector('[data-t="'+cur+'"]');if(x)x.focus()});
render();
/* components view */
var tk=[["bg","--bg"],["surface","--surface"],["ink","--ink"],["muted","--muted"],["brand","--brand"],["tint","--tint"],["line","--line"]];
document.getElementById("tk").innerHTML=tk.map(function(t){return '<div class="sw"><i style="background:var('+t[1]+')"></i>'+t[0]+'<br>'+t[1]+'</div>'}).join("");
var A=S[1];
document.getElementById("cv").innerHTML=
 '<div class="v"><small class="lbl">Default</small>'+card(A)+'</div>'+
 '<div class="v"><small class="lbl">With booking link</small>'+card(A,"",1)+'</div>'+
 '<div class="v"><small class="lbl">Compact (no tags)</small>'+card(S[13],"compact")+'</div>'+
 '<div class="v"><small class="lbl">Featured (with metric)</small>'+card(F,"feat")+'</div>';
function cb(l,c,x){return '<div><small class="lbl" style="display:block;font-size:.78rem;color:var(--muted);margin-bottom:6px">'+l+'</small><button class="chip '+c+'"'+(x||"")+'>Payments</button></div>'}
document.getElementById("cp").innerHTML=cb("Default","")+cb("Hover","is-hover")+cb("Focus","is-focus")+cb("Selected","is-selected")+cb("Disabled","",' disabled');
function bt(l,c){return '<div><small class="lbl" style="display:block;font-size:.78rem;color:var(--muted);margin-bottom:6px">'+l+'</small><span class="btn '+c+'">Start free</span></div>'}
document.getElementById("cb").innerHTML=bt("Primary","primary")+bt("Primary hover","primary is-hover")+bt("Primary focus","primary is-focus")+bt("Secondary","secondary")+bt("Secondary hover","secondary is-hover");
document.getElementById("cs").innerHTML=stats;
function route(){var c=location.hash==="#components";
 document.getElementById("v-wall").hidden=c;document.getElementById("v-comp").hidden=!c;
 document.getElementById("n-wall").setAttribute("aria-current",c?"false":"page");
 document.getElementById("n-comp").setAttribute("aria-current",c?"page":"false");
 document.title=(c?"Components":"Wall of Love")+" | Meeticulous";window.scrollTo(0,0)}
window.addEventListener("hashchange",route);route();
