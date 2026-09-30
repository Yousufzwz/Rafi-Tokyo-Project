/**
 * Rafi from Tokyo - Reusable UI Components
 * Centralized Single Source of Truth for Header, Footer & Global Modals
 * Usage:
 *   <site-header active="about"></site-header>
 *   <site-footer></site-footer>
 *   <site-modals></site-modals>
 */

// 1. REUSABLE HEADER & MOBILE DRAWER COMPONENT
class SiteHeader extends HTMLElement {
  connectedCallback() {
    const active = this.getAttribute('active') || '';
    
    this.innerHTML = `
      <!-- SITE HEADER / NAVBAR -->
      <header class="site-header">
        <div class="container">
          <div class="header-brand">
            <a href="index.html" class="brand-badge" title="Rafi from Tokyo">
              <span class="badge-main">RAFI FROM TOKYO</span>
              <span class="badge-sub">東京 · OFFICIAL</span>
            </a>
          </div>

          <nav class="header-nav">
            <ul class="nav-links">
              <li><a href="about.html" class="nav-link ${active === 'about' ? 'active' : ''}">About</a></li>
              <li><a href="index.html#youtube" class="nav-link ${active === 'youtube' ? 'active' : ''}">YouTube</a></li>
              <li><a href="merch.html" class="nav-link ${active === 'merch' ? 'active' : ''}">Merch</a></li>
              <li><a href="tips.html" class="nav-link ${active === 'tips' ? 'active' : ''}">Tips</a></li>
              <li><a href="maps.html" class="nav-link ${active === 'maps' ? 'active' : ''}">Maps</a></li>
            </ul>
          </nav>

          <div class="header-actions">
            <!-- Search Trigger -->
            <button class="action-btn header-search-btn" title="Search guides, tips, and merch" aria-label="Search">
              <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
            </button>

            <!-- Social Icons -->
            <div class="social-links">
              <a href="https://instagram.com" target="_blank" rel="noopener" class="social-icon" title="Instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener" class="social-icon" title="Facebook" aria-label="Facebook">
                <svg viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener" class="social-icon" title="TikTok" aria-label="TikTok">
                <svg viewBox="0 0 24 24"><path d="M12.525.02c1.31 0 2.6.22 3.8.64v4.54a7.43 7.43 0 0 1-3.8-1.04v9.64a6.76 6.76 0 1 1-6.76-6.76c.45 0 .89.04 1.32.12v4.44a2.33 2.33 0 1 0 1.01 4.54V0h4.43z"/></svg>
              </a>
            </div>

            <!-- Cart Trigger -->
            <button class="action-btn header-cart-btn" title="View Shopping Bag" aria-label="Cart">
              <svg viewBox="0 0 24 24"><path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-1.99.9-1.99 2L3 20c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2l.01-12c0-1.1-.9-2-2.01-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm7 17H5V8h14v12zm-7-8c-1.66 0-3-1.34-3-3H7c0 2.76 2.24 5 5 5s5-2.24 5-5h-2c0 1.66-1.34 3-3 3z"/></svg>
              <span class="cart-badge-count">0</span>
            </button>

            <!-- Mobile Hamburger Toggle -->
            <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle navigation menu">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <!-- MOBILE NAVIGATION DRAWER -->
      <div class="mobile-nav-drawer" id="mobileDrawer">
        <ul class="nav-links">
          <li><a href="about.html" class="nav-link ${active === 'about' ? 'active' : ''}">About Rafi</a></li>
          <li><a href="index.html#youtube" class="nav-link ${active === 'youtube' ? 'active' : ''}">YouTube Adventures</a></li>
          <li><a href="merch.html" class="nav-link ${active === 'merch' ? 'active' : ''}">Tokyo Merch Shop</a></li>
          <li><a href="tips.html" class="nav-link ${active === 'tips' ? 'active' : ''}">General Tips & Travel Hacks</a></li>
          <li><a href="maps.html" class="nav-link ${active === 'maps' ? 'active' : ''}">Tokyo Maps & Spot Guides</a></li>
        </ul>

        <div class="social-links">
          <a href="https://instagram.com" class="social-icon" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg></a>
          <a href="https://facebook.com" class="social-icon" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg></a>
          <a href="https://tiktok.com" class="social-icon" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M12.525.02c1.31 0 2.6.22 3.8.64v4.54a7.43 7.43 0 0 1-3.8-1.04v9.64a6.76 6.76 0 1 1-6.76-6.76c.45 0 .89.04 1.32.12v4.44a2.33 2.33 0 1 0 1.01 4.54V0h4.43z"/></svg></a>
        </div>
      </div>
    `;

    // Ensure cart badge reflects cart immediately after injection
    if (window.cartManager) {
      window.cartManager.updateCartBadge();
    }
  }
}

