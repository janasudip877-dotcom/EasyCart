// --- 30 Dynamic Products with Varied Realistic Ratings ---
const products = [
  // Gaming Gear
  {
    id: "prod-1",
    name: "Samsung Odyssey Neo G9 57 Inch Curved Gaming Monitor",
    category: "Gaming",
    price: 189099,
    rating: 4.8,
    reviewsCount: 124,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
    description: "World's first Dual UHD monitor delivering immersive 1000R curvature, 240Hz refresh rate, and Quantum Mini-LED technology."
  },
  {
    id: "prod-4",
    name: "Asus ROG Strix Scar 16 Gaming Laptop",
    category: "Gaming",
    price: 174990,
    rating: 4.9,
    reviewsCount: 312,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
    description: "Intel Core i9 13th Gen, RTX 4080 GPU, 32GB DDR5 RAM, 1TB SSD, 240Hz ROG Nebula Display for competitive gaming."
  },
  {
    id: "prod-5",
    name: "Keychron K2 Pro Mechanical Keyboard",
    category: "Gaming",
    price: 9499,
    rating: 4.6,
    reviewsCount: 540,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
    description: "QMK/VIA custom mechanical keyboard with hot-swappable brown switches and South-facing RGB backlighting."
  },
  {
    id: "prod-6",
    name: "Logitech G Pro X Superlight 2 Gaming Mouse",
    category: "Gaming",
    price: 13995,
    rating: 4.3,
    reviewsCount: 812,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80",
    description: "60g ultra-lightweight wireless esports mouse with HERO 2 sensor and LIGHTFORCE hybrid switches."
  },
  {
    id: "prod-27",
    name: "Redragon K552 RGB Mechanical Keyboard",
    category: "Gaming",
    price: 2999,
    rating: 3.8,
    reviewsCount: 1540,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
    description: "Compact 87 key mechanical gaming keyboard with dustproof switches and RGB lighting."
  },
  {
    id: "prod-28",
    name: "Razer Leviathan V2 Soundbar with Subwoofer",
    category: "Gaming",
    price: 21999,
    rating: 3.9,
    reviewsCount: 390,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80",
    description: "Multi-driver PC gaming soundbar with THX Spatial Audio and Razer Chroma RGB."
  },
  {
    id: "prod-29",
    name: "Secretlab TITAN EVO Cyberpunk 2077 Edition Chair",
    category: "Gaming",
    price: 48900,
    rating: 4.7,
    reviewsCount: 870,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=600&q=80",
    description: "Ergonomic gaming chair with NEO Hybrid Leatherette and magnetic memory foam pillow."
  },
  {
    id: "prod-30",
    name: "SteelSeries Arctis Nova Pro Wireless Headset",
    category: "Gaming",
    price: 34990,
    rating: 4.1,
    reviewsCount: 650,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    description: "Almighty Audio system with Active Noise Cancellation and Dual Battery hot-swap system."
  },

  // Electronics & Tech
  {
    id: "prod-2",
    name: "Sony WH-1000XM5 Noise-Canceling Headphones",
    category: "Electronics",
    price: 29990,
    rating: 4.9,
    reviewsCount: 2150,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    description: "Industry-leading noise-canceling headphones featuring Auto NC Optimizer, 30-hour battery life, and crystal-clear sound."
  },
  {
    id: "prod-3",
    name: "Apple Watch Series 9 GPS 45mm Midnight",
    category: "Electronics",
    price: 41900,
    rating: 4.2,
    reviewsCount: 678,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80",
    description: "S9 SiP powered smartwatch featuring Double Tap gesture control, brighter display, and advanced health sensors."
  },
  {
    id: "prod-7",
    name: "Marshall Emberton II Bluetooth Speaker",
    category: "Electronics",
    price: 14999,
    rating: 3.7,
    reviewsCount: 1120,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80",
    description: "Compact IP67 dust/waterproof portable speaker offering 30+ hours of heavy Marshall signature sound."
  },
  {
    id: "prod-8",
    name: "Anker MagGo Magnetic Power Bank 10000mAh",
    category: "Electronics",
    price: 4999,
    rating: 3.5,
    reviewsCount: 630,
    image: "https://images.unsplash.com/photo-1609592424074-681b9538c23c?auto=format&fit=crop&w=600&q=80",
    description: "15W ultra-fast MagSafe compatible wireless charger with built-in foldable kickstand."
  },
  {
    id: "prod-9",
    name: "Canon EOS R6 Mark II Mirrorless Camera",
    category: "Electronics",
    price: 215990,
    rating: 4.8,
    reviewsCount: 195,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
    description: "24.2 MP full-frame CMOS sensor, 40 fps continuous shooting, and 4K 60p uncropped video recording."
  },
  {
    id: "prod-10",
    name: "Bose QuietComfort Ultra Earbuds",
    category: "Electronics",
    price: 25900,
    rating: 4.0,
    reviewsCount: 880,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
    description: "Breakthrough spatial audio and world-class active noise cancellation with CustomTune technology."
  },

  // Apparel
  {
    id: "prod-11",
    name: "Nobero Plain Classic Fit Cotton T-Shirt",
    category: "Apparel",
    price: 599,
    rating: 3.6,
    reviewsCount: 890,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    description: "Breathable 100% combed cotton basic crew-neck t-shirt tailored for everyday durability."
  },
  {
    id: "prod-12",
    name: "Levi's 511 Slim Fit Stretch Denim Jeans",
    category: "Apparel",
    price: 3299,
    rating: 4.4,
    reviewsCount: 1420,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
    description: "Modern slim-cut jeans with stretch for movement and classic 5-pocket styling."
  },
  {
    id: "prod-13",
    name: "Urban Monkey Streetwear Heavyweight Hoodie",
    category: "Apparel",
    price: 2499,
    rating: 3.9,
    reviewsCount: 389,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
    description: "Heavyweight 400 GSM fleece hoodie featuring custom drop-shoulder silhouette."
  },
  {
    id: "prod-14",
    name: "Puma Cyberpunk Neon Track Jacket",
    category: "Apparel",
    price: 4199,
    rating: 4.3,
    reviewsCount: 205,
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80",
    description: "Futuristic neon-piped activewear jacket made with wind-resistant dryCELL fabric."
  },
  {
    id: "prod-15",
    name: "The North Face Thermoball Eco Jacket",
    category: "Apparel",
    price: 18990,
    rating: 4.8,
    reviewsCount: 410,
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=600&q=80",
    description: "Lightweight, packable insulated jacket engineered for cold weather outdoors."
  },
  {
    id: "prod-16",
    name: "Nike Sportswear Club Fleece Joggers",
    category: "Apparel",
    price: 2795,
    rating: 3.4,
    reviewsCount: 1100,
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=600&q=80",
    description: "Soft brushed-back fleece sweatpants with ribbed cuffs and elastic waistband."
  },

  // Footwear
  {
    id: "prod-17",
    name: "Adidas Men's Enry Flux Running Shoes",
    category: "Footwear",
    price: 2399.50,
    rating: 3.8,
    reviewsCount: 432,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    description: "Lightweight running shoes engineered with responsive cushioning and mesh ventilation."
  },
  {
    id: "prod-18",
    name: "Nike Air Jordan 1 Retro High OG",
    category: "Footwear",
    price: 16995,
    rating: 4.9,
    reviewsCount: 3100,
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=600&q=80",
    description: "Iconic high-top sneaker crafted with premium full-grain leather and Air cushioning."
  },
  {
    id: "prod-19",
    name: "Puma RS-X3 Neon Tech Sneakers",
    category: "Footwear",
    price: 6999,
    rating: 4.1,
    reviewsCount: 520,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80",
    description: "Chunky retro-future silhouette with vibrant mesh uppers and lightweight PU midsole."
  },
  {
    id: "prod-20",
    name: "New Balance 574 Core Classic Sneakers",
    category: "Footwear",
    price: 8999,
    rating: 4.7,
    reviewsCount: 950,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=600&q=80",
    description: "Suede and mesh heritage sneakers featuring ENCAP midsole cushioning."
  },
  {
    id: "prod-21",
    name: "Asics Gel-Kayano 30 Stability Shoes",
    category: "Footwear",
    price: 15999,
    rating: 3.2,
    reviewsCount: 630,
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=600&q=80",
    description: "Maximum support running shoes with 4D GUIDANCE SYSTEM technology."
  },

  // Accessories
  {
    id: "prod-22",
    name: "Ray-Ban Classic Wayfarer Sunglasses",
    category: "Accessories",
    price: 8590,
    rating: 4.6,
    reviewsCount: 310,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
    description: "Timeless design crafted with premium acetate frames and UV400 polarized lenses."
  },
  {
    id: "prod-23",
    name: "Fossil Gen 6 Touchscreen Smartwatch",
    category: "Accessories",
    price: 18495,
    rating: 3.5,
    reviewsCount: 290,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    description: "Wear OS smartwatch with Snapdragon Wear 4100+ platform and fast charging."
  },
  {
    id: "prod-24",
    name: "Herschel Little America Laptop Backpack",
    category: "Accessories",
    price: 7999,
    rating: 4.2,
    reviewsCount: 940,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    description: "Mountaineering-inspired 25L canvas backpack featuring padded fleece laptop sleeve."
  },
  {
    id: "prod-25",
    name: "Oakley Holbrook Polarized Sport Sunglasses",
    category: "Accessories",
    price: 11290,
    rating: 3.9,
    reviewsCount: 480,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80",
    description: "Iconic American frame design accented with metal rivets and PRIZM lens tech."
  },
  {
    id: "prod-26",
    name: "Bellroy Slim Sleeve Leather Wallet",
    category: "Accessories",
    price: 5499,
    rating: 4.5,
    reviewsCount: 720,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80",
    description: "Minimalist eco-certified leather bifold wallet holding 4–12 cards and folded bills."
  }
];

