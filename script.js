/* ============================================================
   AURUM — Men's Luxury Accessories | script.js
   Author: AURUM Dev Team | Version 1.0
   ============================================================ */

/* ---- PRODUCT DATA ---- */
const PRODUCTS = [
  { id:1,  name:"Sovereign Cuban Chain",   brand:"AURUM Gold",     cat:"Chains",    mat:"Gold",     price:12999, orig:17999, disc:28, rating:4.8, badge:"HOT",  img:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&q=80", desc:"18K gold-plated Cuban link chain. 22 inches. Bold yet refined — perfect for layering or wearing solo.", new:true },
  { id:2,  name:"Eclipse Pendant",         brand:"AURUM Black",    cat:"Pendants",  mat:"Silver",   price:4999,  orig:6999,  disc:29, rating:4.6, badge:"NEW",  img:"https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80", desc:"Geometric oxidized silver pendant with matte finish. Adjustable black cord. Modern edge for the discerning man.", new:true },
  { id:3,  name:"Onyx Signet Ring",        brand:"AURUM Noir",     cat:"Rings",     mat:"Steel",    price:3499,  orig:4999,  disc:30, rating:4.7, badge:"HOT",  img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80", desc:"Stainless steel signet ring with onyx inlay. Polished beveled edges. Sizes 7–13.", new:false },
  { id:4,  name:"Dynasty Bracelet",        brand:"AURUM Gold",     cat:"Bracelets", mat:"Gold",     price:7999,  orig:11999, disc:33, rating:4.9, badge:"SALE", img:"https://images.unsplash.com/photo-1573408301185-9519f94cb064?w=600&q=80", desc:"Gold-plated stainless steel Byzantine bracelet. 8.5 inches. Magnetic clasp. Tarnish-resistant.", new:false },
  { id:5,  name:"Lunar Stud Earring",      brand:"AURUM Noir",     cat:"Earrings",  mat:"Silver",   price:1999,  orig:2799,  disc:29, rating:4.5, badge:"NEW",  img:"https://images.unsplash.com/photo-1633810543335-1a71ebe62c3b?w=600&q=80", desc:"Sterling silver crescent moon stud with CZ stone. Hypoallergenic titanium posts. Sold as a pair.", new:true },
  { id:6,  name:"Titan Chronograph",       brand:"AURUM Time",     cat:"Watches",   mat:"Steel",    price:34999, orig:49999, disc:30, rating:4.9, badge:"HOT",  img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80", desc:"Swiss quartz movement. Sapphire crystal glass. 316L stainless steel case and bracelet. 50M water resistant.", new:false },
  { id:7,  name:"Serpent Pendant",         brand:"AURUM Black",    cat:"Pendants",  mat:"Gold",     price:5499,  orig:7499,  disc:27, rating:4.7, badge:"",     img:"https://images.unsplash.com/photo-1608050072142-61a0eb89df38?w=600&q=80", desc:"Articulated serpent pendant in 18K gold finish. 24 inch rope chain included. Symbol of power and rebirth.", new:false },
  { id:8,  name:"Obsidian Band",           brand:"AURUM Noir",     cat:"Rings",     mat:"Steel",    price:2499,  orig:3499,  disc:29, rating:4.4, badge:"SALE", img:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80", desc:"Tungsten carbide black band with laser-etched geometric pattern. Scratch-resistant. Available sizes 7–14.", new:false },
  { id:9,  name:"Regal Rope Chain",        brand:"AURUM Gold",     cat:"Chains",    mat:"Gold",     price:9499,  orig:13999, disc:32, rating:4.6, badge:"",     img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80", desc:"18K gold-plated twisted rope chain. 24 inches, 3mm width. Secure lobster clasp. Lightweight and elegant.", new:true },
  { id:10, name:"Cross Pendant Matte",     brand:"AURUM Black",    cat:"Pendants",  mat:"Steel",    price:3299,  orig:4499,  disc:27, rating:4.5, badge:"SALE", img:"https://images.unsplash.com/photo-1531995811006-35cb42e1a022?w=600&q=80", desc:"Industrial matte black stainless steel cross. 2 inches tall. Includes 22-inch ball chain. Bold statement piece.", new:false },
  { id:11, name:"Storm Cuff Bracelet",     brand:"AURUM Noir",     cat:"Bracelets", mat:"Steel",    price:5999,  orig:8499,  disc:29, rating:4.8, badge:"NEW",  img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80", desc:"Stainless steel open cuff with wave texture. One-size adjustable. Surface aged for a rugged premium finish.", new:true },
  { id:12, name:"Gold Hoop Earring",       brand:"AURUM Gold",     cat:"Earrings",  mat:"Gold",     price:2799,  orig:3999,  disc:30, rating:4.6, badge:"",     img:"https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=80", desc:"14K gold-filled huggie hoops. 10mm diameter. Secure snap closure. Lightweight and hypoallergenic.", new:false },
  { id:13, name:"Phantom Dress Watch",     brand:"AURUM Time",     cat:"Watches",   mat:"Steel",    price:24999, orig:34999, disc:29, rating:4.8, badge:"HOT",  img:"https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80", desc:"Ultra-slim dress watch with Japanese quartz movement. Mesh steel bracelet. Champagne sunburst dial.", new:false },
  { id:14, name:"Platinum Band Ring",      brand:"AURUM Platinum",  cat:"Rings",     mat:"Platinum", price:6999,  orig:9499,  disc:26, rating:4.9, badge:"NEW",  img:"https://images.unsplash.com/photo-1589674781759-c21c37956a44?w=600&q=80", desc:"Solid platinum-plated tungsten ring with brushed centre groove. Comfort fit interior. Hypoallergenic.", new:true },
  { id:15, name:"Box Link Chain",          brand:"AURUM Gold",     cat:"Chains",    mat:"Gold",     price:8299,  orig:11999, disc:31, rating:4.7, badge:"SALE", img:"https://images.unsplash.com/photo-1574180045827-681f8a1a9622?w=600&q=80", desc:"18K gold-filled square box chain. 20 inches, 2mm. Perfect solo piece or for pendant layering.", new:false },
  { id:16, name:"Viking Axe Pendant",      brand:"AURUM Black",    cat:"Pendants",  mat:"Steel",    price:2999,  orig:4199,  disc:29, rating:4.4, badge:"",     img:"https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80", desc:"Hand-forged stainless steel Viking axe pendant. Rustic oxidized finish. Leather cord included.", new:true },
  { id:17, name:"Infinity Bracelet",       brand:"AURUM Gold",     cat:"Bracelets", mat:"Gold",     price:4499,  orig:6299,  disc:29, rating:4.5, badge:"NEW",  img:"https://images.unsplash.com/photo-1618677603286-0ec56cb6e1b8?w=600&q=80", desc:"Gold-plated stainless steel infinity-link bracelet. Adjustable 7–9 inches. Polished push-button clasp.", new:true },
  { id:18, name:"Black Diamond Stud",      brand:"AURUM Noir",     cat:"Earrings",  mat:"Steel",    price:3499,  orig:4999,  disc:30, rating:4.7, badge:"HOT",  img:"https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=600&q=80", desc:"4mm black CZ stud earrings in surgical steel settings. Secure threaded backs. Minimal and powerful.", new:false },
];

/* ---- STATE ---- */
let cart = JSON.parse(localStorage.getItem('aurumCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('aurumWish')) || [];
let recentViewed = JSON.parse(localStorage.getItem('aurumRecent')) || [];
let currentUser = JSON.parse(localStorage.getItem('aurumUser')) || null;
let filteredProducts = [...PRODUCTS];
let modalProduct = null, modalQty = 1;

/* ---- SAVE STATE ---- */
const save = () => {
  localStorage.setItem('aurumCart', JSON.stringify(cart));
  localStorage.setItem('aurumWish', JSON.stringify(wishlist));
  localStorage.setItem('aurumRecent', JSON.stringify(recentViewed));
};

/* ---- TOAST ---- */
const showToast = (msg) => {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
};

/* ---- PAGE SYSTEM ---- */
const showPage = (id) => {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'home') { renderHomeProducts(); }
  if (id === 'shop') { applyFilters(); }
  if (id === 'cart') { renderCart(); }
  if (id === 'wishlist') { renderWishlist(); }
  if (id === 'account') { renderAccount(); }
  if (id === 'support') { renderFAQ(); }
};

/* ---- PRODUCT CARD HTML ---- */
const productCard = (p) => {
  const inWish = wishlist.some(w => w.id === p.id);
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '') + ` (${p.rating})`;
  const badgeHtml = p.badge ? `<span class="card-badge badge-${p.badge.toLowerCase()}">${p.badge}</span>` : '';
  return `<div class="product-card" data-id="${p.id}">
    <div class="card-img-wrap">
      <img class="card-img" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'"/>
      ${badgeHtml}
      <div class="card-actions">
        <button class="card-btn" onclick="openModal(${p.id})">Quick View</button>
        <button class="card-btn" onclick="addToCart(${p.id})">Add to Bag</button>
        <button class="card-wish-btn ${inWish ? 'active' : ''}" onclick="toggleWish(${p.id})" title="Wishlist">♥</button>
      </div>
    </div>
    <div class="card-body">
      <div class="card-cat">${p.cat}</div>
      <div class="card-name">${p.name}</div>
      <div class="card-brand">${p.brand}</div>
      <div class="card-stars">${stars}</div>
      <div class="card-price-row">
        <span class="card-price">₹${p.price.toLocaleString()}</span>
        <span class="card-orig">₹${p.orig.toLocaleString()}</span>
        <span class="card-disc">${p.disc}% off</span>
      </div>
    </div>
  </div>`;
};

/* ---- HOME RENDERS ---- */
const renderHomeProducts = () => {
  const newArr = PRODUCTS.filter(p => p.new).slice(0, 4);
  const best = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 4);
  document.getElementById('homeProducts').innerHTML = newArr.map(productCard).join('');
  document.getElementById('bestSellers').innerHTML = best.map(productCard).join('');
};

/* ---- SHOP FILTERS ---- */
const applyFilters = () => {
  const cats = [...document.querySelectorAll('input[name="cat"]:checked')].map(i => i.value);
  const mats = [...document.querySelectorAll('input[name="mat"]:checked')].map(i => i.value);
  const minRating = parseFloat(document.querySelector('input[name="rat"]:checked')?.value || 0);
  const maxPrice = parseInt(document.getElementById('priceRange').value);
  const sort = document.getElementById('sortSelect').value;
  const search = document.getElementById('navSearch').value.toLowerCase();

  filteredProducts = PRODUCTS.filter(p => {
    if (cats.length && !cats.includes(p.cat)) return false;
    if (mats.length && !mats.includes(p.mat)) return false;
    if (p.rating < minRating) return false;
    if (p.price > maxPrice) return false;
    if (search && !p.name.toLowerCase().includes(search) && !p.brand.toLowerCase().includes(search) && !p.cat.toLowerCase().includes(search)) return false;
    return true;
  });

  if (sort === 'low-high') filteredProducts.sort((a, b) => a.price - b.price);
  else if (sort === 'high-low') filteredProducts.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filteredProducts.sort((a, b) => b.rating - a.rating);
  else if (sort === 'new') filteredProducts.sort((a, b) => b.new - a.new);

  document.getElementById('shopProducts').innerHTML = filteredProducts.map(productCard).join('');
  document.getElementById('resultCount').textContent = filteredProducts.length;
};

const resetFilters = () => {
  document.querySelectorAll('input[name="cat"], input[name="mat"]').forEach(i => i.checked = false);
  document.querySelector('input[name="rat"][value="0"]').checked = true;
  document.getElementById('priceRange').value = 50000;
  document.getElementById('priceLabel').textContent = 'Up to ₹50,000';
  document.getElementById('sortSelect').value = 'default';
  applyFilters();
};

const updatePriceLabel = (v) => { document.getElementById('priceLabel').textContent = `Up to ₹${parseInt(v).toLocaleString()}`; };

const filterCategory = (cat) => {
  showPage('shop');
  setTimeout(() => {
    document.querySelectorAll('input[name="cat"]').forEach(i => { i.checked = i.value === cat; });
    applyFilters();
  }, 100);
};

/* ---- WISHLIST ---- */
const toggleWish = (id) => {
  const idx = wishlist.findIndex(w => w.id === id);
  if (idx > -1) { wishlist.splice(idx, 1); showToast('Removed from wishlist'); }
  else { wishlist.push(PRODUCTS.find(p => p.id === id)); showToast('Added to wishlist ♥'); }
  save(); updateBadges();
  if (document.getElementById('page-wishlist').classList.contains('active')) renderWishlist();
};

const renderWishlist = () => {
  const el = document.getElementById('wishlistProducts');
  const empty = document.getElementById('emptyWishlist');
  if (!wishlist.length) { el.innerHTML = ''; el.style.display = 'none'; empty.style.display = 'block'; return; }
  el.style.display = 'grid'; empty.style.display = 'none';
  el.innerHTML = wishlist.map(p => productCard(p)).join('');
};

/* ---- CART ---- */
const addToCart = (id, qty = 1) => {
  const p = PRODUCTS.find(p => p.id === id);
  const ex = cart.find(c => c.id === id);
  if (ex) ex.qty += qty; else cart.push({ ...p, qty });
  save(); updateBadges(); showToast(`${p.name} added to bag 🛍️`);
};

const removeFromCart = (id) => { cart = cart.filter(c => c.id !== id); save(); updateBadges(); renderCart(); };

const changeQty = (id, delta) => {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  save(); renderCart();
};

const renderCart = () => {
  const el = document.getElementById('cartItems');
  const empty = document.getElementById('emptyCart');
  const summary = document.getElementById('cartSummary');
  if (!cart.length) { el.innerHTML = ''; empty.style.display = 'block'; summary.style.display = 'none'; return; }
  empty.style.display = 'none'; summary.style.display = 'block';
  el.innerHTML = cart.map(c => `<div class="cart-item">
    <div class="cart-item-img"><img src="${c.img}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;" onerror="this.style.display='none'"/></div>
    <div class="cart-item-info">
      <div class="cart-item-name">${c.name}</div>
      <div class="cart-item-brand">${c.brand} · ${c.cat}</div>
      <div class="cart-item-price">₹${(c.price * c.qty).toLocaleString()}</div>
      <div class="cart-qty-row">
        <button onclick="changeQty(${c.id},-1)">−</button>
        <span>${c.qty}</span>
        <button onclick="changeQty(${c.id},1)">+</button>
      </div>
    </div>
    <button class="cart-remove" onclick="removeFromCart(${c.id})" title="Remove"><i class="fas fa-trash-alt"></i></button>
  </div>`).join('');
  const sub = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const tax = Math.round(sub * 0.18);
  const delivery = sub > 5000 ? 0 : 99;
  const grand = sub + tax + delivery;
  document.getElementById('subTotal').textContent = '₹' + sub.toLocaleString();
  document.getElementById('taxAmt').textContent = '₹' + tax.toLocaleString();
  document.getElementById('deliveryAmt').textContent = delivery === 0 ? 'FREE' : '₹' + delivery;
  document.getElementById('grandTotal').textContent = '₹' + grand.toLocaleString();
};

const checkout = () => {
  if (!currentUser) { showToast('Please login to checkout'); showPage('account'); return; }
  const orders = JSON.parse(localStorage.getItem('aurumOrders') || '[]');
  const id = 'ORD-' + Math.random().toString(36).substr(2,8).toUpperCase();
  orders.push({ id, date: new Date().toLocaleDateString(), items: cart.length, total: cart.reduce((s,c) => s+c.price*c.qty, 0) });
  localStorage.setItem('aurumOrders', JSON.stringify(orders));
  cart = []; save(); updateBadges(); renderCart();
  showToast(`Order placed! ID: ${id} 🎉`);
};

/* ---- BADGES ---- */
const updateBadges = () => {
  document.getElementById('cartBadge').textContent = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('wishBadge').textContent = wishlist.length;
};

/* ---- RECENTLY VIEWED ---- */
const addRecent = (id) => {
  recentViewed = [id, ...recentViewed.filter(r => r !== id)].slice(0, 8);
  save();
};

/* ---- MODAL ---- */
const openModal = (id) => {
  const p = PRODUCTS.find(p => p.id === id);
  if (!p) return;
  modalProduct = p; modalQty = 1;
  addRecent(id);
  document.getElementById('modalImg').innerHTML = `<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerHTML='<span style=font-size:5rem>${p.cat}</span>'"/>`;
  document.getElementById('modalBadge').textContent = p.badge;
  document.getElementById('modalBadge').className = 'modal-badge ' + (p.badge ? `badge-${p.badge.toLowerCase()}` : '');
  document.getElementById('modalCat').textContent = p.cat;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalBrand').textContent = p.brand;
  document.getElementById('modalRating').textContent = '★'.repeat(Math.floor(p.rating)) + ` ${p.rating} · ${p.cat}`;
  document.getElementById('modalPrice').textContent = '₹' + p.price.toLocaleString();
  document.getElementById('modalOrig').textContent = '₹' + p.orig.toLocaleString();
  document.getElementById('modalDisc').textContent = p.disc + '% off';
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalMat').textContent = p.mat;
  document.getElementById('modalQty').textContent = 1;
  const inWish = wishlist.some(w => w.id === id);
  document.getElementById('modalWishIcon').style.color = inWish ? '#e74c3c' : '';
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
};

const closeModalBtn = () => { document.getElementById('modalOverlay').classList.remove('open'); document.body.style.overflow = ''; };
const closeModal = (e) => { if (e.target.id === 'modalOverlay') closeModalBtn(); };
const changeModalQty = (d) => { modalQty = Math.max(1, modalQty + d); document.getElementById('modalQty').textContent = modalQty; };
const addToCartModal = () => { if (!modalProduct) return; addToCart(modalProduct.id, modalQty); closeModalBtn(); };
const toggleWishModal = () => { if (!modalProduct) return; toggleWish(modalProduct.id); const inWish = wishlist.some(w => w.id === modalProduct.id); document.getElementById('modalWishIcon').style.color = inWish ? '#e74c3c' : ''; };

/* ---- AUTH ---- */
const switchAuth = (mode) => {
  document.getElementById('loginForm').classList.toggle('hidden', mode !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', mode !== 'signup');
  document.getElementById('loginTab').classList.toggle('active', mode === 'login');
  document.getElementById('signupTab').classList.toggle('active', mode === 'signup');
};

const handleLogin = (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPass').value;
  const users = JSON.parse(localStorage.getItem('aurumUsers') || '[]');
  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) { showToast('Invalid email or password'); return; }
  currentUser = user; localStorage.setItem('aurumUser', JSON.stringify(user));
  showToast(`Welcome back, ${user.name}! 👑`); renderAccount();
};

const handleSignup = (e) => {
  e.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass = document.getElementById('signupPass').value;
  const confirm = document.getElementById('signupConfirm').value;
  if (pass.length < 6) { showToast('Password must be at least 6 characters'); return; }
  if (pass !== confirm) { showToast('Passwords do not match'); return; }
  const users = JSON.parse(localStorage.getItem('aurumUsers') || '[]');
  if (users.find(u => u.email === email)) { showToast('Email already registered'); return; }
  const user = { name, email, password: pass };
  users.push(user); localStorage.setItem('aurumUsers', JSON.stringify(users));
  currentUser = user; localStorage.setItem('aurumUser', JSON.stringify(user));
  showToast(`Account created! Welcome, ${name}! 🎉`); renderAccount();
};

const logoutUser = () => { currentUser = null; localStorage.removeItem('aurumUser'); renderAccount(); showToast('Logged out. See you soon!'); };

const renderAccount = () => {
  const auth = document.getElementById('authSection');
  const dash = document.getElementById('dashboardSection');
  if (!currentUser) { auth.style.display = 'block'; dash.style.display = 'none'; return; }
  auth.style.display = 'none'; dash.style.display = 'block';
  document.getElementById('dashName').textContent = currentUser.name;
  document.getElementById('dashEmail').textContent = currentUser.email;
  document.getElementById('savedCount').textContent = wishlist.length + ' items in wishlist';
  const orders = JSON.parse(localStorage.getItem('aurumOrders') || '[]');
  const orderEl = document.getElementById('orderHistory');
  orderEl.innerHTML = orders.length ? orders.map(o => `<div style="font-size:0.8rem;color:var(--text2);margin-bottom:0.4rem;border-bottom:1px solid var(--border);padding-bottom:0.4rem"><strong style="color:var(--gold)">${o.id}</strong> · ${o.date} · ${o.items} item(s) · ₹${o.total.toLocaleString()}</div>`).join('') : '<p class="muted">No orders yet.</p>';
  const rEl = document.getElementById('recentViewed');
  rEl.innerHTML = recentViewed.slice(0, 6).map(id => { const p = PRODUCTS.find(x => x.id === id); return p ? `<div class="recent-item" onclick="openModal(${p.id})" title="${p.name}" style="overflow:hidden;padding:0"><img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;border-radius:10px"/></div>` : ''; }).join('');
  const addr = localStorage.getItem('aurumAddr') || '';
  document.getElementById('addrInput').value = addr;
  document.getElementById('savedAddr').textContent = addr ? '📍 ' + addr : '';
};

const saveAddress = (e) => { e.preventDefault(); const v = document.getElementById('addrInput').value.trim(); localStorage.setItem('aurumAddr', v); document.getElementById('savedAddr').textContent = v ? '📍 ' + v : ''; showToast('Address saved!'); };

/* ---- SUPPORT ---- */
const faqData = [
  { q: "What materials are used in your jewellery?", a: "We use 18K gold-plated stainless steel, sterling silver, tungsten carbide, and platinum-plated alloys — all tarnish-resistant and hypoallergenic." },
  { q: "How long does delivery take?", a: "Standard delivery is 3–5 business days. Express delivery (1–2 days) is available at checkout for most pin codes." },
  { q: "What is your return policy?", a: "We offer hassle-free 30-day returns on all unworn items in original packaging. Custom-engraved pieces are non-returnable." },
  { q: "How do I track my order?", a: "Once shipped, you will receive an SMS and email with your courier tracking link and order ID." },
  { q: "Are your products waterproof?", a: "Our steel and gold-plated pieces are water-resistant but should not be submerged. Remove before swimming or bathing for longevity." },
];

const renderFAQ = () => {
  document.getElementById('faqList').innerHTML = faqData.map((f, i) => `<div class="faq-item" id="faq${i}">
    <div class="faq-q" onclick="toggleFAQ(${i})">${f.q}<i class="fas fa-chevron-down"></i></div>
    <div class="faq-a">${f.a}</div>
  </div>`).join('');
};

const toggleFAQ = (i) => { document.getElementById('faq' + i).classList.toggle('open'); };

const submitComplaint = (e) => {
  e.preventDefault(); e.target.reset();
  const id = 'TKT-' + Math.random().toString(36).substr(2, 8).toUpperCase();
  showToast(`Complaint submitted! Ticket ID: ${id}`);
};

/* ---- CHAT ---- */
const chatReplies = ["Our team will assist you shortly!", "Can you share your order ID?", "We'll resolve this within 24 hours.", "Thank you for reaching out to AURUM!", "Could you elaborate a bit more?"];
const openChat = () => { document.getElementById('chatModal').style.display = 'block'; };
const closeChat = () => { document.getElementById('chatModal').style.display = 'none'; };
const sendChat = () => {
  const inp = document.getElementById('chatInput');
  const msg = inp.value.trim(); if (!msg) return;
  const body = document.getElementById('chatBody');
  body.innerHTML += `<div class="chat-msg user">${msg}</div>`;
  inp.value = '';
  setTimeout(() => { body.innerHTML += `<div class="chat-msg bot">${chatReplies[Math.floor(Math.random() * chatReplies.length)]}</div>`; body.scrollTop = body.scrollHeight; }, 900);
  body.scrollTop = body.scrollHeight;
};
const chatKeydown = (e) => { if (e.key === 'Enter') sendChat(); };

/* ---- DARK MODE ---- */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeToggle.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  localStorage.setItem('aurumTheme', isDark ? 'light' : 'dark');
});

/* ---- MOBILE MENU ---- */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('active');
});
const closeSidebar = () => {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('active');
};

/* ---- SEARCH ---- */
document.getElementById('navSearch').addEventListener('input', (e) => {
  if (document.getElementById('page-shop').classList.contains('active')) applyFilters();
  else if (e.target.value.trim().length > 1) showPage('shop');
});

/* ---- NAVBAR SCROLL ---- */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.background = window.scrollY > 60
    ? (document.documentElement.getAttribute('data-theme') === 'light' ? 'rgba(245,240,232,0.98)' : 'rgba(10,10,10,0.98)')
    : '';
  const btn = document.getElementById('backToTop');
  window.scrollY > 500 ? btn.classList.add('visible') : btn.classList.remove('visible');
});

const scrollToSection = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); };
document.getElementById('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---- FILTER PANEL MOBILE TOGGLE ---- */
const toggleFilterPanel = () => { document.getElementById('filterPanel').classList.toggle('open'); };

/* ---- NEWSLETTER ---- */
const subscribeNewsletter = (e) => { e.preventDefault(); showToast('Subscribed! Welcome to the inner circle. 👑'); e.target.reset(); };

/* ---- INIT ---- */
const init = () => {
  const savedTheme = localStorage.getItem('aurumTheme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeToggle.innerHTML = savedTheme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  updateBadges();
  showPage('home');
  setTimeout(() => { document.getElementById('loader').classList.add('hidden'); }, 1800);
};

init();
