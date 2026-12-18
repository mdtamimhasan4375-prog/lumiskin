'use strict';
/* LumiSkin — original fictional cosmetics & skincare store. Accounts, carts,
   orders, routines and loyalty points live in this browser only. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const esc=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('ls_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('ls_'+k,JSON.stringify(v))}};
function hashPw(pw,salt){let h1=5381,h2=52711;const s=salt+'::'+pw;for(let i=0;i<s.length;i++){h1=((h1*33)^s.charCodeAt(i))>>>0;h2=((h2*31)+s.charCodeAt(i))>>>0}return h1.toString(16)+'-'+h2.toString(16)}
const CATS=['Cleansers & Toners','Serums & Treatments','Moisturisers','Sun Care','Makeup','Masks & Tools'];
const CATIMG={'Cleansers & Toners':'6168343','Serums & Treatments':'3762879','Moisturisers':'9775174','Sun Care':'7321723','Makeup':'2536009','Masks & Tools':'8102129'};
/* id,name,cat,price,was,rating,reviews,stock,size,skin,concern,img,desc,actives,shades */
const RAW=[
[1,'PetalFoam Gentle Gel Cleanser','Cleansers & Toners',18,24,4.8,2314,86,'150ml','All skin types','Sensitivity','6168343','A pH-5.5 gel that melts away the day without that tight, squeaky feeling. Rose water and panthenol keep skin calm while it cleans.','Rose water;Panthenol (B5);Oat extract',0],
[2,'Clarify BHA Foaming Cleanser','Cleansers & Toners',21,0,4.6,1187,64,'150ml','Oily & combination','Breakouts','7321654','Salicylic acid at 0.5% gets inside pores to loosen the buildup behind blackheads, in a foam that rinses completely clean.','Salicylic acid 0.5%;Tea tree leaf;Allantoin',0],
[3,'Rosewater Balance Toner Mist','Cleansers & Toners',16,20,4.7,954,112,'200ml','Dry & sensitive','Dryness','7321723','A fine, even mist that re-wets skin after cleansing so serums absorb better. Keep one on your desk for the 3pm refresh.','Damask rose water;Glycerin;Beta-glucan',0],
[4,'MilkCloud Cream Cleanser','Cleansers & Toners',19,0,4.9,1672,58,'175ml','Dry & sensitive','Dryness','9775174','A cushiony milk that dissolves makeup and sunscreen, then rinses or wipes away leaving skin soft, never stripped.','Ceramide NP;Squalane;Chamomile',0],
[5,'Lumi-C 15% Vitamin C Serum','Serums & Treatments',34,44,4.9,3421,73,'30ml','All skin types','Dullness & dark spots','3762879','Fifteen percent stabilised vitamin C with ferulic acid and vitamin E — the morning serum our customers reorder most. Visible glow in about three weeks of daily use.','Vitamin C 15%;Ferulic acid;Vitamin E',0],
[6,'Hyaluronic Dew Drops','Serums & Treatments',26,32,4.8,2890,91,'30ml','All skin types','Dehydration','4735937','Five weights of hyaluronic acid, from surface-plumping to deep-hydrating, in a water-light gel that layers under anything.','5× hyaluronic acid;Panthenol;Urea 2%',0],
[7,'NightRenew Retinal 0.1%','Serums & Treatments',42,0,4.7,1456,47,'30ml','Normal & combination','Fine lines','9774782','Encapsulated retinal that works faster than retinol with a fraction of the irritation. Start twice a week, build to nightly.','Retinal 0.1%;Bakuchiol;Bisabolol',0],
[8,'Niacinamide Clarity Serum 10%','Serums & Treatments',24,30,4.6,2103,88,'30ml','Oily & combination','Breakouts','7321710','Ten percent niacinamide with zinc PCA to visibly refine pores, balance oil and fade the marks breakouts leave behind.','Niacinamide 10%;Zinc PCA;Green tea',0],
[9,'VelvetWhip Ceramide Moisturiser','Moisturisers',29,38,4.9,2765,69,'50ml','Dry & sensitive','Dryness','9775170','Five ceramides whipped into a cloud that seals in water for 72 hours. The jar people finish to the last scrape.','5 ceramides;Cholesterol;Colloidal oat',0],
[10,'AquaGel Oil-Free Moisturiser','Moisturisers',25,0,4.7,1934,95,'50ml','Oily & combination','Dehydration','9774793','A bouncy water-gel that hydrates for 48 hours and dries to a soft-matte finish makeup loves.','Hyaluronic acid;Niacinamide 4%;Aloe',0],
[11,'Overnight Recovery Sleeping Mask','Moisturisers',32,40,4.8,1120,54,'75ml','All skin types','Dryness','9774785','Paint it on as the last step; wake up to skin that looks like it actually slept eight hours.','Peptide complex;Squalane;Centella',0],
[12,'SilkEye Peptide Cream','Moisturisers',28,0,4.5,876,61,'15ml','All skin types','Fine lines','8131568','A cooling metal-tip applicator and copper peptides for the delicate eye area — puffiness down, makeup sitting smoother.','Copper peptides;Caffeine;Vitamin K',0],
[13,'Invisible Shield SPF 50+ PA++++','Sun Care',22,28,4.9,4102,140,'50ml','All skin types','Sun protection','15930068','The sunscreen that converted the sunscreen-haters: truly invisible on every skin tone, no white cast, no greasy film, sits beautifully under makeup.','UV filters SPF 50+;Niacinamide;Vitamin E',0],
[14,'Mineral Matte SPF 40','Sun Care',20,0,4.6,1345,77,'50ml','Sensitive','Sun protection','20171275','Zinc-only mineral protection with a soft-matte tint that blurs pores. Reef-safe and fragrance-free.','Zinc oxide 22%;Iron oxides;Allantoin',0],
[15,'SunMist Reapply Spray SPF 30','Sun Care',17,21,4.5,743,103,'100ml','All skin types','Sun protection','3762882','A clear, non-sticky mist for topping up over makeup at lunch. The two-hour rule, finally painless.','SPF 30 filters;Panthenol;Aloe',0],
[16,'AfterSun Aloe Rescue Gel','Sun Care',15,0,4.7,689,118,'200ml','All skin types','Sensitivity','4857813','Ninety-two percent aloe with menthol-free cooling for skin that stayed out a little too long.','Aloe 92%;Cucumber;Panthenol',0],
[17,'SecondSkin Serum Foundation','Makeup',27,34,4.7,2210,82,'30ml','All skin types','Uneven tone','7256102','Skincare-first coverage: medium, buildable, with niacinamide and hyaluronic acid so skin looks better bare over time. 24 shades.','Niacinamide;Hyaluronic acid;SPF 15',1],
[18,'PetalMatte Lipstick','Makeup',16,20,4.8,1876,126,'3.5g','All skin types','Dry lips','1213558','A weightless matte that behaves like a balm — jojoba esters keep colour comfortable for eight hours without feathering.','Jojoba esters;Vitamin E;Shea butter',1],
[19,'GlowDust Highlighter Compact','Makeup',19,0,4.6,932,71,'8g','All skin types','Dullness','4938498','A baked gel-powder that reads as lit-from-within, never glittery. Sweep over cheekbones, brow bone, cupid bow.','Mica;Squalane;Vitamin E',1],
[20,'Canvas12 Eyeshadow Palette','Makeup',36,45,4.9,1543,49,'12 × 1.2g','All skin types','Everyday glam','1327689','Twelve buttery mattes and foils in rose, bronze and cocoa — the only palette most makeup bags need.','Talc-free formula;Vitamin E;Coconut-derived emollients',0],
[21,'RoseQuartz Sheet Mask (5-pack)','Masks & Tools',14,18,4.7,1267,154,'5 masks','Dry & sensitive','Dehydration','5632335','Biocellulose sheets soaked in rose and hyaluronic essence. Fifteen minutes to plump, calm, makeup-ready skin.','Rose extract;Hyaluronic acid;Allantoin',0],
[22,'PinkClay Pore-Refining Mask','Masks & Tools',21,0,4.6,1089,66,'100ml','Oily & combination','Breakouts','2533266','Australian pink clay draws out congestion in ten minutes without the cracking, tight aftermath of old-school clay masks.','Pink clay;Salicylic acid 0.3%;Kakadu plum',0],
[23,'GuaSha Rose Quartz Stone','Masks & Tools',12,16,4.8,2011,203,'1 stone','All skin types','Puffiness','8102129','Hand-polished rose quartz with the classic heart curve. Use over serum for a two-minute morning de-puff ritual.','Natural rose quartz;Hand-polished',0],
[24,'SilkTouch Makeup Brush Set (8)','Masks & Tools',31,42,4.9,1765,58,'8 brushes','All skin types','Flawless application','3552894','Eight densely-packed, cruelty-free synthetic brushes with weighted rosewood handles and a washable travel roll.','Synthetic fibres;Rosewood handles;Travel roll',0]];
const PRODUCTS=RAW.map(r=>({id:r[0],name:r[1],cat:r[2],price:r[3],was:r[4],rating:r[5],reviews:r[6],stock:r[7],size:r[8],skin:r[9],concern:r[10],img:r[11],desc:r[12],actives:r[13].split(';'),shades:!!r[14]}));
const byId=id=>PRODUCTS.find(p=>p.id===Number(id));
const SHADES=[['Porcelain','#f3d9c8'],['Sand','#e8c39e'],['Honey','#d9a06b'],['Amber','#b97a45'],['Espresso','#7c4a26'],['Rosewood','#a14a5e'],['Berry','#7e2a44'],['Coral','#e07856']];
const PROMOS={'GLOW15':.15,'LUMI10':.10,'WELCOME5':.05};
const BUNDLES=[
{id:'b1',name:'The Morning Glow Ritual',items:[1,5,9,13],off:.18,img:'3762879',desc:'Cleanse, brighten, moisturise, protect — the four steps dermatologists agree on, in the order that works.'},
{id:'b2',name:'Clear Skin Reset (6 weeks)',items:[2,8,10,22],off:.15,img:'7321710',desc:'A gentle-but-serious routine for breakout-prone skin: BHA cleanse, niacinamide, oil-free moisture, weekly clay.'},
{id:'b3',name:'Deep Hydration Rescue',items:[4,6,11,21],off:.20,img:'9774785',desc:'For skin that drinks moisturiser and still feels tight — milk cleanse, dew drops, sleeping mask, sheet masks.'},
{id:'b4',name:'Five-Minute Face Kit',items:[17,18,19,20],off:.15,img:'2536009',desc:'Foundation, lipstick, highlighter and the Canvas12 palette — a complete polished look in five minutes.'}];
const INGREDIENTS=[
['Vitamin C (15% SAP)','Brightening antioxidant','Fades dark spots and boosts collagen. Use in the morning under SPF; expect visible glow in 3–4 weeks.','3762879'],
['Hyaluronic Acid ×5','Hydration','Five molecular weights hydrate every layer. Apply to damp skin and seal with moisturiser.','4735937'],
['Retinal 0.1%','Renewal','The fastest cosmetic retinoid, encapsulated for comfort. Evenings only, start twice weekly, always SPF next morning.','9774782'],
['Niacinamide 10%','Clarity & tone','Refines pores, balances oil, fades marks. Plays well with almost everything, morning or night.','7321710'],
['Ceramides ×5','Barrier repair','The mortar between skin cells. Replenishing them ends the cycle of sensitivity and water loss.','9775170'],
['Salicylic Acid (BHA)','Pore care','Oil-soluble, so it cleans inside the pore. Two to three times a week is plenty for most skin.','7321654'],
['Centella Asiatica','Calming','A centuries-old soothing herb that visibly reduces redness and supports healing.','4857813'],
['Squalane','Nourishment','A skin-identical lipid that softens without grease. The last step on dry-skin nights.','9775174']];
const REVIEWS=[['Farhana R.',5,'Combination skin','The vitamin C serum faded my post-blemish marks in a month. Third bottle already.'],['Sharmin A.',5,'Dry & sensitive','Finally a sunscreen with zero white cast on my skin. I wear it every single day now.'],['Tanvir H.',4,'Oily','Niacinamide serum shrank my pores visibly. Took about five weeks, worth the patience.'],['Nusrat J.',5,'Normal','Took the skin quiz, bought the routine it built, and my skin has never been this calm.']];
let toastTimer;
function toast(msg,err){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.className='toast'+(err?' err':'');t.textContent=msg;requestAnimationFrame(()=>t.classList.add('show'));clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3400)}
function stars(r){const f=Math.round(r);return '★'.repeat(f)+'☆'.repeat(5-f)}
const user=()=>store.get('session',null);
const cart=()=>store.get('cart',[]);
const wish=()=>store.get('wish',[]);
function applyTheme(){document.documentElement.dataset.theme=store.get('theme','light')}
function toggleTheme(){store.set('theme',store.get('theme','light')==='dark'?'light':'dark');applyTheme();render()}
function cartCount(){return cart().reduce((a,c)=>a+c.qty,0)}
function header(page){
 const u=user();
 const links=[['index.html','Home','home'],['shop.html','Shop','shop'],['routine.html','Skin Quiz & Routine','routine'],['bundles.html','Bundles','bundles'],['ingredients.html','Ingredients','ingredients'],['about.html','About','about'],['faq.html','FAQ','faq'],['contact.html','Contact','contact']];
 return `<div class="topbar">Glow Season — up to <b>25% off</b> bestsellers · Free shipping over $50 · Code <b>GLOW15</b> for 15% off</div>
 <header class="site"><div class="wrap hrow">
 <a class="logo" href="index.html"><span class="drop"><i>✿</i></span><span>Lumi<span>Skin</span><small>Beauty & Skincare</small></span></a>
 <nav class="main">${links.map(l=>`<a href="${l[0]}" class="${page===l[2]?'on':''}">${l[1]}</a>`).join('')}</nav>
 <div class="hacts">
 <button class="iconbtn" onclick="toggleTheme()">${store.get('theme','light')==='dark'?'☀ Light':'☾ Dark'}</button>
 <a class="iconbtn" href="dashboard.html" title="Wishlist">♥<b>${wish().length}</b></a>
 <button class="iconbtn" onclick="openCart()">🛍 Bag<b>${cartCount()}</b></button>
 ${u?`<a class="btn small" href="dashboard.html">${esc(u.name.split(' ')[0])}</a><button class="iconbtn" onclick="logout()">Log out</button>`:`<a class="btn small" href="login.html">Log in</a>`}
 </div></div></header>`;
}
function footer(){
 return `<footer class="site"><div class="wrap"><div class="cols">
 <div><h3 style="color:#fff">LumiSkin</h3><p>Clinical-strength formulas with a gentle touch since 2019. Cruelty-free, fragrance-conscious, and honest about what each active can and cannot do.</p><p>📞 09612-345678<br>✉️ hello@lumiskin.example</p></div>
 <div><h4>Shop</h4><ul>${CATS.map(c=>`<li><a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a></li>`).join('')}</ul></div>
 <div><h4>Discover</h4><ul><li><a href="routine.html">Skin quiz & routine builder</a></li><li><a href="bundles.html">Bundles & sets</a></li><li><a href="ingredients.html">Ingredient glossary</a></li><li><a href="about.html">Our story</a></li></ul></div>
 <div><h4>Help</h4><ul><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact us</a></li><li><a href="dashboard.html">My account & orders</a></li><li><a href="checkout.html">Checkout</a></li></ul></div>
 </div><hr style="border-color:rgba(255,255,255,.25)"><p class="mut" style="color:#e8c9d8">© 2026 LumiSkin Beauty Ltd. Cosmetic products only — not medicines. Patch-test new actives; see a dermatologist for skin conditions.</p></div></footer>
 <div id="drawerRoot"></div>`;
}
function card(p){
 const w=wish().includes(p.id);
 return `<article class="card"><a href="product.html?id=${p.id}"><img src="images/${p.img}.jpg" alt="${esc(p.name)}"></a>
 <div class="pad"><span class="tag">${p.cat}</span>
 <h3 style="margin:2px 0"><a href="product.html?id=${p.id}" style="color:var(--ink)">${esc(p.name)}</a></h3>
 <div class="stars">${stars(p.rating)} <span class="mut">${p.rating} (${p.reviews.toLocaleString()})</span></div>
 <div class="mut">${p.size} · ${p.skin}</div>
 <div><span class="price">${money(p.price)}</span>${p.was?`<span class="was">${money(p.was)}</span> <span class="badge">Save ${Math.round((1-p.price/p.was)*100)}%</span>`:''}</div>
 <div class="row" style="margin-top:auto"><button class="btn small" onclick="addToCart(${p.id})">Add to bag</button>
 <button class="iconbtn" onclick="toggleWish(${p.id})" title="Wishlist">${w?'♥ Saved':'♡ Save'}</button></div>
 </div></article>`;
}
function toggleWish(id){let w=wish();if(w.includes(id)){w=w.filter(x=>x!==id);toast('Removed from wishlist')}else{w.push(id);toast('Saved to your wishlist ♥')}store.set('wish',w);render()}
function addToCart(id,qty,shade,sub){
 qty=qty||1;const p=byId(id);if(!p)return;
 const key=id+'|'+(shade||'')+'|'+(sub?'sub':'once');
 let c=cart();const ex=c.find(x=>x.key===key);
 if(ex)ex.qty+=qty;else c.push({key,id,qty,shade:shade||'',sub:!!sub});
 store.set('cart',c);toast(p.name+' added to your bag 🛍');render();openCart();
}
function cartTotals(){
 const c=cart();let sub=0;
 c.forEach(x=>{const p=byId(x.id);if(p)sub+=p.price*(x.sub?0.85:1)*x.qty});
 const promo=store.get('promo',null);const disc=promo&&PROMOS[promo]?sub*PROMOS[promo]:0;
 const ship=sub===0?0:(sub-disc>=50?0:4.95);
 return {sub,disc,ship,total:sub-disc+ship,promo};
}
function openCart(){
 const c=cart();const t=cartTotals();
 $('#drawerRoot').innerHTML=`<div class="scrim" onclick="closeCart()"></div><aside class="drawer open" aria-label="Shopping bag">
 <div class="row"><h2 style="margin:0">Your bag (${cartCount()})</h2><span class="spacer"></span><button class="iconbtn" onclick="closeCart()">✕ Close</button></div>
 ${c.length?c.map(x=>{const p=byId(x.id);return `<div class="citem"><img src="images/${p.img}.jpg" alt="">
  <div style="flex:1"><b>${esc(p.name)}</b><div class="mut">${p.size}${x.shade?' · Shade: '+esc(x.shade):''}${x.sub?' · <span class="badge">Subscribe −15%</span>':''}</div>
  <div class="row"><span class="qty"><button onclick="setQty('${x.key}',${x.qty-1})">−</button><b>${x.qty}</b><button onclick="setQty('${x.key}',${x.qty+1})">+</button></span>
  <b>${money(p.price*(x.sub?0.85:1)*x.qty)}</b><span class="spacer"></span><button class="iconbtn" onclick="setQty('${x.key}',0)">Remove</button></div></div></div>`}).join('')
 :'<div class="empty"><p style="font-size:2.4rem">🛍</p><p>Your bag is empty.</p><a class="btn" href="shop.html">Start shopping</a></div>'}
 ${c.length?`<div class="row" style="margin-top:16px"><input id="promoIn" placeholder="Promo code (try GLOW15)" style="flex:1" value="${t.promo||''}"><button class="btn ghost small" onclick="applyPromo()">Apply</button></div>
 <table style="margin-top:10px"><tr><td>Subtotal</td><td style="text-align:right">${money(t.sub)}</td></tr>
 ${t.disc?`<tr><td>Promo ${t.promo}</td><td style="text-align:right;color:var(--ok)">−${money(t.disc)}</td></tr>`:''}
 <tr><td>Shipping ${t.ship===0?'<span class="badge">FREE</span>':''}</td><td style="text-align:right">${money(t.ship)}</td></tr>
 <tr><td><b>Total</b></td><td style="text-align:right"><b>${money(t.total)}</b></td></tr></table>
 ${t.ship>0?`<p class="mut">Add ${money(50-(t.sub-t.disc))} more for free shipping.</p>`:''}
 <a class="btn" style="display:block;text-align:center;margin-top:14px" href="checkout.html">Checkout securely</a>
 <button class="btn ghost" style="display:block;width:100%;margin-top:10px" onclick="closeCart()">Continue shopping</button>`:''}
 </aside>`;
}
function closeCart(){const r=$('#drawerRoot');if(r)r.innerHTML=''}
function setQty(key,q){let c=cart();if(q<=0)c=c.filter(x=>x.key!==key);else{const x=c.find(y=>y.key===key);if(x)x.qty=Math.min(q,20)}store.set('cart',c);render();openCart()}
function applyPromo(){const v=($('#promoIn').value||'').trim().toUpperCase();if(PROMOS[v]){store.set('promo',v);toast('Promo '+v+' applied — '+Math.round(PROMOS[v]*100)+'% off 🎉')}else{store.set('promo',null);toast('That code is not valid.',1)}render();openCart()}
function logout(){store.set('session',null);toast('Logged out. See you soon!');render()}

