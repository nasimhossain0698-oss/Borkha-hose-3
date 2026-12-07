const SUPABASE_CONFIG = {
  enabled: false,
  url: "YOUR_SUPABASE_PROJECT_URL",
  anonKey: "YOUR_SUPABASE_ANON_KEY"
};

const INITIAL_PRODUCTS = [
  {
    id: "prod-1",
    name: "Royal Dubai Zardozi Abaya",
    category: "Abaya/Borka",
    price: 3450,
    oldPrice: 4200,
    badge: "Dubai Import",
    stock: 24,
    sizes: ["52", "54", "56"],
    colors: [
      { name: "Jet Black", hex: "#111111" },
      { name: "Emerald", hex: "#064E3B" },
      { name: "Maroon", hex: "#581C1C" }
    ],
    images: [
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Imported Dubai Cherry Georgette Abaya featuring hand-embroidered gold Zardozi work on front panels and cuffs. Includes matching hijab.",
    fabricCare: "100% Dubai Cherry Georgette. Dry clean or cold gentle hand wash."
  },
  {
    id: "prod-2",
    name: "Nida Silk Gold-Piped Kaftan Borka",
    category: "Abaya/Borka",
    price: 2890,
    oldPrice: 3300,
    badge: "Bestseller",
    stock: 18,
    sizes: ["50", "52", "54", "56"],
    colors: [
      { name: "Obsidian Black", hex: "#0F0F0F" },
      { name: "Champagne", hex: "#C5A059" }
    ],
    images: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Korean Nida silk kaftan-cut borka engineered with gold metallic piping and internal waist tie.",
    fabricCare: "Korean Nida Silk. Low-heat steam press."
  },
  {
    id: "prod-3",
    name: "Egyptian Cotton Executive Formal Shirt",
    category: "Shirts",
    price: 1650,
    oldPrice: 2100,
    badge: "Tailored",
    stock: 40,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Pure White", hex: "#F8FAFC" },
      { name: "Charcoal", hex: "#1E293B" },
      { name: "Midnight Navy", hex: "#172554" }
    ],
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85"
    ],
    description: "120-GSM long-staple Egyptian cotton dress shirt with structured spread collar and mother-of-pearl buttons.",
    fabricCare: "100% Egyptian Cotton. Cold machine wash, warm iron."
  },
  {
    id: "prod-4",
    name: "Artisan Linen Mandarin Collar Shirt",
    category: "Shirts",
    price: 1490,
    oldPrice: 1850,
    badge: "New Drop",
    stock: 32,
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Sandstone", hex: "#D6C7B2" },
      { name: "Olive Drab", hex: "#3F4E3C" },
      { name: "Onyx", hex: "#141414" }
    ],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Breathable woven linen band-collar shirt cut for sharp smart-casual wear.",
    fabricCare: "Pure Linen Weave. Gentle wash and shade dry."
  },
  {
    id: "prod-5",
    name: "Mulberry Silk Unstitched Yardage",
    category: "Fabrics",
    price: 950,
    oldPrice: 1200,
    badge: "58-Inch Panah",
    stock: 65,
    sizes: ["1 Meter", "2.5 Meters", "3.5 Meters"],
    colors: [
      { name: "Antique Gold", hex: "#B8860B" },
      { name: "Crimson", hex: "#7F1D1D" },
      { name: "Jet Black", hex: "#09090B" }
    ],
    images: [
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Heavyweight Mulberry silk textile for custom couture abayas, evening gowns, and festive panjabis.",
    fabricCare: "Pure Silk Textile. Dry clean only."
  },
  {
    id: "prod-6",
    name: "Authentic Dubai Zoom & Cherry Roll",
    category: "Fabrics",
    price: 680,
    oldPrice: 850,
    badge: "Couture Grade",
    stock: 110,
    sizes: ["3 Yards", "4 Yards (Full Borka)", "10 Yards"],
    colors: [
      { name: "Deep Black", hex: "#0B0B0B" },
      { name: "Dusty Rose", hex: "#9D5C63" },
      { name: "Espresso", hex: "#3E2723" }
    ],
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Zero-transparency, fluid-drape Dubai Zoom fabric crafted specifically for bespoke borka tailoring.",
    fabricCare: "Crepe Georgette Weave. Easy machine wash."
  }
];

