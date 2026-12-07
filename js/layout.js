function renderSharedLayout(theme = "boutique") {
  const headerContainer = document.getElementById("shared-header");
  const footerContainer = document.getElementById("shared-footer");
  const user = DataService.getCurrentUser();

  const isEditorial = theme === "editorial";
  const isPortal = theme === "portal";
  const isAdmin = theme === "admin";

  const accentText = isEditorial ? "text-emerald-800" : isPortal ? "text-blue-700" : isAdmin ? "text-teal-700" : "text-[#B4532A]";
  const primaryBtn = isEditorial ? "btn-forest" : isPortal ? "btn-indigo" : isAdmin ? "btn-pro-primary" : "btn-terracotta";

  if (headerContainer) {
    headerContainer.innerHTML = `
      <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
        <div class="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
          <a href="index.html" class="flex items-center gap-2.5">
            <span class="w-9 h-9 rounded-lg ${isEditorial ? 'bg-emerald-900' : isPortal ? 'bg-blue-700' : isAdmin ? 'bg-teal-700' : 'bg-[#B4532A]'} text-white flex items-center justify-center font-bold text-lg">N</span>
            <div>
              <span class="font-bold text-lg tracking-tight text-stone-900 block leading-none">Noor Textile House</span>
              <span class="text-[10px] uppercase tracking-widest text-stone-500">${isAdmin ? "Operations Console" : isPortal ? "Member & Account Hub" : isEditorial ? "Lookbook Edition" : "Abaya • Shirt • Fabric"}</span>
            </div>
          </a>

          <nav class="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700">
            <div class="relative group py-2">
              <button class="hover:${accentText} flex items-center gap-1">Home Layouts <i class="fa-solid fa-chevron-down text-[10px]"></i></button>
              <div class="absolute left-0 top-full w-48 bg-white border border-stone-200 rounded-xl shadow-lg py-2 hidden group-hover:block">
                <a href="index.html" class="block px-4 py-2 hover:bg-stone-50">01. Boutique Store</a>
                <a href="home-two.html" class="block px-4 py-2 hover:bg-stone-50">02. Sage Lookbook</a>
                <a href="home-three.html" class="block px-4 py-2 hover:bg-stone-50">03. Quick Catalog</a>
              </div>
            </div>
            <div class="relative group py-2">
              <button class="hover:${accentText} flex items-center gap-1">Shop <i class="fa-solid fa-chevron-down text-[10px]"></i></button>
              <div class="absolute left-0 top-full w-48 bg-white border border-stone-200 rounded-xl shadow-lg py-2 hidden group-hover:block">
                <a href="shop-grid.html" class="block px-4 py-2 hover:bg-stone-50">Shop Grid View</a>
                <a href="shop-list.html" class="block px-4 py-2 hover:bg-stone-50">Shop List View</a>
                <a href="product-details.html?id=prod-1" class="block px-4 py-2 hover:bg-stone-50">Product Details</a>
              </div>
            </div>
            <a href="about.html" class="hover:${accentText}">About</a>
            <a href="blog.html" class="hover:${accentText}">Blog</a>
            <a href="contact.html" class="hover:${accentText}">Contact</a>
          </nav>

          <div class="flex items-center gap-3">
            <a href="wishlist.html" class="relative p-2 text-stone-600 hover:text-stone-950" title="Wishlist">
              <i class="fa-regular fa-heart"></i>
              <span id="wishlist-badge" class="absolute -top-0.5 -right-0.5 ${primaryBtn} text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </a>
            <a href="cart.html" class="relative p-2 text-stone-600 hover:text-stone-950" title="Cart">
              <i class="fa-solid fa-bag-shopping"></i>
              <span id="cart-badge" class="absolute -top-0.5 -right-0.5 ${primaryBtn} text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </a>

            ${user ? `
              <a href="my-account.html" class="hidden sm:inline-flex items-center gap-1.5 border border-stone-300 bg-stone-50 px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-800">
                <i class="fa-solid fa-user text-emerald-700"></i> ${user.name}
              </a>
            ` : `
              <a href="user-login.html" class="hidden sm:inline-flex items-center gap-1.5 border border-stone-300 hover:border-stone-500 px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-800">
                <i class="fa-regular fa-user"></i> User Login
              </a>
            `}

            <a href="admin-login.html" class="${primaryBtn} px-3 py-1.5 text-xs">
              <i class="fa-solid fa-sliders mr-1"></i> Admin
            </a>

            <button onclick="document.getElementById('mobile-nav-drawer').classList.toggle('hidden')" class="lg:hidden text-stone-800 text-xl px-1">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>

        <div id="mobile-nav-drawer" class="hidden lg:hidden bg-white border-t border-stone-200 px-4 py-3 space-y-1.5 text-sm">
          <a href="index.html" class="block py-1.5 font-medium">01. Home One (Boutique)</a>
          <a href="home-two.html" class="block py-1.5 text-stone-600">02. Home Two (Lookbook)</a>
          <a href="home-three.html" class="block py-1.5 text-stone-600">03. Home Three (Catalog)</a>
          <a href="shop-grid.html" class="block py-1.5 text-stone-600">Shop Grid</a>
          <a href="shop-list.html" class="block py-1.5 text-stone-600">Shop List</a>
          <a href="user-login.html" class="block py-1.5 text-blue-700 font-medium">User Login</a>
          <a href="my-account.html" class="block py-1.5 text-stone-600">My Account</a>
          <a href="admin-login.html" class="block py-1.5 text-teal-700 font-semibold">Admin Dashboard Login</a>
        </div>
      </header>
    `;
  }

  if (footerContainer) {
    footerContainer.innerHTML = `
      <footer class="bg-white border-t border-stone-200 mt-16 pt-12 pb-8 text-sm text-stone-600">
        <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-stone-100">
          <div>
            <h3 class="font-bold text-lg text-stone-900 mb-2">Noor Textile House</h3>
            <p class="text-xs leading-relaxed text-stone-500 mb-4">Curated Dubai Abayas, tailored shirts, and pure unstitched fabrics delivered nationwide with Cash on Delivery.</p>
            <div class="flex gap-2 text-xs">
              <a href="user-login.html" class="px-3 py-1.5 rounded-lg border border-stone-300 text-stone-800 hover:bg-stone-50">User Login</a>
              <a href="admin-login.html" class="px-3 py-1.5 rounded-lg border border-teal-200 bg-teal-50 text-teal-800 font-medium">Admin Panel</a>
            </div>
          </div>
          <div>
            <h4 class="font-semibold text-stone-900 mb-3">Storefront</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="shop-grid.html" class="hover:underline">Shop Grid View</a></li>
              <li><a href="shop-list.html" class="hover:underline">Shop List View</a></li>
              <li><a href="about.html" class="hover:underline">About Us</a></li>
              <li><a href="blog.html" class="hover:underline">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-stone-900 mb-3">Account & Support</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="user-login.html" class="hover:underline">Customer Sign In</a></li>
              <li><a href="my-account.html" class="hover:underline">My Account</a></li>
              <li><a href="cart.html" class="hover:underline">Cart</a></li>
              <li><a href="checkout.html" class="hover:underline">Checkout</a></li>
              <li><a href="contact.html" class="hover:underline">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-stone-900 mb-3">Newsletter</h4>
            <p class="text-xs text-stone-500 mb-3">Get notified on fresh fabric arrivals and seasonal offers.</p>
            <form onsubmit="event.preventDefault(); alert('Subscribed!'); this.reset();" class="flex gap-2">
              <input type="email" required placeholder="you@email.com" class="w-full border border-stone-300 rounded-lg px-3 py-2 text-xs focus:outline-none">
              <button type="submit" class="${primaryBtn} px-4 py-2 text-xs">Join</button>
            </form>
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-400">
          <p>© 2026 Noor Textile House. All rights reserved.</p>
          <p><a href="coming-soon.html" class="hover:underline">Coming Soon</a> • <a href="404.html" class="hover:underline">404 Page</a></p>
        </div>
      </footer>
    `;
  }

  injectModals(theme);
  updateBadges();
}