function pageHome(){
 const best=[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,4);
 const sale=PRODUCTS.filter(p=>p.was).slice(0,4);
 return `<div class="wrap">
 <div class="hero"><div><p class="eyebrow">Clinical formulas · Gentle touch</p>
 <h1>Skin that <em>glows</em> like it means it.</h1>
 <p class="lead">Dermatologist-reviewed serums, moisturisers, sun care and makeup — every active at a strength that actually does something, explained in plain language. Take the 60-second skin quiz and we will build your routine.</p>
 <div class="row"><a class="btn" href="routine.html">Take the skin quiz</a><a class="btn ghost" href="shop.html">Shop bestsellers</a></div>
 <div class="stats"><div><b>480k+</b><span>happy customers</span></div><div><b>4.8★</b><span>average rating</span></div><div><b>60-day</b><span>glow guarantee</span></div><div><b>100%</b><span>cruelty-free</span></div></div>
 </div><img src="images/3762879.jpg" alt="Applying LumiSkin vitamin C serum with a dropper"></div>
 <section class="band"><h2>Shop by category</h2><div class="catgrid">
 ${CATS.map(c=>`<a class="catcard" href="shop.html?cat=${encodeURIComponent(c)}"><img src="images/${CATIMG[c]}.jpg" alt="${c}"><span>${c}</span></a>`).join('')}
 </div></section>
 <section class="band"><div class="row"><h2>Bestsellers</h2><span class="spacer"></span><a href="shop.html">View all 24 products →</a></div>
 <div class="grid">${best.map(card).join('')}</div></section>
 <section class="band"><div class="panel" style="display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:center">
 <div><p class="eyebrow">Not sure where to start?</p><h2>Your routine, built in 60 seconds</h2>
 <p class="lead">Answer five questions about your skin type, concerns and lifestyle. We match cleanser, treatment, moisturiser and SPF — with honest notes on what to expect and when.</p>
 <a class="btn" href="routine.html">Build my routine</a></div>
 <img src="images/9775170.jpg" alt="Woman applying LumiSkin moisturiser" style="width:100%;height:300px;object-fit:cover;border-radius:18px"></div></section>
 <section class="band"><h2>Glow Season offers</h2><div class="grid">${sale.map(card).join('')}</div></section>
 <section class="band"><h2>Loved by real skin</h2><div class="grid">
 ${REVIEWS.map(r=>`<article class="card"><div class="pad"><div class="stars">${stars(r[1])}</div><p>“${r[3]}”</p><b>${r[0]}</b><span class="mut">${r[2]} · Verified buyer</span></div></article>`).join('')}
 </div></section>
 <section class="band"><div class="panel" style="text-align:center"><h2>Join the Glow List</h2>
 <p class="lead">10% off your first order, early access to launches, and skincare advice that respects your intelligence. One email a week, never more.</p>
 <form onsubmit="return subscribeNews(event)" class="row" style="justify-content:center"><input type="email" required placeholder="you@example.com" style="min-width:260px"><button class="btn">Get 10% off</button></form></div></section>
 </div>`;
}
function subscribeNews(e){e.preventDefault();toast('Welcome to the Glow List! Code WELCOME5 is yours 💌');e.target.reset();return false}
let shopState={q:'',cat:'All',skin:'All',concern:'All',sort:'featured',max:50};
function pageShop(){
 const params=new URLSearchParams(location.search);
 if(params.get('cat')&&CATS.includes(params.get('cat')))shopState.cat=params.get('cat');
 const skins=['All',...new Set(PRODUCTS.map(p=>p.skin))];
 const concerns=['All',...new Set(PRODUCTS.map(p=>p.concern))];
 return `<div class="wrap"><h1 style="margin-top:30px">Shop all skincare & makeup</h1>
 <p class="lead">24 formulas, zero filler. Filter by category, skin type or concern — or search an ingredient like “retinal”.</p>
 <div class="filters">
 <input type="search" id="fQ" placeholder="Search products or ingredients…" value="${esc(shopState.q)}" oninput="shopState.q=this.value;drawShop()">
 <select onchange="shopState.cat=this.value;drawShop()"><option>All</option>${CATS.map(c=>`<option ${shopState.cat===c?'selected':''}>${c}</option>`).join('')}</select>
 <select onchange="shopState.skin=this.value;drawShop()">${skins.map(s=>`<option ${shopState.skin===s?'selected':''}>${s}</option>`).join('')}</select>
 <select onchange="shopState.concern=this.value;drawShop()">${concerns.map(s=>`<option ${shopState.concern===s?'selected':''}>${s}</option>`).join('')}</select>
 <select onchange="shopState.sort=this.value;drawShop()">
 <option value="featured" ${shopState.sort==='featured'?'selected':''}>Sort: Featured</option>
 <option value="priceAsc" ${shopState.sort==='priceAsc'?'selected':''}>Price: low to high</option>
 <option value="priceDesc" ${shopState.sort==='priceDesc'?'selected':''}>Price: high to low</option>
 <option value="rating" ${shopState.sort==='rating'?'selected':''}>Top rated</option>
 <option value="reviews" ${shopState.sort==='reviews'?'selected':''}>Most reviewed</option></select>
 <label style="margin:0">Max price <b id="maxLbl">${money(shopState.max)}</b><br>
 <input type="range" min="12" max="50" value="${shopState.max}" oninput="shopState.max=+this.value;document.getElementById('maxLbl').textContent='$'+this.value+'.00';drawShop()"></label>
 </div><p class="mut" id="shopCount"></p><div class="grid" id="shopGrid"></div></div>`;
}
function drawShop(){
 let list=PRODUCTS.filter(p=>
  (shopState.cat==='All'||p.cat===shopState.cat)&&
  (shopState.skin==='All'||p.skin===shopState.skin)&&
  (shopState.concern==='All'||p.concern===shopState.concern)&&
  p.price<=shopState.max&&
  (p.name+' '+p.cat+' '+p.actives.join(' ')+' '+p.concern).toLowerCase().includes(shopState.q.toLowerCase()));
 const s=shopState.sort;
 if(s==='priceAsc')list.sort((a,b)=>a.price-b.price);
 if(s==='priceDesc')list.sort((a,b)=>b.price-a.price);
 if(s==='rating')list.sort((a,b)=>b.rating-a.rating);
 if(s==='reviews')list.sort((a,b)=>b.reviews-a.reviews);
 $('#shopCount').textContent=list.length+' product'+(list.length===1?'':'s')+' found';
 $('#shopGrid').innerHTML=list.length?list.map(card).join(''):'<div class="empty" style="grid-column:1/-1"><p style="font-size:2.2rem">🔍</p><p>No products match those filters yet.</p><button class="btn ghost" onclick="shopState={q:\'\',cat:\'All\',skin:\'All\',concern:\'All\',sort:\'featured\',max:50};render()">Clear all filters</button></div>';
}
let pState={qty:1,shade:'',sub:false,img:''};
function pageProduct(){
 const id=+new URLSearchParams(location.search).get('id')||5;
 const p=byId(id)||PRODUCTS[4];
 if(pState.forId!==p.id)pState={qty:1,shade:p.shades?SHADES[2][0]:'',sub:false,img:p.img,forId:p.id};
 const gallery=[p.img,'9775170','3762882','4857813'].filter((v,i,a)=>a.indexOf(v)===i);
 const related=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 const revs=REVIEWS.slice(0,3);
 return `<div class="wrap"><p class="mut" style="margin-top:22px"><a href="shop.html">Shop</a> › <a href="shop.html?cat=${encodeURIComponent(p.cat)}">${p.cat}</a> › ${esc(p.name)}</p>
 <div class="pdetail"><div><img id="pImg" src="images/${pState.img}.jpg" alt="${esc(p.name)}">
 <div class="thumbs">${gallery.map(g=>`<img src="images/${g}.jpg" class="${pState.img===g?'on':''}" onclick="pState.img='${g}';render()" alt="Product view">`).join('')}</div></div>
 <div><span class="tag">${p.cat}</span><h1>${esc(p.name)}</h1>
 <div class="stars">${stars(p.rating)} <span class="mut">${p.rating} · ${p.reviews.toLocaleString()} reviews</span></div>
 <p class="lead">${p.desc}</p>
 <p><b>Key actives:</b> ${p.actives.map(a=>`<span class="tag">${a}</span>`).join(' ')}</p>
 <p class="mut">${p.size} · Best for ${p.skin.toLowerCase()} · Targets ${p.concern.toLowerCase()} · ${p.stock>20?'In stock':p.stock>0?'Only '+p.stock+' left':'Out of stock'}</p>
 ${p.shades?`<label>Shade: <b id="shadeName">${esc(pState.shade)}</b></label><div class="row">${SHADES.map(s=>`<button class="shade ${pState.shade===s[0]?'on':''}" style="background:${s[1]}" title="${s[0]}" onclick="pState.shade='${s[0]}';render()"></button>`).join('')}</div>`:''}
 <div class="panel" style="padding:16px">
 <label style="margin-top:0"><input type="radio" name="buyType" ${!pState.sub?'checked':''} onchange="pState.sub=false;render()"> One-time purchase — <b>${money(p.price)}</b>${p.was?` <span class="was">${money(p.was)}</span>`:''}</label>
 <label><input type="radio" name="buyType" ${pState.sub?'checked':''} onchange="pState.sub=true;render()"> Subscribe & save 15% — <b>${money(p.price*0.85)}</b> every 60 days <span class="badge">Pause or cancel anytime</span></label>
 </div>
 <div class="row"><span class="qty"><button onclick="pState.qty=Math.max(1,pState.qty-1);render()">−</button><b>${pState.qty}</b><button onclick="pState.qty=Math.min(20,pState.qty+1);render()">+</button></span>
 <button class="btn" onclick="addToCart(${p.id},pState.qty,pState.shade,pState.sub)">Add to bag — ${money(p.price*(pState.sub?0.85:1)*pState.qty)}</button>
 <button class="iconbtn" onclick="toggleWish(${p.id})">${wish().includes(p.id)?'♥ Saved':'♡ Wishlist'}</button></div>
 <p class="mut">🚚 Free shipping over $50 · ↩️ 60-day glow guarantee · 🐰 Cruelty-free · 🌱 Recyclable packaging</p>
 <details open><summary>How to use</summary><p>Apply to clean, slightly damp skin. ${p.cat==='Sun Care'?'Use two finger-lengths for face and neck as the last morning step; reapply every two hours outdoors.':p.cat==='Makeup'?'Blend with fingers, sponge or the SilkTouch brushes. Build in thin layers for the most natural finish.':'Press 2–3 drops (or a pea-size amount) over face and neck, morning and/or evening, then follow with moisturiser.'} Patch-test new actives for three nights before full use.</p></details>
 <details><summary>Full ingredient list</summary><p class="mut">Aqua, Glycerin, ${p.actives.join(', ')}, Panthenol, Allantoin, Carbomer, Phenoxyethanol, Ethylhexylglycerin. Fragrance-free unless stated. Full INCI printed on every carton.</p></details>
 <details><summary>Shipping & returns</summary><p>Orders placed before 4pm ship the same day; delivery in 2–4 working days. If your skin does not love it within 60 days, return it — even opened — for a full refund.</p></details>
 </div></div>
 <section class="band"><h2>Reviews from verified buyers</h2>
 <div class="row" style="margin-bottom:8px"><span class="mut">Filter:</span>
 <button class="iconbtn" onclick="filterReviews('All')">All skin types</button>
 <button class="iconbtn" onclick="filterReviews('Dry')">Dry</button>
 <button class="iconbtn" onclick="filterReviews('Oily')">Oily / combination</button>
 <button class="iconbtn" onclick="filterReviews('Normal')">Normal</button></div>
 <div class="grid" id="revGrid">${revs.map(revCard).join('')}</div>
 <div class="panel"><h3>Write a review</h3><form onsubmit="return submitReview(event,${p.id})">
 <div class="two"><div><label>Your name</label><input class="full" required id="rvName" placeholder="e.g. Farhana R."></div>
 <div><label>Rating</label><select class="full" id="rvStars"><option value="5">★★★★★ Loved it</option><option value="4">★★★★ Really good</option><option value="3">★★★ It was fine</option><option value="2">★★ Not for me</option><option value="1">★ Disappointed</option></select></div></div>
 <label>Skin type</label><select class="full" id="rvSkin"><option>Dry & sensitive</option><option>Oily</option><option>Combination skin</option><option>Normal</option></select>
 <label>Your review</label><textarea class="full" required id="rvText" rows="3" placeholder="How did it work for your skin? How long before you saw results?"></textarea>
 <button class="btn" style="margin-top:14px">Publish review</button></form></div></section>
 <section class="band"><h2>Pairs well with</h2><div class="grid">${related.map(card).join('')}</div></section>
 </div>`;
}
function revCard(r){return `<article class="card"><div class="pad"><div class="stars">${stars(r[1])}</div><p>“${esc(r[3])}”</p><b>${esc(r[0])}</b><span class="mut">${esc(r[2])} · Verified buyer</span></div></article>`}
function filterReviews(t){const list=REVIEWS.filter(r=>t==='All'||r[2].toLowerCase().includes(t.toLowerCase()));$('#revGrid').innerHTML=list.length?list.map(revCard).join(''):'<p class="mut">No reviews from this skin type yet — be the first below.</p>'}
function submitReview(e,id){e.preventDefault();const mine=store.get('myreviews',[]);mine.unshift({id,name:$('#rvName').value,stars:+$('#rvStars').value,skin:$('#rvSkin').value,text:$('#rvText').value});store.set('myreviews',mine);toast('Thank you! Your review is live and earned 20 GlowPoints ✨');render();return false}

