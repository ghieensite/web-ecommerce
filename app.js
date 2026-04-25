/* ═══════════════════════════════════════
   CRÈME AURELLE — app.js
   ═══════════════════════════════════════ */

/* ── Products Data ── */
var PRODUCTS = [
  {id:1,  n:'Alcapone',             c:'Donat',   p:15000, i:'IMG_5175',     b:'Best Seller', d:'Donut dipped in white chocolate and topped with sliced toasted almonds.',                                          pop:1,nw:0},
  {id:2,  n:'Avocado',              c:'Donat',   p:15000, i:'IMG_5176',     b:'',            d:'Donut filled with avocado cream, dipped in avocado chocolate, and garnished with dark chocolate flakes.',         pop:1,nw:0},
  {id:3,  n:'Berry Spears',         c:'Donat',   p:15000, i:'IMG_5177',     b:'',            d:'Donut filled with whipped cream cheese, dipped in strawberry jam, and garnished with white chocolate flakes.',    pop:0,nw:0},
  {id:4,  n:'Black Jack',           c:'Donat',   p:15000, i:'IMG_5178',     b:'',            d:'Donut fully encased in rich, indulgent dark chocolate.',                                                          pop:0,nw:0},
  {id:5,  n:'Caviar Strawberry',    c:'Donat',   p:15000, i:'IMG_5179',     b:'',            d:'Donut dipped in strawberry milk chocolate and sprinkled with dark chocolate-coated crisps.',                      pop:1,nw:0},
  {id:6,  n:'Cheese Cakelicious',   c:'Donat',   p:15000, i:'IMG_5180',     b:'New',         d:'Donut filled with whipped cream cheese, dipped in white chocolate, topped with cookie crumbs.',                  pop:0,nw:1},
  {id:7,  n:'Copa Banana',          c:'Donat',   p:15000, i:'IMG_5181',     b:'',            d:'Donut filled with banana custard cream, dipped in dark chocolate, garnished with a dollop of banana custard.',   pop:0,nw:0},
  {id:8,  n:'Crunchy Crunchy',      c:'Donat',   p:15000, i:'IMG_5182',     b:'',            d:'Donut dipped in milk chocolate and topped with crunchy chocolate cornflakes.',                                    pop:1,nw:0},
  {id:9,  n:'Don Mochino',          c:'Donat',   p:15000, i:'IMG_5183',     b:'',            d:'Donut filled with mocha cream, dipped in dark chocolate, and garnished with elegant white chocolate.',            pop:0,nw:0},
  {id:10, n:'MR Mokacha',           c:'Donat',   p:15000, i:'IMG_5184',     b:'',            d:'Donut filled with cappuccino cream, dipped in cappuccino chocolate, garnished with crushed toasted almonds.',    pop:0,nw:1},
  {id:11, n:'Tiramisu',             c:'Donat',   p:15000, i:'IMG_5185',     b:'Best Seller', d:'Donut filled with tiramisu cream, dipped in tiramisu chocolate, and sprinkled with chocolate powder.',           pop:1,nw:0},
  {id:12, n:'Why Nut',              c:'Donat',   p:15000, i:'IMG_5186',     b:'',            d:'Donut filled with peanut butter cream, dipped in white chocolate, and garnished with dark chocolate.',            pop:1,nw:0},
  {id:13, n:'Spinach Cheese Danish',c:'Pastry',  p:45000, i:'IMG_5332',     b:'',            d:'Crispy pastry layered with spinach and cheese filling that is creamy and savoury. Baked until golden.',          pop:0,nw:0},
  {id:14, n:'Brioche',              c:'Pastry',  p:26500, i:'IMG_5333',     b:'',            d:'Soft, buttery French bread with a rich flavor and light texture. Perfect for a simple yet premium treat.',        pop:1,nw:0},
  {id:15, n:'Caramel Cheesecake',   c:'Pastry',  p:54000, i:'IMG_5334',     b:'Best Seller', d:'Creamy cheesecake topped with smooth, sweet caramel. Rich, soft, and melts in your mouth.',                     pop:1,nw:0},
  {id:16, n:'Cinnamon Roll',        c:'Pastry',  p:48000, i:'IMG_5335',     b:'New',         d:'Fluffy rolled pastry filled with sweet cinnamon and topped with a soft glaze. Warm, comforting, and fragrant.',  pop:0,nw:1},
  {id:17, n:'Croissant',            c:'Pastry',  p:22000, i:'IMG_5336',     b:'',            d:'Classic flaky French pastry with buttery layers and a light, crispy texture.',                                   pop:1,nw:0},
  {id:18, n:'Danish Raisins',       c:'Pastry',  p:32000, i:'IMG_5337',     b:'',            d:'Soft, layered pastry filled with sweet raisins. Lightly crisp outside, soft inside.',                            pop:0,nw:0},
  {id:19, n:'Le Baguette Basket',   c:'Pastry',  p:175000,i:'IMG_5338',     b:'Premium',     d:'A basket of six classic French baguettes with a crispy golden crust and soft, airy inside.',                     pop:0,nw:1},
  {id:20, n:'Iced Matcha Latte',    c:'Minuman', p:56000, i:'drink_matcha', b:'Best Seller', d:'A vibrant, earthy drink made with premium matcha green tea powder, milk, and ice.',                               pop:1,nw:0},
  {id:21, n:'Iced Cappuccino',      c:'Minuman', p:43000, i:'drink_cappuc', b:'',            d:'A refreshing take on the classic, featuring espresso, milk, and a generous layer of foamy, airy milk on top.',   pop:0,nw:0},
  {id:22, n:'Iced Strawberry Latte',c:'Minuman', p:56000, i:'drink_straw',  b:'New',         d:'A creamy, sweet beverage featuring strawberry puree or syrup layered with milk and ice.',                         pop:0,nw:1},
  {id:23, n:'Iced Coffee Latte',    c:'Minuman', p:48000, i:'drink_coffee', b:'',            d:'A smooth combination of espresso and cold milk, served over ice.',                                                pop:1,nw:0},
  {id:24, n:'Iced Mocha',           c:'Minuman', p:56000, i:'drink_mocha',  b:'',            d:'A rich and indulgent blend of espresso, chocolate sauce, and milk, served over ice.',                            pop:0,nw:0},
  {id:25, n:'Iced Americano',       c:'Minuman', p:30000, i:'drink_ameri',  b:'',            d:'A classic, refreshing drink made by diluting a shot of espresso with cold water and ice.',                        pop:0,nw:0}
];