function injectModals(theme) {
  if (document.getElementById("easy-order-modal")) return;
  const btnCls = theme === "editorial" ? "btn-forest" : theme === "portal" ? "btn-indigo" : "btn-terracotta";

  const html = `
    <div id="easy-order-modal" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div class="bg-white border border-stone-200 rounded-2xl max-w-lg w-full p-6 relative shadow-2xl max-h-[92vh] overflow-y-auto text-stone-900">
        <button onclick="closeEasyOrder()" class="absolute top-4 right-4 text-stone-400 hover:text-stone-800 text-xl">
          <i class="fa-solid fa-xmark"></i>
        </button>

        <span class="text-xs font-semibold uppercase tracking-wider text-stone-500">Fast Cash On Delivery</span>
        <h3 class="text-2xl font-bold mt-0.5 mb-4">Easy Order Card</h3>

        <div class="flex gap-4 bg-stone-50 p-3 rounded-xl border border-stone-200 mb-4">
          <img id="eo-img" src="" alt="" class="w-20 h-24 object-cover rounded-lg">
          <div class="flex-1">
            <h4 id="eo-title" class="font-semibold text-sm text-stone-900"></h4>
            <p id="eo-unit-price" class="font-bold text-sm text-stone-800 mt-0.5"></p>
            <div class="grid grid-cols-2 gap-2 mt-2">
              <div>
                <label class="text-[11px] text-stone-500 block">Size / Length</label>
                <select id="eo-size" class="w-full bg-white border border-stone-300 rounded px-2 py-1 text-xs"></select>
              </div>
              <div>
                <label class="text-[11px] text-stone-500 block">Color</label>
                <select id="eo-color" class="w-full bg-white border border-stone-300 rounded px-2 py-1 text-xs"></select>
              </div>
            </div>
          </div>
        </div>

        <form id="easy-order-form" onsubmit="submitEasyOrder(event)" class="space-y-3 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="text-stone-600 font-medium block mb-1">Your Name *</label>
              <input type="text" id="eo-name" required placeholder="Full Name" class="w-full border border-stone-300 rounded-lg px-3 py-2.5 focus:outline-none">
            </div>
            <div>
              <label class="text-stone-600 font-medium block mb-1">Mobile Number *</label>
              <input type="tel" id="eo-phone" required placeholder="017XXXXXXXX" class="w-full border border-stone-300 rounded-lg px-3 py-2.5 focus:outline-none">
            </div>
          </div>
          <div>
            <label class="text-stone-600 font-medium block mb-1">Delivery Address *</label>
            <input type="text" id="eo-address" required placeholder="House, Road, Area, District" class="w-full border border-stone-300 rounded-lg px-3 py-2.5 focus:outline-none">
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-stone-600 font-medium block mb-1">Quantity</label>
              <input type="number" id="eo-qty" value="1" min="1" max="50" onchange="recalcEasyOrder()" class="w-full border border-stone-300 rounded-lg px-3 py-2.5">
            </div>
            <div>
              <label class="text-stone-600 font-medium block mb-1">Delivery Charge</label>
              <select id="eo-delivery" onchange="recalcEasyOrder()" class="w-full border border-stone-300 rounded-lg px-3 py-2.5">
                <option value="70">Inside Dhaka (৳70)</option>
                <option value="130">Outside Dhaka (৳130)</option>
              </select>
            </div>
          </div>
          <div class="bg-stone-50 p-3 rounded-xl border border-stone-200 space-y-1">
            <div class="flex justify-between text-stone-600"><span>Items Total:</span><span id="eo-subtotal">৳0</span></div>
            <div class="flex justify-between text-stone-600"><span>Delivery Charge:</span><span id="eo-shipping">৳70</span></div>
            <div class="flex justify-between text-sm font-bold text-stone-950 pt-1 border-t border-stone-200">
              <span>Grand Total:</span><span id="eo-total">৳0</span>
            </div>
          </div>
          <button type="submit" class="w-full ${btnCls} py-3 text-xs">Confirm Order Now</button>
        </form>
      </div>
    </div>

    <div id="newsletter-popup" class="fixed inset-0 z-50 hidden bg-slate-900/60 flex items-center justify-center p-4">
      <div class="bg-white border border-stone-200 rounded-2xl max-w-md w-full overflow-hidden relative shadow-2xl text-stone-900">
        <button onclick="document.getElementById('newsletter-popup').classList.add('hidden')" class="absolute top-3 right-3 bg-white/90 text-stone-800 w-8 h-8 rounded-full flex items-center justify-center shadow">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <img src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80" alt="Abaya" class="w-full h-40 object-cover">
        <div class="p-6 text-center">
          <span class="text-xs font-semibold uppercase tracking-wider text-stone-500">Welcome Offer</span>
          <h3 class="text-2xl font-bold mt-1">Get 15% Off First Order</h3>
          <p class="text-xs text-stone-500 mt-1.5 mb-4">Use code <strong>NOOR15</strong> on your next Abaya, Shirt, or Fabric purchase.</p>
          <form onsubmit="event.preventDefault(); alert('Offer code NOOR15 applied!'); document.getElementById('newsletter-popup').classList.add('hidden');" class="space-y-2.5">
            <input type="email" required placeholder="Enter email..." class="w-full border border-stone-300 rounded-lg px-3.5 py-2.5 text-xs">
            <button type="submit" class="w-full ${btnCls} py-2.5 text-xs">Claim Discount</button>
          </form>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", html);

  if (!sessionStorage.getItem("noor_popup_v3")) {
    setTimeout(() => {
      document.getElementById("newsletter-popup")?.classList.remove("hidden");
      sessionStorage.setItem("noor_popup_v3", "true");
    }, 4500);
  }
}

let currentEasyOrderProduct = null;

function openEasyOrder(productId) {
  const product = DataService.getProductById(productId);
  currentEasyOrderProduct = product;
  const user = DataService.getCurrentUser();

  document.getElementById("eo-img").src = product.images[0];
  document.getElementById("eo-title").textContent = product.name;
  document.getElementById("eo-unit-price").textContent = `৳${product.price.toLocaleString()}`;
  document.getElementById("eo-qty").value = 1;
  if (user) document.getElementById("eo-name").value = user.name;

  document.getElementById("eo-size").innerHTML = product.sizes.map(s => `<option value="${s}">${s}</option>`).join("");
  document.getElementById("eo-color").innerHTML = product.colors.map(c => `<option value="${c.name}">${c.name}</option>`).join("");

  recalcEasyOrder();
  document.getElementById("easy-order-modal").classList.remove("hidden");
}

function closeEasyOrder() {
  document.getElementById("easy-order-modal")?.classList.add("hidden");
}

function recalcEasyOrder() {
  if (!currentEasyOrderProduct) return;
  const qty = parseInt(document.getElementById("eo-qty").value) || 1;
  const delivery = parseInt(document.getElementById("eo-delivery").value) || 70;
  const subtotal = currentEasyOrderProduct.price * qty;
  document.getElementById("eo-subtotal").textContent = `৳${subtotal.toLocaleString()}`;
  document.getElementById("eo-shipping").textContent = `৳${delivery}`;
  document.getElementById("eo-total").textContent = `৳${(subtotal + delivery).toLocaleString()}`;
}

async function submitEasyOrder(e) {
  e.preventDefault();
  if (!currentEasyOrderProduct) return;
  const qty = parseInt(document.getElementById("eo-qty").value) || 1;
  const delivery = parseInt(document.getElementById("eo-delivery").value) || 70;
  const subtotal = currentEasyOrderProduct.price * qty;

  const order = await DataService.createOrder({
    source: "Easy Order Card",
    customerName: document.getElementById("eo-name").value,
    phone: document.getElementById("eo-phone").value,
    address: document.getElementById("eo-address").value,
    deliveryCharge: delivery,
    totalAmount: subtotal + delivery,
    items: [{
      productId: currentEasyOrderProduct.id,
      name: currentEasyOrderProduct.name,
      size: document.getElementById("eo-size").value,
      color: document.getElementById("eo-color").value,
      qty,
      price: currentEasyOrderProduct.price
    }]
  });

  closeEasyOrder();
  document.getElementById("easy-order-form").reset();
  alert(`Order Placed! Order ID: ${order.orderId}`);
}

function createBoutiqueCardHTML(product) {
  const wishlisted = DataService.getWishlist().includes(product.id);
  return `
    <div class="boutique-card overflow-hidden flex flex-col justify-between">
      <div>
        <div class="relative aspect-[4/5] bg-stone-100 overflow-hidden">
          <a href="product-details.html?id=${product.id}">
            <img src="${product.images[0]}" alt="${product.name}" class="w-full h-full object-cover">
          </a>
          ${product.badge ? `<span class="absolute top-3 left-3 bg-white/95 text-stone-900 border border-stone-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">${product.badge}</span>` : ""}
          <button onclick="DataService.toggleWishlist('${product.id}'); if(typeof renderPageProducts==='function') renderPageProducts();" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 border border-stone-200 flex items-center justify-center text-stone-700 hover:text-[#B4532A]">
            <i class="${wishlisted ? "fa-solid text-[#B4532A]" : "fa-regular"} fa-heart text-xs"></i>
          </button>
        </div>

        <div class="p-4">
          <div class="flex justify-between items-center text-[11px] text-stone-500">
            <span>${product.category}</span>
            <span>In Stock: ${product.stock}</span>
          </div>
          <a href="product-details.html?id=${product.id}">
            <h3 class="font-boutique text-xl font-bold text-stone-900 mt-0.5 hover:text-[#B4532A] line-clamp-1">${product.name}</h3>
          </a>
          <div class="flex items-baseline gap-2 mt-1.5">
            <span class="text-base font-bold text-stone-900">৳${product.price.toLocaleString()}</span>
            ${product.oldPrice ? `<span class="text-xs text-stone-400 line-through">৳${product.oldPrice.toLocaleString()}</span>` : ""}
          </div>
          <p class="text-[11px] text-stone-500 mt-1">Sizes: ${product.sizes.join(", ")}</p>
        </div>
      </div>

      <div class="px-4 pb-4 grid grid-cols-2 gap-2">
        <button onclick="openEasyOrder('${product.id}')" class="btn-terracotta py-2 text-xs flex items-center justify-center gap-1">
          <i class="fa-solid fa-bolt"></i> Easy Order
        </button>
        <button onclick="DataService.addToCart('${product.id}'); alert('Added to Cart!');" class="btn-emerald-soft py-2 text-xs">
          + Add Cart
        </button>
      </div>
    </div>
  `;
}

function updateBadges() {
  const cartCount = DataService.getCart().reduce((s, i) => s + i.qty, 0);
  const wishCount = DataService.getWishlist().length;
  const cBadge = document.getElementById("cart-badge");
  const wBadge = document.getElementById("wishlist-badge");
  if (cBadge) cBadge.textContent = cartCount;
  if (wBadge) wBadge.textContent = wishCount;
}

window.addEventListener("storeUpdated", updateBadges);