/* ---- Skin quiz & routine builder ---- */
const QUIZ=[
{q:'How does your skin usually feel by midday?',opts:[['Tight and a little flaky','dry'],['Shiny in the T-zone, normal elsewhere','combo'],['Shiny all over','oily'],['Comfortable, rarely reacts','normal'],['Red, stingy or reactive','sensitive']]},
{q:'What is your number-one skin concern?',opts:[['Dark spots & dullness','spots'],['Breakouts & clogged pores','acne'],['Dryness & tightness','dryness'],['Fine lines & firmness','aging'],['Redness & sensitivity','redness']]},
{q:'How much time will you honestly spend?',opts:[['Two minutes, tops','quick'],['A calm five-minute ritual','ritual'],['I love a full routine','full']]},
{q:'How does your skin handle strong actives?',opts:[['I am brand new to actives','new'],['I use a few already','some'],['Bring on the retinal','pro']]},
{q:'Do you wear makeup most days?',opts:[['Yes, a full face','makeup'],['A little — tint and mascara','light'],['Rarely or never','bare']]}];
let quizState={step:0,answers:{}};
function pageRoutine(){
 const saved=store.get('skinprofile',null);
 if(quizState.step>=QUIZ.length)return quizResult();
 const cur=QUIZ[quizState.step];
 return `<div class="wrap" style="max-width:760px"><h1 style="margin-top:34px">Find your routine</h1>
 <p class="lead">Five honest questions. No diagnosis, no scare tactics — just a routine matched to your skin, with realistic timelines.</p>
 ${saved&&quizState.step===0?`<div class="panel"><b>Your saved profile:</b> ${esc(saved.label)} <span class="mut">(from ${esc(saved.date)})</span><div class="row" style="margin-top:10px"><button class="btn small" onclick="quizState={step:99,answers:${JSON.stringify(saved.answers)}};render()">View my routine</button><button class="btn ghost small" onclick="store.set('skinprofile',null);render()">Retake quiz</button></div></div>`:''}
 <div class="panel"><div class="row"><b>Question ${quizState.step+1} of ${QUIZ.length}</b><span class="spacer"></span><span class="mut">${Math.round(quizState.step/QUIZ.length*100)}% complete</span></div>
 <div class="progress"><i style="width:${quizState.step/QUIZ.length*100}%"></i></div>
 <h2>${cur.q}</h2>
 ${cur.opts.map(o=>`<button class="quizopt" onclick="answerQuiz('${o[1]}')">${o[0]}</button>`).join('')}
 ${quizState.step>0?`<button class="btn ghost small" onclick="quizState.step--;render()">← Back</button>`:''}
 </div>
 <section class="band"><h2>Or build your own routine</h2><p class="lead">Pick one product per step. We will flag combinations that need care and total it up with a 10% routine discount.</p>
 <div id="builder">${routineBuilder()}</div></section></div>`;
}
function answerQuiz(v){quizState.answers[quizState.step]=v;quizState.step++;render();window.scrollTo(0,0)}
function recommend(a){
 const skin=a[0],concern=a[1];
 const cleanser=skin==='oily'||concern==='acne'?2:skin==='dry'||skin==='sensitive'?4:1;
 const serum=concern==='spots'?5:concern==='acne'?8:concern==='aging'?(a[3]==='new'?5:7):concern==='dryness'?6:8;
 const moist=skin==='oily'||skin==='combo'?10:9;
 const spf=skin==='sensitive'?14:13;
 const night=concern==='dryness'?11:concern==='aging'&&a[3]!=='new'?7:6;
 return {cleanser,serum,moist,spf,night};
}
function quizResult(){
 const a=quizState.answers;const r=recommend(a);
 const labels={dry:'Dry skin',combo:'Combination skin',oily:'Oily skin',normal:'Normal skin',sensitive:'Sensitive skin'};
 const label=(labels[a[0]]||'Your skin')+' · focus: '+({spots:'brightening',acne:'clarity',dryness:'deep hydration',aging:'firmness & lines',redness:'calming'}[a[1]]||'balance');
 const am=[['Cleanse',r.cleanser,'Lukewarm water, 60 seconds, fingertips only.'],['Treat',r.serum,'On slightly damp skin; give it a minute before the next layer.'],['Moisturise',r.moist,'A blueberry-size amount for face and neck.'],['Protect',r.spf,'Two finger-lengths, every morning, even when cloudy.']];
 const pm=[['Cleanse',r.cleanser,'Double-cleanse on makeup days: balm first, then this.'],['Treat',r.night,a[3]==='new'?'Start 2–3 nights a week and build up slowly.':'Nightly, as tolerated.'],['Moisturise',r.moist,'Seal everything in; add a drop of squalane on dry nights.']];
 const ids=[...new Set([...am,...pm].map(s=>s[1]))];
 const total=ids.reduce((s,id)=>s+byId(id).price,0);
 const stepHtml=(s,i)=>{const p=byId(s[1]);return `<div class="step"><span class="stepnum">${i+1}</span><img src="images/${p.img}.jpg" alt=""><div style="flex:1"><span class="tag">${s[0]}</span> <a href="product.html?id=${p.id}"><b>${esc(p.name)}</b></a><div class="mut">${s[2]}</div></div><b>${money(p.price)}</b></div>`};
 return `<div class="wrap" style="max-width:820px"><p class="eyebrow" style="margin-top:34px">Your personalised routine</p>
 <h1>${esc(label)}</h1>
 <p class="lead">Expect hydration and comfort in the first week, visible tone and texture change around weeks 3–6. Introduce one new active at a time, a week apart, so you know what is working.</p>
 <h2>☀ Morning</h2>${am.map(stepHtml).join('')}
 <h2>☾ Evening</h2>${pm.map(stepHtml).join('')}
 <div class="panel"><div class="row"><div><b>Complete routine (${ids.length} products)</b><div class="mut">Routine discount 10% applied in bag with code LUMI10</div></div><span class="spacer"></span>
 <div style="text-align:right"><span class="was">${money(total)}</span> <span class="price">${money(total*0.9)}</span></div></div>
 <div class="row" style="margin-top:14px"><button class="btn" onclick="addRoutine([${ids.join(',')}])">Add full routine to bag</button>
 <button class="btn ghost" onclick="saveProfile('${esc(label)}')">Save to my profile</button>
 <button class="btn ghost" onclick="quizState={step:0,answers:{}};render()">Retake quiz</button></div></div>
 <p class="mut">This quiz offers cosmetic guidance, not medical advice. Persistent acne, eczema or changing moles deserve a dermatologist.</p></div>`;
}
function addRoutine(ids){let c=cart();ids.forEach(id=>{const key=id+'||once';const ex=c.find(x=>x.key===key);if(ex)ex.qty++;else c.push({key,id,qty:1,shade:'',sub:false})});store.set('cart',c);store.set('promo','LUMI10');toast('Routine added with 10% off 🌸');render();openCart()}
function saveProfile(label){store.set('skinprofile',{label,answers:quizState.answers,date:new Date().toLocaleDateString('en-GB')});toast('Skin profile saved — find it in your dashboard')}
let buildState={cleanse:1,treat:5,moist:9,protect:13};
function routineBuilder(){
 const groups=[['cleanse','1 · Cleanse','Cleansers & Toners'],['treat','2 · Treat','Serums & Treatments'],['moist','3 · Moisturise','Moisturisers'],['protect','4 · Protect (AM)','Sun Care']];
 const ids=groups.map(g=>buildState[g[0]]);
 const total=ids.reduce((s,id)=>s+byId(id).price,0);
 const warn=ids.includes(7)&&ids.includes(5)?'⚠️ Vitamin C (AM) and retinal (PM) are a great pair — just keep them in separate routines, not layered together.':ids.includes(2)&&ids.includes(7)?'⚠️ BHA cleanser + retinal can over-exfoliate. Alternate nights and watch for tightness.':'✅ This combination layers safely. Introduce one new active per week.';
 return groups.map(g=>`<label>${g[1]}</label><select class="full" onchange="buildState.${g[0]}=+this.value;document.getElementById('builder').innerHTML=routineBuilder()">
 ${PRODUCTS.filter(p=>p.cat===g[2]).map(p=>`<option value="${p.id}" ${buildState[g[0]]===p.id?'selected':''}>${esc(p.name)} — ${money(p.price)}</option>`).join('')}</select>`).join('')
 +`<div class="panel" style="margin-top:16px"><p>${warn}</p><div class="row"><b>Routine total</b><span class="spacer"></span><span class="was">${money(total)}</span><span class="price">${money(total*0.9)}</span></div>
 <button class="btn" style="margin-top:12px" onclick="addRoutine([${ids.join(',')}])">Add my routine to bag (−10%)</button></div>`;
}
function pageBundles(){
 return `<div class="wrap"><h1 style="margin-top:30px">Bundles & sets</h1>
 <p class="lead">Curated routines and kits that save 15–20% versus buying separately — with the same 60-day glow guarantee on every item.</p>
 <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(330px,1fr))">
 ${BUNDLES.map(b=>{const full=b.items.reduce((s,id)=>s+byId(id).price,0);return `<article class="card"><img src="images/${b.img}.jpg" alt="${esc(b.name)}" style="height:230px">
 <div class="pad"><span class="badge">Save ${Math.round(b.off*100)}%</span><h3>${esc(b.name)}</h3><p class="mut">${b.desc}</p>
 <ul style="margin:6px 0;padding-left:18px">${b.items.map(id=>{const p=byId(id);return `<li><a href="product.html?id=${p.id}">${esc(p.name)}</a> <span class="mut">${money(p.price)}</span></li>`}).join('')}</ul>
 <div><span class="price">${money(full*(1-b.off))}</span><span class="was">${money(full)}</span></div>
 <button class="btn" style="margin-top:10px" onclick="addBundle('${b.id}')">Add bundle to bag</button></div></article>`}).join('')}
 </div>
 <div class="panel" style="text-align:center"><h2>Build your own set</h2><p class="lead">Use the routine builder and save 10% on any four steps you choose.</p><a class="btn" href="routine.html">Open routine builder</a></div></div>`;
}
function addBundle(bid){const b=BUNDLES.find(x=>x.id===bid);let c=cart();b.items.forEach(id=>{const key=id+'||once';const ex=c.find(x=>x.key===key);if(ex)ex.qty++;else c.push({key,id,qty:1,shade:'',sub:false})});store.set('cart',c);store.set('promo',b.off>=0.18?'GLOW15':'LUMI10');toast(b.name+' added — bundle saving applied 🎁');render();openCart()}
function pageIngredients(){
 return `<div class="wrap"><h1 style="margin-top:30px">Ingredient glossary</h1>
 <p class="lead">What is actually in the bottle, what it does, and how to use it without wrecking your barrier. Search an ingredient to jump to products that contain it.</p>
 <div class="filters"><input type="search" id="ingQ" placeholder="Search ingredients…" oninput="drawIngredients(this.value)"></div>
 <div class="grid" id="ingGrid"></div>
 <div class="panel"><h2>Combinations that need care</h2>
 <table><tr><th>Pairing</th><th>Guidance</th></tr>
 <tr><td>Retinal + BHA/AHA</td><td>Alternate nights; layering both invites irritation.</td></tr>
 <tr><td>Vitamin C + niacinamide</td><td>Modern formulas layer fine; sensitive skin may prefer AM/PM split.</td></tr>
 <tr><td>Retinal + benzoyl peroxide</td><td>Use at different times of day.</td></tr>
 <tr><td>Any active + SPF</td><td>Non-negotiable the next morning — actives increase sun sensitivity.</td></tr></table></div></div>`;
}
function drawIngredients(q){
 q=(q||'').toLowerCase();
 const list=INGREDIENTS.filter(i=>(i[0]+i[1]+i[2]).toLowerCase().includes(q));
 $('#ingGrid').innerHTML=list.length?list.map(i=>{
  const prods=PRODUCTS.filter(p=>p.actives.join(' ').toLowerCase().includes(i[0].split(' ')[0].toLowerCase())).slice(0,3);
  return `<article class="card"><img src="images/${i[3]}.jpg" alt="${esc(i[0])}"><div class="pad">
  <span class="tag">${i[1]}</span><h3>${i[0]}</h3><p class="mut">${i[2]}</p>
  ${prods.length?`<div class="mut">Found in: ${prods.map(p=>`<a href="product.html?id=${p.id}">${esc(p.name)}</a>`).join(' · ')}</div>`:''}
  </div></article>`}).join(''):'<div class="empty" style="grid-column:1/-1">No ingredient matches that search.</div>';
}

