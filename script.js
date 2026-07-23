/* -----------------------------------------------------------
   KINETIX - Fashion Store Real Products & Interactivity
----------------------------------------------------------- */

// 1. Products Database with High-Res Unsplash Photography
const PRODUCTS = [
    {
        id: "knx-01",
        title: "KINETIX Stealth Ultra Sneaker",
        category: "footwear",
        categoryName: "FOOTWEAR",
        price: 220,
        oldPrice: 280,
        rating: 4.9,
        reviewsCount: 148,
        badge: "BESTSELLER",
        description: "Aerodynamic performance sneaker engineered with carbon-weave mesh and responsive nitro-foam cushioning for maximum shock absorption.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"]
    },
    {
        id: "knx-02",
        title: "KINETIX Puffer Tech Shield Jacket",
        category: "outerwear",
        categoryName: "OUTERWEAR",
        price: 340,
        oldPrice: 420,
        rating: 4.8,
        reviewsCount: 92,
        badge: "NEW ARRIVAL",
        description: "Waterproof insulated technical buffer jacket designed for sub-zero climates with ergonomic magnetic storm pockets.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: "knx-03",
        title: "KINETIX Heavyweight Oversized Hoodie",
        category: "hoodies",
        categoryName: "STREETWEAR",
        price: 130,
        oldPrice: 160,
        rating: 4.7,
        reviewsCount: 215,
        badge: "15% OFF",
        description: "100% 480GSM French terry cotton hoodie featuring dropped shoulders and reinforced double-stitched ribbing.",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
        sizes: ["M", "L", "XL", "XXL"]
    },
    {
        id: "knx-04",
        title: "KINETIX Modular Tactical Cargo Pants",
        category: "pants",
        categoryName: "BOTTOMS",
        price: 160,
        oldPrice: 190,
        rating: 4.6,
        reviewsCount: 88,
        badge: "LIMITED",
        description: "Abrasion-resistant stretch cargo pants equipped with quick-release utility straps and articulated knee tailoring.",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
        sizes: ["30", "32", "34", "36"]
    },
    {
        id: "knx-05",
        title: "KINETIX Phantom Black Runner",
        category: "footwear",
        categoryName: "FOOTWEAR",
        price: 260,
        oldPrice: 310,
        rating: 5.0,
        reviewsCount: 74,
        badge: "EXCLUSIVE",
        description: "Triple-black stealth running silhouette crafted with 3D knitted upper and Kevlar lace reinforcement.",
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80",
        sizes: ["US 9", "US 10", "US 11", "US 12"]
    },
    {
        id: "knx-06",
        title: "KINETIX Alpine Insulated Windbreaker",
        category: "outerwear",
        categoryName: "OUTERWEAR",
        price: 290,
        oldPrice: 350,
        rating: 4.8,
        reviewsCount: 110,
        badge: "REFLECTIVE",
        description: "Ultra-lightweight windproof shell with 3M 360-degree reflective paneling for night visibility.",
        image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: "knx-07",
        title: "KINETIX Core Essential Sweatpants",
        category: "pants",
        categoryName: "BOTTOMS",
        price: 110,
        oldPrice: 140,
        rating: 4.7,
        reviewsCount: 160,
        badge: "RESTOCKED",
        description: "Ultra-soft brushed fleece joggers featuring custom metal aglets and tailored tapered cuffs.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: "knx-08",
        title: "KINETIX Pro Performance Compression Tee",
        category: "hoodies",
        categoryName: "TOPS",
        price: 75,
        oldPrice: 95,
        rating: 4.6,
        reviewsCount: 95,
        badge: "DRY-FIT",
        description: "Second-skin compression training top with laser-cut ventilation zones and moisture-wicking technology.",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
        sizes: ["S", "M", "L", "XL"]
    }
];

// App State
let cart = JSON.parse(localStorage.getItem('KNX_CART')) || [];
let orders = JSON.parse(localStorage.getItem('KNX_ORDERS')) || [];
let appliedDiscount = 0;
let currentFilter = 'all';
let currentSort = 'featured';
let searchQuery = '';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const resultsCount = document.getElementById('resultsCount');
const filterPills = document.querySelectorAll('.pill');
const navLinks = document.querySelectorAll('.nav-links .nav-link');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('searchInput');

const cartBadge = document.getElementById('cartBadge');
const cartDrawerCount = document.getElementById('cartDrawerCount');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const subtotalPriceEl = document.getElementById('subtotalPrice');
const totalPriceEl = document.getElementById('totalPrice');
const discountRow = document.getElementById('discountRow');
const discountAmountEl = document.getElementById('discountAmount');

const cartDrawer = document.getElementById('cartDrawer');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const closeCartOverlay = document.getElementById('closeCartOverlay');

const productModal = document.getElementById('productModal');
const modalProductContent = document.getElementById('modalProductContent');
const closeModalBtn = document.getElementById('closeModalBtn');
const closeModalOverlay = document.getElementById('closeModalOverlay');

