import gamesData from './gamesData.js';

// Application State
const state = {
  cart: [], // items: { gameId, quantity }
  activeGenre: 'all',
  searchQuery: '',
  sortBy: 'featured',
  visibleCount: 24,
  pageSize: 24,
  currentDetailedGame: null
};

// Fallback image in case an external CDN is unavailable
const FALLBACK_COVER = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800';

// DOM Elements
const dom = {
  // Navigation & Search
  navSearchInput: document.getElementById('nav-search-input'),
  cartBtn: document.getElementById('cart-btn'),
  cartBadgeCount: document.getElementById('cart-badge-count'),
  mobileToggle: document.getElementById('mobile-toggle'),
  navLinks: document.querySelector('.nav-links'),
  
  // Hero Showcase
  heroBannerBg: document.getElementById('hero-banner-bg'),
  heroBannerBadge: document.getElementById('hero-banner-badge'),
  heroBannerTitle: document.getElementById('hero-banner-title'),
  heroBannerTagline: document.getElementById('hero-banner-tagline'),
  heroBannerPrice: document.getElementById('hero-banner-price'),
  heroBannerOldPrice: document.getElementById('hero-banner-old-price'),
  heroBannerRating: document.getElementById('hero-banner-rating'),
  heroBuyBtn: document.getElementById('hero-buy-btn'),
  heroDetailsBtn: document.getElementById('hero-details-btn'),
  
  // Catalog / Filter / Toolbar
  genreFiltersContainer: document.getElementById('genre-filters-container'),
  gamesGridContainer: document.getElementById('games-grid-container'),
  catalogSortSelect: document.getElementById('catalog-sort-select'),
  showingCountEl: document.getElementById('showing-count'),
  totalCountEl: document.getElementById('total-count'),
  loadMoreContainer: document.getElementById('load-more-container'),
  loadMoreBtn: document.getElementById('load-more-btn'),
  loadMoreRemaining: document.getElementById('load-more-remaining'),
  loadAllBtn: document.getElementById('load-all-btn'),
  
  // Cart Drawer
  shoppingCartDrawer: document.getElementById('shopping-cart-drawer'),
  cartOverlayBackdrop: document.getElementById('cart-overlay-backdrop'),
  cartCloseBtn: document.getElementById('cart-close-btn'),
  cartItemsList: document.getElementById('cart-items-list'),
  cartSubtotalVal: document.getElementById('cart-subtotal-val'),
  cartDiscountVal: document.getElementById('cart-discount-val'),
  cartTotalVal: document.getElementById('cart-total-val'),
  cartCheckoutBtn: document.getElementById('cart-checkout-btn'),
  cartShopNowBtn: document.getElementById('cart-shop-now-btn'),
  
  // Detailed Game Modal
  gameDetailModal: document.getElementById('game-detail-modal'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  modalGameBanner: document.getElementById('modal-game-banner'),
  modalGameTitle: document.getElementById('modal-game-title'),
  modalGameGenre: document.getElementById('modal-game-genre'),
  modalGameDesc: document.getElementById('modal-game-desc'),
  modalGameGallery: document.getElementById('modal-game-gallery'),
  modalGameReviews: document.getElementById('modal-game-reviews'),
  modalSidebarPrice: document.getElementById('modal-sidebar-price'),
  modalSidebarOldPrice: document.getElementById('modal-sidebar-old-price'),
  modalBtnBuy: document.getElementById('modal-btn-buy'),
  modalMetaDev: document.getElementById('modal-meta-dev'),
  modalMetaDate: document.getElementById('modal-meta-date'),
  modalMetaPlatforms: document.getElementById('modal-meta-platforms'),
  
  // System Specs Tabs
  specsTabMin: document.getElementById('specs-tab-min'),
  specsTabRec: document.getElementById('specs-tab-rec'),
  specsContentMinimum: document.getElementById('specs-content-minimum'),
  specsContentRecommended: document.getElementById('specs-content-recommended'),
  specMinOs: document.getElementById('spec-min-os'),
  specMinCpu: document.getElementById('spec-min-cpu'),
  specMinRam: document.getElementById('spec-min-ram'),
  specMinGpu: document.getElementById('spec-min-gpu'),
  specMinStorage: document.getElementById('spec-min-storage'),
  specRecOs: document.getElementById('spec-rec-os'),
  specRecCpu: document.getElementById('spec-rec-cpu'),
  specRecRam: document.getElementById('spec-rec-ram'),
  specRecGpu: document.getElementById('spec-rec-gpu'),
  specRecStorage: document.getElementById('spec-rec-storage'),
  
  // Checkout Modal
  checkoutModal: document.getElementById('checkout-modal'),
  checkoutCloseBtn: document.getElementById('checkout-close-btn'),
  checkoutFormView: document.getElementById('checkout-form-view'),
  checkoutFormElement: document.getElementById('checkout-form-element'),
  checkoutSummaryItems: document.getElementById('checkout-summary-items'),
  checkoutSubtotalVal: document.getElementById('checkout-subtotal-val'),
  checkoutDiscountVal: document.getElementById('checkout-discount-val'),
  checkoutTotalVal: document.getElementById('checkout-total-val'),
  checkoutSubmitBtn: document.getElementById('checkout-submit-btn'),
  
  // Checkout Success View
  checkoutSuccessView: document.getElementById('checkout-success-view'),
  successBuyerName: document.getElementById('success-buyer-name'),
  successBuyerEmail: document.getElementById('success-buyer-email'),
  successKeysList: document.getElementById('success-keys-list'),
  successContinueBtn: document.getElementById('success-continue-btn'),
  
  // Notification Toast
  toastContainer: document.getElementById('toast-notification-container')
};

// Initial Setup
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  loadHeroGame();
  renderCatalog();
  updateCartUI();
});