const BLOG_POSTS = [
  {
    id: "blog-1",
    title: "Distinguishing Authentic Dubai Cherry From Standard Georgette",
    category: "Textile Science",
    date: "Dec 04, 2026",
    author: "Master Weaver",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=85",
    excerpt: "Thread density, matte-luster balance, and drape tests every buyer should know before ordering abaya fabric.",
    content: "True Dubai Cherry georgette combines high-twist yarn density with a cool, non-cling drape. Unlike lighter synthetics, it holds embroidery cleanly without puckering and maintains deep obsidian color fastness across washes."
  },
  {
    id: "blog-2",
    title: "Architectural Tailoring: Why Band-Collar Linen Dominates 2026",
    category: "Menswear",
    date: "Nov 28, 2026",
    author: "Atelier Cutter",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
    excerpt: "How structured shoulder seams and breathable linen blends bridge boardroom polish and evening comfort.",
    content: "A well-cut mandarin collar eliminates tie bulk while framing the neckline cleanly. Paired with 120-GSM Egyptian cotton or washed linen, it transitions seamlessly across seasons."
  },
  {
    id: "blog-3",
    title: "Preserving Zardozi Metallic Threadwork & Silk Yardage",
    category: "Garment Care",
    date: "Nov 19, 2026",
    author: "Conservation Desk",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=85",
    excerpt: "Proper storage, folding over acid-free tissue, and steam rules to protect metallic embroidery for decades.",
    content: "Always store Zardozi-embroidered abayas inside breathable cotton garment bags away from direct humidity, and press from the reverse side using low steam."
  }
];

