// Catálogo inicial de muestra. Añade precios de venta en el campo price (MXN).
const WHATSAPP="529531182724";
const products=[
{id:1,name:"Yara Tous",cat:"Árabes",detail:"Lattafa · 100 ml",price:null},
{id:2,name:"Hawas Ice",cat:"Árabes",detail:"Rasasi · 100 ml",price:null},
{id:3,name:"Asad Bourbon",cat:"Árabes",detail:"Lattafa · 100 ml",price:null},
{id:4,name:"Fakhar Black",cat:"Árabes",detail:"Lattafa · 100 ml",price:null},
{id:5,name:"MYSLF",cat:"Diseñador",detail:"Yves Saint Laurent · 100 ml",price:null},
{id:6,name:"Eros Flame",cat:"Diseñador",detail:"Versace · 100 ml",price:null},
{id:7,name:"Erba Pura",cat:"Nicho",detail:"Xerjoff · consultar presentación",price:null},
{id:8,name:"Decants",cat:"Decants",detail:"Presentaciones de 5, 10 y 30 ml",price:null}
];
let cart=[],filter="Todos";const money=n=>new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(n);
const grid=document.querySelector("#products");
function drawProducts(){let list=filter==="Todos"?products:products.filter(p=>p.cat===filter);grid.innerHTML=list.map(p=>'<article class="product"><div class="photo"></div><small>'+p.cat+'</small><h3>'+p.name+'</h3><p>'+p.detail+'</p><div class="action"><strong>'+(p.price===null?"Consultar precio":money(p.price))+'</strong><button data-add="'+p.id+'">AGREGAR +</button></div></article>').join("")}
function drawCart(){let n=cart.reduce((s,p)=>s+p.qty,0);document.querySelector("#count").textContent=n;document.querySelector("#navCount").textContent=n;document.querySelector("#items").innerHTML=cart.length?cart.map(p=>'<div class="cartrow"><div><strong>'+p.name+'</strong><span>'+p.detail+'</span><div class="qty"><button data-minus="'+p.id+'">−</button>'+p.qty+'<button data-plus="'+p.id+'">+</button></div></div><b>'+(p.price===null?"Por confirmar":money(p.price*p.qty))+'</b></div>').join(""):'<p class="empty">Tu bolsa está esperando una buena fragancia.</p>';document.querySelector("#total").textContent=cart.some(p=>p.price===null)?"Por confirmar":money(cart.reduce((s,p)=>s+p.price*p.qty,0))}
function open(){document.querySelector("#drawer").classList.add("open");document.querySelector("#shade").classList.add("open")}function close(){document.querySelector("#drawer").classList.remove("open");document.querySelector("#shade").classList.remove("open")}
function wa(msg){window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(msg),"_blank","noopener")}
grid.addEventListener("click",e=>{let id=+e.target.dataset.add;if(!id)return;let p=products.find(x=>x.id===id),old=cart.find(x=>x.id===id);old?old.qty++:cart.push({...p,qty:1});drawCart();open()});
document.querySelector(".filters").addEventListener("click",e=>{if(!e.target.dataset.filter)return;filter=e.target.dataset.filter;document.querySelectorAll(".filters button").forEach(b=>b.classList.toggle("active",b===e.target));drawProducts()});
document.querySelector("#items").addEventListener("click",e=>{let plus=+e.target.dataset.plus,minus=+e.target.dataset.minus;if(plus)cart.find(p=>p.id===plus).qty++;if(minus){let p=cart.find(p=>p.id===minus);if(--p.qty===0)cart=cart.filter(x=>x.id!==minus)}drawCart()});
document.querySelector("#openCart").onclick=open;document.querySelector("#navCart").onclick=open;document.querySelector("#close").onclick=close;document.querySelector("#shade").onclick=close;
document.querySelector("#send").onclick=()=>{if(!cart.length){wa("Hola, SIRR Perfumería. Quiero información sobre sus perfumes.");return}let lines=cart.map(p=>"• "+p.name+" ("+p.detail+") x"+p.qty+" — "+(p.price===null?"precio por confirmar":money(p.price*p.qty))).join("\n");let total=cart.some(p=>p.price===null)?"Por confirmar":money(cart.reduce((s,p)=>s+p.price*p.qty,0));wa("Hola, SIRR Perfumería. Quiero hacer este pedido:\n\n"+lines+"\n\nTotal estimado: "+total+"\n\n¿Me confirman disponibilidad y envío?")};
document.querySelector("#ask").onclick=e=>{e.preventDefault();wa("Hola, SIRR Perfumería. Quisiera consultar por una fragancia.")};document.querySelector("#year").textContent=new Date().getFullYear();drawProducts();drawCart();