// Event Listeners Configuration
function setupEventListeners() {
  // Mobile menu toggle
  const navDock = document.querySelector('.nav-dock');
  if (dom.mobileToggle && navDock) {
    dom.mobileToggle.addEventListener('click', () => {
      dom.mobileToggle.classList.toggle('active');
      navDock.classList.toggle('active');
    });
  }

  // Navigation Links Active State & Smooth Scroll
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
      item.classList.add('active');
      if (navDock && navDock.classList.contains('active')) {
        navDock.classList.remove('active');
        if (dom.mobileToggle) dom.mobileToggle.classList.remove('active');
      }
    });
  });

  // Deals Navbar Pill Link
  const dealsLink = document.getElementById('nav-deals-link');
  if (dealsLink) {
    dealsLink.addEventListener('click', (e) => {
      e.preventDefault();
      state.sortBy = 'discount-desc';
      if (dom.catalogSortSelect) dom.catalogSortSelect.value = 'discount-desc';
      renderCatalog();
      const storeSection = document.getElementById('store');
      if (storeSection) {
        storeSection.scrollIntoView({ behavior: 'smooth' });
      }
      showToast("Filtered by biggest game discounts!");
    });
  }

  // Global Keyboard Shortcut: '/' focuses search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      if (dom.navSearchInput) {
        dom.navSearchInput.focus();
        dom.navSearchInput.select();
      }
    }
  });

  // Search Filter
  if (dom.navSearchInput) {
    dom.navSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.toLowerCase().trim();
      state.visibleCount = state.pageSize;
      renderCatalog();
    });
  }

  // Genre Filters Tab list
  if (dom.genreFiltersContainer) {
    dom.genreFiltersContainer.addEventListener('click', (e) => {
      const targetButton = e.target.closest('.filter-btn');
      if (!targetButton) return;
      
      // Set active button
      dom.genreFiltersContainer.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      targetButton.classList.add('active');
      targetButton.setAttribute('aria-selected', 'true');
      
      // Update State & Render
      state.activeGenre = targetButton.dataset.genre;
      state.visibleCount = state.pageSize;
      renderCatalog();
    });
  }

  // Sort Selection
  if (dom.catalogSortSelect) {
    dom.catalogSortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });
  }

  // Load More Button
  if (dom.loadMoreBtn) {
    dom.loadMoreBtn.addEventListener('click', () => {
      state.visibleCount += state.pageSize;
      renderCatalog();
    });
  }

  // Load All Button
  if (dom.loadAllBtn) {
    dom.loadAllBtn.addEventListener('click', () => {
      state.visibleCount = 99999;
      renderCatalog();
    });
  }

  // Cart Drawer open/close
  if (dom.cartBtn) dom.cartBtn.addEventListener('click', openCartDrawer);
  if (dom.cartCloseBtn) dom.cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (dom.cartOverlayBackdrop) dom.cartOverlayBackdrop.addEventListener('click', closeCartDrawer);
  
  if (dom.cartShopNowBtn) {
    dom.cartShopNowBtn.addEventListener('click', () => {
      closeCartDrawer();
      window.location.hash = '#store';
    });
  }

  // Checkout Modal triggers
  if (dom.cartCheckoutBtn) dom.cartCheckoutBtn.addEventListener('click', openCheckoutModal);
  if (dom.checkoutCloseBtn) dom.checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
  
  // Checkout Form Submission
  if (dom.checkoutFormElement) {
    dom.checkoutFormElement.addEventListener('submit', (e) => {
      e.preventDefault();
      processCheckout();
    });
  }

  if (dom.successContinueBtn) {
    dom.successContinueBtn.addEventListener('click', () => {
      closeCheckoutModal();
      window.location.hash = '#store';
    });
  }

  // Game Details Modal controls
  if (dom.modalCloseBtn) dom.modalCloseBtn.addEventListener('click', closeGameDetailModal);
  
  // Click overlay to close details
  if (dom.gameDetailModal) {
    dom.gameDetailModal.addEventListener('click', (e) => {
      if (e.target === dom.gameDetailModal) {
        closeGameDetailModal();
      }
    });
  }

  // Specs Tabs Switching
  if (dom.specsTabMin && dom.specsTabRec) {
    dom.specsTabMin.addEventListener('click', () => {
      dom.specsTabMin.classList.add('active');
      dom.specsTabRec.classList.remove('active');
      dom.specsContentMinimum.classList.add('active');
      dom.specsContentRecommended.classList.remove('active');
    });

    dom.specsTabRec.addEventListener('click', () => {
      dom.specsTabRec.classList.add('active');
      dom.specsTabMin.classList.remove('active');
      dom.specsContentRecommended.classList.add('active');
      dom.specsContentMinimum.classList.remove('active');
    });
  }

  // Hero Showcase actions
  const featuredGame = gamesData[0];
  if (dom.heroBuyBtn && featuredGame) {
    dom.heroBuyBtn.addEventListener('click', () => {
      addToCart(featuredGame.id);
    });
  }
  if (dom.heroDetailsBtn && featuredGame) {
    dom.heroDetailsBtn.addEventListener('click', () => {
      openGameDetailModal(featuredGame);
    });
  }
}