const DataService = {
  getProducts() {
    const saved = localStorage.getItem("noor_products_v3");
    if (!saved) {
      localStorage.setItem("noor_products_v3", JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    return JSON.parse(saved);
  },

  getProductById(id) {
    return this.getProducts().find(p => p.id === id) || this.getProducts()[0];
  },

  addProduct(productData) {
    const products = this.getProducts();
    const newProd = {
      id: "prod-" + Date.now(),
      badge: productData.badge || "New Post",
      stock: parseInt(productData.stock) || 20,
      price: parseInt(productData.price) || 1500,
      oldPrice: productData.oldPrice ? parseInt(productData.oldPrice) : null,
      sizes: productData.sizes.split(",").map(s => s.trim()).filter(Boolean),
      colors: productData.colors.split(",").map(c => ({ name: c.trim(), hex: "#B4532A" })).filter(c => c.name),
      images: [productData.imageUrl, productData.imageUrl2 || productData.imageUrl],
      name: productData.name,
      category: productData.category,
      description: productData.description || "Crafted with premium textile finish.",
      fabricCare: productData.fabricCare || "Gentle wash or dry clean recommended."
    };
    products.unshift(newProd);
    localStorage.setItem("noor_products_v3", JSON.stringify(products));
    window.dispatchEvent(new Event("storeUpdated"));
    return newProd;
  },

  updateProductStockPrice(id, price, stock) {
    const products = this.getProducts().map(p => p.id === id ? { ...p, price: parseInt(price) || p.price, stock: parseInt(stock) ?? p.stock } : p);
    localStorage.setItem("noor_products_v3", JSON.stringify(products));
    window.dispatchEvent(new Event("storeUpdated"));
  },

  deleteProduct(id) {
    const products = this.getProducts().filter(p => p.id !== id);
    localStorage.setItem("noor_products_v3", JSON.stringify(products));
    window.dispatchEvent(new Event("storeUpdated"));
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem("noor_customer_user_v3") || "null");
  },

  loginUser(email, name) {
    const user = {
      name: name || email.split("@")[0],
      email: email.toLowerCase().trim(),
      loggedInAt: new Date().toLocaleDateString()
    };
    localStorage.setItem("noor_customer_user_v3", JSON.stringify(user));
    window.dispatchEvent(new Event("storeUpdated"));
    return user;
  },

  logoutUser() {
    localStorage.removeItem("noor_customer_user_v3");
    window.dispatchEvent(new Event("storeUpdated"));
  },

  isAdminLoggedIn() {
    return sessionStorage.getItem("noor_admin_auth_v3") === "true";
  },

  loginAdmin(username, password) {
    if (username === "admin" && password === "123456") {
      sessionStorage.setItem("noor_admin_auth_v3", "true");
      return true;
    }
    return false;
  },

  logoutAdmin() {
    sessionStorage.removeItem("noor_admin_auth_v3");
  },

  getCart() {
    return JSON.parse(localStorage.getItem("noor_cart_v3") || "[]");
  },

  addToCart(productId, size, color, qty = 1) {
    const product = this.getProductById(productId);
    let cart = this.getCart();
    const selectedSize = size || product.sizes[0];
    const selectedColor = color || product.colors[0].name;
    const key = `${productId}_${selectedSize}_${selectedColor}`;

    const existing = cart.find(item => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        color: selectedColor,
        qty
      });
    }
    localStorage.setItem("noor_cart_v3", JSON.stringify(cart));
    window.dispatchEvent(new Event("storeUpdated"));
  },

  updateCartQty(key, delta) {
    let cart = this.getCart().map(item => {
      if (item.key === key) {
        const nextQty = item.qty + delta;
        return nextQty > 0 ? { ...item, qty: nextQty } : item;
      }
      return item;
    });
    localStorage.setItem("noor_cart_v3", JSON.stringify(cart));
    window.dispatchEvent(new Event("storeUpdated"));
  },

  removeFromCart(key) {
    const cart = this.getCart().filter(item => item.key !== key);
    localStorage.setItem("noor_cart_v3", JSON.stringify(cart));
    window.dispatchEvent(new Event("storeUpdated"));
  },

  clearCart() {
    localStorage.setItem("noor_cart_v3", "[]");
    window.dispatchEvent(new Event("storeUpdated"));
  },

  getWishlist() {
    return JSON.parse(localStorage.getItem("noor_wishlist_v3") || "[]");
  },

  toggleWishlist(productId) {
    let list = this.getWishlist();
    if (list.includes(productId)) {
      list = list.filter(id => id !== productId);
    } else {
      list.push(productId);
    }
    localStorage.setItem("noor_wishlist_v3", JSON.stringify(list));
    window.dispatchEvent(new Event("storeUpdated"));
  },

  async createOrder(orderPayload) {
    const user = this.getCurrentUser();
    const newOrder = {
      orderId: "ORD-" + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toLocaleString("en-BD"),
      status: "Pending",
      userEmail: user ? user.email : "guest",
      ...orderPayload
    };

    const orders = JSON.parse(localStorage.getItem("noor_orders_v3") || "[]");
    orders.unshift(newOrder);
    localStorage.setItem("noor_orders_v3", JSON.stringify(orders));

    if (SUPABASE_CONFIG.enabled) {
      // Supabase orders table insert hook
    }

    window.dispatchEvent(new Event("storeUpdated"));
    return newOrder;
  },

  getOrders() {
    return JSON.parse(localStorage.getItem("noor_orders_v3") || "[]");
  },

  updateOrderStatus(orderId, newStatus) {
    const orders = this.getOrders().map(o => o.orderId === orderId ? { ...o, status: newStatus } : o);
    localStorage.setItem("noor_orders_v3", JSON.stringify(orders));
    window.dispatchEvent(new Event("storeUpdated"));
  }
};
