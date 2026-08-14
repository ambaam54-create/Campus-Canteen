const foods=[
{id:1,name:"Paneer Wrap",cat:"Snacks",desc:"Spiced paneer, crunchy veggies & mint sauce",price:70,time:8,rating:4.8,emoji:"🌯"},
{id:2,name:"Campus Thali",cat:"Meals",desc:"Dal, rice, roti, seasonal sabzi & salad",price:120,time:12,rating:4.7,emoji:"🍱"},
{id:3,name:"Masala Dosa",cat:"Meals",desc:"Crispy dosa with sambar and coconut chutney",price:85,time:10,rating:4.9,emoji:"🥞"},
{id:4,name:"Cold Coffee",cat:"Drinks",desc:"Chilled creamy coffee for your study break",price:55,time:4,rating:4.6,emoji:"🥤"},
{id:5,name:"Veg Burger",cat:"Snacks",desc:"Crispy patty, lettuce, cheese & house sauce",price:75,time:7,rating:4.6,emoji:"🍔"},
{id:6,name:"Lunch Combo",cat:"Combos",desc:"Burger + fries + cold drink — student favorite",price:150,time:10,rating:4.9,emoji:"🍟"}
];
let cart=[], mode="normal", demand="high";
const states={
low:{queue:6,normal:10,express:5,capacity:48,fee:5,slots:20,label:"🟢 LOW DEMAND",text:"Orders are moving quickly",detail:"Low demand · express slots plentiful"},
normal:{queue:12,normal:15,express:6,capacity:68,fee:10,slots:18,label:"🟡 MODERATE DEMAND",text:"Some extra waiting expected",detail:"Moderate demand · 18 express slots left"},
high:{queue:24,normal:22,express:7,capacity:92,fee:20,slots:14,label:"🔥 HIGH DEMAND",text:"Peak lunch rush — order ahead to save time.",detail:"High demand · 14 express slots left"},
extreme:{queue:38,normal:31,express:8,capacity:100,fee:30,slots:4,label:"🔴 EXTREME DEMAND",text:"Peak capacity — express slots are almost full",detail:"Extreme demand · only 4 express slots left"}
};
function renderMenu(cat="All"){
 document.querySelector("#menu").innerHTML=foods.filter(f=>cat==="All"||f.cat===cat).map(f=>`
 <article class="food"><div class="food-img">${f.emoji}</div><div class="food-body">
 <h3>${f.name}</h3><div class="desc">${f.desc}</div>
 <div class="meta"><span>⭐ ${f.rating}</span><span>⏱ ${f.time} min</span></div>
 <div class="price-row"><span class="price">₹${f.price}</span><button class="add" onclick="add(${f.id})">+</button></div>
 </div></article>`).join("");
}
function add(id){const f=foods.find(x=>x.id===id);const x=cart.find(x=>x.id===id);x?x.qty++:cart.push({...f,qty:1});updateCart()}
function updateCart(){let count=cart.reduce((a,x)=>a+x.qty,0),total=cart.reduce((a,x)=>a+x.price*x.qty,0);document.querySelector("#cartCount").textContent=count;document.querySelector("#cartTotal").textContent="₹"+total;document.querySelector("#cartBar").classList.toggle("hidden",!count)}
function state(){return states[demand]}
function applyState(){let s=state();queue.textContent=s.queue+" orders";normalWait.textContent=s.normal+" min";expressWait.textContent=s.express+" min";capacity.textContent=s.capacity+"%";capacityBar.style.width=s.capacity+"%";demandPill.textContent=s.label;rushText.textContent=s.text;rushDetail.textContent=s.detail;document.querySelector(".hint").innerHTML=`Higher demand → limited express slots → higher priority fee. <b>Fee is capped at ₹30.</b>`}
function openCart(){
 if(!cart.length)return;
 const s=state(),subtotal=cart.reduce((a,x)=>a+x.price*x.qty,0),fee=mode==="express"?s.fee:0,tax=Math.round((subtotal+fee)*.05),total=subtotal+fee+tax;
 modal.classList.remove("hidden");modal.innerHTML=`<div class="sheet"><div class="sheet-head"><div><h2>Your Cart</h2><small>${cart.length} item type(s)</small></div><button class="close" onclick="closeModal()">×</button></div>
 <div>${cart.map(x=>`<div class="line"><span>${x.name} × ${x.qty}</span><b>₹${x.price*x.qty}</b></div>`).join("")}</div>
 <div class="mode-grid">
 <button class="mode ${mode==="normal"?"selected":""}" onclick="setMode('normal')"><span class="tag">NORMAL</span><h3>₹${subtotal+tax}</h3><p>Save money, wait normally<br><b>${s.normal} min</b></p></button>
 <button class="mode ${mode==="express"?"selected":""}" onclick="setMode('express')"><span class="tag">EXPRESS ⚡</span><h3>₹${subtotal+s.fee+tax}</h3><p>Priority preparation<br><b>${s.express} min</b> · +₹${s.fee}</p></button>
 </div>
 ${mode==="express"?`<div class="fee">⚡ <b>High demand detected</b><br>${s.queue} students are currently ordering. Express slots are limited, so the current priority fee is <b>₹${s.fee}</b>.</div>`:""}
 <div class="line"><span>Food</span><b>₹${subtotal}</b></div>${mode==="express"?`<div class="line"><span>Priority fee</span><b>₹${fee}</b></div>`:""}<div class="line"><span>Taxes</span><b>₹${tax}</b></div><div class="total"><span>Total</span><span>₹${total}</span></div>
 <button class="primary" onclick="placeOrder()">Pay & Place ${mode==="express"?"Express":"Normal"} Order →</button></div>`;
}
function setMode(m){if(m==="express"&&state().slots<=0){alert("Express orders are currently full. Normal pickup is available.");return}mode=m;openCart()}
function placeOrder(){let s=state();closeModal();setTimeout(()=>{modal.classList.remove("hidden");modal.innerHTML=`<div class="sheet"><div class="success"><div style="font-size:54px">✅</div><h2>Order #1024</h2><p>Ready in approximately <b>${mode==="express"?s.express:s.normal} minutes</b></p><p>Pickup: <b>Counter 2</b></p><div class="code">A7F29</div><small>Show this code at pickup</small><div class="track"><div class="step"><i class="dot"></i><div><p>Order confirmed</p><small>Payment received</small></div></div><div class="step"><i class="dot"></i><div><p>Preparing</p><small>Kitchen is working on your order</small></div></div><div class="step"><i class="dot"></i><div><p>Almost ready</p><small>We'll notify you when it's ready</small></div></div><div class="step"><i class="dot"></i><div><p>Pickup Counter 2</p><small>Bring your pickup code</small></div></div></div><button class="primary" onclick="closeModal()">Done</button></div></div>`},250)}
function openOrders(){modal.classList.remove("hidden");modal.innerHTML=`<div class="sheet"><div class="sheet-head"><h2>Orders</h2><button class="close" onclick="closeModal()">×</button></div><div class="rush-card" style="margin-top:18px"><div class="rush-top"><div><b>Order #1024</b><p>Express · Counter 2</p></div><div>07:32</div></div><div class="bar"><i style="width:68%"></i></div><p class="hint">Preparing your order</p></div><button class="primary" onclick="closeModal()">Back to Home</button></div>`}
function closeModal(){modal.classList.add("hidden")}
function showMenu(){document.querySelector(".section-head").scrollIntoView({behavior:"smooth"})}
function scrollToTop(){window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".categories button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".categories button").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderMenu(b.dataset.cat)})
document.querySelector("#demoBtn").onclick=()=>{modal.classList.remove("hidden");modal.innerHTML=`<div class="sheet"><div class="sheet-head"><h2>🎛 Demo Mode</h2><button class="close" onclick="closeModal()">×</button></div><p style="color:#697386">Change demand to demonstrate the dynamic pricing engine.</p><div class="demo-grid">${Object.keys(states).map(k=>`<button onclick="demand='${k}';applyState();closeModal();">${states[k].label}</button>`).join("")}</div></div>`}
modal.onclick=e=>{if(e.target===modal)closeModal()}
renderMenu();applyState();updateCart();