// --- Application State ---
let cart = [];
let wishlist = new Set();
let discountRate = 0;
let state = {
  searchQuery: "",
  category: "All",
  maxPrice: 220000,
  minRating: 0,
  sortBy: "featured"
};

// --- DOM Element Selection ---
const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const ratingFilter = document.getElementById("ratingFilter");
const sortSelect = document.getElementById("sortSelect");

const cartModal = document.getElementById("cartModal");
const cartToggleButton = document.getElementById("cartToggleButton");
const closeCartButton = document.getElementById("closeCartButton");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartBadge = document.getElementById("cartBadge");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTax = document.getElementById("cartTax");
const cartTotal = document.getElementById("cartTotal");
const discountRow = document.getElementById("discountRow");
const cartDiscount = document.getElementById("cartDiscount");

const detailsModal = document.getElementById("detailsModal");
const detailsModalContent = document.getElementById("detailsModalContent");

// --- Collapsible Drawer Handler ---
function toggleFilterDrawer() {
  const drawer = document.getElementById("filterDrawer");
  const chevron = document.getElementById("filterChevron");
  
  if (drawer.classList.contains("hidden")) {
    drawer.classList.remove("hidden");
    chevron.style.transform = "rotate(180deg)";
  } else {
    drawer.classList.add("hidden");
    chevron.style.transform = "rotate(0deg)";
  }
}