/* ── State ── */
var cart    = JSON.parse(localStorage.getItem('ca_cart')  || '[]');
var wish    = JSON.parse(localStorage.getItem('ca_wish')  || '[]');
var users   = JSON.parse(localStorage.getItem('ca_users') || '[]');
var session = JSON.parse(localStorage.getItem('ca_sess')  || 'null');
var orders  = JSON.parse(localStorage.getItem('ca_orders') || '[]');
var curFilter = 'Semua';
var curSort   = 'def';
var selPay    = 'tf';
var detailQty = 1;

/* ── Persist helpers ── */
function saveCart()  { localStorage.setItem('ca_cart',  JSON.stringify(cart));  updateCartBadge(); }
function saveWish()  { localStorage.setItem('ca_wish',  JSON.stringify(wish)); }
function saveUsers()  { localStorage.setItem('ca_users',  JSON.stringify(users));  }
function saveOrders() { localStorage.setItem('ca_orders', JSON.stringify(orders)); }
function saveSess()  { localStorage.setItem('ca_sess',  JSON.stringify(session)); }

/* ── Cart badge ── */
function updateCartBadge() {
  var n = 0;
  for (var i = 0; i < cart.length; i++) n += cart[i].q;
  document.getElementById('cart-badge').textContent = n;
}

/* ── Find product ── */
function fp(id) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return null;
}

/* ── Page navigation ── */
function goPage(name) {
  var pages = document.querySelectorAll('.page');
  for (var i = 0; i < pages.length; i++) pages[i].classList.remove('active');
  var pg = document.getElementById('page-' + name);
  if (pg) { pg.classList.add('active'); window.scrollTo(0, 0); }
  if (name === 'home')     renderFeatured();
  if (name === 'shop')     renderShop();
  if (name === 'cart')     renderCart();
  if (name === 'checkout') renderCheckout();
  if (name === 'history')   renderHistory();
  if (name === 'favorites') renderFavorites();
}

/* ── Nav mobile ── */
function toggleMobileNav() {
  document.getElementById('mobile-nav').classList.toggle('open');
}
window.addEventListener('scroll', function () {
  document.getElementById('main-nav').classList.toggle('scrolled', scrollY > 20);
});

/* ── Product image helper ── */
function ico(c) { return { Donat: '&#127849;', Pastry: '&#127840;', Minuman: '&#9749;' }[c] || '&#127849;'; }
function pImg(x) {
  if (x.i && imgMap[x.i]) return '<img src="' + imgMap[x.i] + '" alt="' + x.n + '" style="width:100%;height:100%;object-fit:cover;">';
  return '<div class="icon-wrap">' + ico(x.c) + '</div>';
}

