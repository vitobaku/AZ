const D={"🚇 Bütün metro":["m:20 Yanvar","m:28 May","m:8 Noyabr","m:Avtovağzal","m:Azadlıq prospekti","m:Bakmil","m:Cəfər Cabbarlı","m:Dərnəgül","m:Elmlər Akademiyası","m:Əhmədli","m:Gənclik","m:Həzi Aslanov","m:Xalqlar Dostluğu","m:Xətai","m:Xocəsən","m:İçərişəhər","m:İnşaatçılar","m:Koroğlu","m:Qara Qarayev","m:Memar Əcəmi","m:Memar Əcəmi-2","m:Neftçilər","m:Nəriman Nərimanov","m:Nəsimi","m:Nizami","m:Sahil","m:Ulduz"],
"Abşeron":["s:Xırdalan","Masazır","Saray","Digah","Mehdiabad","Güzdək"],
"Binəqədi":["m:8 Noyabr","m:Memar Əcəmi","m:Memar Əcəmi-2","m:Avtovağzal","m:Xocəsən","m:Dərnəgül","m:Azadlıq prospekti","m:Nəsimi","m:20 Yanvar","Xocəsən","Biləcəri","Sulutəpə","Rəsulzadə","a:9-cu mikrorayon"],
"Xətai":["m:Əhmədli","m:Həzi Aslanov","m:Xalqlar Dostluğu","m:Neftçilər","m:Xətai","a:Ağ şəhər"],
"Xəzər":["Şüvəlan","Buzovna","Mərdəkan","Zirə","Qala","Dübəndi","Şağan"],
"Qaradağ":["Lökbatan","Puta","Sahil","Ələt","Səngəçal"],
"Nərimanov":["m:Nəriman Nərimanov","m:Ulduz","m:Bakmil","Təzəpir"],
"Nəsimi":["m:28 May","m:Cəfər Cabbarlı","m:Gənclik","m:Memar Əcəmi","m:Memar Əcəmi-2","m:Nəsimi","m:20 Yanvar","m:Koroğlu","a:Nəsimi bazarı"],
"Nizami":["m:Nizami","m:Neftçilər","m:Qara Qarayev","m:Gənclik","m:Koroğlu"],
"Pirallahı":["Pirallahı"],
"Sabunçu":["Sabunçu","Bakıxanov","Maştağa","Bilgəh","Nardaran","Zabrat","Ramana","Savalan","Kürdəxanı","Pirşağı"],
"Səbail":["m:İçərişəhər","m:Sahil","Bayıl","Badamdar"],
"Suraxanı":["Günəşli","Razin","Qaraçuxur","Suraxanı","Hövsan"],
"Yasamal":["m:İnşaatçılar","m:Elmlər Akademiyası","a:Yeni Yasamal"]};
const CORE=["Xırdalan","Masazır","Neftçilər","Həzi Aslanov","Günəşli","Razin","Əhmədli","Qaraçuxur"];
const T={q:["qəsəbəsi","qəsəbəsindən","qəsəbəsinə"],m:["metro stansiyası","metro stansiyasından","metro stansiyasına"],s:["şəhəri","şəhərindən","şəhərinə"],a:["ərazisi","ərazisindən","ərazisinə"]};
const I={m:"🚇",s:"🏙️",q:"🏘️",a:"📍"};
const MN=["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"];
const WN=["bazar","bazar ertəsi","çərşənbə axşamı","çərşənbə","cümə axşamı","cümə","şənbə"];
const WS=["Baz","B.e","Ç.a","Çər","C.a","Cümə","Şən"];
const P=x=>{const m=x.match(/^([mas]):(.*)/);return m?{n:m[2],t:m[1]}:{n:x,t:"q"}};
const PARCEL=document.body.dataset.svc==="d";
let dir="g2b",bkR=null,bk=null,gy=null,cnt=1,pc=1,pick=null,loc=null,map=null,pin=null;
const today=new Date();today.setHours(0,0,0,0);
let vm=new Date(today.getFullYear(),today.getMonth(),1);
const same=(a,b)=>!!b&&a.getTime()===b.getTime();
function chip(box,label,on,fn){const b=document.createElement("button");b.className="chip";b.textContent=label;b.setAttribute("aria-pressed",on);b.onclick=()=>{[...box.children].forEach(c=>c.setAttribute("aria-pressed",c===b));fn()};box.appendChild(b)}
const rb=$("rayons"),pb=$("points");
function drawR(){rb.innerHTML="";Object.keys(D).forEach(r=>chip(rb,r,r===bkR,()=>{bkR=r;bk=null;drawB();upd()}))}
function drawB(){pb.innerHTML="";if(!bkR){pb.innerHTML='<span class="empty">Əvvəlcə rayonu seçin.</span>';return}D[bkR].forEach(x=>{const p=P(x);chip(pb,I[p.t]+" "+p.n+(CORE.includes(p.n)?" ★":""),!!bk&&bk.n===p.n&&bk.t===p.t,()=>{bk=p;upd()})})}
function cal(){
 const w=$("week");w.innerHTML="";
 const mon=new Date(today);mon.setDate(today.getDate()-((today.getDay()+6)%7));
 for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);const b=document.createElement("button");b.className="wd";b.innerHTML="<small>"+WS[d.getDay()]+"</small><b>"+d.getDate()+"</b>";b.disabled=d<today;b.setAttribute("aria-pressed",same(d,pick));b.onclick=()=>{pick=d;vm=new Date(d.getFullYear(),d.getMonth(),1);cal();upd()};w.appendChild(b)}
 const mt=MN[vm.getMonth()];$("mt").textContent=mt.charAt(0).toUpperCase()+mt.slice(1)+" "+vm.getFullYear();
 const g=$("mg");g.innerHTML="";["B.e","Ç.a","Çər","C.a","Cümə","Şən","Baz"].forEach(s=>{const i=document.createElement("i");i.textContent=s;g.appendChild(i)});
 const off=(new Date(vm.getFullYear(),vm.getMonth(),1).getDay()+6)%7;
 for(let i=0;i<off;i++)g.appendChild(document.createElement("span"));
 const n=new Date(vm.getFullYear(),vm.getMonth()+1,0).getDate();
 for(let k=1;k<=n;k++){const d=new Date(vm.getFullYear(),vm.getMonth(),k);const b=document.createElement("button");b.className="dy"+(same(d,today)?" td":"");b.textContent=k;b.disabled=d<today;b.setAttribute("aria-pressed",same(d,pick));b.onclick=()=>{pick=d;cal();upd()};g.appendChild(b)}
 $("pv").disabled=vm<=new Date(today.getFullYear(),today.getMonth(),1);
 $("nx").disabled=vm>=new Date(today.getFullYear(),today.getMonth()+3,1);
}
$("pv").onclick=()=>{vm=new Date(vm.getFullYear(),vm.getMonth()-1,1);cal()};
$("nx").onclick=()=>{vm=new Date(vm.getFullYear(),vm.getMonth()+1,1);cal()};
[...$("seg").children].forEach(b=>b.onclick=()=>{if(dir!==b.dataset.d){dir=b.dataset.d;clearLoc()}upd()});
$("bsf").onclick=e=>{e.preventDefault();$("st1").scrollIntoView({behavior:"smooth",block:"start"})};
$("gi").oninput=e=>{const v=e.target.value.trim();gy=v?{n:v}:null;upd()};
if(PARCEL)$("it").oninput=()=>upd();
function upd(){
 const b2g=dir==="b2g";
 [...$("seg").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.d===dir));
 if(PARCEL){$("pn").textContent=pc;$("kn").textContent=pc}else $("n").textContent=cnt;
 $("gbox").hidden=!b2g;$("bbox").hidden=b2g;
 const bn=b2g?"Bakı (konum)":bk?bk.n:"Bakı ünvanı",gn=!b2g?"Göyçay (konum)":gy?gy.n:"Göyçay ünvanı";
 $("from").textContent=b2g?bn:gn;$("to").textContent=b2g?gn:bn;
 $("tm").textContent=b2g?"13:00 (günorta)":"07:00 (səhər)";
 const ds=pick?pick.getDate()+" "+MN[pick.getMonth()]+" "+WN[pick.getDay()]:null;
 $("note").textContent=(ds||"Tarixi seçin")+" · "+(PARCEL?pc+" bağlama":cnt+" sərnişin");
 const dest=b2g?gy:bk,done=(loc?1:0)+(dest?1:0)+(pick?1:0);
 $("pbar").style.width=done/3*100+"%";$("ptxt").textContent="Hazırlıq: "+done+"/3 (konum, gediləcək ünvan, tarix)";
 const s=$("send");
 if(done===3){
  const cap=w=>w.charAt(0).toUpperCase()+w.slice(1);
  let to;
  if(b2g)to="Göyçay şəhəri, "+gy.n;
  else to=(bkR==="Abşeron"?"Abşeron rayonu, ":"Bakı şəhəri, ")+bk.n+{m:" m/st",s:" şəhəri",q:" qəsəbəsi",a:" ərazisi"}[bk.t];
  const it=PARCEL?$("it").value.trim():"",itx=it?" ("+it+")":"";
  const dt=pick.getDate()+" "+cap(MN[pick.getMonth()])+", "+WS[pick.getDay()];
  const head=b2g?"Bakı ➔ Göyçay":"Göyçay ➔ Bakı";
  const pu="• Götürülmə yeri: "+(b2g?"Bakı":"Göyçay"),dr="• Gediləcək ünvan: "+to;
  const geo="\n\n📍"+(b2g?"Bakıdan":"Göyçaydan")+" götürülmə ünvanı\nhttps://maps.google.com/?q="+loc.join(",");
  const msg=(PARCEL
   ?"📦 "+head+" (Bağlama sifarişi)\n• Gün: "+dt+"\n"+pu+"\n"+dr+"\n• Bağlama sayı: "+pc+itx+"\nZəhmət olmasa, çatdırılma şərtləri barədə məlumat verərdiniz."
   :"🚐 "+head+" (Sifariş)\n• Gün: "+dt+"\n"+pu+"\n"+dr+"\n• Sərnişin sayı: "+cnt+"\nZəhmət olmasa, yer varsa gedişi təsdiqləyərdiniz.")+geo;
  $("prev").textContent=msg;s.href="https://wa.me/994556505060?text="+encodeURIComponent(msg);s.classList.add("ready");
 }else{$("prev").textContent="Zəhmət olmasa, konumu, gediləcək ünvanı və tarixi seçin.";s.href="#";s.classList.remove("ready")}
}
$("send").onclick=e=>{if(!e.currentTarget.classList.contains("ready")){e.preventDefault();toast("Zəhmət olmasa, konumu, ünvanı və tarixi tamamlayın")}};
if(PARCEL){
 $("km").onclick=()=>{if(pc>1){pc--;upd()}};
 $("kp").onclick=()=>{if(pc<20){pc++;upd()}else toast("Bir müraciətdə ən çox 20 bağlama")};
}else{
 $("m").onclick=()=>{if(cnt>1){cnt--;upd()}};
 $("p").onclick=()=>{if(cnt<8){cnt++;upd()}else toast("Bir müraciətdə ən çox 8 sərnişin")};
}