// ----------------------------------------------------
// HERO SHOWCASE LOADER
// ----------------------------------------------------
function loadHeroGame() {
  const featuredGame = gamesData[0]; // Black Myth: Wukong or Forza Horizon
  if (!featuredGame) return;
  
  dom.heroBannerBg.src = featuredGame.heroImage;
  dom.heroBannerBg.alt = `${featuredGame.title} banner`;
  dom.heroBannerBg.onerror = () => { dom.heroBannerBg.src = FALLBACK_COVER; };
  dom.heroBannerTitle.textContent = featuredGame.title;
  dom.heroBannerTagline.textContent = featuredGame.tagline;
  
  if (featuredGame.discount > 0) {
    const finalPrice = featuredGame.price * (1 - featuredGame.discount / 100);
    dom.heroBannerPrice.textContent = `$${finalPrice.toFixed(2)}`;
    dom.heroBannerOldPrice.textContent = `$${featuredGame.price.toFixed(2)}`;
    dom.heroBannerOldPrice.style.display = 'inline';
    dom.heroBannerBadge.textContent = `${featuredGame.discount}% OFF`;
  } else {
    dom.heroBannerPrice.textContent = `$${featuredGame.price.toFixed(2)}`;
    dom.heroBannerOldPrice.style.display = 'none';
    dom.heroBannerBadge.textContent = 'Featured Game';
  }
  
  dom.heroBannerRating.textContent = featuredGame.rating;
}

