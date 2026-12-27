const RY=["Abşeron","Binəqədi","Xətai","Xəzər","Qaradağ","Nərimanov","Nəsimi","Nizami","Pirallahı","Sabunçu","Səbail","Suraxanı","Yasamal"];
let dir="g2b",many=false,both=false,n=8,loc=null,map=null,pin=null;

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

function seg(id,key,fn){[...$(id).children].forEach(b=>b.onclick=()=>{[...$(id).children].forEach(c=>c.setAttribute("aria-pressed",c===b));fn(b.dataset[key]);upd()})}
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const az=v=>v.split("-").reverse().join(".");
const way=()=>dir==="g2b"?"Göyçay ➔ Bakı":dir==="b2g"?"Bakı ➔ Göyçay":"Digər marşrut";
function upd(){
 const bak=dir==="g2b",to=$("to").value.trim(),a=$("d1").value,b=$("d2").value,t=$("tm").value,long=both&&many;
 $("ray").hidden=!bak;$("lenw").hidden=!both;$("d2w").hidden=!long;
 $("to").placeholder=bak?"Küçə, metro və ya qəsəbə (istəyə görə)":"Ünvanı yazın";
 $("d2").min=a||$("d1").min;
 const dest=bak?($("ray").value?(($("ray").value==="Abşeron"?"Abşeron rayonu":"Bakı, "+$("ray").value+" rayonu")+(to?", "+to:"")):""):to;
 const ok=loc&&dest&&a&&a>=$("d1").min&&t&&(!long||b>a);
 const s=$("send");s.classList.toggle("off",!ok);
 if(!ok){s.removeAttribute("href");$("prev").textContent="Konumu, gedəcəyiniz ünvanı və tarixi və saatı tamamlayın.";return}
 const msg="🚐 Toplu sifariş ("+way()+")\n• Gediş növü: "+(both?"gediş-gəliş, "+(many?"bir neçə günlük":"bir günlük"):"yalnız gediş")+"\n• Gediş tarixi: "+az(a)+(long?"\n• Geri dönüş tarixi: "+az(b):"")+"\n• Gediş saatı: "+t+"\n• Götürülmə yeri: "+(dir==="g2b"?"Göyçay":dir==="b2g"?"Bakı":"aşağıdakı konum")+"\n• Gediləcək ünvan: "+dest+"\n• Sərnişin sayı: "+n+"\nZəhmət olmasa, sifarişi təsdiqləyərdiniz.\n\n📍"+(dir==="g2b"?"Göyçaydan götürülmə ünvanı":dir==="b2g"?"Bakıdan götürülmə ünvanı":"Götürülmə ünvanı")+"\nhttps://maps.google.com/?q="+loc.join(",");
 $("prev").textContent=msg;s.href="https://wa.me/994556505060?text="+encodeURIComponent(msg);
}
$("ray").add(new Option("Bakıda rayonu seçin",""));RY.forEach(r=>$("ray").add(new Option(r)));
for(let i=1;i<=8;i++){const c=document.createElement("button");c.type="button";c.className="chip";c.textContent=i;c.setAttribute("aria-pressed",i===n);c.onclick=()=>{n=i;[...$("cnt").children].forEach(x=>x.setAttribute("aria-pressed",x===c));upd()};$("cnt").appendChild(c)}
seg("seg","d",v=>{if(v!==dir){dir=v;clearLoc()}});
seg("trip","t",v=>both=v==="2");
seg("len","l",v=>many=v==="n");
$("d1").min=iso(new Date());
$("tm").add(new Option("Saatı seçin",""));
for(let i=0;i<48;i++)$("tm").add(new Option(String(i>>1).padStart(2,"0")+":"+(i%2?"30":"00")));
["ray","to","d1","d2","tm"].forEach(i=>$(i).oninput=upd);
$("send").onclick=e=>{if(!e.currentTarget.href){e.preventDefault();toast("Konumu, ünvanı, tarixi və saatı tamamlayın")}};
upd();