// 2. REUSABLE FOOTER COMPONENT
class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- SITE FOOTER -->
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div class="footer-brand">
              <div class="brand-badge">
                <span class="badge-main">RAFI FROM TOKYO</span>
                <span class="badge-sub">東京 · OFFICIAL</span>
              </div>
            </div>
            <div class="footer-nav">
              <a href="about.html" class="footer-link">About</a>
              <a href="merch.html" class="footer-link">Merch</a>
              <a href="tips.html" class="footer-link">General Tips</a>
              <a href="maps.html" class="footer-link">Tokyo Maps</a>
              <a href="index.html#youtube" class="footer-link">YouTube</a>
              <a href="about.html#contact" class="footer-link">Contact & Inquiries</a>
            </div>
            <div class="footer-socials">
              <a href="https://instagram.com" class="footer-social-icon" aria-label="Instagram"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg></a>
              <a href="https://facebook.com" class="footer-social-icon" aria-label="Facebook"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg></a>
              <a href="https://tiktok.com" class="footer-social-icon" aria-label="TikTok"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;"><path d="M12.525.02c1.31 0 2.6.22 3.8.64v4.54a7.43 7.43 0 0 1-3.8-1.04v9.64a6.76 6.76 0 1 1-6.76-6.76c.45 0 .89.04 1.32.12v4.44a2.33 2.33 0 1 0 1.01 4.54V0h4.43z"/></svg></a>
              <a href="https://youtube.com" class="footer-social-icon" aria-label="YouTube"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;"><path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/></svg></a>
            </div>
          </div>
          <div class="footer-bottom">
            <div>© 2026 Rafi from Tokyo. All rights reserved. Tokyo, Japan.</div>
            <div>Designed with ❤️ for Tokyo travelers worldwide · ラフィ東京</div>
          </div>
        </div>
      </footer>
    `;
  }
}

// 3. REUSABLE GLOBAL MODALS COMPONENT
class SiteModals extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- SHOPPING CART SLIDE-OUT DRAWER -->
      <div class="cart-drawer-overlay" id="cartOverlay"></div>
      <div class="cart-drawer" id="cartDrawer">
        <div class="cart-drawer-header">
          <h3 class="cart-drawer-title">Your Tokyo Shopping Bag</h3>
          <button class="cart-close-btn" id="cartCloseBtn">&times;</button>
        </div>
        <div class="cart-drawer-items" id="cartItemsList"></div>
        <div class="cart-drawer-footer">
          <div class="cart-subtotal-row">
            <span>Estimated Subtotal:</span>
            <span id="cartSubtotalAmount">$0.00</span>
          </div>
          <p style="font-size:11px; color:#6b7280; margin-bottom:12px;">Taxes and international shipping calculated at checkout.</p>
          <button class="checkout-btn" onclick="cartManager.checkout()">Proceed to Checkout →</button>
        </div>
      </div>

      <!-- PRODUCT QUICK VIEW MODAL -->
      <div class="modal-overlay" id="quickViewModal">
        <div class="modal-content-box">
          <button class="modal-close-icon" id="modalCloseBtn">&times;</button>
          <div class="quickview-grid">
            <div class="quickview-img-box"><img id="qvImage" src="" alt="Preview"></div>
            <div class="quickview-details">
              <h2 class="quickview-title" id="qvTitle">Product Title</h2>
              <div class="quickview-price" id="qvPrice">$0.00</div>
              <p id="qvDesc" style="font-size:13px; color:#4b5563; line-height:1.6; margin-bottom:16px;"></p>
              <div class="size-selector-label">Select Size:</div>
              <div class="size-pills" id="qvSizes"></div>
              <button class="btn btn-primary" style="width:100%;" onclick="cartManager.addCurrentFromQuickView()">Add to Shopping Bag</button>
            </div>
          </div>
        </div>
      </div>

      <!-- GLOBAL SEARCH MODAL -->
      <div class="modal-overlay" id="searchModal">
        <div class="search-modal-box">
          <div class="search-input-wrapper">
            <svg style="width:20px;height:20px;fill:#6b7280;" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
            <input type="text" id="searchInput" placeholder="Search tips, maps, neighborhoods, merch..." autocomplete="off">
            <button id="searchCloseBtn" style="font-size:22px; color:#6b7280; padding:0 8px;">&times;</button>
          </div>
          <div class="search-results-list" id="searchResults"></div>
        </div>
      </div>

      <!-- YOUTUBE VIDEO MODAL -->
      <div class="modal-overlay" id="videoModal">
        <div class="video-modal-content">
          <button id="videoModalClose" style="position:absolute; top:12px; right:12px; z-index:20; background:rgba(0,0,0,0.8); color:#fff; width:32px; height:32px; border-radius:50%; font-size:18px;">&times;</button>
          <iframe id="videoIframe" src="" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
      </div>
    `;
  }
}

// Register custom HTML elements
customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);
customElements.define('site-modals', SiteModals);