/* ---- Checkout, account, auth, info pages ---- */
function pageCheckout(){
 const c=cart();const t=cartTotals();const u=user();
 if(!c.length)return `<div class="wrap"><div class="empty" style="padding:80px 20px"><p style="font-size:2.6rem">🛍</p><h1>Your bag is empty</h1><p>Add something your skin will thank you for.</p><a class="btn" href="shop.html">Browse bestsellers</a></div></div>`;
 return `<div class="wrap"><h1 style="margin-top:30px">Checkout</h1>
 <div class="two"><form class="panel" onsubmit="return placeOrder(event)">
 <h2>Delivery details</h2>
 <label>Full name</label><input class="full" required id="coName" value="${u?esc(u.name):''}" placeholder="Your full name">
 <label>Email</label><input class="full" required type="email" id="coEmail" value="${u?esc(u.email):''}" placeholder="you@example.com">
 <label>Phone</label><input class="full" required id="coPhone" placeholder="01XXXXXXXXX" pattern="[0-9+\\- ]{9,16}">
 <label>Address</label><input class="full" required id="coAddr" placeholder="House, road, area">
 <div class="two"><div><label>City</label><select class="full" id="coCity"><option>Dhaka</option><option>Chattogram</option><option>Khulna</option><option>Narail</option><option>Rajshahi</option><option>Sylhet</option><option>Barishal</option><option>Rangpur</option></select></div>
 <div><label>Delivery speed</label><select class="full" id="coSpeed" onchange="store.set('speed',this.value);render()"><option value="standard">Standard 2–4 days</option><option value="express" ${store.get('speed')==='express'?'selected':''}>Express next day (+$6.95)</option></select></div></div>
 <h2 style="margin-top:26px">Payment</h2>
 <label><input type="radio" name="pay" value="Card" checked> Card (Visa / Mastercard / Amex)</label>
 <label><input type="radio" name="pay" value="Mobile banking"> Mobile banking (bKash / Nagad)</label>
 <label><input type="radio" name="pay" value="Cash on delivery"> Cash on delivery</label>
 <div id="cardFields"><label>Card number</label><input class="full" id="coCard" inputmode="numeric" placeholder="4242 4242 4242 4242" maxlength="19" oninput="this.value=this.value.replace(/[^0-9]/g,'').replace(/(.{4})/g,'$1 ').trim()">
 <div class="two"><div><label>Expiry</label><input class="full" id="coExp" placeholder="MM/YY" maxlength="5"></div>
 <div><label>CVC</label><input class="full" id="coCvc" inputmode="numeric" placeholder="123" maxlength="4"></div></div></div>
 <label>Gift note (optional)</label><textarea class="full" id="coNote" rows="2" placeholder="We will hand-write it on a petal card"></textarea>
 <button class="btn" style="width:100%;margin-top:20px;padding:15px">Place order — ${money(t.total+(store.get('speed')==='express'?6.95:0))}</button>
 <p class="mut" style="text-align:center">🔒 Encrypted checkout · 60-day glow guarantee · Earn ${Math.round(t.total)} GlowPoints</p></form>
 <div class="panel"><h2>Order summary</h2>
 ${c.map(x=>{const p=byId(x.id);return `<div class="citem"><img src="images/${p.img}.jpg" alt=""><div style="flex:1"><b>${esc(p.name)}</b><div class="mut">× ${x.qty}${x.shade?' · '+esc(x.shade):''}${x.sub?' · Subscription −15%':''}</div></div><b>${money(p.price*(x.sub?0.85:1)*x.qty)}</b></div>`}).join('')}
 <table><tr><td>Subtotal</td><td style="text-align:right">${money(t.sub)}</td></tr>
 ${t.disc?`<tr><td>Promo ${t.promo}</td><td style="text-align:right;color:var(--ok)">−${money(t.disc)}</td></tr>`:''}
 <tr><td>Shipping</td><td style="text-align:right">${t.ship===0?'FREE':money(t.ship)}</td></tr>
 ${store.get('speed')==='express'?`<tr><td>Express upgrade</td><td style="text-align:right">${money(6.95)}</td></tr>`:''}
 <tr><td><b>Total</b></td><td style="text-align:right"><b>${money(t.total+(store.get('speed')==='express'?6.95:0))}</b></td></tr></table>
 <div class="row" style="margin-top:14px"><input id="promoIn2" placeholder="Promo code" style="flex:1" value="${t.promo||''}"><button class="btn ghost small" onclick="document.getElementById('promoIn').value=document.getElementById('promoIn2').value;applyPromo()">Apply</button></div>
 <input type="hidden" id="promoIn">
 </div></div></div>`;
}
function placeOrder(e){
 e.preventDefault();
 const pay=document.querySelector('input[name=pay]:checked').value;
 if(pay==='Card'){
  const num=$('#coCard').value.replace(/\s/g,'');
  if(num.length<15)return toast('Please enter a valid card number.',1),false;
  if(!/^\d{2}\/\d{2}$/.test($('#coExp').value))return toast('Expiry must be MM/YY.',1),false;
  if($('#coCvc').value.length<3)return toast('Please enter the 3-digit CVC.',1),false;
 }
 const t=cartTotals();const speed=$('#coSpeed').value;
 const order={id:'LS-'+Math.floor(100000+Math.random()*900000),date:new Date().toLocaleDateString('en-GB'),
  items:cart().map(x=>({id:x.id,qty:x.qty,shade:x.shade,sub:x.sub,price:byId(x.id).price*(x.sub?0.85:1)})),
  total:t.total+(speed==='express'?6.95:0),pay,city:$('#coCity').value,speed,
  status:'Confirmed — preparing your parcel',name:$('#coName').value,points:Math.round(t.total)};
 const orders=store.get('orders',[]);orders.unshift(order);store.set('orders',orders);
 store.set('points',store.get('points',0)+order.points);
 store.set('cart',[]);store.set('promo',null);
 document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="orderModal"><div class="box" style="text-align:center">
 <p style="font-size:3rem;margin:0">🌸</p><h2>Order confirmed!</h2>
 <p>Thank you, ${esc(order.name.split(' ')[0])}. Order <b>${order.id}</b> (${money(order.total)}, ${pay}) is being prepared in our Narail studio.</p>
 <p class="mut">Estimated delivery to ${esc(order.city)}: ${speed==='express'?'tomorrow':'2–4 working days'}. You earned <b>${order.points} GlowPoints</b>.</p>
 <div class="row" style="justify-content:center"><a class="btn" href="dashboard.html">Track my order</a><a class="btn ghost" href="shop.html">Keep shopping</a></div>
 </div></div>`);
 render();return false;
}
function pageDashboard(){
 const u=user();
 if(!u)return `<div class="wrap" style="max-width:560px"><div class="panel" style="margin-top:44px;text-align:center">
 <p style="font-size:2.6rem">✿</p><h1>Your glow account</h1><p class="lead">Log in to see orders, subscriptions, wishlist, skin profile and GlowPoints.</p>
 <div class="row" style="justify-content:center"><a class="btn" href="login.html">Log in</a><a class="btn ghost" href="signup.html">Create account</a></div></div></div>`;
 const orders=store.get('orders',[]);const points=store.get('points',0);
 const profile=store.get('skinprofile',null);const myrevs=store.get('myreviews',[]);
 const subs=orders.flatMap(o=>o.items.filter(i=>i.sub).map(i=>({...i,order:o.id})));
 const tier=points>=1000?'Radiant Gold':points>=400?'Glow Silver':'Petal Member';
 return `<div class="wrap"><h1 style="margin-top:30px">Hello, ${esc(u.name.split(' ')[0])} 🌸</h1>
 <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">
 <div class="panel" style="margin:0"><span class="tag">${tier}</span><h2>${points} GlowPoints</h2><p class="mut">${points>=400?'You can redeem 400 points for $10 off — code GLOW15 stacks too.':'Earn 1 point per $1. 400 points = $10 off.'}</p><div class="progress"><i style="width:${Math.min(100,points/10)}%"></i></div></div>
 <div class="panel" style="margin:0"><span class="tag">Skin profile</span><h2 style="font-size:1.25rem">${profile?esc(profile.label):'Not taken yet'}</h2><p class="mut">${profile?'Saved '+esc(profile.date):'60 seconds to a routine that fits.'}</p><a class="btn small" href="routine.html">${profile?'View routine':'Take the quiz'}</a></div>
 <div class="panel" style="margin:0"><span class="tag">Wishlist</span><h2>${wish().length} saved</h2><p class="mut">Your saved products are listed below.</p><a class="btn small" href="shop.html">Discover more</a></div>
 <div class="panel" style="margin:0"><span class="tag">Subscriptions</span><h2>${subs.length} active</h2><p class="mut">Every 60 days, 15% off, pause anytime.</p></div></div>
 <section class="band"><h2>Your orders</h2>
 ${orders.length?orders.map(o=>`<div class="panel"><div class="row"><b>${o.id}</b><span class="tag">${esc(o.status)}</span><span class="mut">${o.date} · ${esc(o.city)} · ${esc(o.pay)}</span><span class="spacer"></span><b>${money(o.total)}</b></div>
 <table>${o.items.map(i=>{const p=byId(i.id);return `<tr><td><a href="product.html?id=${p.id}">${esc(p.name)}</a>${i.shade?' · '+esc(i.shade):''}${i.sub?' <span class="badge">Subscription</span>':''}</td><td>× ${i.qty}</td><td style="text-align:right">${money(i.price*i.qty)}</td><td style="text-align:right"><button class="iconbtn" onclick="addToCart(${p.id})">Buy again</button></td></tr>`}).join('')}</table></div>`).join('')
 :'<div class="empty"><p>No orders yet — your first glow-up awaits.</p><a class="btn" href="shop.html">Shop bestsellers</a></div>'}</section>
 ${subs.length?`<section class="band"><h2>Active subscriptions</h2>${subs.map((s,i)=>{const p=byId(s.id);return `<div class="step"><img src="images/${p.img}.jpg" alt=""><div style="flex:1"><b>${esc(p.name)}</b><div class="mut">Every 60 days · ${money(s.price)} · from order ${s.order}</div></div><button class="btn ghost small" onclick="toast('Subscription paused — resume anytime from here')">Pause</button><button class="iconbtn" onclick="toast('Subscription cancelled. No hard feelings 💛')">Cancel</button></div>`}).join('')}</section>`:''}
 <section class="band"><h2>Wishlist</h2>${wish().length?`<div class="grid">${wish().map(id=>card(byId(id))).join('')}</div>`:'<p class="mut">Tap ♡ Save on any product to keep it here.</p>'}</section>
 ${myrevs.length?`<section class="band"><h2>Your reviews</h2><div class="grid">${myrevs.map(r=>revCard([r.name,r.stars,r.skin,r.text])).join('')}</div></section>`:''}
 <div class="panel"><h2>Account settings</h2><form onsubmit="return saveSettings(event)">
 <div class="two"><div><label>Display name</label><input class="full" id="setName" value="${esc(u.name)}"></div>
 <div><label>Email</label><input class="full" value="${esc(u.email)}" disabled></div></div>
 <label><input type="checkbox" id="setNews" ${store.get('newsletter',true)?'checked':''}> Weekly Glow List email (one per week)</label>
 <label><input type="checkbox" id="setRefill" ${store.get('refill',true)?'checked':''}> Refill reminders before I run out</label>
 <button class="btn" style="margin-top:14px">Save settings</button>
 <button type="button" class="btn ghost" onclick="logout()">Log out</button></form></div>
 </div>`;
}
function saveSettings(e){e.preventDefault();const u=user();u.name=$('#setName').value.trim()||u.name;store.set('session',u);store.set('newsletter',$('#setNews').checked);store.set('refill',$('#setRefill').checked);toast('Settings saved ✓');render();return false}
function authShell(title,sub,form){return `<div class="wrap" style="max-width:520px"><div class="panel" style="margin-top:44px"><p style="font-size:2.2rem;text-align:center;margin:0">✿</p><h1 style="text-align:center">${title}</h1><p class="lead" style="text-align:center">${sub}</p>${form}</div></div>`}
function pageLogin(){return authShell('Welcome back','Your routine, orders and GlowPoints are waiting.',
 `<form onsubmit="return doLogin(event)"><label>Email</label><input class="full" type="email" required id="liEmail" placeholder="you@example.com">
 <label>Password</label><input class="full" type="password" required id="liPw" placeholder="Your password">
 <div class="row" style="margin:12px 0"><label style="margin:0"><input type="checkbox" checked> Remember me</label><span class="spacer"></span><a href="forgot.html">Forgot password?</a></div>
 <button class="btn" style="width:100%;padding:14px">Log in</button>
 <p class="mut" style="text-align:center">New to LumiSkin? <a href="signup.html">Create an account</a> and get 100 GlowPoints.</p></form>`)}
function doLogin(e){e.preventDefault();const email=$('#liEmail').value.trim().toLowerCase();const users=store.get('users',{});const rec=users[email];
 if(!rec)return toast('No account with that email — create one in seconds.',1),false;
 if(rec.hash!==hashPw($('#liPw').value,rec.salt))return toast('That password does not match. Try again or reset it.',1),false;
 store.set('session',{name:rec.name,email});toast('Welcome back, '+rec.name.split(' ')[0]+' 🌸');location.href='dashboard.html';return false}
function pageSignup(){return authShell('Join LumiSkin','100 GlowPoints on signup, birthday treats, and routines saved to your profile.',
 `<form onsubmit="return doSignup(event)"><label>Full name</label><input class="full" required id="suName" placeholder="Your name">
 <label>Email</label><input class="full" type="email" required id="suEmail" placeholder="you@example.com">
 <label>Password (8+ characters)</label><input class="full" type="password" required minlength="8" id="suPw" placeholder="Choose a password">
 <label>Skin type (optional)</label><select class="full" id="suSkin"><option>Not sure yet</option><option>Dry</option><option>Oily</option><option>Combination</option><option>Sensitive</option><option>Normal</option></select>
 <label><input type="checkbox" required> I agree to the terms and privacy policy</label>
 <button class="btn" style="width:100%;padding:14px;margin-top:10px">Create my account</button>
 <p class="mut" style="text-align:center">Already have an account? <a href="login.html">Log in</a></p></form>`)}
function doSignup(e){e.preventDefault();const email=$('#suEmail').value.trim().toLowerCase();const users=store.get('users',{});
 if(users[email])return toast('An account with that email already exists — log in instead.',1),false;
 const salt=Math.random().toString(36).slice(2,10);
 users[email]={name:$('#suName').value.trim(),salt,hash:hashPw($('#suPw').value,salt),skin:$('#suSkin').value};
 store.set('users',users);store.set('session',{name:users[email].name,email});
 store.set('points',store.get('points',0)+100);
 toast('Account created — 100 GlowPoints added ✨');location.href='dashboard.html';return false}
function pageForgot(){return authShell('Reset your password','Enter your account email and we will send a reset link.',
 `<form onsubmit="return doForgot(event)"><label>Email</label><input class="full" type="email" required id="fpEmail" placeholder="you@example.com">
 <button class="btn" style="width:100%;padding:14px;margin-top:16px">Send reset link</button>
 <p class="mut" style="text-align:center">Remembered it? <a href="login.html">Back to log in</a></p></form>`)}
function doForgot(e){e.preventDefault();const email=$('#fpEmail').value.trim().toLowerCase();const users=store.get('users',{});
 if(!users[email])return toast('No account found with that email.',1),false;
 toast('Reset link sent to '+email+' — check your inbox 💌');return false}
function pageAbout(){
 return `<div class="wrap"><div class="hero"><div><p class="eyebrow">Our story</p><h1>Honest formulas, <em>glowing</em> results</h1>
 <p class="lead">LumiSkin began in 2019 when cosmetic chemist Ayesha Rahman got tired of beauty shelves full of promises and empty of percentages. Every LumiSkin label states its active strengths, every claim is tied to a timeline, and every formula is tested on real skin — never on animals.</p>
 <div class="stats"><div><b>2019</b><span>founded in Dhaka</span></div><div><b>24</b><span>focused formulas</span></div><div><b>480k+</b><span>customers</span></div><div><b>0</b><span>animal testing, ever</span></div></div>
 </div><img src="images/29709958.jpg" alt="Inside a LumiSkin beauty store"></div>
 <section class="band"><h2>What we stand for</h2><div class="grid">
 ${[['🔬','Percentages on the label','If we say vitamin C, we say 15%. No fairy-dusting, no mystery blends.'],['🐰','Cruelty-free always','Leaping Bunny certified since day one; vegan options across the range.'],['🌱','Refill & recycle','Glass jars, refill pouches at 20% less, and a take-back programme in every store.'],['💬','Advice without pressure','Our skin coaches are salaried, not commissioned. They will talk you out of products you do not need.']].map(v=>`<article class="card"><div class="pad"><p style="font-size:2rem;margin:0">${v[0]}</p><h3>${v[1]}</h3><p class="mut">${v[2]}</p></div></article>`).join('')}
 </div></section>
 <section class="band"><h2>Visit our studios</h2><div class="grid">
 ${[['Dhaka Flagship','Gulshan Avenue, Dhaka','Open daily 10am–10pm','29709958'],['Narail Studio','College Road, Narail Sadar','Open daily 9am–9pm','2535913'],['Khulna','KDA Avenue, Khulna','Open daily 9am–9pm','5632335'],['Chattogram','Agrabad, Chattogram','Open daily 9am–9pm','4938508']].map(s=>`<article class="card"><img src="images/${s[3]}.jpg" alt="${s[0]}"><div class="pad"><h3>${s[0]}</h3><p class="mut">📍 ${s[1]}<br>🕘 ${s[2]}<br>Free skin consultations, shade matching and refill bar.</p><a class="btn small ghost" href="contact.html">Book a consultation</a></div></article>`).join('')}
 </div></section></div>`;
}
function pageFaq(){
 const faqs=[['How long until I see results?','Hydration and comfort improve within days. Brightening and dark-spot fading typically show at 3–4 weeks; texture and fine-line change needs 8–12 weeks of consistent use. We state a timeline on every product page.'],
 ['Can I use vitamin C and retinal together?','Yes — vitamin C in the morning, retinal at night is our favourite pairing. Layering them in the same routine can irritate sensitive skin.'],
 ['Is LumiSkin safe for sensitive skin?','Most formulas are fragrance-free and patch-tested on sensitive panels. Introduce one active at a time and patch-test for three nights. The skin quiz flags gentler options for reactive skin.'],
 ['What is the 60-day glow guarantee?','If a product does not work for your skin within 60 days, return it — even opened and half-used — for a full refund or exchange. No interrogation.'],
 ['How do subscriptions work?','Choose Subscribe & Save 15% on any product page. We ship every 60 days and email you three days before each shipment. Pause, skip or cancel anytime from your dashboard.'],
 ['Do you test on animals?','Never. LumiSkin is Leaping Bunny certified and we do not sell in markets that require animal testing.'],
 ['How fast is delivery?','Orders before 4pm ship the same day from Narail. Standard delivery is 2–4 working days (free over $50); express next-day is available at checkout.'],
 ['Can I return makeup if the shade is wrong?','Yes — shade exchanges are free within 60 days, even if opened. Our coaches can shade-match you by photo before you reorder.']];
 return `<div class="wrap" style="max-width:820px"><h1 style="margin-top:30px">Frequently asked questions</h1>
 <p class="lead">Straight answers, no beauty-industry fog.</p>
 ${faqs.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}
 <div class="panel" style="text-align:center"><h2>Still curious?</h2><p class="lead">Our skin coaches reply within one working day.</p><a class="btn" href="contact.html">Ask a skin coach</a></div></div>`;
}
function pageContact(){
 return `<div class="wrap"><h1 style="margin-top:30px">Talk to a skin coach</h1>
 <p class="lead">Product advice, shade matching, order help — real humans, salaried not commissioned.</p>
 <div class="two"><form class="panel" onsubmit="return sendContact(event)">
 <label>Your name</label><input class="full" required id="ctName" placeholder="Your name">
 <label>Email</label><input class="full" type="email" required id="ctEmail" placeholder="you@example.com">
 <label>Topic</label><select class="full" id="ctTopic"><option>Product advice</option><option>Shade matching</option><option>Order & delivery</option><option>Returns & guarantee</option><option>Book a studio consultation</option><option>Something else</option></select>
 <label>Message</label><textarea class="full" required rows="5" id="ctMsg" placeholder="Tell us about your skin or your order…"></textarea>
 <button class="btn" style="margin-top:16px">Send message</button></form>
 <div><div class="panel"><h2>Reach us</h2><p>📞 09612-345678 (9am–9pm daily)<br>✉️ hello@lumiskin.example<br>📍 LumiSkin Beauty Ltd, College Road, Narail Sadar, Narail 7500</p>
 <p class="mut">Average first reply: under 4 working hours.</p></div>
 <img src="images/17891765.jpg" alt="LumiSkin consultant preparing products" style="width:100%;height:320px;object-fit:cover;border-radius:20px;box-shadow:var(--shadow)"></div>
 </div></div>`;
}
function sendContact(e){e.preventDefault();toast('Message sent — a skin coach will reply within one working day 💌');e.target.reset();return false}
const PAGES={home:pageHome,shop:pageShop,product:pageProduct,routine:pageRoutine,bundles:pageBundles,ingredients:pageIngredients,checkout:pageCheckout,dashboard:pageDashboard,login:pageLogin,signup:pageSignup,forgot:pageForgot,about:pageAbout,faq:pageFaq,contact:pageContact};
function render(){
 applyTheme();
 const page=document.body.dataset.page||'home';
 document.getElementById('app').innerHTML=header(page)+'<main>'+(PAGES[page]?PAGES[page]():'')+'</main>'+footer();
 if(page==='shop')drawShop();
 if(page==='ingredients')drawIngredients('');
}
document.addEventListener('DOMContentLoaded',render);