// --- Category Quick Pill Switcher ---
function setCategoryPill(category) {
  state.category = category;
  categoryFilter.value = category;
  
  document.querySelectorAll('.category-pill').forEach(pill => {
    if (pill.innerText.includes(category) || (category === 'All' && pill.innerText.includes('All'))) {
      pill.className = "category-pill px-4 py-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 font-bold whitespace-nowrap transition";
    } else {
      pill.className = "category-pill px-4 py-2 rounded-xl border border-slate-800 bg-[#111827] text-gray-400 hover:text-cyan-400 whitespace-nowrap transition";
    }
  });
  
  renderProducts();
}

// --- Helpers & Utilities ---
const formatCurrency = (amount) => "₹" + Number(amount).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  const bgColor = type === "success" 
    ? "bg-[#111827] border border-cyan-500/50 text-cyan-300 shadow-cyan-500/20" 
    : "bg-[#111827] border border-red-500/50 text-red-400 shadow-red-500/20";
  
  toast.className = `${bgColor} text-xs font-semibold px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 transition-all duration-300 opacity-100 pointer-events-auto backdrop-blur-md`;
  toast.innerHTML = `<i class="fa-solid ${type === "success" ? "fa-circle-check text-cyan-400" : "fa-circle-exclamation text-red-400"}"></i> <span>${message}</span>`;
  
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("opacity-0");
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// --- Wishlist Handler ---
function toggleWishlist(productId) {
  if (wishlist.has(productId)) {
    wishlist.delete(productId);
    showToast("Removed from Wishlist", "error");
  } else {
    wishlist.add(productId);
    showToast("Saved to Wishlist!");
  }
  renderProducts();
}

