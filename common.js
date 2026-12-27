const $=i=>document.getElementById(i);
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2200)}
document.querySelectorAll(".card").forEach(c=>c.onclick=()=>c.setAttribute("aria-expanded",c.getAttribute("aria-expanded")!=="true"));
if($("copy"))$("copy").onclick=async()=>{try{await navigator.clipboard.writeText("055 650 50 60");toast("Nömrə kopyalandı")}catch(e){toast("055 650 50 60")}};
function setT(t){document.documentElement.dataset.theme=t;const b=$("theme");b.textContent=t==="dark"?"☀️":"🌙";b.setAttribute("aria-label",t==="dark"?"Gündüz rejimi":"Gecə rejimi");try{localStorage.setItem("t",t)}catch(e){}}
let t0=null;try{t0=localStorage.getItem("t")}catch(e){}
setT(t0||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
$("theme").onclick=()=>setT(document.documentElement.dataset.theme==="dark"?"light":"dark");
function nx(){
 if(!$("next"))return;
 const n=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Baku"}));
 const cur=n.getHours()*3600+n.getMinutes()*60+n.getSeconds();
 const sch=[[25200,"Göyçaydan Bakıya","07:00"],[46800,"Bakıdan Göyçaya","13:00"]];
 let t=sch.find(x=>x[0]>cur),add=0;if(!t){t=sch[0];add=86400}
 const left=t[0]+add-cur,h=Math.floor(left/3600),mi=Math.floor(left%3600/60);
 $("next").innerHTML='<span class="dot"></span><span>Növbəti reys: <b>'+t[1]+', '+(add?"sabah ":"")+t[2]+'</b> · '+(h?h+" saat ":"")+mi+" dəq qalıb</span>";
}
nx();setInterval(nx,30000);
const rv=document.querySelectorAll(".sch,.steps li,details,.note");
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});rv.forEach(e=>{e.classList.add("rv");io.observe(e)})}

const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll('a[href="sifaris.html"],a[href="toplu.html"],a[href="baglama.html"]').forEach(a=>a.addEventListener("click",e=>{
 if(calm||e.ctrlKey||e.metaKey||location.pathname.endsWith("/"+a.getAttribute("href")))return;
 e.preventDefault();
 const w=document.createElement("div");w.className="wipe";w.innerHTML="<span>🚐</span><b>Yola düşürük…</b>";document.body.appendChild(w);
 setTimeout(()=>location.href=a.href,850);
}));
addEventListener("pageshow",()=>document.querySelectorAll(".wipe").forEach(w=>w.remove()));