const checkoutModal = document.getElementById('checkoutModal');
const proceedCheckoutBtn = document.getElementById('proceedCheckoutBtn');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const closeCheckoutOverlay = document.getElementById('closeCheckoutOverlay');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutTotalEl = document.getElementById('checkoutTotal');

const successModal = document.getElementById('successModal');
const finishOrderBtn = document.getElementById('finishOrderBtn');
const successOrderId = document.getElementById('successOrderId');

const ordersModal = document.getElementById('ordersModal');
const openOrdersBtn = document.getElementById('openOrdersBtn');
const closeOrdersBtn = document.getElementById('closeOrdersBtn');
const closeOrdersOverlay = document.getElementById('closeOrdersOverlay');
const ordersListContainer = document.getElementById('ordersListContainer');
const ordersBadge = document.getElementById('ordersBadge');

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    updateOrdersBadge();
    setupEventListeners();
});

// Render Products Grid
function renderProducts() {
    let filtered = PRODUCTS.filter(item => {
        const matchesCategory = currentFilter === 'all' || item.category === currentFilter;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (currentSort === 'price-low') filtered.sort((a, b) => a.price - b.price);
    else if (currentSort === 'price-high') filtered.sort((a, b) => b.price - a.price);
    else if (currentSort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    resultsCount.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} Products`;

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 80px 20px; color: var(--text-muted);">
                <h3>No gear matches your search query.</h3>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filtered.map(item => `
        <div class="product-card">
            ${item.badge ? `<span class="card-badge">${item.badge}</span>` : ''}
            <div class="product-img-wrapper">
                <img src="${item.image}" alt="${item.title}">
                <button class="quick-view-btn" onclick="openProductModal('${item.id}')">QUICK VIEW</button>
            </div>
            <div class="product-info">
                <span class="product-category">${item.categoryName}</span>
                <h3 class="product-title">${item.title}</h3>
                <div class="product-bottom">
                    <div>
                        <span class="price-current">$${item.price}</span>
                        ${item.oldPrice ? `<span class="price-old">$${item.oldPrice}</span>` : ''}
                    </div>
                    <button class="add-cart-btn" onclick="addToCart('${item.id}')" title="Add to Bag">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Helper
function filterByCategory(cat) {
    currentFilter = cat;
    filterPills.forEach(p => {
        if (p.dataset.filter === cat) p.classList.add('active');
        else p.classList.remove('active');
    });
    renderProducts();
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
}

// Cart Functions
function addToCart(productId, selectedSize = null) {
    const item = PRODUCTS.find(p => p.id === productId);
    if (!item) return;

    const size = selectedSize || item.sizes[0];
    const existingIndex = cart.findIndex(i => i.id === productId && i.size === size);

    if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
    } else {
        cart.push({
            id: item.id,
            title: item.title,
            price: item.price,
            size: size,
            image: item.image,
            qty: 1
        });
    }

    saveCart();
    updateCartUI();
    openCartDrawer();
}

function updateCartQty(idx, delta) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('KNX_CART', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    cartBadge.textContent = totalItems;
    cartDrawerCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; margin: auto; color: var(--text-muted);">
                <p>Your shopping bag is empty.</p>
            </div>
        `;
        subtotalPriceEl.textContent = '$0.00';
        totalPriceEl.textContent = '$0.00';
        proceedCheckoutBtn.disabled = true;
        proceedCheckoutBtn.style.opacity = '0.5';
        return;
    }

    proceedCheckoutBtn.disabled = false;
    proceedCheckoutBtn.style.opacity = '1';

    cartItemsContainer.innerHTML = cart.map((item, idx) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div style="font-size:0.8rem; color:var(--text-muted);">Size: ${item.size}</div>
                <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateCartQty(${idx}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const discountVal = subtotal * appliedDiscount;
    const finalTotal = subtotal - discountVal;

    subtotalPriceEl.textContent = `$${subtotal.toFixed(2)}`;
    if (appliedDiscount > 0) {
        discountRow.style.display = 'flex';
        discountAmountEl.textContent = `-$${discountVal.toFixed(2)}`;
    } else {
        discountRow.style.display = 'none';
    }
    totalPriceEl.textContent = `$${finalTotal.toFixed(2)}`;
    checkoutTotalEl.textContent = `$${finalTotal.toFixed(2)}`;
}

// Modal Functions
function openProductModal(productId) {
    const item = PRODUCTS.find(p => p.id === productId);
    if (!item) return;

    modalProductContent.innerHTML = `
        <div class="modal-img-wrapper">
            <img src="${item.image}" alt="${item.title}">
        </div>
        <div>
            <span class="product-category">${item.categoryName}</span>
            <h2 class="modal-heading">${item.title}</h2>
            <div style="font-size:1.5rem; font-weight:800; color:var(--accent-color); margin-bottom:15px;">
                $${item.price} ${item.oldPrice ? `<span class="price-old">$${item.oldPrice}</span>` : ''}
            </div>
            <p class="modal-subheading">${item.description}</p>
            
            <div style="margin:25px 0;">
                <label style="display:block; font-family:var(--font-heading); font-size:1rem; margin-bottom:10px;">SELECT SIZE:</label>
                <div style="display:flex; gap:8px;" id="modalSizeOptions">
                    ${item.sizes.map((s, idx) => `
                        <button class="size-btn ${idx === 0 ? 'active' : ''}" onclick="selectModalSize(this, '${s}')">${s}</button>
                    `).join('')}
                </div>
            </div>

            <button class="btn btn-primary btn-block" onclick="addToCart('${item.id}', window.currentSelectedModalSize || '${item.sizes[0]}'); closeProductModal();">
                ADD TO SHOPPING BAG
            </button>
        </div>
    `;
    window.currentSelectedModalSize = item.sizes[0];
    productModal.classList.add('active');
}

function selectModalSize(btn, size) {
    document.querySelectorAll('#modalSizeOptions .size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window.currentSelectedModalSize = size;
}

function closeProductModal() { productModal.classList.remove('active'); }
function openCartDrawer() { cartDrawer.classList.add('active'); }
function closeCartDrawer() { cartDrawer.classList.remove('active'); }

// Checkout & Orders
function handleCheckoutSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const finalTotal = subtotal - (subtotal * appliedDiscount);
    const orderId = '#KNX-' + Math.floor(10000 + Math.random() * 90000);

    const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString(),
        customerName: document.getElementById('custName').value,
        email: document.getElementById('custEmail').value,
        items: [...cart],
        total: finalTotal,
        status: 'Processing for Dispatch'
    };

    orders.unshift(newOrder);
    localStorage.setItem('KNX_ORDERS', JSON.stringify(orders));
    updateOrdersBadge();

    cart = [];
    appliedDiscount = 0;
    saveCart();
    updateCartUI();

    checkoutModal.classList.remove('active');
    successOrderId.textContent = orderId;
    successModal.classList.add('active');
}

function updateOrdersBadge() {
    ordersBadge.textContent = orders.length;
}

function renderOrdersList() {
    if (orders.length === 0) {
        ordersListContainer.innerHTML = `<p style="color:var(--text-muted); text-align:center;">No recent order history found.</p>`;
        return;
    }

    ordersListContainer.innerHTML = orders.map(order => `
        <div style="background:var(--bg-main); border:1px solid var(--border-color); padding:16px; margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-color); padding-bottom:8px; margin-bottom:10px; font-size:0.85rem;">
                <span>Ref: <strong>${order.id}</strong></span>
                <span>Date: ${order.date}</span>
                <span style="color:#22c55e; font-weight:700;">${order.status}</span>
            </div>
            <div style="font-size:0.9rem; margin-bottom:8px;">
                <strong>Items:</strong> ${order.items.map(i => `${i.title} (${i.size})`).join(', ')}
            </div>
            <div style="font-size:1rem; font-weight:800; color:var(--accent-color);">
                Total: $${order.total.toFixed(2)}
            </div>
        </div>
    `).join('');
}

// Event Listeners
function setupEventListeners() {
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentFilter = pill.dataset.filter;
            renderProducts();
        });
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            filterByCategory(link.dataset.cat);
        });
    });

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    openCartBtn.addEventListener('click', openCartDrawer);
    closeCartBtn.addEventListener('click', closeCartDrawer);
    closeCartOverlay.addEventListener('click', closeCartDrawer);

    document.getElementById('applyCouponBtn').addEventListener('click', () => {
        const val = document.getElementById('couponInput').value.trim();
        if (val.toUpperCase() === 'KINETIX20') {
            appliedDiscount = 0.20;
            alert('Promo applied! 20% discount activated 🎉');
        } else {
            alert('Invalid coupon. Try: KINETIX20');
        }
        updateCartUI();
    });

    proceedCheckoutBtn.addEventListener('click', () => {
        closeCartDrawer();
        checkoutModal.classList.add('active');
    });
    closeCheckoutBtn.addEventListener('click', () => checkoutModal.classList.remove('active'));
    closeCheckoutOverlay.addEventListener('click', () => checkoutModal.classList.remove('active'));
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    closeModalBtn.addEventListener('click', closeProductModal);
    closeModalOverlay.addEventListener('click', closeProductModal);

    openOrdersBtn.addEventListener('click', () => {
        renderOrdersList();
        ordersModal.classList.add('active');
    });
    closeOrdersBtn.addEventListener('click', () => ordersModal.classList.remove('active'));
    closeOrdersOverlay.addEventListener('click', () => ordersModal.classList.remove('active'));
    finishOrderBtn.addEventListener('click', () => successModal.classList.remove('active'));

    document.getElementById('footerCartLink')?.addEventListener('click', (e) => { e.preventDefault(); openCartDrawer(); });
}