/* ── Product card HTML ── */
function cardHTML(x) {
  var iw  = wish.indexOf(x.id) > -1;
  var bdg = x.b ? '<div class="badge">' + x.b + '</div>' : '';
  var wc  = 'wish-btn' + (iw ? ' on' : '');
  var wi  = iw ? '&#9829;' : '&#9825;';
  return (
    '<div class="product-card" onclick="openDetail(' + x.id + ')">' +
      '<div class="pimg">' +
        '<div class="pimg-inner">' + pImg(x) + '</div>' +
        bdg +
        '<button class="' + wc + '" onclick="toggleWish(event,' + x.id + ')">' + wi + '</button>' +
      '</div>' +
      '<div class="pinfo">' +
        '<div class="pname">' + x.n + '</div>' +
        '<div class="pdesc">' + x.d.substring(0, 65) + '...</div>' +
        '<div class="pprice">Rp ' + x.p.toLocaleString('id') + '</div>' +
        '<div class="pacts">' +
          '<button class="btn-cart" onclick="addToCart(event,' + x.id + ')">+ Keranjang</button>' +
          '<button class="btn-buy"  onclick="buyNow(event,' + x.id + ')">Beli</button>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

/* ── Render featured (home) ── */
function renderFeatured() {
  var list = PRODUCTS.filter(function (x) { return x.pop; }).slice(0, 4);
  document.getElementById('featured-grid').innerHTML = list.map(cardHTML).join('');
}

/* ── Render shop ── */
function renderShop() {
  var list = curFilter === 'Semua' ? PRODUCTS.slice() : PRODUCTS.filter(function (x) { return x.c === curFilter; });
  if (curSort === 'lo')  list.sort(function (a, b) { return a.p - b.p; });
  if (curSort === 'hi')  list.sort(function (a, b) { return b.p - a.p; });
  if (curSort === 'pop') list.sort(function (a, b) { return b.pop - a.pop; });
  if (curSort === 'new') list.sort(function (a, b) { return b.nw  - a.nw; });
  document.getElementById('shop-grid').innerHTML = list.map(cardHTML).join('');
}

function setFilter(cat, el) {
  curFilter = cat;
  var tabs = document.querySelectorAll('.ftab');
  for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
  el.classList.add('active');
  renderShop();
}
function setSort(v) { curSort = v; renderShop(); }

function filterGo(cat) {
  curFilter = cat;
  goPage('shop');
  setTimeout(function () {
    var tabs = document.querySelectorAll('.ftab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('active', tabs[i].textContent === cat);
    renderShop();
  }, 50);
}

/* ── Search ── */
function doSearch() {
  var q = document.getElementById('search-input').value.toLowerCase().trim();
  if (!q) return;
  curFilter = 'Semua';
  goPage('shop');
  setTimeout(function () {
    var list = PRODUCTS.filter(function (x) {
      return x.n.toLowerCase().indexOf(q) > -1 || x.d.toLowerCase().indexOf(q) > -1;
    });
    document.getElementById('shop-grid').innerHTML = list.length
      ? list.map(cardHTML).join('')
      : '<p style="color:var(--text-light);padding:2rem;grid-column:1/-1">Produk tidak ditemukan.</p>';
  }, 50);
}

/* ── Product Detail ── */
function openDetail(id) {
  var x = fp(id);
  if (!x) return;
  detailQty = 1;
  var rel = PRODUCTS.filter(function (y) { return y.c === x.c && y.id !== id; }).slice(0, 4);
  var mi = (x.i && imgMap[x.i])
    ? '<img src="' + imgMap[x.i] + '" alt="' + x.n + '" style="width:100%;height:100%;object-fit:cover;">'
    : '<div style="font-size:6rem;display:flex;align-items:center;justify-content:center;height:100%">' + ico(x.c) + '</div>';
  var ti = (x.i && imgMap[x.i])
    ? '<img src="' + imgMap[x.i] + '" alt="' + x.n + '" style="width:100%;height:100%;object-fit:cover;">'
    : ico(x.c);

  document.getElementById('detail-content').innerHTML =
    '<div class="dgal">' +
      '<div class="main-img">' + mi + '</div>' +
      '<div class="thumb-row">' +
        '<div class="thumb active">' + ti + '</div>' +
        '<div class="thumb" style="opacity:.6">' + ti + '</div>' +
        '<div class="thumb" style="opacity:.4">' + ti + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="dinfo">' +
      '<div class="dcat">' + x.c + '</div>' +
      '<h2 class="dname">' + x.n + '</h2>' +
      '<div class="dprice">Rp ' + x.p.toLocaleString('id') + '</div>' +
      '<p class="ddesc">' + x.d + ' Dibuat fresh setiap hari menggunakan bahan-bahan premium pilihan.</p>' +
      '<div class="qty-ctrl">' +
        '<span class="qty-label">Jumlah</span>' +
        '<button class="qty-btn" onclick="changeQty(-1)">&#8722;</button>' +
        '<span class="qty-num" id="det-qty">1</span>' +
        '<button class="qty-btn" onclick="changeQty(1)">+</button>' +
      '</div>' +
      '<div class="dbtns">' +
        '<button class="btn-cart" onclick="addToCartDet(' + x.id + ')">+ Tambah ke Keranjang</button>' +
        '<button class="btn-buy"  onclick="buyNowDet(' + x.id + ')">Beli Sekarang</button>' +
      '</div>' +
      '<div class="dmeta">' +
        '<p><strong>Kategori:</strong> ' + x.c + '</p>' +
        '<p><strong>Status:</strong> Tersedia (Fresh Daily)</p>' +
        '<p><strong>Min. Pemesanan:</strong> 1 pcs</p>' +
      '</div>' +
    '</div>';

  document.getElementById('related-grid').innerHTML = rel.map(cardHTML).join('');
  goPage('detail');
}
function changeQty(d) {
  detailQty = Math.max(1, detailQty + d);
  var el = document.getElementById('det-qty');
  if (el) el.textContent = detailQty;
}
function addToCartDet(id) { addItem(id, detailQty); detailQty = 1; }
function buyNowDet(id)    { addItem(id, detailQty); detailQty = 1; goPage('cart'); }

/* ── Cart actions ── */
function addToCart(e, id) { e.stopPropagation(); addItem(id, 1); }
function buyNow(e, id)    { e.stopPropagation(); addItem(id, 1); goPage('cart'); }

function addItem(id, qty) {
  var x = fp(id);
  var found = null;
  for (var i = 0; i < cart.length; i++) if (cart[i].id === id) { found = cart[i]; break; }
  if (found) found.q += qty; else cart.push({ id: id, q: qty });
  saveCart();
  showToast(x.n + ' ditambahkan ke keranjang &#127865;');
}

function toggleWish(e, id) {
  e.stopPropagation();
  if (!session) {
    showToast('Masuk ke akun dulu untuk menyimpan favorit &#9825;');
    setTimeout(function() { openLogin(); }, 600);
    return;
  }
  var k = wish.indexOf(id);
  if (k > -1) { wish.splice(k, 1); showToast('Dihapus dari Favorit'); }
  else         { wish.push(id);      showToast('Disimpan ke Favorit &#9829;'); }
  saveWish();
  renderShop(); renderFeatured();
  if (document.getElementById('page-favorites') && document.getElementById('page-favorites').classList.contains('active')) renderFavorites();
}

/* ── Render Cart ── */
function renderCart() {
  var el = document.getElementById('cart-content');
  if (!cart.length) {
    el.innerHTML = '<div class="empty-cart"><h3>Keranjang Kosong</h3><p>Belum ada produk. Yuk mulai belanja!</p><button class="btn btn-dark" onclick="goPage(\'shop\')">Mulai Belanja &#8594;</button></div>';
    return;
  }
  var sub = 0;
  for (var i = 0; i < cart.length; i++) { var x = fp(cart[i].id); sub += x.p * cart[i].q; }
  var ongkir = sub >= 120000 ? 0 : 15000;
  var total  = sub + ongkir;

  var itemsHTML = '';
  for (var i = 0; i < cart.length; i++) {
    var it = cart[i]; var x = fp(it.id);
    var im = (x.i && imgMap[x.i])
      ? '<img src="' + imgMap[x.i] + '" alt="' + x.n + '" style="width:100%;height:100%;object-fit:cover;">'
      : ico(x.c);
    itemsHTML +=
      '<div class="cart-item">' +
        '<div class="ci-img">' + im + '</div>' +
        '<div class="ci-info">' +
          '<div class="ci-name">' + x.n + '</div>' +
          '<div class="ci-price">Rp ' + x.p.toLocaleString('id') + ' / pcs</div>' +
          '<div class="ci-qty">' +
            '<button onclick="updateQty(' + x.id + ',-1)">&#8722;</button>' +
            '<span>' + it.q + '</span>' +
            '<button onclick="updateQty(' + x.id + ',1)">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="ci-subtotal">Rp ' + (x.p * it.q).toLocaleString('id') + '</div>' +
        '<button class="ci-remove" onclick="removeItem(' + x.id + ')">&#10005;</button>' +
      '</div>';
  }

  var fsHTML = sub < 120000
    ? '<div class="free-ship-note">Tambah Rp ' + (120000 - sub).toLocaleString('id') + ' lagi untuk <strong>Gratis Ongkir!</strong></div>'
    : '<div class="free-ship-note" style="background:rgba(0,140,50,.08);border-color:#a8d8b0"><strong>&#10003; Gratis Ongkir</strong> sudah didapat!</div>';

  el.innerHTML =
    '<div>' +
      '<div class="cart-items">' + itemsHTML + '</div>' +
    '</div>' +
    '<div class="cart-summary">' +
      '<h3>Ringkasan</h3>' +
      fsHTML +
      '<div class="sum-row"><span>Subtotal</span><span>Rp ' + sub.toLocaleString('id') + '</span></div>' +
      '<div class="sum-row"><span>Ongkir</span><span>' + (ongkir === 0 ? 'Gratis' : 'Rp ' + ongkir.toLocaleString('id')) + '</span></div>' +
      '<div class="sum-row total"><span>Total</span><span>Rp ' + total.toLocaleString('id') + '</span></div>' +
      '<p class="box-note">&#10022; Sudah termasuk box / paper bag &#10022;</p>' +
      '<button class="btn btn-gold" style="margin-top:.8rem" onclick="goPage(\'checkout\')">Lanjut ke Checkout &#8594;</button>' +
      '<button class="btn btn-ghost btn-full" style="margin-top:.6rem" onclick="goPage(\'shop\')">Lanjut Belanja</button>' +
    '</div>';
}

function updateQty(id, d) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) { cart[i].q += d; if (cart[i].q < 1) cart.splice(i, 1); break; }
  }
  saveCart(); renderCart();
}
function removeItem(id) {
  for (var i = 0; i < cart.length; i++) if (cart[i].id === id) { cart.splice(i, 1); break; }
  saveCart(); renderCart();
  showToast('Produk dihapus dari keranjang');
}