// --- Core Rendering Logic ---
function renderProducts() {
  let filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(state.searchQuery.toLowerCase());
    const matchesCategory = state.category === "All" || p.category === state.category;
    const matchesPrice = p.price <= state.maxPrice;
    const matchesRating = p.rating >= state.minRating;
    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  if (state.sortBy === "lowToHigh") filtered.sort((a, b) => a.price - b.price);
  else if (state.sortBy === "highToLow") filtered.sort((a, b) => b.price - a.price);
  else if (state.sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);

  productCount.innerText = filtered.length;

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="col-span-full py-16 text-center bg-[#111827]/60 rounded-2xl border border-slate-800">
        <i class="fa-solid fa-box-open text-4xl text-slate-700 mb-3"></i>
        <h3 class="text-sm font-bold text-gray-300">No products match your criteria</h3>
        <p class="text-xs text-gray-500 mt-1">Try resetting filters or changing search keywords.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered.map((p) => `
    <div class="bg-[#111827]/80 rounded-2xl border border-slate-800/80 overflow-hidden flex flex-col hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition duration-300 group">
      
      <div class="relative bg-slate-900/50 h-44 overflow-hidden flex items-center justify-center p-4">
        <img src="${p.image}" alt="${p.name}" class="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300" />
        
        <span class="absolute top-2.5 left-2.5 bg-[#0b0f19]/80 backdrop-blur-md text-cyan-400 border border-cyan-500/30 text-[10px] font-bold px-2 py-0.5 rounded-lg">
          ${p.category}
        </span>

        <button onclick="toggleWishlist('${p.id}')" class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#0b0f19]/80 backdrop-blur-md border border-slate-700/80 flex items-center justify-center text-xs transition hover:border-pink-500">
          <i class="fa-solid fa-heart ${wishlist.has(p.id) ? 'text-pink-500' : 'text-gray-500'}"></i>
        </button>
      </div>

      <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center gap-1.5 text-amber-400 text-xs mb-1">
            <i class="fa-solid fa-star"></i>
            <span class="font-bold text-gray-200">${p.rating}</span>
            <span class="text-gray-500">(${p.reviewsCount})</span>
          </div>
          <h3 class="font-bold text-gray-200 text-xs line-clamp-2 leading-relaxed group-hover:text-cyan-400 transition">${p.name}</h3>
        </div>

        <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between">
          <span class="text-sm font-black text-cyan-400">${formatCurrency(p.price)}</span>
        </div>

        <div class="grid grid-cols-2 gap-2 pt-1">
          <button onclick="addToCart('${p.id}')" class="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-black py-2 px-2.5 rounded-xl transition flex items-center justify-center gap-1 shadow-md shadow-cyan-500/10">
            <i class="fa-solid fa-cart-plus"></i> Add
          </button>
          <button onclick="openDetails('${p.id}')" class="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-gray-300 text-xs font-semibold py-2 px-2.5 rounded-xl transition">
            Details
          </button>
        </div>
      </div>

    </div>
  `).join("");
}

