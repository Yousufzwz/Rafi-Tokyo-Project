/**
 * Rafi from Tokyo - Shopping Cart & E-commerce System
 */

// Products Catalog Data
const PRODUCTS_DATA = [
  {
    id: 'merch-01',
    title: 'Signature Rafi Tokyo Hoodie - Jet Black',
    price: 58.00,
    category: 'hoodies',
    image: 'images/merch_hoodie_black.jpg',
    colors: ['#111111', '#4b5563', '#d97706'],
    badge: 'Best Seller',
    description: 'Ultra-heavyweight 400 GSM premium cotton fleece hoodie featuring minimalist Japanese kanji "東京 RAFI FROM TOKYO" embroidery. Handcrafted for Tokyo winter nights.'
  },
  {
    id: 'merch-02',
    title: 'Tokyo Streetwear Oversized Hoodie - Ash Grey',
    price: 55.00,
    category: 'hoodies',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80',
    colors: ['#9ca3af', '#111111'],
    badge: 'Popular',
    description: 'Relaxed drop-shoulder silhouette with Japanese typographic typography on back and sleeve. Cozy fleece lining.'
  },
  {
    id: 'merch-03',
    title: 'Tokyo Eats Ramen Graphic Tee - White',
    price: 32.00,
    category: 'tshirts',
    image: 'images/merch_tshirt_white.jpg',
    colors: ['#ffffff', '#111111', '#ef4444'],
    badge: 'Fan Favorite',
    description: '100% combed ring-spun organic Japanese cotton. Features custom illustrated steaming Tokyo tonkotsu ramen bowl with katakana lettering.'
  },
  {
    id: 'merch-04',
    title: 'Shibuya Nightclub Vintage Black Tee',
    price: 32.00,
    category: 'tshirts',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
    colors: ['#1f2937', '#111827'],
    badge: null,
    description: 'Vintage washed black streetwear t-shirt with retro Shibuya district neon coordinates and Japanese typographic chest print.'
  },
  {
    id: 'merch-05',
    title: 'Tokyo Metro Minimal Dad Cap - Khaki Beige',
    price: 28.00,
    category: 'headwear',
    image: 'images/merch_cap_khaki.jpg',
    colors: ['#d2b48c', '#111111', '#1e3a8a'],
    badge: 'Restocked',
    description: 'Unstructured 6-panel low profile cotton twill dad hat with subtle "TOKYO 東京" embroidery and brass clasp buckle.'
  },
  {
    id: 'merch-06',
    title: 'Akihabara Retro 8-Bit Snapback - Obsidian',
    price: 28.00,
    category: 'headwear',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80',
    colors: ['#111111', '#dc2626'],
    badge: null,
    description: 'Classic flat brim snapback featuring pixelated retro Tokyo cherry blossom motif.'
  },
  {
    id: 'merch-07',
    title: 'Tokyo Collector Vinyl Sticker Pack (10 Pcs)',
    price: 14.00,
    category: 'stickers',
    image: 'images/merch_stickers.jpg',
    colors: ['#ffffff'],
    badge: 'Essential',
    description: 'Weatherproof UV-protected heavy vinyl stickers including Maneki Neko, Tokyo Tower, Shinjuku neon sign, Shinkansen bullet train, and Ramen bowl.'
  },
  {
    id: 'merch-08',
    title: 'Yamanote Line Commuter Long Sleeve - Navy',
    price: 44.00,
    category: 'tshirts',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=600&q=80',
    colors: ['#1e3a8a', '#111111'],
    badge: null,
    description: 'Heavyweight ribbed long sleeve shirt celebrating Tokyo iconic Yamanote train loop stations in authentic green and navy styling.'
  },
  {
    id: 'merch-09',
    title: 'Tokyo Cherry Blossom Pastel Crewneck',
    price: 52.00,
    category: 'hoodies',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80',
    colors: ['#fbcfe8', '#ffffff'],
    badge: 'Limited',
    description: 'Pastel sakura pink soft brushed fleece sweater with minimalist embroidered Mount Fuji emblem on wrist.'
  },
  {
    id: 'merch-10',
    title: 'Rafi Tokyo Pocket Guide & Food Checklist',
    price: 18.00,
    category: 'stickers',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    colors: ['#ea580c'],
    badge: 'Guidebook',
    description: 'Compact 80-page waterproof booklet featuring Rafi’s top 100 Tokyo hidden izakayas, subway hacks, and Japanese phrase cheatsheets.'
  },
  {
    id: 'merch-11',
    title: 'Maneki Neko Lucky Cat Gold Enamel Pin',
    price: 12.00,
    category: 'stickers',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
    colors: ['#fbbf24'],
    badge: null,
    description: 'Polished hard enamel pin with deluxe rubber clutch. Designed to bring good fortune on your Tokyo travels.'
  },
  {
    id: 'merch-12',
    title: 'Tokyo 2026 Thermal Travel Tumbler 500ml',
    price: 26.00,
    category: 'stickers',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80',
    colors: ['#111111', '#ffffff'],
    badge: 'Eco',
    description: 'Double-walled vacuum insulated stainless steel bottle. Keeps matcha piping hot for 12 hours or iced tea cold for 24 hours.'
  }
];