// ----------------------------------------------------
// CATALOG FILTERING & SORTING HELPER
// ----------------------------------------------------
function getFilteredAndSortedGames() {
  const filtered = gamesData.filter(game => {
    const matchesGenre = state.activeGenre === 'all' || game.genre.toLowerCase() === state.activeGenre.toLowerCase();
    const q = state.searchQuery.toLowerCase();
    const matchesSearch = !q ||
      game.title.toLowerCase().includes(q) ||
      game.genre.toLowerCase().includes(q) ||
      game.developer.toLowerCase().includes(q) ||
      (game.platforms && game.platforms.some(p => p.toLowerCase().includes(q)));
    return matchesGenre && matchesSearch;
  });

  const sorted = [...filtered];

  switch (state.sortBy) {
    case 'rating-desc':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'discount-desc':
      sorted.sort((a, b) => b.discount - a.discount);
      break;
    case 'price-asc':
      sorted.sort((a, b) => {
        const pA = a.discount > 0 ? a.price * (1 - a.discount / 100) : a.price;
        const pB = b.discount > 0 ? b.price * (1 - b.discount / 100) : b.price;
        return pA - pB;
      });
      break;
    case 'price-desc':
      sorted.sort((a, b) => {
        const pA = a.discount > 0 ? a.price * (1 - a.discount / 100) : a.price;
        const pB = b.discount > 0 ? b.price * (1 - b.discount / 100) : b.price;
        return pB - pA;
      });
      break;
    case 'title-asc':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      // Keep natural order (Featured)
      break;
  }

  return sorted;
}