/* ── Payment selection ── */
function selectPay(t) {
  selPay = t;
  var map = { tf: 'pay-tf', qr: 'pay-qr', co: 'pay-co' };
  var opts = document.querySelectorAll('.pay-opt');
  for (var i = 0; i < opts.length; i++) {
    opts[i].classList.remove('sel');
    opts[i].querySelector('input').checked = false;
  }
  document.getElementById(map[t]).classList.add('sel');
  document.getElementById(map[t]).querySelector('input').checked = true;
}

/* ── Render Checkout ── */
function renderOrderSummary() {
  var sub = 0;
  for (var i = 0; i < cart.length; i++) { var x = fp(cart[i].id); sub += x.p * cart[i].q; }
  var ongkir = sub >= 120000 ? 0 : 15000;
  var total  = sub + ongkir;
  var rows = '';
  for (var i = 0; i < cart.length; i++) {
    var it = cart[i]; var x = fp(it.id);
    rows += '<div class="oi"><span class="nm">' + x.n + '</span><span class="qy">x' + it.q + '</span><span class="pr">Rp ' + (x.p * it.q).toLocaleString('id') + '</span></div>';
  }
  var el = document.getElementById('order-summary');
  if (!el) return;
  el.innerHTML =
    '<div class="order-box">' +
      '<h3>Ringkasan Pesanan</h3>' +
      rows +
      '<div style="border-top:1px solid var(--beige-dark);margin:1rem 0;padding-top:1rem">' +
        '<div class="oi"><span class="nm">Subtotal</span><span class="pr">Rp ' + sub.toLocaleString('id') + '</span></div>' +
        '<div class="oi"><span class="nm">Ongkir</span><span class="pr">' + (ongkir === 0 ? 'Gratis' : 'Rp ' + ongkir.toLocaleString('id')) + '</span></div>' +
        '<div class="oi" style="font-weight:500;font-size:.95rem;margin-top:.5rem"><span class="nm" style="color:var(--brown-dark)">Total</span><span class="pr" style="color:var(--brown-dark)">Rp ' + total.toLocaleString('id') + '</span></div>' +
        '<p style="font-size:.7rem;color:var(--text-light);margin-top:.5rem;text-align:center">&#10022; Sudah termasuk box / paper bag &#10022;</p>' +
      '</div>' +
    '</div>';
}