// Cart State Manager
class CartManager {
  constructor() {
    this.items = this.loadCart();
    this.selectedSize = 'M';
    this.selectedColor = null;
    this.currentProduct = null;
    this.init();
  }

  init() {
    this.updateCartBadge();
    this.bindEvents();
    if (document.getElementById('productGrid')) {
      this.renderProducts(PRODUCTS_DATA);
    }
  }

  loadCart() {
    try {
      const stored = localStorage.getItem('rafi_tokyo_cart');
      return stored ? JSON.parse(stored) : /* [
        {
          id: 'merch-01',
          title: 'Signature Rafi Tokyo Hoodie - Jet Black',
          price: 58.00,
          size: 'L',
          color: '#111111',
          image: 'images/merch_hoodie_black.jpg',
          quantity: 1
        }
      ] */ [];
    } catch (e) {
      console.error('Failed to load cart', e);
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem('rafi_tokyo_cart', JSON.stringify(this.items));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
    this.updateCartBadge();
  }

  //newlyadded
  syncCart() {
  this.items = this.loadCart();
  this.updateCartBadge();
  this.renderCart();
}

  updateCartBadge() {
    const totalCount = this.items.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('.cart-badge-count');
    badges.forEach(b => {
      b.textContent = totalCount;
      b.style.display = totalCount > 0 ? 'flex' : 'none';
    });
  }

  addItem(product, size = 'M', color = '#111111', qty = 1) {
    const existingIndex = this.items.findIndex(
      item => item.id === product.id && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += qty;
    } else {
      this.items.push({
        id: product.id,
        title: product.title,
        price: product.price,
        size: size,
        color: color,
        image: product.image,
        quantity: qty
      });
    }

    this.saveCart();
    this.renderCart();
    this.openDrawer();
    window.showToast?.(`Added "${product.title}" (${size}) to your bag!`);
  }

  updateQty(index, delta) {
    if (this.items[index]) {
      this.items[index].quantity += delta;
      if (this.items[index].quantity <= 0) {
        this.items.splice(index, 1);
      }
      this.saveCart();
      this.renderCart();
    }
  }

  removeItem(index) {
    if (this.items[index]) {
      const removed = this.items.splice(index, 1);
      this.saveCart();
      this.renderCart();
      window.showToast?.(`Removed item from your cart`);
    }
  }

  renderCart() {
    const container = document.getElementById('cartItemsList');
    const subtotalEl = document.getElementById('cartSubtotalAmount');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-message">
          <svg style="width:48px;height:48px;fill:#9ca3af;margin:0 auto 12px;display:block;" viewBox="0 0 24 24">
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
          </svg>
          <p style="font-weight:700;color:#111827;font-size:16px;">Your bag is empty</p>
          <p style="font-size:13px;color:#6b7280;margin-top:4px;">Check out our latest Tokyo streetwear & accessories!</p>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = '$0.00';
      return;
    }

    let subtotal = 0;
    container.innerHTML = this.items.map((item, index) => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      return `
        <div class="cart-item-row">
          <img src="${item.image}" alt="${item.title}" class="cart-item-thumb">
          <div class="cart-item-info">
            <h4>${item.title}</h4>
            <div class="item-meta">Size: <strong>${item.size}</strong> · Price: $${item.price.toFixed(2)}</div>
            <div class="cart-qty-control">
              <button class="qty-btn" onclick="cartManager.updateQty(${index}, -1)">−</button>
              <span class="qty-display">${item.quantity}</span>
              <button class="qty-btn" onclick="cartManager.updateQty(${index}, 1)">+</button>
            </div>
            <button class="cart-remove-item" onclick="cartManager.removeItem(${index})">Remove</button>
          </div>
          <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
        </div>
      `;
    }).join('');