// ----------------------------------------------------
// CATALOG RENDER & PAGINATION
// ----------------------------------------------------
function renderCatalog() {
  dom.gamesGridContainer.innerHTML = '';
  
  const allFilteredGames = getFilteredAndSortedGames();
  const totalCount = allFilteredGames.length;
  const visibleGames = allFilteredGames.slice(0, state.visibleCount);
  const currentShown = visibleGames.length;

  // Update Status & Counter
  if (dom.showingCountEl) dom.showingCountEl.textContent = currentShown;
  if (dom.totalCountEl) dom.totalCountEl.textContent = totalCount;

  // Empty State
  if (totalCount === 0) {
    dom.gamesGridContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <i class="fa-solid fa-gamepad" style="font-size: 48px; margin-bottom: 16px; opacity: 0.25;"></i>
        <h3 style="color: white; margin-bottom: 8px;">No games found</h3>
        <p>No games match your current filter or search criteria. Try a different keyword or category!</p>
      </div>
    `;
    if (dom.loadMoreContainer) dom.loadMoreContainer.style.display = 'none';
    return;
  }

  // Render Game Cards
  visibleGames.forEach(game => {
    const finalPrice = game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price;
    const card = document.createElement('article');
    card.className = 'game-card';
    card.id = `game-card-${game.id}`;
    
    // Build platforms list icons
    let platformIcons = '';
    if (game.platforms) {
      game.platforms.forEach(plat => {
        if (plat.includes('PC')) platformIcons += '<i class="fa-brands fa-windows" title="PC"></i> ';
        if (plat.includes('PS5')) platformIcons += '<i class="fa-brands fa-playstation" title="PlayStation 5"></i> ';
        if (plat.includes('Xbox')) platformIcons += '<i class="fa-brands fa-xbox" title="Xbox Series X"></i> ';
        if (plat.includes('Switch')) platformIcons += '<i class="fa-solid fa-gamepad" title="Nintendo Switch"></i> ';
      });
    }

    card.innerHTML = `
      <div class="game-card-img-container" style="cursor: pointer;">
        ${game.discount > 0 ? `<span class="game-discount-badge">-${game.discount}%</span>` : ''}
        <span class="game-rating-badge"><i class="fa-solid fa-star"></i> ${game.rating}</span>
        <img class="game-card-img" src="${game.cover}" alt="${game.title} Cover" loading="lazy">
      </div>
      <div class="game-card-info">
        <span class="game-card-genre">${game.genre}</span>
        <h3 class="game-card-title" style="cursor: pointer;">${game.title}</h3>
        <div class="game-card-platforms">
          ${platformIcons}
        </div>
        <div class="game-card-footer">
          <div class="game-card-price-container">
            <span class="game-card-price">${finalPrice === 0 ? 'Free' : `$${finalPrice.toFixed(2)}`}</span>
            ${game.discount > 0 && game.price > 0 ? `<span class="game-card-old-price">$${game.price.toFixed(2)}</span>` : ''}
          </div>
          <button class="game-card-btn-add" aria-label="Add ${game.title} to cart">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    `;

    // Resilient image error handling
    const cardImg = card.querySelector('.game-card-img');
    cardImg.onerror = () => {
      cardImg.src = FALLBACK_COVER;
    };

    // Hook click actions
    const detailsTriggerElements = card.querySelectorAll('.game-card-img-container, .game-card-title');
    detailsTriggerElements.forEach(el => {
      el.addEventListener('click', () => openGameDetailModal(game));
    });

    const addBtn = card.querySelector('.game-card-btn-add');
    addBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(game.id);
    });

    dom.gamesGridContainer.appendChild(card);
  });

  // Handle Load More Container visibility
  if (dom.loadMoreContainer) {
    const remaining = totalCount - currentShown;
    if (remaining > 0) {
      dom.loadMoreContainer.style.display = 'flex';
      if (dom.loadMoreRemaining) dom.loadMoreRemaining.textContent = remaining;
    } else {
      dom.loadMoreContainer.style.display = 'none';
    }
  }
}

// ----------------------------------------------------
// CART STATE ACTIONS & UI UPDATE
// ----------------------------------------------------
function openCartDrawer() {
  dom.shoppingCartDrawer.classList.add('active');
  dom.cartOverlayBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden'; // prevent scroll
}

function closeCartDrawer() {
  dom.shoppingCartDrawer.classList.remove('active');
  dom.cartOverlayBackdrop.classList.remove('active');
  document.body.style.overflow = '';
}

function addToCart(gameId) {
  const existingItem = state.cart.find(item => item.gameId === gameId);
  const game = gamesData.find(g => g.id === gameId);
  if (!game) return;
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ gameId, quantity: 1 });
  }

  showToast(`Added "${game.title}" to cart!`);
  updateCartUI();
}

function removeFromCart(gameId) {
  const game = gamesData.find(g => g.id === gameId);
  state.cart = state.cart.filter(item => item.gameId !== gameId);
  showToast(`Removed "${game ? game.title : 'item'}" from cart.`, true);
  updateCartUI();
}

function updateQuantity(gameId, change) {
  const item = state.cart.find(item => item.gameId === gameId);
  if (!item) return;
  
  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(gameId);
  } else {
    updateCartUI();
  }
}

function calculateCartTotals() {
  let subtotal = 0;
  let totalDiscount = 0;
  let total = 0;

  state.cart.forEach(item => {
    const game = gamesData.find(g => g.id === item.gameId);
    if (!game) return;

    const originalPrice = game.price * item.quantity;
    const finalPrice = (game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price) * item.quantity;

    subtotal += originalPrice;
    totalDiscount += (originalPrice - finalPrice);
    total += finalPrice;
  });

  return { subtotal, totalDiscount, total };
}

function updateCartUI() {
  // Update badge count
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  dom.cartBadgeCount.textContent = totalCount;
  dom.cartBadgeCount.style.display = totalCount > 0 ? 'flex' : 'none';

  // Populating list
  dom.cartItemsList.innerHTML = '';
  
  if (state.cart.length === 0) {
    dom.cartItemsList.innerHTML = `
      <div class="cart-empty-message">
        <i class="fa-solid fa-shopping-cart"></i>
        <p>Your cart is empty.</p>
        <button class="btn btn-secondary btn-sm" id="cart-shop-now-btn">Shop Now</button>
      </div>
    `;
    
    const shopNowBtn = dom.cartItemsList.querySelector('#cart-shop-now-btn');
    if (shopNowBtn) {
      shopNowBtn.addEventListener('click', () => {
        closeCartDrawer();
        window.location.hash = '#store';
      });
    }

    dom.cartCheckoutBtn.disabled = true;
    dom.cartCheckoutBtn.style.opacity = '0.5';
    dom.cartCheckoutBtn.style.pointerEvents = 'none';
  } else {
    dom.cartCheckoutBtn.disabled = false;
    dom.cartCheckoutBtn.style.opacity = '1';
    dom.cartCheckoutBtn.style.pointerEvents = 'auto';

    state.cart.forEach(item => {
      const game = gamesData.find(g => g.id === item.gameId);
      if (!game) return;

      const finalPrice = game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price;
      const cartItemEl = document.createElement('div');
      cartItemEl.className = 'cart-item';
      cartItemEl.innerHTML = `
        <img src="${game.cover}" alt="${game.title}" class="cart-item-img" onerror="this.src='${FALLBACK_COVER}'">
        <div class="cart-item-details">
          <h4 class="cart-item-title">${game.title}</h4>
          <div class="cart-item-price">${finalPrice === 0 ? 'Free' : `$${finalPrice.toFixed(2)}`}</div>
          <div class="cart-item-quantity">
            <button class="qty-btn dec-qty" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn inc-qty" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
        <button class="cart-item-remove" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i></button>
      `;

      // Events
      cartItemEl.querySelector('.dec-qty').addEventListener('click', () => updateQuantity(item.gameId, -1));
      cartItemEl.querySelector('.inc-qty').addEventListener('click', () => updateQuantity(item.gameId, 1));
      cartItemEl.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(item.gameId));

      dom.cartItemsList.appendChild(cartItemEl);
    });
  }

  // Totals calculations
  const { subtotal, totalDiscount, total } = calculateCartTotals();
  dom.cartSubtotalVal.textContent = `$${subtotal.toFixed(2)}`;
  dom.cartDiscountVal.textContent = `-$${totalDiscount.toFixed(2)}`;
  dom.cartTotalVal.textContent = `$${total.toFixed(2)}`;
}

// ----------------------------------------------------
// DETAILED GAME MODAL HANDLERS
// ----------------------------------------------------
function openGameDetailModal(game) {
  state.currentDetailedGame = game;

  dom.modalGameBanner.src = game.heroImage || game.cover;
  dom.modalGameBanner.alt = `${game.title} image`;
  dom.modalGameBanner.onerror = () => { dom.modalGameBanner.src = FALLBACK_COVER; };

  dom.modalGameTitle.textContent = game.title;
  dom.modalGameGenre.textContent = game.genre;
  dom.modalGameDesc.textContent = game.description;

  // Sidebar details
  const finalPrice = game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price;
  dom.modalSidebarPrice.textContent = finalPrice === 0 ? 'Free' : `$${finalPrice.toFixed(2)}`;
  if (game.discount > 0 && game.price > 0) {
    dom.modalSidebarOldPrice.textContent = `$${game.price.toFixed(2)}`;
    dom.modalSidebarOldPrice.style.display = 'inline';
  } else {
    dom.modalSidebarOldPrice.style.display = 'none';
  }

  dom.modalMetaDev.textContent = game.developer;
  dom.modalMetaDate.textContent = game.releaseDate;
  dom.modalMetaPlatforms.textContent = game.platforms ? game.platforms.join(', ') : 'PC';

  // Spec Sheets Data
  if (game.specs && game.specs.minimum) {
    dom.specMinOs.textContent = game.specs.minimum.os || 'Windows 10 64-bit';
    dom.specMinCpu.textContent = game.specs.minimum.cpu || 'Intel Core i5 / AMD Ryzen 5';
    dom.specMinRam.textContent = game.specs.minimum.ram || '8 GB RAM';
    dom.specMinGpu.textContent = game.specs.minimum.gpu || 'DirectX 11 compatible GPU';
    dom.specMinStorage.textContent = game.specs.minimum.storage || '50 GB space';
  }

  if (game.specs && game.specs.recommended) {
    dom.specRecOs.textContent = game.specs.recommended.os || 'Windows 10/11 64-bit';
    dom.specRecCpu.textContent = game.specs.recommended.cpu || 'Intel Core i7 / AMD Ryzen 7';
    dom.specRecRam.textContent = game.specs.recommended.ram || '16 GB RAM';
    dom.specRecGpu.textContent = game.specs.recommended.gpu || 'NVIDIA RTX 3060 / AMD RX 6700';
    dom.specRecStorage.textContent = game.specs.recommended.storage || '50 GB SSD';
  }

  // Reset specifications active tabs
  dom.specsTabMin.classList.add('active');
  dom.specsTabRec.classList.remove('active');
  dom.specsContentMinimum.classList.add('active');
  dom.specsContentRecommended.classList.remove('active');

  // Screenshots Gallery Populate
  dom.modalGameGallery.innerHTML = '';
  const screenshots = game.screenshots && game.screenshots.length > 0 ? game.screenshots : [game.cover];
  screenshots.forEach(src => {
    const img = document.createElement('img');
    img.className = 'gallery-img';
    img.src = src;
    img.alt = `${game.title} gameplay`;
    img.onerror = () => { img.src = FALLBACK_COVER; };
    img.addEventListener('click', () => {
      dom.modalGameBanner.src = src;
    });
    dom.modalGameGallery.appendChild(img);
  });

  // Populate Reviews List
  dom.modalGameReviews.innerHTML = '';
  if (game.reviews && game.reviews.length > 0) {
    game.reviews.forEach(rev => {
      const item = document.createElement('div');
      item.className = 'review-item';
      let stars = '';
      for (let i = 1; i <= 5; i++) {
        stars += i <= rev.rating ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
      }
      item.innerHTML = `
        <div class="review-header">
          <span class="review-author">${rev.author}</span>
          <span class="review-rating">${stars}</span>
        </div>
        <p class="review-comment">"${rev.comment}"</p>
      `;
      dom.modalGameReviews.appendChild(item);
    });
  } else {
    dom.modalGameReviews.innerHTML = '<p style="color: var(--text-muted);">No reviews yet. Be the first to leave a review!</p>';
  }

  // Re-bind click event to Add to Cart inside modal
  const newBuyBtn = dom.modalBtnBuy.cloneNode(true);
  dom.modalBtnBuy.parentNode.replaceChild(newBuyBtn, dom.modalBtnBuy);
  dom.modalBtnBuy = newBuyBtn;
  dom.modalBtnBuy.addEventListener('click', () => {
    addToCart(game.id);
  });

  // Open modal animation
  dom.gameDetailModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeGameDetailModal() {
  dom.gameDetailModal.classList.remove('active');
  if (!dom.shoppingCartDrawer.classList.contains('active')) {
    document.body.style.overflow = '';
  }
}

// ----------------------------------------------------
// SECURE CHECKOUT & SYSTEM FLOW
// ----------------------------------------------------
function openCheckoutModal() {
  closeCartDrawer();
  
  // Set View Elements
  dom.checkoutFormView.style.display = 'block';
  dom.checkoutSuccessView.style.display = 'none';

  // Render summaries
  dom.checkoutSummaryItems.innerHTML = '';
  state.cart.forEach(item => {
    const game = gamesData.find(g => g.id === item.gameId);
    if (!game) return;

    const finalPrice = (game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price) * item.quantity;
    const itemRow = document.createElement('div');
    itemRow.className = 'checkout-summary-item';
    itemRow.innerHTML = `
      <span>${game.title} x${item.quantity}</span>
      <span>$${finalPrice.toFixed(2)}</span>
    `;
    dom.checkoutSummaryItems.appendChild(itemRow);
  });

  const { subtotal, totalDiscount, total } = calculateCartTotals();
  dom.checkoutSubtotalVal.textContent = `$${subtotal.toFixed(2)}`;
  dom.checkoutDiscountVal.textContent = `-$${totalDiscount.toFixed(2)}`;
  dom.checkoutTotalVal.textContent = `$${total.toFixed(2)}`;

  // Display modal
  dom.checkoutModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  dom.checkoutModal.classList.remove('active');
  document.body.style.overflow = '';
}

function processCheckout() {
  const nameInput = dom.checkoutFormElement.querySelector('#checkout-name').value;
  const emailInput = dom.checkoutFormElement.querySelector('#checkout-email').value;
  
  if (!nameInput || !emailInput) {
    showToast("Please fill out all billing info.", true);
    return;
  }

  // Disable button and animate progress
  dom.checkoutSubmitBtn.disabled = true;
  dom.checkoutSubmitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Order...';

  // Simulate payment processing (1.5 seconds)
  setTimeout(() => {
    dom.successKeysList.innerHTML = '';
    state.cart.forEach(item => {
      const game = gamesData.find(g => g.id === item.gameId);
      if (!game) return;

      for (let i = 0; i < item.quantity; i++) {
        const keyItem = document.createElement('li');
        keyItem.style.display = 'flex';
        keyItem.style.justifyContent = 'space-between';
        
        const key = generateLicenseKey();
        keyItem.innerHTML = `
          <span style="color: var(--text-muted);">${game.title} (${i+1}):</span>
          <strong>${key}</strong>
        `;
        dom.successKeysList.appendChild(keyItem);
      }
    });

    // Populate Success Fields
    dom.successBuyerName.textContent = nameInput;
    dom.successBuyerEmail.textContent = emailInput;

    // Reset button style
    dom.checkoutSubmitBtn.disabled = false;
    dom.checkoutSubmitBtn.innerHTML = 'Complete Payment & Get Keys';

    // Switch views in modal
    dom.checkoutFormView.style.display = 'none';
    dom.checkoutSuccessView.style.display = 'flex';

    // Reset cart state
    state.cart = [];
    updateCartUI();
    dom.checkoutFormElement.reset();
    showToast("Payment successful! Games activated.");

  }, 1500);
}

function generateLicenseKey() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const segment = () => {
    let str = '';
    for (let i = 0; i < 4; i++) {
      str += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return str;
  };
  return `${segment()}-${segment()}-${segment()}-${segment()}`;
}

// ----------------------------------------------------
// DYNAMIC TOAST NOTIFICATIONS
// ----------------------------------------------------
function showToast(message, isError = false) {
  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'toast-error' : ''}`;
  toast.innerHTML = `
    <i class="fa-solid ${isError ? 'fa-triangle-exclamation' : 'fa-circle-check'}"></i>
    <span>${message}</span>
  `;

  dom.toastContainer.appendChild(toast);
  
  // Trigger transition
  setTimeout(() => {
    toast.classList.add('active');
  }, 10);

  // Clear toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('active');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}