function renderCheckout() {
  var loginWall = document.getElementById('checkout-login-wall');
  var formArea  = document.getElementById('checkout-form-area');
  if (!session) {
    if (loginWall) loginWall.style.display = 'block';
    if (formArea)  formArea.style.display  = 'none';
    renderOrderSummary();
    return;
  }
  if (loginWall) loginWall.style.display = 'none';
  if (formArea)  formArea.style.display  = 'block';

  renderOrderSummary();

  var u = getUserByEmail(session.email);
  if (!u) return;

  var savedCard  = document.getElementById('saved-address-card');
  var editForm   = document.getElementById('address-edit-form');
  var saveRow    = document.getElementById('save-addr-row');
  var hasAddress = u.address && u.address.trim() !== '';

  if (hasAddress) {
    // Show saved address card, hide full edit form
    savedCard.style.display = 'block';
    editForm.style.display  = 'none';
    document.getElementById('saved-disp-name').textContent  = u.name;
    document.getElementById('saved-disp-phone').textContent = u.phone || '-';
    var addrText = u.address;
    if (u.city) addrText += ', ' + u.city;
    document.getElementById('saved-disp-addr').textContent = addrText;
    // Pre-fill hidden values so doCheckout() can still read them
    setVal('co-name',    u.name);
    setVal('co-phone',   u.phone);
    setVal('co-address', u.address);
    setVal('co-city',    u.city);
  } else {
    // First time: show full form + save checkbox
    savedCard.style.display = 'none';
    editForm.style.display  = 'block';
    if (saveRow) saveRow.style.display = 'block';
    setVal('co-name',  u.name);
    setVal('co-phone', u.phone);
  }
}

/* ── Toggle address edit form ── */
function toggleAddressEdit() {
  var savedCard = document.getElementById('saved-address-card');
  var editForm  = document.getElementById('address-edit-form');
  var saveRow   = document.getElementById('save-addr-row');
  if (editForm.style.display === 'none' || editForm.style.display === '') {
    editForm.style.display  = 'block';
    savedCard.style.display = 'none';
    if (saveRow) saveRow.style.display = 'block';
    // Pre-fill from saved user data
    var u = getUserByEmail(session.email);
    if (u) {
      setVal('co-name',    u.name);
      setVal('co-phone',   u.phone);
      setVal('co-address', u.address);
      setVal('co-city',    u.city);
    }
  } else {
    editForm.style.display  = 'none';
    savedCard.style.display = 'block';
    if (saveRow) saveRow.style.display = 'none';
  }
}

