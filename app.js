
let sourceData=[], data=[], currentRole="USER", captchaValue=0, failed=0, lockedUntil=0, idleTimer;
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const accounts={ADMIN:{username:"admin",password:"Admin@123"},USER:{username:"user",password:"User@123"}};
const colours=["#1e4fbf","#f57c00","#e53935","#ffd600","#6d28d9","#0f9d58"];

function newCaptcha(){const a=Math.floor(Math.random()*8)+2,b=Math.floor(Math.random()*8)+2;captchaValue=a+b;$("#captchaText").textContent=`${a} + ${b} = ?`;$("#captchaAnswer").value="";}
function showError(msg){$("#loginError").textContent=msg;$("#loginError").classList.remove("hidden")}
function slug(s){return String(s).toLowerCase().replace(/\s+/g,"-")}
function setRoleUI(){ $$(".admin-only").forEach(el=>el.classList.toggle("hidden",currentRole!=="ADMIN")); }
function updateClock(){const now=new Date();$("#liveClock").textContent=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kuala_Lumpur",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now);$("#liveDate").textContent=new Intl.DateTimeFormat("ms-MY",{timeZone:"Asia/Kuala_Lumpur",weekday:"short",day:"2-digit",month:"short",year:"numeric"}).format(now)+" · Kuala Lumpur";}
function resetIdle(){clearTimeout(idleTimer);idleTimer=setTimeout(()=>logout("Sesi tamat kerana tidak aktif."),15*60*1000)}
["click","keydown","touchstart"].forEach(e=>document.addEventListener(e,resetIdle,{passive:true}));

$("#togglePassword").onclick=()=>{const p=$("#password");p.type=p.type==="password"?"text":"password";$("#togglePassword").textContent=p.type==="password"?"Show":"Hide"};
$("#loginForm").addEventListener("submit",e=>{
 e.preventDefault(); const now=Date.now(); if(now<lockedUntil){showError(`Terlalu banyak cubaan. Cuba semula dalam ${Math.ceil((lockedUntil-now)/1000)} saat.`);return}
 const role=$("#role").value,u=$("#username").value.trim(),p=$("#password").value;
 if(Number($("#captchaAnswer").value)!==captchaValue){failed++;showError("Maklumat login atau security check tidak sah.");newCaptcha();return}
 const ok=accounts[role]&&u===accounts[role].username&&p===accounts[role].password;
 if(!ok){failed++;if(failed>=5){lockedUntil=Date.now()+30000;failed=0}showError("Maklumat login atau security check tidak sah.");newCaptcha();return}
 currentRole=role; failed=0; sessionStorage.setItem("inventorySession",JSON.stringify({role,loginAt:Date.now()}));startApp();
});
function startApp(){
 $("#loginView").classList.add("hidden");$("#appView").classList.remove("hidden");$("#whoami").textContent=currentRole;$("#welcomeName").textContent=currentRole;
 setRoleUI();updateClock();setInterval(updateClock,1000);resetIdle();render();
}
function logout(msg=""){sessionStorage.removeItem("inventorySession");$("#appView").classList.add("hidden");$("#loginView").classList.remove("hidden");$("#loginForm").reset();newCaptcha();if(msg)showError(msg)}
$("#logoutBtn").onclick=()=>logout();

function render(){
 const q=$("#searchInput").value.toLowerCase(), sf=$("#statusFilter").value;
 const filtered=data.filter(r=>(!sf||r.status===sf)&&[r.nama,r.kategori,r.lokasi].join(" ").toLowerCase().includes(q));
 $("#inventoryBody").innerHTML=filtered.map(r=>`<tr><td>${r.no}</td><td><b>${r.nama}</b><br><small>${r.suhu}</small></td><td>${r.kategori}</td><td>${r.kuantiti} ${r.unit}</td><td>${r.tarikhLuput}</td><td>${r.lokasi}</td><td><span class="badge badge-${slug(r.status)}">${r.status}</span></td><td class="admin-only actions"><button class="edit" onclick="editRecord(${data.indexOf(r)})">Edit</button><button class="delete" onclick="deleteRecord(${data.indexOf(r)})">Padam</button></td></tr>`).join("");
 setRoleUI(); const counts={};data.forEach(r=>counts[r.status]=(counts[r.status]||0)+1);
 $("#kpiTotal").textContent=data.length;$("#kpiActive").textContent=counts["Aktif"]||0;$("#kpiAttention").textContent=data.filter(r=>r.status!=="Aktif").length;$("#kpiQty").textContent=data.reduce((a,b)=>a+Number(b.kuantiti||0),0).toLocaleString("en-GB");
 drawPie(counts);
}
function polar(cx,cy,rx,ry,a){const t=(a-90)*Math.PI/180;return{x:cx+rx*Math.cos(t),y:cy+ry*Math.sin(t)}}
function arcPath(cx,cy,rx,ry,start,end){const s=polar(cx,cy,rx,ry,end),e=polar(cx,cy,rx,ry,start),large=end-start<=180?0:1;return `M ${cx} ${cy} L ${s.x} ${s.y} A ${rx} ${ry} 0 ${large} 0 ${e.x} ${e.y} Z`}
function drawPie(counts){
 const svg=$("#pieChart"), entries=Object.entries(counts),total=entries.reduce((a,b)=>a+b[1],0);let angle=0,paths=[],legend=[];
 for(let layer=14;layer>=1;layer--){let a=0;entries.forEach(([name,val],i)=>{const next=a+val/total*360;paths.push(`<path d="${arcPath(180,135+layer,125,82,a,next)}" fill="${colours[i%colours.length]}" opacity=".48"/>`);a=next})}
 entries.forEach(([name,val],i)=>{const next=angle+val/total*360;paths.push(`<path d="${arcPath(180,135,125,82,angle,next)}" fill="${colours[i%colours.length]}" stroke="#fff" stroke-width="2"><title>${name}: ${val}</title></path>`);legend.push(`<span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${colours[i%colours.length]};margin-right:5px"></i>${name} (${val})</span>`);angle=next});
 svg.innerHTML=paths.join("");$("#legend").innerHTML=legend.join("");
}
$("#searchInput").oninput=render;$("#statusFilter").onchange=render;
$("#addBtn").onclick=()=>openModal();$("#cancelModal").onclick=()=>$("#modal").classList.add("hidden");
function openModal(index=""){ $("#recordForm").reset();$("#editIndex").value=index;$("#modalTitle").textContent=index===""?"Tambah Rekod":"Edit Rekod";if(index!==""){const r=data[index];$("#fNama").value=r.nama;$("#fKategori").value=r.kategori;$("#fKuantiti").value=r.kuantiti;$("#fUnit").value=r.unit;$("#fTerima").value=r.tarikhTerima;$("#fLuput").value=r.tarikhLuput;$("#fLokasi").value=r.lokasi;$("#fSuhu").value=r.suhu;$("#fStatus").value=r.status}$("#modal").classList.remove("hidden")}
window.editRecord=i=>{if(currentRole==="ADMIN")openModal(i)}
window.deleteRecord=i=>{if(currentRole==="ADMIN"&&confirm("Padam rekod ini?")){data.splice(i,1);renumber();persist();render()}}
function renumber(){data.forEach((r,i)=>r.no=i+1)}
function persist(){localStorage.setItem("inventoryData",JSON.stringify(data))}
$("#recordForm").onsubmit=e=>{e.preventDefault();const rec={no:0,nama:$("#fNama").value,kategori:$("#fKategori").value,kuantiti:Number($("#fKuantiti").value),unit:$("#fUnit").value,tarikhTerima:$("#fTerima").value,tarikhLuput:$("#fLuput").value,lokasi:$("#fLokasi").value,suhu:$("#fSuhu").value,status:$("#fStatus").value};const idx=$("#editIndex").value;if(idx==="")data.push(rec);else data[Number(idx)]=rec;renumber();persist();$("#modal").classList.add("hidden");render()}
$("#exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="inventori-export.json";a.click();URL.revokeObjectURL(a.href)}
async function init(){
 newCaptcha();
 try{
  const response=await fetch("data.json");
  if(!response.ok) throw new Error(`HTTP ${response.status}`);
  sourceData=await response.json();
  data=JSON.parse(localStorage.getItem("inventoryData")||JSON.stringify(sourceData));
  [...new Set(data.map(r=>r.status))].forEach(s=>$("#statusFilter").insertAdjacentHTML("beforeend",`<option>${s}</option>`));
 }catch(err){
  console.error(err);
  data=JSON.parse(localStorage.getItem("inventoryData")||"[]");
  showError("Data inventori belum dapat dimuatkan. Jalankan aplikasi melalui local server atau HTTPS. CAPTCHA masih boleh digunakan.");
 }
 const session=JSON.parse(sessionStorage.getItem("inventorySession")||"null");
 if(session&&Date.now()-session.loginAt<8*60*60*1000){currentRole=session.role;startApp()}
 if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
}
init();
