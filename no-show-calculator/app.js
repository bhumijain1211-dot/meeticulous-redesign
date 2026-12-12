var $=function(i){return document.getElementById(i)},touched=false;
function inr(n){return "₹"+Math.round(n).toLocaleString("en-IN")}
function num(el,max){var s=el.value.trim();if(s==="")return NaN;var n=Number(s);return (isNaN(n)||n<0||n>max)?NaN:n}
function field(id,w,e,max,msg){var n=num($(id),max);$(w).classList.toggle("bad",isNaN(n));$(id).setAttribute("aria-invalid",isNaN(n));$(e).textContent=isNaN(n)?msg:"";return n}
function calc(){
 var b=field("b","bw","be",10000,"Enter a number from 0 to 10,000."),v=field("v","vw","ve",1000000,"Enter an amount from ₹0 to ₹10,00,000.");
 var r=Number($("r").value),t=Math.min(Number($("t").value),r);
 $("ro").textContent=r;$("to").textContent=t;$("t").max=Math.max(r,0);
 Array.prototype.forEach.call(document.querySelectorAll(".pre"),function(p){p.setAttribute("aria-pressed",String(Number(p.dataset.r)===r))});
 if(isNaN(b)||isNaN(v)){["yr","mo","ns","rc"].forEach(function(i){$(i).textContent="–"});$("sum").textContent="Fix the highlighted field to see your result.";$("rcs").textContent="";$("net").textContent="";$("b1").style.width="0";$("b2").style.width="0";return}
 var ns=b*r/100,mo=ns*v,yr=mo*12,rc=b*(r-t)/100*v*12;
 $("ns").textContent=(Math.round(ns*10)/10).toString();$("mo").textContent=inr(mo);$("yr").textContent=inr(yr);$("rc").textContent=inr(rc);
 $("sum").textContent="At "+r+"% no-shows on "+b+" bookings a month, you lose about";
 $("rcs").textContent="a year, if upfront payment and reminders bring no-shows from "+r+"% down to "+t+"%.";
 var pr=yr>0?rc/yr*100:0;$("b1").style.width=pr+"%";$("b2").style.width=(yr>0?100-pr:0)+"%";
 $("net").textContent=rc>0?"Before the gateway charge (about 2%). On Pro (₹1,199 a year, 0% commission) that leaves about "+inr(Math.max(rc-1199,0))+".":"Lower your goal below your current rate to see what you could recover.";
 $("cta").textContent=rc>1199?"Win back "+inr(rc)+": create your booking page":"Create your booking page";
}
["b","v","r","t"].forEach(function(i){$(i).addEventListener("input",function(){if(!touched){touched=true;$("state").textContent="Using your numbers.";$("state").className="state mine"}calc()})});
Array.prototype.forEach.call(document.querySelectorAll(".pre"),function(p){p.addEventListener("click",function(){$("r").value=p.dataset.r;$("r").dispatchEvent(new Event("input"))})});
calc();