function setVal(id, val) {
  var el = document.getElementById(id);
  if (el && val) el.value = val;
}

/* ── Process Checkout ── */
function doCheckout() {
  if (!cart.length) { showToast('Keranjang masih kosong!'); return; }

  // If saved-address card is visible, read from user profile; otherwise read form
  var savedCard = document.getElementById('saved-address-card');
  var usingCard = savedCard && savedCard.style.display === 'block';
  var nm, ph, ad, ct;
  if (usingCard && session) {
    var u = getUserByEmail(session.email);
    nm = u ? u.name    : '';
    ph = u ? u.phone   : '';
    ad = u ? u.address : '';
    ct = u ? u.city    : '';
  } else {
    nm = document.getElementById('co-name').value.trim();
    ph = document.getElementById('co-phone').value.trim();
    ad = document.getElementById('co-address').value.trim();
    ct = document.getElementById('co-city').value.trim();
  }
  var no  = document.getElementById('co-note').value.trim();
  if (!nm || !ph || !ad) { showToast('Lengkapi nama, WhatsApp, dan alamat!'); return; }

  var sub = 0;
  for (var i = 0; i < cart.length; i++) { var x = fp(cart[i].id); sub += x.p * cart[i].q; }
  var ongkir = sub >= 120000 ? 0 : 15000;
  var total  = sub + ongkir;
  var pl = { tf: 'Transfer Bank', qr: 'QRIS', co: 'Bayar di Tempat (COD)' };

  var msg = 'Halo Creme Aurelle!\n\nSaya ingin memesan:\n-----------------\n';
  for (var i = 0; i < cart.length; i++) {
    var it = cart[i]; var x = fp(it.id);
    msg += '- ' + x.n + ' x' + it.q + ' = Rp ' + (x.p * it.q).toLocaleString('id') + '\n';
  }
  msg += '-----------------\n';
  msg += 'Subtotal : Rp ' + sub.toLocaleString('id') + '\n';
  msg += 'Ongkir   : ' + (ongkir === 0 ? 'Gratis' : 'Rp ' + ongkir.toLocaleString('id')) + '\n';
  msg += '*Total   : Rp ' + total.toLocaleString('id') + '*\n';
  msg += '*(sudah termasuk box/paper bag)*\n\n';
  msg += 'Data Pemesan:\n';
  msg += 'Nama    : ' + nm + '\n';
  msg += 'WA      : ' + ph + '\n';
  msg += 'Alamat  : ' + ad + (ct ? ', ' + ct : '') + '\n';
  msg += 'Bayar   : ' + pl[selPay] + '\n';
  if (no) msg += 'Catatan : ' + no + '\n';
  msg += '\nTerima kasih!';

  // Save address back to user profile if logged in
  if (session) {
    var saveCbk = document.getElementById('save-addr-chk');
    // Always save if using form (first time) and checkbox checked, OR if using card (already saved)
    var shouldSave = true;
    if (!usingCard && saveCbk) shouldSave = saveCbk.checked;
    if (shouldSave) updateUserAddress(session.email, ad, ct, ph);

    // Save order to history
    var orderItems = [];
    for (var i = 0; i < cart.length; i++) {
      var it = cart[i]; var x = fp(it.id);
      orderItems.push({ id: x.id, name: x.n, price: x.p, qty: it.q });
    }
    var sub2 = 0;
    for (var i = 0; i < cart.length; i++) { var x2 = fp(cart[i].id); sub2 += x2.p * cart[i].q; }
    var ongkir2 = sub2 >= 120000 ? 0 : 15000;
    var newOrder = {
      id:      'CA' + Date.now(),
      date:    new Date().toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit' }),
      email:   session.email,
      items:   orderItems,
      subtotal:sub2,
      ongkir:  ongkir2,
      total:   sub2 + ongkir2,
      pay:     selPay,
      address: ad + (ct ? ', ' + ct : ''),
      name:    nm,
      phone:   ph,
      note:    no,
      status:  'Diproses'
    };
    orders.unshift(newOrder);
    saveOrders();
  }

  cart = []; saveCart();
  window.open('https://wa.me/6283890200882?text=' + encodeURIComponent(msg), '_blank');
  goPage('home');
  showToast('Pesanan berhasil dikirim ke WhatsApp! &#128522;');
}

/* ── Auth Helpers ── */
function getUserByEmail(email) {
  for (var i = 0; i < users.length; i++) if (users[i].email === email) return users[i];
  return null;
}
function updateUserAddress(email, address, city, phone) {
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      users[i].address = address;
      users[i].city    = city;
      users[i].phone   = phone;
      saveUsers(); break;
    }
  }
}