    if (subtotalEl) {
      subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    }
  }

  openDrawer() {
    this.renderCart();
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.add('open');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  openQuickView(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    this.currentProduct = product;
    this.selectedSize = 'M';
    this.selectedColor = product.colors[0];

    const modal = document.getElementById('quickViewModal');
    if (!modal) return;

    document.getElementById('qvImage').src = product.image;
    document.getElementById('qvTitle').textContent = product.title;
    document.getElementById('qvPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('qvDesc').textContent = product.description;

    // Render sizes
    const sizeContainer = document.getElementById('qvSizes');
    if (sizeContainer) {
      const sizes = ['S', 'M', 'L', 'XL', '2XL'];
      sizeContainer.innerHTML = sizes.map(s => `
        <button class="size-pill ${s === 'M' ? 'selected' : ''}" onclick="cartManager.selectSize('${s}', this)">${s}</button>
      `).join('');
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  selectSize(size, btnEl) {
    this.selectedSize = size;
    document.querySelectorAll('.size-pill').forEach(b => b.classList.remove('selected'));
    if (btnEl) btnEl.classList.add('selected');
  }

  addCurrentFromQuickView() {
    if (this.currentProduct) {
      this.addItem(this.currentProduct, this.selectedSize, this.selectedColor, 1);
      this.closeQuickView();
    }
  }

  checkout() {
    /*
    if (this.items.length === 0) {
      alert('Your shopping bag is empty!');
      return;
    }
   window.location.href = 'checkout.html';
   */

   // Always synchronize with localStorage before checkout.
  // This prevents stale cart data after mobile Back navigation.
  this.items = this.loadCart();
  this.updateCartBadge();
  this.renderCart();

  if (this.items.length === 0) {
    alert('Your shopping bag is empty!');
    return;
  }

  window.location.href = 'checkout.html';

  }

  renderProducts(products) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    grid.innerHTML = products.map(p => `
      <div class="product-card" data-category="${p.category}" data-id="${p.id}">
        <div class="product-image-box">
          ${p.badge ? `<span class="product-badge-corner">${p.badge}</span>` : ''}
          <img src="${p.image}" alt="${p.title}" loading="lazy">
          <button class="quick-view-overlay-btn" onclick="cartManager.openQuickView('${p.id}')">Quick View & Add</button>
        </div>
        <div class="product-info-box">
          <h3 class="product-title">${p.title}</h3>
          <div class="product-price">$${p.price.toFixed(2)}</div>
          <div class="product-swatches">
            ${p.colors.map(c => `<span class="swatch-dot" style="background-color: ${c}"></span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  filterCategory(cat, btnEl) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    let filtered = PRODUCTS_DATA;
    if (cat !== 'all') {
      filtered = PRODUCTS_DATA.filter(p => p.category === cat);
    }
    this.renderProducts(filtered);
  }

  sortProducts(sortType) {
    let sorted = [...PRODUCTS_DATA];
    if (sortType === 'low-high') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortType === 'high-low') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortType === 'featured') {
      sorted = PRODUCTS_DATA;
    }
    this.renderProducts(sorted);
  }

  bindEvents() {
    // Header cart button
    const cartBtns = document.querySelectorAll('.header-cart-btn');
    cartBtns.forEach(b => b.addEventListener('click', () => this.openDrawer()));

    // Cart overlay & close
    const overlay = document.getElementById('cartOverlay');
    if (overlay) overlay.addEventListener('click', () => this.closeDrawer());

    const closeBtn = document.getElementById('cartCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', () => this.closeDrawer());

    // Quick view close
    const qvClose = document.getElementById('modalCloseBtn');
    if (qvClose) qvClose.addEventListener('click', () => this.closeQuickView());

    const qvOverlay = document.getElementById('quickViewModal');
    if (qvOverlay) {
      qvOverlay.addEventListener('click', (e) => {
        if (e.target === qvOverlay) this.closeQuickView();
      });
    }

    // Sort select
    const sortSelect = document.getElementById('merchSort');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => this.sortProducts(e.target.value));
    }
  }
}

// Global Instance
window.cartManager = new CartManager();

// Re-sync cart whenever this page is restored,
// including mobile browser Back/Forward navigation.
window.addEventListener('pageshow', () => {
  window.cartManager?.syncCart();
});