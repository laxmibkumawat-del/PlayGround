const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const products={
 cakes:[['Chocolate Cake','🍰',349],['Strawberry Cake','🍓',299],['Red Velvet','🎂',399],['Black Forest','🍰',349],['Fruit Cake','🍓',279],['Cupcake','🧁',89]],
 icecream:[['Vanilla Cup','🍦',79],['Chocolate Cup','🍨',89],['Butterscotch','🍦',99],['Mango Scoop','🥭',69],['Family Pack','🍨',249],['Ice Cream Cone','🍦',49]],
 drinks:[['Cola','🥤',60],['Orange Soda','🥤',60],['Lemon Soda','🍋',55],['Cold Coffee','☕',120],['Mineral Water','💧',30],['Mango Juice','🧃',80]]
};
let cash=2500,day=1,totalMinutes=540,customerWait=0,customerActive=false,cart=[],sound=true;
const customer=$('#customer'),modal=$('#posModal'),menu=$('#menu');
function money(n){return n.toLocaleString('en-IN')}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(el._timer);el._timer=setTimeout(()=>el.classList.remove('show'),2200)}
function beep(freq=520,duration=.08){if(!sound)return;try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=freq;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.05,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration);o.start();o.stop(c.currentTime+duration)}catch(e){}}
function renderMenu(category='cakes'){menu.innerHTML='';products[category].forEach((p,i)=>{const el=document.createElement('button');el.className='product';el.innerHTML=`<div class="emoji">${p[1]}</div><b>${p[0]}</b><span>₹${p[2]}</span><button type="button">ADD</button>`;el.querySelector('button').onclick=()=>addCart(p);menu.appendChild(el)})}
function addCart(p){cart.push(p);beep(620,.06);renderCart()}
function renderCart(){const box=$('#cartItems');box.innerHTML='';if(!cart.length){box.innerHTML='<p class="empty">Select items</p>'}else cart.forEach((p,i)=>{const r=document.createElement('div');r.className='cart-row';r.innerHTML=`<b>${p[0]}</b><span>₹${p[2]}</span>`;const x=document.createElement('button');x.textContent='×';x.onclick=()=>{cart.splice(i,1);renderCart();beep(300,.05)};r.appendChild(x);box.appendChild(r)});const total=cart.reduce((a,p)=>a+p[2],0);$('#total').textContent=money(total);$('#itemCount').textContent=cart.length;$('#checkoutBtn').disabled=!cart.length}
function openPOS(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');renderMenu(document.querySelector('.cat.active').dataset.category)}
function closePOS(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
$('#computerBtn').onclick=openPOS;$('#openShopBtn').onclick=openPOS;$('#closePos').onclick=closePOS;modal.onclick=e=>{if(e.target===modal)closePOS()};
$$('.cat').forEach(b=>b.onclick=()=>{$$('.cat').forAll?.();$$('.cat').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderMenu(b.dataset.category);beep(420,.04)});
$('#checkoutBtn').onclick=()=>{if(!cart.length)return;const total=cart.reduce((a,p)=>a+p[2],0);cash+=total;$('#cash').textContent=money(cash);$('#checkoutBtn').disabled=true;beep(760,.12);toast(`Payment received ₹${money(total)} — Thank you!`);cart=[];renderCart();setTimeout(()=>{closePOS();serveCustomer()},450)};
function newCustomer(){if(customerActive||modal.classList.contains('open'))return;customerActive=true;$('#queueCount').textContent='1';$('#statusText').textContent='Customer entering shop';customer.classList.remove('leave');customer.classList.add('visible');beep(300,.08);setTimeout(()=>{$('#statusText').textContent='Customer is ready to order';toast('Customer arrived — open the POS!')},1100)}
function serveCustomer(){customerActive=false;customer.classList.remove('visible');customer.classList.add('leave');$('#statusText').textContent='Customer left with order';$('#queueCount').textContent='0';setTimeout(()=>{customer.classList.remove('leave');$('#statusText').textContent='Waiting for customer...' ;customerWait=0},1300)}
function updateClock(){totalMinutes+=1;if(totalMinutes>=1320){totalMinutes=540;day++;$('#day').textContent=day}let h=Math.floor(totalMinutes/60),m=totalMinutes%60,amp=h>=12?'PM':'AM',dh=h%12||12;$('#clock').textContent=`${String(dh).padStart(2,'0')}:${String(m).padStart(2,'0')} ${amp}`}
setInterval(updateClock,3000);setInterval(()=>{if(!customerActive&&Math.random()<.25)newCustomer()},9000);setTimeout(newCustomer,1800);
$('#soundBtn').onclick=()=>{sound=!sound;$('#soundBtn').textContent=sound?'🔊':'🔇';if(sound)beep()};
renderMenu();renderCart();