/* ── Auth UI helpers ── */
function openLogin()    { document.getElementById('modal-login').classList.add('open');    clearAuthErr(); }
function openRegister() { document.getElementById('modal-register').classList.add('open'); clearAuthErr(); }
function closeModals() {
  document.querySelectorAll('.modal-overlay').forEach(function (m) { m.classList.remove('open'); });
}
function clearAuthErr() {
  document.querySelectorAll('.modal-error').forEach(function (e) { e.classList.remove('show'); e.textContent = ''; });
}
function showAuthErr(id, msg) {
  var el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.add('show'); }
}
function switchToRegister() { closeModals(); openRegister(); }
function switchToLogin()    { closeModals(); openLogin(); }

/* ── Register ── */
function doRegister() {
  var name  = document.getElementById('reg-name').value.trim();
  var email = document.getElementById('reg-email').value.trim().toLowerCase();
  var phone = document.getElementById('reg-phone').value.trim();
  var pass  = document.getElementById('reg-pass').value;
  var pass2 = document.getElementById('reg-pass2').value;

  if (!name || !email || !phone || !pass) { showAuthErr('reg-err', 'Semua field harus diisi.'); return; }
  if (pass.length < 6)                    { showAuthErr('reg-err', 'Password minimal 6 karakter.'); return; }
  if (pass !== pass2)                     { showAuthErr('reg-err', 'Password tidak cocok.'); return; }
  if (getUserByEmail(email))              { showAuthErr('reg-err', 'Email sudah terdaftar.'); return; }

  var newUser = { name: name, email: email, phone: phone, pass: pass, address: '', city: '' };
  users.push(newUser);
  saveUsers();
  session = { email: email, name: name };
  saveSess();
  closeModals();
  updateNavUser();
  showToast('Akun berhasil dibuat! Selamat datang, ' + name + ' &#127881;');
  if (document.getElementById('page-checkout').classList.contains('active')) { renderCheckout(); }
}

/* ── Login ── */
function doLogin() {
  var email = document.getElementById('login-email').value.trim().toLowerCase();
  var pass  = document.getElementById('login-pass').value;
  var u = getUserByEmail(email);
  if (!u || u.pass !== pass) { showAuthErr('login-err', 'Email atau password salah.'); return; }
  session = { email: email, name: u.name };
  saveSess();
  closeModals();
  updateNavUser();
  showToast('Selamat datang kembali, ' + u.name + '! &#128522;');
  // If user was on checkout page, reload it
  if (document.getElementById('page-checkout').classList.contains('active')) { renderCheckout(); }
}

/* ── Logout ── */
function openLogoutModal() {
  var msg = document.getElementById('logout-msg');
  if (msg && session) msg.textContent = 'Yakin mau keluar dari akun ' + session.name + '?';
  document.getElementById('modal-logout').classList.add('open');
}
function confirmLogout() {
  closeModals();
  doLogout();
}
function doLogout() {
  var name = session ? session.name.split(' ')[0] : '';
  session = null;
  saveSess();
  updateNavUser();
  showToast('Sampai jumpa, ' + name + '! &#128075;');
}

/* ── Update nav user button ── */
function updateNavUser() {
  var btn = document.getElementById('user-btn');
  if (!btn) return;
  var histLi  = document.getElementById('nav-history-li');
  var mobHist = document.getElementById('mob-history-link');
  if (session) {
    btn.innerHTML = '&#128100; ' + session.name.split(' ')[0];
    btn.onclick = function () {
      openLogoutModal();
    };
    if (histLi)  histLi.style.display  = 'block';
    if (mobHist) mobHist.style.display = 'block';
    var favLi  = document.getElementById('nav-favorites-li');
    var mobFav = document.getElementById('mob-favorites-link');
    if (favLi)  favLi.style.display  = 'block';
    if (mobFav) mobFav.style.display = 'block';
  } else {
    btn.innerHTML = '&#128100; Masuk';
    btn.onclick = openLogin;
    if (histLi)  histLi.style.display  = 'none';
    if (mobHist) mobHist.style.display = 'none';
    var favLi2  = document.getElementById('nav-favorites-li');
    var mobFav2 = document.getElementById('mob-favorites-link');
    if (favLi2)  favLi2.style.display  = 'none';
    if (mobFav2) mobFav2.style.display = 'none';
  }
}

/* ── Toast ── */
function showToast(msg) {
  var t = document.getElementById('toast');
  t.innerHTML = msg;
  t.classList.add('show');
  setTimeout(function () { t.classList.remove('show'); }, 3000);
}

/* ── Auto-reload orders in history (sync with admin changes) ── */
setInterval(function() {
  orders = JSON.parse(localStorage.getItem('ca_orders') || '[]');
  var histPage = document.getElementById('page-history');
  if (histPage && histPage.classList.contains('active')) renderHistory();
}, 5000);

