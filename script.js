const themes=[
{id:"gold",name:"Eternal Gold",bg:"#eee1c9",paper:"#fbf6eb",ink:"#59452f",border:"#b58a4b"},
{id:"white",name:"Pure White",bg:"#e8e8e5",paper:"#fff",ink:"#343434",border:"#aaa"},
{id:"sage",name:"Garden Romance",bg:"#b9c9b4",paper:"#f3f6ed",ink:"#405443",border:"#718b70"},
{id:"black",name:"Royal Black",bg:"#272321",paper:"#272321",ink:"#f5e9d0",border:"#c9a45e"},
{id:"blush",name:"Blush Romance",bg:"#e8c4cc",paper:"#fff1f2",ink:"#754e58",border:"#bd7f91"},
{id:"nusantara",name:"Nusantara",bg:"#a78b62",paper:"#f5ead7",ink:"#503a2a",border:"#a36c35"}];
const grid=document.getElementById("templateGrid");
themes.forEach(t=>{const card=document.createElement("div");card.className="template";card.innerHTML=`<div class="sample" style="background:${t.bg};color:${t.ink};border-color:${t.border}"><p>THE WEDDING OF</p><strong>Andi &amp; Sarah</strong><p>20 · 06 · 2027</p></div><h3>${t.name}</h3><button class="button" data-theme="${t.id}">Pilih Desain</button>`;grid.appendChild(card)});
function updatePreview(){const a=document.getElementById("name1").value||"Nama 1",b=document.getElementById("name2").value||"Nama 2",d=document.getElementById("date").value,time=document.getElementById("time").value,place=document.getElementById("place").value,msg=document.getElementById("message").value;document.getElementById("couple").textContent=a+" & "+b;document.getElementById("envelopeNames").textContent=a+" & "+b;document.getElementById("datePreview").textContent=d?new Date(d+"T00:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})+" · "+time:"Tanggal Pernikahan";document.getElementById("placePreview").textContent=place;document.getElementById("messagePreview").textContent=msg}
document.querySelectorAll("#editor input:not([type=file]),#editor textarea").forEach(el=>el.addEventListener("input",updatePreview));
function applyTheme(id){const t=themes.find(x=>x.id===id);const p=document.getElementById("invitation");p.style.background=t.paper;p.style.color=t.ink;p.style.borderColor=t.border}
grid.addEventListener("click",e=>{const id=e.target.dataset.theme;if(!id)return;document.getElementById("theme").value=id;applyTheme(id)});
document.getElementById("theme").addEventListener("change",e=>applyTheme(e.target.value));
document.getElementById("photo").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;if(!file.type.startsWith("image/")){alert("Pilih file gambar.");return}const reader=new FileReader();reader.onload=()=>{document.getElementById("photoPreview").innerHTML="";const img=document.createElement("img");img.src=reader.result;img.alt="Foto pasangan";document.getElementById("photoPreview").appendChild(img)};reader.readAsDataURL(file)});
document.getElementById("previewButton").addEventListener("click",()=>{updatePreview();document.getElementById("envelopeScreen").classList.add("show");document.getElementById("envelope").classList.remove("open")});
document.getElementById("envelope").addEventListener("click",()=>document.getElementById("envelope").classList.add("open"));
document.getElementById("closeButton").addEventListener("click",()=>document.getElementById("envelopeScreen").classList.remove("show"));
document.getElementById("shareButton").addEventListener("click",async()=>{const text="Undangan "+document.getElementById("couple").textContent+" — "+location.href;if(navigator.share){try{await navigator.share({title:"Undangan Pernikahan",text})}catch(e){}}else{try{await navigator.clipboard.writeText(text);alert("Teks preview disalin.")}catch(e){alert("Salin alamat website dari browser.")}}});
updatePreview();