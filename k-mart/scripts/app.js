/* ==========================================================================
   K MART Storefront Application Logic
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.KMART_DATA;
  const STORAGE_KEY = "kmart_store_state_v1";

  const state = {
    activeCategory: "All",
    searchQuery: "",
    sortBy: "featured",
    currentView: "home", // 'home' | 'pdp'
    activeProduct: null,
    pdpState: {
      imageIdx: 0,
      variant: "",
      size: "",
      qty: 1,
      customNote: "",
      activeTab: "specs"
    },
    cart: [],
    wishlist: [],
    promoApplied: false,
    user: null,
    orders: {
      "KM-2026-4812": {
        id: "KM-2026-4812",
        date: "15 Dec 2026",
        status: "Out for Same-Day Delivery in Mumbai",
        mode: "Express Delivery",
        total: 848,
        itemsCount: 2
      }
    }
  };

  /* ------------------------------------------------------------------------
     Persistence & Helpers
     ------------------------------------------------------------------------ */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.cart)) state.cart = saved.cart;
      if (Array.isArray(saved.wishlist)) state.wishlist = saved.wishlist;
      if (typeof saved.promoApplied === "boolean") state.promoApplied = saved.promoApplied;
      if (saved.user) state.user = saved.user;
      if (saved.orders) state.orders = Object.assign({}, state.orders, saved.orders);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart: state.cart,
          wishlist: state.wishlist,
          promoApplied: state.promoApplied,
          user: state.user,
          orders: state.orders
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  function formatRs(num) {
    return "Rs. " + Number(num).toLocaleString("en-IN");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getUnitPriceForQty(product, qty) {
    if (!product.tiers || !product.tiers.length) return product.price;
    let unitPrice = product.price;
    for (const tier of product.tiers) {
      if (qty >= tier.minQty) unitPrice = tier.price;
    }
    return unitPrice;
  }

  function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span style="color:#38BDF8;font-weight:700;">✓</span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Overlays, Drawers & Modals
     ------------------------------------------------------------------------ */
  const backdrop = document.getElementById("backdrop");

  function closeAllOverlays() {
    document.querySelectorAll(".drawer.open, .modal.open, .mobile-drawer.open").forEach((el) => {
      el.classList.remove("open");
    });
    backdrop.classList.remove("open");
  }

  function openDrawer(id) {
    closeAllOverlays();
    const el = document.getElementById(id);
    if (el) {
      el.classList.add("open");
      backdrop.classList.add("open");
    }
  }

  function openModal(id) {
    closeAllOverlays();
    const el = document.getElementById(id);
    if (el) {
      el.classList.add("open");
      backdrop.classList.add("open");
    }
  }

  backdrop.addEventListener("click", closeAllOverlays);
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllOverlays);
  });

  /* ------------------------------------------------------------------------
     Navigation, Category Filters & Search
     ------------------------------------------------------------------------ */
  function renderNavigation() {
    const navList = document.getElementById("category-navbar-list");
    const mobileNav = document.getElementById("mobile-nav-links");
    const footerCats = document.getElementById("footer-cat-links");

    navList.innerHTML = DATA.navCategories
      .map((cat) => {
        const isActive = state.activeCategory === cat.filterKey;
        const cls = ["cat-nav-item", cat.highlight ? "highlight" : "", isActive ? "active" : ""]
          .filter(Boolean)
          .join(" ");
        return `<button type="button" class="${cls}" data-cat="${escapeHtml(cat.filterKey)}">${escapeHtml(cat.label)}</button>`;
      })
      .join("");

    mobileNav.innerHTML = [
      `<button type="button" class="cat-nav-item ${state.activeCategory === "All" ? "active" : ""}" data-cat="All" style="text-align:left;">All Products</button>`,
      ...DATA.navCategories.map(
        (cat) =>
          `<button type="button" class="cat-nav-item ${state.activeCategory === cat.filterKey ? "active" : ""}" data-cat="${escapeHtml(cat.filterKey)}" style="text-align:left;">${escapeHtml(cat.label)}</button>`
      )
    ].join("");

    footerCats.innerHTML = DATA.navCategories
      .slice(0, 6)
      .map(
        (cat) =>
          `<li><button type="button" data-cat="${escapeHtml(cat.filterKey)}">${escapeHtml(cat.label)}</button></li>`
      )
      .join("");
  }

  function renderCategoryCircles() {
    const grid = document.getElementById("category-circles-grid");
    grid.innerHTML = DATA.categoryCircles
      .map((c) => {
        const active = state.activeCategory === c.filterKey ? "active" : "";
        return `
          <button type="button" class="category-circle-card ${active}" data-cat="${escapeHtml(c.filterKey)}">
            <div class="category-circle-img">
              <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.name)}" loading="lazy" />
            </div>
            <span class="category-circle-name">${escapeHtml(c.name)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderCatalogFilterPills() {
    const pills = [
      "All",
      "Best Sellers",
      "New Launches",
      "Apparel",
      "Home & Kitchen",
      "Stationery",
      "Corporate Gifts",
      "Photo Gifts",
      "Packaging",
      "Same Day Delivery"
    ];
    const container = document.getElementById("catalog-filter-pills");
    container.innerHTML = pills
      .map(
        (label) =>
          `<button type="button" class="filter-pill ${state.activeCategory === label ? "active" : ""}" data-cat="${escapeHtml(label)}">${escapeHtml(label)}</button>`
      )
      .join("");
  }

  function selectCategory(catKey, scrollToCatalog = true) {
    state.activeCategory = catKey;
    state.searchQuery = "";
    document.getElementById("search-input").value = "";
    if (state.currentView !== "home") {
      navigateHome();
    }
    renderNavigation();
    renderCategoryCircles();
    renderCatalogFilterPills();
    renderProductsGrid();

    if (scrollToCatalog) {
      const target = document.getElementById("catalog-section");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function getFilteredProducts() {
    let list = [...DATA.products];

    if (state.activeCategory && state.activeCategory !== "All") {
      list = list.filter(
        (p) =>
          p.category === state.activeCategory ||
          p.circleTag === state.activeCategory ||
          (p.tags && p.tags.includes(state.activeCategory))
      );
    }

    if (state.searchQuery.trim()) {
      const q = state.searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.circleTag.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (state.sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return list;
  }

  function buildProductCardHTML(p) {
    const discountPct = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
    const isWished = state.wishlist.includes(p.id);
    const badgeCls =
      p.badgeType === "bestseller"
        ? "badge-bestseller"
        : p.badgeType === "sameday"
        ? "badge-sameday"
        : "badge-new";

    return `
      <article class="product-card" data-product-id="${escapeHtml(p.id)}">
        <div class="product-card-media" data-open-pdp="${escapeHtml(p.slug)}">
          <img src="${escapeHtml(p.images[0].src)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          ${p.badge ? `<span class="product-badge ${badgeCls}">${escapeHtml(p.badge)}</span>` : ""}
          <button type="button" class="wishlist-toggle-btn ${isWished ? "active" : ""}" data-wishlist-id="${escapeHtml(p.id)}" aria-label="Toggle wishlist">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>

        <div class="product-card-body">
          <div class="product-category-label">${escapeHtml(p.category)}</div>
          <h3 class="product-title" data-open-pdp="${escapeHtml(p.slug)}">${escapeHtml(p.name)}</h3>

          <div class="product-rating">
            <span class="rating-pill">${p.rating.toFixed(1)} ★</span>
            <span class="rating-count">(${p.reviewsCount})</span>
            ${p.sameDay ? `<span style="margin-left:auto;font-size:0.72rem;color:#16A34A;font-weight:600;">⚡ Same Day</span>` : ""}
          </div>

          <div class="product-pricing">
            <div class="price-main-line">
              <span class="price-current">${formatRs(p.price)}</span>
              <span class="price-unit">for ${escapeHtml(p.unitLabel)}</span>
            </div>
            <div class="price-old-line">
              <span class="price-old">${formatRs(p.oldPrice)}</span>
              <span class="price-save">Save ${discountPct}%</span>
            </div>
          </div>

          <div class="product-card-actions">
            <button type="button" class="btn btn-primary btn-sm btn-add-cart" data-quick-add="${escapeHtml(p.id)}">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderProductsGrid() {
    const grid = document.getElementById("products-grid");
    const heading = document.getElementById("catalog-heading");
    const countLabel = document.getElementById("catalog-count");
    const list = getFilteredProducts();

    if (state.searchQuery.trim()) {
      heading.textContent = `Search Results for "${state.searchQuery.trim()}"`;
    } else if (state.activeCategory === "All") {
      heading.textContent = "Best Sellers & Trending Products";
    } else {
      heading.textContent = state.activeCategory;
    }

    countLabel.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;

    if (!list.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;background:#FFFFFF;border:1px solid var(--border);border-radius:16px;padding:42px;text-align:center;">
          <h3 style="font-family:var(--font-heading);margin-bottom:8px;">No matching products found</h3>
          <p style="color:var(--text-muted);margin-bottom:16px;">Try clearing your search or explore all K MART categories.</p>
          <button type="button" class="btn btn-primary" id="empty-reset-btn">Show All Products</button>
        </div>
      `;
      const resetBtn = document.getElementById("empty-reset-btn");
      if (resetBtn) resetBtn.addEventListener("click", () => selectCategory("All", false));
      return;
    }

    grid.innerHTML = list.map(buildProductCardHTML).join("");
  }

  /* ------------------------------------------------------------------------
     Product Detail Page (PDP)
     ------------------------------------------------------------------------ */
  function openProductPage(slug, updateHash = true) {
    const product = DATA.products.find((p) => p.slug === slug);
    if (!product) return navigateHome();

    state.currentView = "pdp";
    state.activeProduct = product;
    state.pdpState = {
      imageIdx: 0,
      variant: product.variants ? product.variants.options[0] : "",
      size: product.sizes ? product.sizes[1] || product.sizes[0] : "",
      qty: 1,
      customNote: "",
      activeTab: "specs"
    };

    if (updateHash) {
      window.location.hash = `product/${product.slug}`;
    }

    document.getElementById("home-view").hidden = true;
    document.getElementById("pdp-view").hidden = false;
    document.body.classList.add("has-sticky-atc");

    renderPDP();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateHome(updateHash = true) {
    state.currentView = "home";
    state.activeProduct = null;
    if (updateHash) {
      window.location.hash = "home";
    }
    document.getElementById("pdp-view").hidden = true;
    document.getElementById("home-view").hidden = false;
    document.getElementById("mobile-sticky-atc").classList.remove("active");
    document.body.classList.remove("has-sticky-atc");
  }

  function renderPDP() {
    const p = state.activeProduct;
    if (!p) return;

    const container = document.getElementById("pdp-container");
    const activeUnitPrice = getUnitPriceForQty(p, state.pdpState.qty);
    const lineTotal = activeUnitPrice * state.pdpState.qty;
    const discountPct = Math.round(((p.oldPrice - activeUnitPrice) / p.oldPrice) * 100);
    const isWished = state.wishlist.includes(p.id);
    const related = DATA.products.filter((item) => item.id !== p.id).slice(0, 4);

    // Sync mobile sticky Add to Cart bar
    const stickyBar = document.getElementById("mobile-sticky-atc");
    stickyBar.classList.add("active");
    document.getElementById("sticky-atc-price").textContent = `${formatRs(activeUnitPrice)} / pc`;
    document.getElementById("sticky-atc-sub").textContent = `Total: ${formatRs(lineTotal)} (${state.pdpState.qty} qty)`;

    container.innerHTML = `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <button type="button" id="pdp-back-home">Home</button>
        <span>›</span>
        <button type="button" data-cat="${escapeHtml(p.category)}">${escapeHtml(p.category)}</button>
        <span>›</span>
        <span style="color:var(--text-main);font-weight:600;">${escapeHtml(p.name)}</span>
      </nav>

      <div class="pdp-grid">
        <!-- Left: Image Gallery with Thumbnails -->
        <div class="pdp-gallery">
          <div class="pdp-main-img-wrap">
            <img src="${escapeHtml(p.images[state.pdpState.imageIdx].src)}" alt="${escapeHtml(p.name)}" id="pdp-main-image" />
            <button type="button" class="wishlist-toggle-btn ${isWished ? "active" : ""}" data-wishlist-id="${escapeHtml(p.id)}" aria-label="Toggle wishlist" style="top:14px;right:14px;width:40px;height:40px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
          <div class="pdp-thumbs">
            ${p.images
              .map(
                (img, idx) => `
              <button type="button" class="pdp-thumb-btn ${idx === state.pdpState.imageIdx ? "active" : ""}" data-pdp-thumb="${idx}">
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.label)}" />
                <span class="pdp-thumb-tag">${escapeHtml(img.label)}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>

        <!-- Right: Info, Bulk Tiers, Variants, Delivery Check & CTA -->
        <div class="pdp-info-card">
          <div class="pdp-badges">
            <span class="pdp-pill">${escapeHtml(p.category)}</span>
            ${p.sameDay ? `<span class="pdp-pill orange">⚡ Same Day Mumbai Dispatch</span>` : ""}
            ${p.customizable ? `<span class="pdp-pill" style="background:#DCFCE7;color:#15803D;">Custom Print Ready</span>` : ""}
          </div>

          <h1 class="pdp-title">${escapeHtml(p.name)}</h1>

          <div class="product-rating" style="margin-bottom:14px;">
            <span class="rating-pill">${p.rating.toFixed(1)} ★</span>
            <span class="rating-count">${p.reviewsCount} Verified Reviews</span>
            <span style="color:#CBD5E1;">|</span>
            <span style="color:var(--success);font-weight:600;">In Stock</span>
          </div>

          <p style="color:var(--text-secondary);font-size:0.95rem;">${escapeHtml(p.description)}</p>

          <div class="pdp-price-box">
            <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;">
              <span class="pdp-price-main">${formatRs(activeUnitPrice)}</span>
              <span class="pdp-price-sub">for ${escapeHtml(p.unitLabel)}</span>
              <span class="price-old" style="font-size:0.95rem;">${formatRs(p.oldPrice)}</span>
              <span class="price-save">Save ${discountPct}%</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">Inclusive of all taxes · GST Invoice (GSTIN: 27CEDPR5986R179)</div>

            ${
              p.tiers && p.tiers.length
                ? `
              <table class="bulk-tier-table">
                <thead>
                  <tr><th>Order Quantity</th><th>Unit Price</th><th>Bulk Savings</th></tr>
                </thead>
                <tbody>
                  ${p.tiers
                    .map((tier, idx) => {
                      const nextTier = p.tiers[idx + 1];
                      const isCurrent =
                        state.pdpState.qty >= tier.minQty &&
                        (!nextTier || state.pdpState.qty < nextTier.minQty);
                      const tierSave = Math.round(((p.price - tier.price) / p.price) * 100);
                      return `
                        <tr class="${isCurrent ? "active-tier" : ""}">
                          <td>${escapeHtml(tier.label)}</td>
                          <td>${formatRs(tier.price)}</td>
                          <td>${tierSave > 0 ? `${tierSave}% off` : "Standard"}</td>
                        </tr>`;
                    })
                    .join("")}
                </tbody>
              </table>`
                : ""
            }
          </div>

          ${
            p.variants
              ? `
            <div class="pdp-option-group">
              <span class="pdp-option-label">${escapeHtml(p.variants.label)}: <strong>${escapeHtml(state.pdpState.variant)}</strong></span>
              <div class="variant-pills">
                ${p.variants.options
                  .map(
                    (opt) =>
                      `<button type="button" class="variant-pill ${state.pdpState.variant === opt ? "active" : ""}" data-pdp-variant="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
                  )
                  .join("")}
              </div>
            </div>`
              : ""
          }

          ${
            p.sizes
              ? `
            <div class="pdp-option-group">
              <span class="pdp-option-label">Select Size: <strong>${escapeHtml(state.pdpState.size)}</strong></span>
              <div class="variant-pills">
                ${p.sizes
                  .map(
                    (sz) =>
                      `<button type="button" class="variant-pill ${state.pdpState.size === sz ? "active" : ""}" data-pdp-size="${escapeHtml(sz)}">${escapeHtml(sz)}</button>`
                  )
                  .join("")}
              </div>
            </div>`
              : ""
          }

          ${
            p.customizable
              ? `
            <div class="pdp-option-group">
              <label class="pdp-option-label" for="pdp-custom-note">Custom Print / Name / Logo Note (Optional)</label>
              <input type="text" id="pdp-custom-note" class="custom-note-input" placeholder="e.g., Print 'Team Mumbai' on chest or leave blank for plain" value="${escapeHtml(state.pdpState.customNote)}" />
            </div>`
              : ""
          }

          <div class="pdp-qty-actions">
            <div class="qty-stepper">
              <button type="button" id="pdp-qty-minus" aria-label="Decrease quantity">−</button>
              <input type="number" id="pdp-qty-input" min="1" max="1000" value="${state.pdpState.qty}" aria-label="Quantity" />
              <button type="button" id="pdp-qty-plus" aria-label="Increase quantity">+</button>
            </div>

            <button type="button" class="btn btn-primary btn-lg" id="pdp-add-to-cart" style="flex:1;min-width:170px;">
              Add to Cart — ${formatRs(lineTotal)}
            </button>
            <button type="button" class="btn btn-accent btn-lg" id="pdp-buy-now">Buy Now</button>
          </div>

          <div class="pincode-checker">
            <div style="font-size:0.86rem;font-weight:600;">Check Delivery / Ghatkopar Store Pickup</div>
            <form class="pincode-form" id="pincode-form">
              <input type="text" id="pincode-input" maxlength="6" placeholder="Enter 6-digit pincode (e.g. 400075)" />
              <button type="submit" class="btn btn-outline btn-sm">Check</button>
            </form>
            <div id="pincode-msg" style="font-size:0.82rem;margin-top:8px;color:var(--text-secondary);">
              Free delivery in Mumbai on orders above Rs. 499 · Same-day pickup at Ghatkopar (East).
            </div>
          </div>

          <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:0.83rem;color:var(--text-secondary);">
            <span>✓ 7-Day Easy Returns</span>
            <span>✓ UPI, Cards &amp; COD</span>
            <span>✓ Sold on Amazon, Flipkart &amp; Meesho</span>
          </div>
        </div>
      </div>

      <!-- Product Tabs -->
      <div class="pdp-tabs">
        <div class="pdp-tab-headers">
          <button type="button" class="pdp-tab-btn ${state.pdpState.activeTab === "specs" ? "active" : ""}" data-pdp-tab="specs">Description &amp; Specifications</button>
          <button type="button" class="pdp-tab-btn ${state.pdpState.activeTab === "bulk" ? "active" : ""}" data-pdp-tab="bulk">Bulk Orders &amp; GST Billing</button>
          <button type="button" class="pdp-tab-btn ${state.pdpState.activeTab === "reviews" ? "active" : ""}" data-pdp-tab="reviews">Customer Reviews (${p.reviewsCount})</button>
        </div>
        <div class="pdp-tab-content" id="pdp-tab-content">
          ${renderPDPTabContent(p)}
        </div>
      </div>

      <!-- Related Products -->
      <div style="margin-top:56px;">
        <h2 class="section-title" style="margin-bottom:22px;">You May Also Like</h2>
        <div class="products-grid">
          ${related.map(buildProductCardHTML).join("")}
        </div>
      </div>
    `;

    bindPDPEvents();
  }

  function renderPDPTabContent(p) {
    if (state.pdpState.activeTab === "bulk") {
      return `
        <p style="margin-bottom:10px;"><strong>Need 50+ or 500+ units for corporate events, retail stores, or gifting?</strong></p>
        <p style="margin-bottom:12px;">K MART provides full GST Tax Invoices (<strong>GSTIN: 27CEDPR5986R179</strong>), free digital artwork proofs before dispatch, and custom packaging from our Ghatkopar (East), Mumbai hub.</p>
        <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="https://wa.me/918104551891?text=${encodeURIComponent("Hi K MART, I want a bulk quote for: " + p.name)}">WhatsApp +91 81045 51891 for Instant Bulk Quote</a>
      `;
    }
    if (state.pdpState.activeTab === "reviews") {
      return `
        <div style="display:grid;gap:14px;">
          <div style="padding-bottom:12px;border-bottom:1px solid var(--border);">
            <div style="font-weight:700;color:var(--text-main);">★★★★★ Verified Purchase — Mumbai</div>
            <p style="margin-top:4px;">"Super clean finish and delivered right on time to Andheri. Value for money compared to marketplace sellers."</p>
          </div>
          <div>
            <div style="font-weight:700;color:var(--text-main);">★★★★☆ Verified Purchase — Thane</div>
            <p style="margin-top:4px;">"Picked up directly from Ghatkopar East store. Helpful staff and sturdy packaging."</p>
          </div>
        </div>
      `;
    }
    return `
      <p style="margin-bottom:12px;">${escapeHtml(p.description)}</p>
      <ul style="display:grid;gap:8px;padding-left:18px;list-style:disc;">
        ${p.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
    `;
  }

  function bindPDPEvents() {
    const p = state.activeProduct;
    if (!p) return;

    document.getElementById("pdp-back-home").addEventListener("click", () => navigateHome());

    document.querySelectorAll("[data-pdp-thumb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pdpState.imageIdx = Number(btn.dataset.pdpThumb);
        renderPDP();
      });
    });

    document.querySelectorAll("[data-pdp-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pdpState.variant = btn.dataset.pdpVariant;
        renderPDP();
      });
    });

    document.querySelectorAll("[data-pdp-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pdpState.size = btn.dataset.pdpSize;
        renderPDP();
      });
    });

    const noteInput = document.getElementById("pdp-custom-note");
    if (noteInput) {
      noteInput.addEventListener("input", (e) => {
        state.pdpState.customNote = e.target.value;
      });
    }

    document.getElementById("pdp-qty-minus").addEventListener("click", () => {
      if (state.pdpState.qty > 1) {
        state.pdpState.qty -= 1;
        renderPDP();
      }
    });

    document.getElementById("pdp-qty-plus").addEventListener("click", () => {
      state.pdpState.qty += 1;
      renderPDP();
    });

    document.getElementById("pdp-qty-input").addEventListener("change", (e) => {
      const val = Math.max(1, parseInt(e.target.value, 10) || 1);
      state.pdpState.qty = val;
      renderPDP();
    });

    document.getElementById("pdp-add-to-cart").addEventListener("click", () => addPDPToCart(false));
    document.getElementById("pdp-buy-now").addEventListener("click", () => addPDPToCart(true));

    document.querySelectorAll("[data-pdp-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pdpState.activeTab = btn.dataset.pdpTab;
        renderPDP();
      });
    });

    document.getElementById("pincode-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const pin = document.getElementById("pincode-input").value.trim();
      const msg = document.getElementById("pincode-msg");
      if (!/^\d{6}$/.test(pin)) {
        msg.innerHTML = `<span style="color:var(--danger);font-weight:600;">Please enter a valid 6-digit Indian pincode.</span>`;
        return;
      }
      if (pin.startsWith("400")) {
        msg.innerHTML = `<span style="color:var(--success);font-weight:600;">✓ Mumbai Express (${pin}): Same-Day Dispatch available! Free Delivery above Rs. 499 or instant pickup at Ghatkopar (East).</span>`;
      } else if (pin.startsWith("41") || pin.startsWith("42")) {
        msg.innerHTML = `<span style="color:var(--success);font-weight:600;">✓ Maharashtra Delivery (${pin}): Estimated 1–2 Business Days. COD Available.</span>`;
      } else {
        msg.innerHTML = `<span style="color:var(--success);font-weight:600;">✓ Pan-India Courier (${pin}): Estimated 3–5 Business Days. Prepaid &amp; COD Available.</span>`;
      }
    });
  }

  function addPDPToCart(openCheckoutImmediately) {
    const p = state.activeProduct;
    if (!p) return;
    addItemToCart({
      productId: p.id,
      variant: [state.pdpState.variant, state.pdpState.size].filter(Boolean).join(" / "),
      customNote: state.pdpState.customNote.trim(),
      qty: state.pdpState.qty
    });
    if (openCheckoutImmediately) {
      openCheckoutModal();
    } else {
      openDrawer("cart-drawer");
    }
  }

  /* ------------------------------------------------------------------------
     Cart & Wishlist Logic
     ------------------------------------------------------------------------ */
  function addItemToCart({ productId, variant = "", customNote = "", qty = 1 }) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.cart.find(
      (item) =>
        item.productId === productId &&
        item.variant === variant &&
        item.customNote === customNote
    );

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key: `${productId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        productId,
        variant: variant || (product.variants ? product.variants.options[0] : "Standard"),
        customNote,
        qty
      });
    }

    saveState();
    renderCartUI();
    showToast(`Added ${qty} × ${product.name} to cart`);
  }

  function updateCartItemQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveState();
    renderCartUI();
  }

  function calculateCartTotals() {
    let subtotal = 0;
    let totalItems = 0;

    for (const item of state.cart) {
      const product = DATA.products.find((p) => p.id === item.productId);
      if (!product) continue;
      const unitPrice = getUnitPriceForQty(product, item.qty);
      subtotal += unitPrice * item.qty;
      totalItems += item.qty;
    }

    const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 ? 0 : afterDiscount >= 499 ? 0 : 49;
    const total = afterDiscount + shipping;

    return { subtotal, discount, shipping, total, totalItems };
  }

  function renderCartUI() {
    const { subtotal, discount, shipping, total, totalItems } = calculateCartTotals();
    document.getElementById("cart-badge").textContent = totalItems;
    document.getElementById("cart-drawer-count").textContent = totalItems;

    const body = document.getElementById("cart-drawer-body");
    const footer = document.getElementById("cart-drawer-footer");

    if (!state.cart.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:48px 16px;">
          <div style="font-size:2.4rem;margin-bottom:10px;">🛒</div>
          <h4 style="font-family:var(--font-heading);margin-bottom:6px;">Your K MART cart is empty</h4>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:18px;">Add daily essentials, apparel, or corporate gifts to unlock free Mumbai delivery above Rs. 499.</p>
          <button type="button" class="btn btn-primary" id="empty-cart-shop">Browse Products</button>
        </div>
      `;
      footer.innerHTML = "";
      const shopBtn = document.getElementById("empty-cart-shop");
      if (shopBtn) {
        shopBtn.addEventListener("click", () => {
          closeAllOverlays();
          selectCategory("All", true);
        });
      }
      return;
    }

    const freeThreshold = 499;
    const remaining = Math.max(0, freeThreshold - subtotal);
    const pct = Math.min(100, Math.round((subtotal / freeThreshold) * 100));

    body.innerHTML = `
      <div class="free-shipping-bar">
        <div>
          ${
            remaining === 0
              ? `<strong style="color:var(--success);">✓ Unlocked FREE Delivery in Mumbai!</strong>`
              : `Add <strong>${formatRs(remaining)}</strong> more for <strong>FREE Mumbai Delivery</strong>`
          }
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      ${state.cart
        .map((item) => {
          const p = DATA.products.find((x) => x.id === item.productId);
          if (!p) return "";
          const unitPrice = getUnitPriceForQty(p, item.qty);
          return `
            <div class="cart-item">
              <img src="${escapeHtml(p.images[0].src)}" alt="${escapeHtml(p.name)}" />
              <div class="cart-item-info">
                <div class="cart-item-title">${escapeHtml(p.name)}</div>
                <div class="cart-item-meta">
                  ${escapeHtml(item.variant)}${item.customNote ? ` · Note: "${escapeHtml(item.customNote)}"` : ""}
                </div>
                <div class="cart-item-controls">
                  <div class="mini-qty">
                    <button type="button" data-cart-dec="${escapeHtml(item.key)}">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-cart-inc="${escapeHtml(item.key)}">+</button>
                  </div>
                  <div style="font-weight:700;font-size:0.94rem;">${formatRs(unitPrice * item.qty)}</div>
                </div>
              </div>
            </div>
          `;
        })
        .join("")}

      <form id="cart-promo-form" style="display:flex;gap:8px;margin-top:16px;">
        <input type="text" id="cart-promo-input" placeholder="Promo code (try KMART10)" value="${state.promoApplied ? "KMART10" : ""}" style="flex:1;padding:8px 12px;border:1px solid var(--border-strong);border-radius:8px;font-size:0.86rem;" />
        <button type="submit" class="btn btn-outline btn-sm">${state.promoApplied ? "Applied" : "Apply"}</button>
      </form>
    `;

    footer.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>${formatRs(subtotal)}</span></div>
      ${discount > 0 ? `<div class="summary-row" style="color:var(--success);"><span>Discount (KMART10 - 10%)</span><span>−${formatRs(discount)}</span></div>` : ""}
      <div class="summary-row"><span>Delivery (Mumbai)</span><span>${shipping === 0 ? '<strong style="color:var(--success);">FREE</strong>' : formatRs(shipping)}</span></div>
      <div class="summary-row total"><span>Total Payable</span><span>${formatRs(total)}</span></div>
      <button type="button" class="btn btn-accent" id="proceed-checkout-btn" style="width:100%;margin-top:12px;">Proceed to Checkout</button>
    `;

    body.querySelectorAll("[data-cart-dec]").forEach((btn) =>
      btn.addEventListener("click", () => updateCartItemQty(btn.dataset.cartDec, -1))
    );
    body.querySelectorAll("[data-cart-inc]").forEach((btn) =>
      btn.addEventListener("click", () => updateCartItemQty(btn.dataset.cartInc, 1))
    );
    document.getElementById("cart-promo-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const code = document.getElementById("cart-promo-input").value.trim().toUpperCase();
      if (code === "KMART10") {
        state.promoApplied = true;
        saveState();
        renderCartUI();
        showToast("KMART10 applied! 10% off your order.");
      } else {
        showToast("Invalid code. Try KMART10 for 10% off!");
      }
    });
    document.getElementById("proceed-checkout-btn").addEventListener("click", openCheckoutModal);
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const product = DATA.products.find((p) => p.id === productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast(`Saved ${product ? product.name : "item"} to Wishlist`);
    } else {
      state.wishlist.splice(idx, 1);
      showToast("Removed from Wishlist");
    }
    saveState();
    renderWishlistUI();
    renderProductsGrid();
    if (state.currentView === "pdp") renderPDP();
  }

  function renderWishlistUI() {
    document.getElementById("wishlist-badge").textContent = state.wishlist.length;
    document.getElementById("wishlist-drawer-count").textContent = state.wishlist.length;
    const body = document.getElementById("wishlist-drawer-body");

    if (!state.wishlist.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:48px 16px;">
          <div style="font-size:2.2rem;margin-bottom:10px;">♡</div>
          <h4 style="font-family:var(--font-heading);margin-bottom:6px;">No saved items yet</h4>
          <p style="font-size:0.88rem;color:var(--text-muted);">Tap the heart icon on any K MART product to save it here.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const p = DATA.products.find((x) => x.id === id);
        if (!p) return "";
        return `
          <div class="cart-item">
            <img src="${escapeHtml(p.images[0].src)}" alt="${escapeHtml(p.name)}" />
            <div class="cart-item-info">
              <div class="cart-item-title">${escapeHtml(p.name)}</div>
              <div class="cart-item-meta">${formatRs(p.price)} for ${escapeHtml(p.unitLabel)}</div>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn btn-primary btn-sm" data-wish-move="${escapeHtml(p.id)}">Add to Cart</button>
                <button type="button" class="btn btn-outline btn-sm" data-wish-remove="${escapeHtml(p.id)}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    body.querySelectorAll("[data-wish-move]").forEach((btn) =>
      btn.addEventListener("click", () => {
        addItemToCart({ productId: btn.dataset.wishMove, qty: 1 });
        openDrawer("cart-drawer");
      })
    );
    body.querySelectorAll("[data-wish-remove]").forEach((btn) =>
      btn.addEventListener("click", () => toggleWishlist(btn.dataset.wishRemove))
    );
  }

  /* ------------------------------------------------------------------------
     Checkout, Auth, Track Order & Static Sections
     ------------------------------------------------------------------------ */
  function openCheckoutModal() {
    if (!state.cart.length) {
      showToast("Your cart is empty.");
      return;
    }
    const { total, totalItems } = calculateCartTotals();
    const body = document.getElementById("checkout-modal-body");

    body.innerHTML = `
      <form id="checkout-form">
        <div class="form-field">
          <label for="co-mode">Delivery Method</label>
          <select id="co-mode">
            <option value="Home / Office Delivery">Home / Office Delivery (Mumbai Same-Day / Pan-India)</option>
            <option value="Ghatkopar Store Pickup">Self Pickup — Ghatkopar (East), Mumbai (Free)</option>
          </select>
        </div>
        <div class="form-field">
          <label for="co-name">Full Name</label>
          <input type="text" id="co-name" value="${state.user ? escapeHtml(state.user.name) : ""}" placeholder="Your full name" required />
        </div>
        <div class="form-field">
          <label for="co-phone">Mobile Number (WhatsApp Updates)</label>
          <input type="tel" id="co-phone" value="${state.user ? escapeHtml(state.user.contact) : ""}" placeholder="+91 98XXXXXXXX" required />
        </div>
        <div class="form-field">
          <label for="co-address">Delivery Address &amp; Pincode</label>
          <textarea id="co-address" rows="2" placeholder="Flat/Shop, Street, Area, City, Pincode" required></textarea>
        </div>
        <div class="form-field">
          <label for="co-payment">Payment Option</label>
          <select id="co-payment">
            <option value="UPI (GPay / PhonePe / Paytm)">UPI (GPay / PhonePe / Paytm)</option>
            <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
            <option value="Credit / Debit Card / NetBanking">Credit / Debit Card / NetBanking</option>
          </select>
        </div>
        <div style="background:var(--bg-subtle);padding:12px;border-radius:8px;margin-bottom:14px;display:flex;justify-content:space-between;font-weight:700;">
          <span>Order Total (${totalItems} items)</span>
          <span style="color:var(--primary);">${formatRs(total)}</span>
        </div>
        <button type="submit" class="btn btn-accent" style="width:100%;">Confirm Order</button>
      </form>
    `;

    openModal("checkout-modal");

    document.getElementById("checkout-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const orderId = "KM-2026-" + Math.floor(1000 + Math.random() * 9000);
      const mode = document.getElementById("co-mode").value;
      state.orders[orderId] = {
        id: orderId,
        date: "16 Dec 2026",
        status: mode.includes("Pickup")
          ? "Ready for Counter Pickup at Ghatkopar (East)"
          : "Order Confirmed — Packing for Dispatch",
        mode,
        total,
        itemsCount: totalItems
      };
      state.cart = [];
      state.promoApplied = false;
      saveState();
      renderCartUI();

      body.innerHTML = `
        <div style="text-align:center;padding:12px 4px;">
          <div style="width:56px;height:56px;border-radius:50%;background:var(--success-bg);color:var(--success);display:flex;align-items:center;justify-content:center;font-size:1.8rem;margin:0 auto 14px;">✓</div>
          <h4 style="font-family:var(--font-heading);font-size:1.2rem;margin-bottom:6px;">Order Placed Successfully!</h4>
          <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:14px;">Your K MART Order ID is <strong style="color:var(--primary);">${orderId}</strong></p>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:18px;">You can track this Order ID anytime via 'Track Order' or reach us on WhatsApp at +91 81045 51891.</p>
          <button type="button" class="btn btn-primary" id="co-done-btn" style="width:100%;">Continue Shopping</button>
        </div>
      `;
      document.getElementById("co-done-btn").addEventListener("click", closeAllOverlays);
      showToast(`Order ${orderId} confirmed!`);
    });
  }

  function renderTestimonialsAndFAQ() {
    document.getElementById("testimonials-grid").innerHTML = DATA.testimonials
      .map((t) => {
        const initials = t.name
          .split(" ")
          .map((n) => n[0])
          .join("");
        return `
          <article class="testimonial-card">
            <div class="testimonial-stars">${"★".repeat(Math.floor(t.rating))}${t.rating % 1 ? "½" : ""}</div>
            <p class="testimonial-quote">"${escapeHtml(t.quote)}"</p>
            <div class="testimonial-author">
              <div class="author-avatar">${escapeHtml(initials)}</div>
              <div>
                <div class="author-name">${escapeHtml(t.name)}</div>
                <div class="author-meta">${escapeHtml(t.location)} · ${escapeHtml(t.product)}</div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const faqList = document.getElementById("faq-list");
    faqList.innerHTML = DATA.faqs
      .map(
        (f, i) => `
      <div class="faq-item ${i === 0 ? "open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${i === 0 ? "true" : "false"}">
          <span>${escapeHtml(f.q)}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer" style="${i === 0 ? "max-height:240px;" : ""}">
          <div class="faq-answer-inner">${escapeHtml(f.a)}</div>
        </div>
      </div>`
      )
      .join("");

    faqList.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.parentElement;
        const answer = item.querySelector(".faq-answer");
        const isOpen = item.classList.contains("open");
        faqList.querySelectorAll(".faq-item.open").forEach((openItem) => {
          openItem.classList.remove("open");
          openItem.querySelector(".faq-answer").style.maxHeight = null;
          openItem.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          answer.style.maxHeight = answer.scrollHeight + "px";
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function updateAuthButton() {
    const label = document.getElementById("auth-btn-label");
    label.textContent = state.user ? `Hi, ${state.user.name.split(" ")[0]}` : "Login / Signup";
  }

  /* ------------------------------------------------------------------------
     Global Event Listeners & Hash Routing
     ------------------------------------------------------------------------ */
  function bindGlobalEvents() {
    // Delegated clicks for category filters, PDP opening, quick-add & wishlist
    document.addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        closeAllOverlays();
        selectCategory(catBtn.dataset.cat, true);
        return;
      }

      const wishBtn = e.target.closest("[data-wishlist-id]");
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.wishlistId);
        return;
      }

      const quickAdd = e.target.closest("[data-quick-add]");
      if (quickAdd) {
        e.stopPropagation();
        addItemToCart({ productId: quickAdd.dataset.quickAdd, qty: 1 });
        return;
      }

      const pdpTrigger = e.target.closest("[data-open-pdp]");
      if (pdpTrigger) {
        openProductPage(pdpTrigger.dataset.openPdp);
      }
    });

    // Search predictive dropdown + submit
    const searchInput = document.getElementById("search-input");
    const searchDropdown = document.getElementById("search-dropdown");

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchDropdown.classList.remove("open");
        return;
      }
      const matches = DATA.products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.circleTag.toLowerCase().includes(q)
        )
        .slice(0, 6);

      if (!matches.length) {
        searchDropdown.innerHTML = `<div style="padding:14px;font-size:0.88rem;color:var(--text-muted);">No products matching "${escapeHtml(searchInput.value)}"</div>`;
      } else {
        searchDropdown.innerHTML = matches
          .map(
            (p) => `
          <button type="button" class="search-result-item" data-search-slug="${escapeHtml(p.slug)}">
            <img src="${escapeHtml(p.images[0].src)}" alt="${escapeHtml(p.name)}" />
            <div class="search-result-meta">
              <div class="search-result-title">${escapeHtml(p.name)}</div>
              <div class="search-result-sub">${escapeHtml(p.category)}</div>
            </div>
            <div class="search-result-price">${formatRs(p.price)}</div>
          </button>`
          )
          .join("");
      }
      searchDropdown.classList.add("open");
    });

    searchDropdown.addEventListener("click", (e) => {
      const item = e.target.closest("[data-search-slug]");
      if (item) {
        searchDropdown.classList.remove("open");
        openProductPage(item.dataset.searchSlug);
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".header-search")) {
        searchDropdown.classList.remove("open");
      }
    });

    document.getElementById("search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      searchDropdown.classList.remove("open");
      state.searchQuery = searchInput.value;
      state.activeCategory = "All";
      if (state.currentView !== "home") navigateHome();
      renderNavigation();
      renderCatalogFilterPills();
      renderProductsGrid();
      document.getElementById("catalog-section").scrollIntoView({ behavior: "smooth" });
    });

    // Sort & Hero CTAs
    document.getElementById("catalog-sort").addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderProductsGrid();
    });

    document.getElementById("hero-shop-now").addEventListener("click", () => {
      selectCategory("All", true);
    });
    document.getElementById("hero-best-sellers").addEventListener("click", () => {
      selectCategory("Best Sellers", true);
    });
    document.getElementById("reset-filter-top").addEventListener("click", () => {
      selectCategory("All", true);
    });

    document.getElementById("brand-home-link").addEventListener("click", (e) => {
      e.preventDefault();
      navigateHome();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Sticky mobile ATC button
    document.getElementById("sticky-atc-btn").addEventListener("click", () => addPDPToCart(false));

    // Drawer / Modal Openers
    document.getElementById("cart-open-btn").addEventListener("click", () => openDrawer("cart-drawer"));
    document.getElementById("cart-close-btn").addEventListener("click", closeAllOverlays);
    document.getElementById("wishlist-open-btn").addEventListener("click", () => openDrawer("wishlist-drawer"));
    document.getElementById("wishlist-close-btn").addEventListener("click", closeAllOverlays);
    document.getElementById("mobile-menu-open").addEventListener("click", () => openDrawer("mobile-drawer"));
    document.getElementById("mobile-menu-close").addEventListener("click", closeAllOverlays);
    document.getElementById("auth-open-btn").addEventListener("click", () => openModal("auth-modal"));
    document.getElementById("open-bulk-modal-btn").addEventListener("click", () => openModal("bulk-modal"));

    const openTrack = () => {
      openModal("track-modal");
      document.getElementById("track-result").innerHTML =
        `<span style="color:var(--text-muted);">Try sample Order ID: <strong>KM-2026-4812</strong></span>`;
    };
    document.getElementById("top-track-btn").addEventListener("click", openTrack);
    document.getElementById("footer-track-btn").addEventListener("click", openTrack);
    document.getElementById("mobile-track-btn").addEventListener("click", openTrack);

    // Forms
    document.getElementById("auth-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.user = {
        name: document.getElementById("auth-name").value.trim(),
        contact: document.getElementById("auth-contact").value.trim()
      };
      saveState();
      updateAuthButton();
      closeAllOverlays();
      showToast(`Welcome to K MART, ${state.user.name}!`);
    });

    document.getElementById("track-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("track-order-input").value.trim().toUpperCase();
      const order = state.orders[id];
      const box = document.getElementById("track-result");
      if (!order) {
        box.innerHTML = `<div style="padding:12px;background:#FEF2F2;color:var(--danger);border-radius:8px;">Order ID <strong>${escapeHtml(id)}</strong> not found. Try <strong>KM-2026-4812</strong> or call +91 81045 51891.</div>`;
        return;
      }
      box.innerHTML = `
        <div style="padding:14px;background:var(--primary-light);border:1px solid #BFDBFE;border-radius:10px;">
          <div style="font-weight:700;color:var(--primary-dark);margin-bottom:4px;">Order ${escapeHtml(order.id)}</div>
          <div><strong>Status:</strong> ${escapeHtml(order.status)}</div>
          <div><strong>Date:</strong> ${escapeHtml(order.date)} · <strong>Total:</strong> ${formatRs(order.total)}</div>
        </div>
      `;
    });

    document.getElementById("bulk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const company = document.getElementById("bulk-company").value.trim();
      const phone = document.getElementById("bulk-phone").value.trim();
      const items = document.getElementById("bulk-items").value.trim();
      const msg = `Hi K MART, Bulk Quote Request from ${company} (${phone}): ${items}`;
      window.open(`https://wa.me/${DATA.brand.phoneRaw}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      closeAllOverlays();
      showToast("Opening WhatsApp with your quote details!");
    });

    document.getElementById("newsletter-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("newsletter-email").value.trim();
      if (!email) return;
      document.getElementById("newsletter-feedback").innerHTML =
        `✓ Subscribed (${escapeHtml(email)})! Use code <strong>KMART10</strong> in your cart for 10% off your first order.`;
      document.getElementById("newsletter-email").value = "";
      showToast("10% off code KMART10 unlocked!");
    });

    // Hash routing support
    window.addEventListener("hashchange", handleHashRoute);
  }

  function handleHashRoute() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#product/")) {
      const slug = hash.replace("#product/", "").trim();
      openProductPage(slug, false);
    } else if (state.currentView === "pdp") {
      navigateHome(false);
    }
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    loadState();
    renderNavigation();
    renderCategoryCircles();
    renderCatalogFilterPills();
    renderProductsGrid();
    renderTestimonialsAndFAQ();
    renderCartUI();
    renderWishlistUI();
    updateAuthButton();
    bindGlobalEvents();
    handleHashRoute();
  }

  init();
})();