function setLoc(a,o,move){
 loc=[a.toFixed(6),o.toFixed(6)];
 if(map){if(!pin){pin=L.marker([a,o],{draggable:true}).addTo(map);pin.on("dragend",()=>{const p=pin.getLatLng();setLoc(p.lat,p.lng)})}else pin.setLatLng([a,o]);if(move)map.setView([a,o],16)}
 $("lst").textContent="✅ Konum seçildi və sifariş mesajına əlavə olundu.";upd();
}
function home(){return dir==="b2g"?[40.4093,49.8671]:[40.6533,47.7406]}
function clearLoc(){loc=null;if(pin){pin.remove();pin=null}if(map)map.setView(home(),12);$("lst").textContent="Konum hələ seçilməyib."}
if(window.L){
 map=L.map("map",{scrollWheelZoom:false}).setView(home(),12);
 L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);
 map.on("click",e=>setLoc(e.latlng.lat,e.latlng.lng));
 new ResizeObserver(()=>map.invalidateSize()).observe($("map"));
}
$("gps").onclick=()=>{
 if(!navigator.geolocation)return toast("Cihaz konumu dəstəkləmir");
 $("lst").textContent="Konum axtarılır…";
 navigator.geolocation.getCurrentPosition(p=>setLoc(p.coords.latitude,p.coords.longitude,true),
  ()=>{$("lst").textContent="Konum alınmadı. İcazə verin və ya xəritədə yerə toxunun."},{enableHighAccuracy:true,timeout:12000});
};
drawR();drawB();cal();upd();