// --- Cart Logic ---
function updateCartUI() {
  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  cartBadge.innerText = totalCount;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
        <i class="fa-solid fa-cart-flatbed text-4xl mb-3 text-slate-700"></i>
        <p class="text-xs font-medium">Your cart is currently empty.</p>
      </div>
    `;
    cartSubtotal.innerText = formatCurrency(0);
    cartTax.innerText = formatCurrency(0);
    cartTotal.innerText = formatCurrency(0);
    discountRow.classList.add("hidden");
    return;
  }

  let subtotal = 0;
  cartItemsContainer.innerHTML = cart.map((item) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    return `
      <div class="flex gap-3 py-3 items-center">
        <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-contain rounded-lg bg-slate-900 border border-slate-800 p-1" />
        <div class="flex-1 min-w-0">
          <h4 class="text-xs font-bold text-gray-200 truncate">${item.name}</h4>
          <p class="text-xs text-gray-400 mt-0.5">${formatCurrency(item.price)}</p>
          <div class="flex items-center gap-2 mt-2">
            <button onclick="updateQuantity('${item.id}', -1)" class="w-5 h-5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold flex items-center justify-center text-gray-200">-</button>
            <span class="text-xs font-bold w-4 text-center text-cyan-400">${item.quantity}</span>
            <button onclick="updateQuantity('${item.id}', 1)" class="w-5 h-5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold flex items-center justify-center text-gray-200">+</button>
          </div>
        </div>
        <div class="text-right">
          <p class="text-xs font-bold text-cyan-400">${formatCurrency(itemTotal)}</p>
          <button onclick="removeFromCart('${item.id}')" class="text-red-400 hover:text-red-300 text-xs mt-2">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    `;
  }).join("");

  const discountAmount = subtotal * discountRate;
  const discountedSubtotal = subtotal - discountAmount;
  const tax = discountedSubtotal * 0.18;
  const total = discountedSubtotal + tax;

  if (discountRate > 0) {
    discountRow.classList.remove("hidden");
    cartDiscount.innerText = `-${formatCurrency(discountAmount)}`;
  } else {
    discountRow.classList.add("hidden");
  }

  cartSubtotal.innerText = formatCurrency(subtotal);
  cartTax.innerText = formatCurrency(tax);
  cartTotal.innerText = formatCurrency(total);
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
  showToast(`Added "${product.name.slice(0, 18)}..." to cart.`);
}

function updateQuantity(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter((i) => i.id !== productId);

  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  updateCartUI();
  showToast("Item removed from cart.", "error");
}

function applyCoupon() {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  if (code === "NAVHA10") {
    discountRate = 0.10;
    showToast("10% Promo Code Applied!");
  } else {
    showToast("Invalid Promo Code", "error");
  }
  updateCartUI();
}

function handleCheckout() {
  if (cart.length === 0) {
    showToast("Cart is empty!", "error");
    return;
  }
  showToast("Order placed successfully! Connecting to gateway...");
  cart = [];
  discountRate = 0;
  document.getElementById("couponInput").value = "";
  updateCartUI();
  cartModal.classList.add("hidden");
}

// --- Detail View Overlay ---
function openDetails(productId) {
  const p = products.find((item) => item.id === productId);
  if (!p) return;

  detailsModalContent.innerHTML = `
    <button onclick="closeDetails()" class="absolute top-4 right-4 text-gray-400 hover:text-cyan-400 text-xl font-bold">&times;</button>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
      <div class="bg-slate-900/60 p-6 rounded-xl border border-slate-800 flex items-center justify-center">
        <img src="${p.image}" alt="${p.name}" class="max-h-56 object-contain" />
      </div>

      <div class="space-y-4">
        <span class="text-[10px] font-bold text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded-md uppercase tracking-wider">${p.category}</span>
        <h2 class="text-base font-bold text-gray-100 leading-snug">${p.name}</h2>
        
        <div class="flex items-center gap-2 text-xs text-amber-400">
          <i class="fa-solid fa-star"></i>
          <span class="font-bold text-gray-200">${p.rating}</span>
          <span class="text-gray-500">(${p.reviewsCount} reviews)</span>
        </div>

        <p class="text-xs text-gray-400 leading-relaxed">${p.description}</p>
        <p class="text-2xl font-black text-cyan-400">${formatCurrency(p.price)}</p>

        <div class="flex gap-3 pt-2">
          <button onclick="addToCart('${p.id}'); closeDetails();" class="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black py-2.5 px-4 rounded-xl text-xs transition shadow-lg shadow-cyan-500/20">
            Add To Cart
          </button>
          <button onclick="closeDetails()" class="bg-slate-800 hover:bg-slate-700 text-gray-300 font-semibold py-2.5 px-4 rounded-xl text-xs transition border border-slate-700">
            Close
          </button>
        </div>
      </div>
    </div>
  `;

  detailsModal.classList.remove("hidden");
}

function closeDetails() {
  detailsModal.classList.add("hidden");
}

function resetFilters() {
  state = { searchQuery: "", category: "All", maxPrice: 220000, minRating: 0, sortBy: "featured" };
  searchInput.value = "";
  categoryFilter.value = "All";
  priceRange.value = 220000;
  priceValue.innerText = formatCurrency(220000);
  ratingFilter.value = "0";
  sortSelect.value = "featured";
  setCategoryPill('All');
}

// --- Event Binding ---
searchInput.addEventListener("input", (e) => { state.searchQuery = e.target.value; renderProducts(); });
categoryFilter.addEventListener("change", (e) => { setCategoryPill(e.target.value); });
priceRange.addEventListener("input", (e) => {
  state.maxPrice = Number(e.target.value);
  priceValue.innerText = formatCurrency(e.target.value);
  renderProducts();
});
ratingFilter.addEventListener("change", (e) => { state.minRating = Number(e.target.value); renderProducts(); });
sortSelect.addEventListener("change", (e) => { state.sortBy = e.target.value; renderProducts(); });

cartToggleButton.addEventListener("click", () => cartModal.classList.remove("hidden"));
closeCartButton.addEventListener("click", () => cartModal.classList.add("hidden"));

// Init Load
renderProducts();
updateCartUI();