/* ── Init ── */
updateCartBadge();
updateNavUser();
renderFeatured();

/* ── Render Favorites ── */
function renderFavorites() {
  var el = document.getElementById('favorites-content');
  if (!el) return;

  if (!session) {
    el.innerHTML =
      '<div class="history-empty">' +
        '<div class="empty-icon">&#128274;</div>' +
        '<h3>Masuk Dulu</h3>' +
        '<p>Kamu perlu masuk ke akun untuk melihat favorit.</p>' +
        '<button class="btn btn-dark" onclick="openLogin()">Masuk ke Akun</button>' +
      '</div>';
    return;
  }

  if (!wish.length) {
    el.innerHTML =
      '<div class="history-empty">' +
        '<div class="empty-icon">&#9825;</div>' +
        '<h3>Belum Ada Favorit</h3>' +
        '<p>Tap ikon &#9829; pada produk untuk menyimpannya di sini.</p>' +
        '<button class="btn btn-dark" onclick="goPage(\'shop\')">Lihat Produk &#8594;</button>' +
      '</div>';
    return;
  }

  var favProds = PRODUCTS.filter(function(x){ return wish.indexOf(x.id) > -1; });
  el.innerHTML = '<div class="product-grid">' + favProds.map(cardHTML).join('') + '</div>';
}

/* ── Status Badge Helper ── */
function statusBadgeHTML(status) {
  var map = {
    'Diproses':   { ico: '⏳', color: '#B8860B', bg: '#FFF8E7' },
    'Dikirim':    { ico: '🚚', color: '#1A6FA8', bg: '#E8F4FD' },
    'Diterima':   { ico: '📦', color: '#1A7A3C', bg: '#E8F7EE' },
    'Selesai':    { ico: '✅', color: '#6A3FAB', bg: '#F0EBF8' },
    'Dibatalkan': { ico: '❌', color: '#C0392B', bg: '#FEF0F0' }
  };
  var s = map[status] || { ico: '•', color: '#9E8B7B', bg: '#F0EAE0' };
  return '<span style="display:inline-flex;align-items:center;gap:.35rem;padding:4px 12px;border-radius:20px;font-size:.74rem;font-weight:500;background:' + s.bg + ';color:' + s.color + '">' + s.ico + ' ' + status + '</span>';
}

/* ── Render History ── */
function renderHistory() {
  var el = document.getElementById('history-content');
  if (!el) return;

  if (!session) {
    el.innerHTML =
      '<div class="history-empty">' +
        '<div class="empty-icon">&#128274;</div>' +
        '<h3>Masuk Dulu</h3>' +
        '<p>Kamu perlu masuk ke akun untuk melihat riwayat pesanan.</p>' +
        '<button class="btn btn-dark" onclick="openLogin()">Masuk ke Akun</button>' +
      '</div>';
    return;
  }

  // Filter orders for current user
  var myOrders = orders.filter(function (o) { return o.email === session.email; });

  if (!myOrders.length) {
    el.innerHTML =
      '<div class="history-empty">' +
        '<div class="empty-icon">&#128722;</div>' +
        '<h3>Belum Ada Pesanan</h3>' +
        '<p>Kamu belum pernah melakukan pemesanan.<br>Yuk mulai belanja sekarang!</p>' +
        '<button class="btn btn-dark" onclick="goPage(\'shop\')">Mulai Belanja &#8594;</button>' +
      '</div>';
    return;
  }

  var payLabel = { tf: 'Transfer Bank', qr: 'QRIS', co: 'COD' };
  var html = '';
  for (var i = 0; i < myOrders.length; i++) {
    var o = myOrders[i];
    var itemRows = '';
    for (var j = 0; j < o.items.length; j++) {
      var it = o.items[j];
      itemRows +=
        '<div class="history-item-row">' +
          '<span class="history-item-name">' + it.name + '</span>' +
          '<span class="history-item-qty">x' + it.qty + '</span>' +
          '<span class="history-item-price">Rp ' + (it.price * it.qty).toLocaleString('id') + '</span>' +
        '</div>';
    }
    html +=
      '<div class="history-card">' +
        '<div class="history-card-header">' +
          '<div>' +
            '<div class="history-order-id">Pesanan #' + o.id + '</div>' +
            '<div class="history-order-date">&#128344; ' + o.date + '</div>' +
          '</div>' +
          statusBadgeHTML(o.status) +
        '</div>' +
        '<div class="history-card-body">' + itemRows + '</div>' +
        '<div class="history-card-footer">' +
          '<div>' +
            '<div class="history-total">Total: <span>Rp ' + o.total.toLocaleString('id') + '</span></div>' +
            '<div style="font-size:.74rem;color:var(--text-light);margin-top:.2rem">Pembayaran: ' + (payLabel[o.pay] || o.pay) + '</div>' +
          '</div>' +
          '<div style="text-align:right">' +
            '<div class="history-addr">&#128205; ' + o.address + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
  el.innerHTML = html;
}
