import gamesData from './gamesData.js';

// ====================================================
// CONFIGURATION & GLOBAL STATE
// ====================================================
const UPI_CONFIG = {
  vpa: 'chiragpatil1106@fam',
  payeeName: 'Chirag Patil',
  usdToInrRate: 85 // 1 USD = ₹85
};

const PROMO_CODES = {
  'CHIRAG50': { discountPercent: 50, label: 'Creator Special (50% OFF)' },
  'VEXORA20': { discountPercent: 20, label: 'Seasonal Pass (20% OFF)' },
  'GAMER10':  { discountPercent: 10, label: 'Gamer Welcome (10% OFF)' }
};

const state = {
  cart: [], // items: { gameId, quantity }
  activeGenre: 'all',
  searchQuery: '',
  sortBy: 'featured',
  visibleCount: 24,
  pageSize: 24,
  currentDetailedGame: null,
  currency: localStorage.getItem('vexora_currency') || 'INR', // 'INR' or 'USD'
  
  // Checkout Multi-step State
  checkoutStep: 1,
  currentOrderId: null,
  customerData: { name: '', email: '', phone: '' },
  appliedCoupon: null,
  upiTimerInterval: null,
  upiSecondsRemaining: 600,
  uploadedProofUrl: null,
  orderPollingInterval: null
};

// Fallback image in case an external CDN is unavailable
const FALLBACK_COVER = 'assets/hero_cyber_overdrive.png';

// DOM Elements Cache
const dom = {
  // Navigation & Controls
  navSearchInput: document.getElementById('nav-search-input'),
  cartBtn: document.getElementById('cart-btn'),
  cartBadgeCount: document.getElementById('cart-badge-count'),
  mobileToggle: document.getElementById('mobile-toggle'),
  navLinks: document.querySelector('.nav-links'),
  currencyToggleBtn: document.getElementById('currency-toggle-btn'),
  navLibraryBtn: document.getElementById('nav-library-btn'),
  libraryBadgeCount: document.getElementById('library-badge-count'),
  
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
  
  // Checkout Modal & Stepper
  checkoutModal: document.getElementById('checkout-modal'),
  checkoutCloseBtn: document.getElementById('checkout-close-btn'),
  
  // Step 1 Elements
  checkoutStep1: document.getElementById('checkout-step-1'),
  checkoutFormElement: document.getElementById('checkout-form-element'),
  checkoutNameInput: document.getElementById('checkout-name'),
  checkoutEmailInput: document.getElementById('checkout-email'),
  checkoutPhoneInput: document.getElementById('checkout-phone'),
  checkoutCouponInput: document.getElementById('checkout-coupon'),
  btnApplyCoupon: document.getElementById('btn-apply-coupon'),
  couponAppliedBadge: document.getElementById('coupon-applied-badge'),
  couponNameText: document.getElementById('coupon-name-text'),
  couponPercentText: document.getElementById('coupon-percent-text'),
  btnRemoveCoupon: document.getElementById('btn-remove-coupon'),
  btnGotoStep2: document.getElementById('btn-goto-step-2'),
  checkoutSummaryItems: document.getElementById('checkout-summary-items'),
  checkoutSubtotalVal: document.getElementById('checkout-subtotal-val'),
  checkoutDiscountVal: document.getElementById('checkout-discount-val'),
  checkoutCouponRow: document.getElementById('checkout-coupon-row'),
  checkoutCouponVal: document.getElementById('checkout-coupon-val'),
  checkoutTotalVal: document.getElementById('checkout-total-val'),
  checkoutInrEquiv: document.getElementById('checkout-inr-equiv'),
  
  // Step 2 Elements (UPI Gateway)
  checkoutStep2: document.getElementById('checkout-step-2'),
  upiDisplayVpa: document.getElementById('upi-display-vpa'),
  btnCopyVpa: document.getElementById('btn-copy-vpa'),
  upiPayableAmount: document.getElementById('upi-payable-amount'),
  btnCopyAmount: document.getElementById('btn-copy-amount'),
  upiTimerDigits: document.getElementById('upi-timer-digits'),
  upiTimerFill: document.getElementById('upi-timer-fill'),
  btnToggleDynamicQr: document.getElementById('btn-toggle-dynamic-qr'),
  btnToggleStaticQr: document.getElementById('btn-toggle-static-qr'),
  dynamicQrBox: document.getElementById('dynamic-qr-box'),
  staticQrBox: document.getElementById('static-qr-box'),
  upiDynamicQrCode: document.getElementById('upi-dynamic-qrcode'),
  qrInstructionAmt: document.getElementById('qr-instruction-amt'),
  btnBacktoStep1: document.getElementById('btn-backto-step-1'),
  btnGotoStep3: document.getElementById('btn-goto-step-3'),
  
  // App Chips
  chipGpay: document.getElementById('chip-gpay'),
  chipPhonepe: document.getElementById('chip-phonepe'),
  chipPaytm: document.getElementById('chip-paytm'),
  chipBhim: document.getElementById('chip-bhim'),
  chipGenericUpi: document.getElementById('chip-generic-upi'),
  
  // Step 3 Elements (UTR Verification)
  checkoutStep3: document.getElementById('checkout-step-3'),
  utrOrderIdDisplay: document.getElementById('utr-order-id-display'),
  utrAmountDisplay: document.getElementById('utr-amount-display'),
  utrFormElement: document.getElementById('utr-form-element'),
  utrInputNumber: document.getElementById('utr-input-number'),
  btnDemoAutofill: document.getElementById('btn-demo-autofill'),
  utrScreenshotUpload: document.getElementById('utr-screenshot-upload'),
  dropzonePrompt: document.getElementById('dropzone-prompt'),
  dropzonePreview: document.getElementById('dropzone-preview'),
  proofImgPreview: document.getElementById('proof-img-preview'),
  proofFileName: document.getElementById('proof-file-name'),
  btnRemoveProof: document.getElementById('btn-remove-proof'),
  verificationProgressBox: document.getElementById('verification-progress-box'),
  vstep1: document.getElementById('vstep-1'),
  vstep2: document.getElementById('vstep-2'),
  vstep3: document.getElementById('vstep-3'),
  vstepAmt: document.getElementById('vstep-amt'),
  btnBacktoStep2: document.getElementById('btn-backto-step-2'),
  btnVerifyUtr: document.getElementById('btn-verify-utr'),
  
  // Step 4 Elements (Success View)
  checkoutStep4: document.getElementById('checkout-step-4'),
  successOrderId: document.getElementById('success-order-id'),
  successBuyerName: document.getElementById('success-buyer-name'),
  successBuyerEmail: document.getElementById('success-buyer-email'),
  successUtrCode: document.getElementById('success-utr-code'),
  successTotalPaid: document.getElementById('success-total-paid'),
  successKeysList: document.getElementById('success-keys-list'),
  btnCopyAllKeys: document.getElementById('btn-copy-all-keys'),
  btnDownloadInvoice: document.getElementById('btn-download-invoice'),
  btnViewLibrary: document.getElementById('btn-view-library'),
  successContinueBtn: document.getElementById('success-continue-btn'),

  // Live Verification & Direct Game Downloads
  checkoutStatusBanner: document.getElementById('checkout-status-banner'),
  statusBannerIcon: document.getElementById('status-banner-icon'),
  statusBannerTitle: document.getElementById('status-banner-title'),
  statusBannerDesc: document.getElementById('status-banner-desc'),
  statusPollingIndicator: document.getElementById('status-polling-indicator'),
  btnManualPollStatus: document.getElementById('btn-manual-poll-status'),
  directDownloadsHub: document.getElementById('direct-downloads-hub'),
  directDownloadsList: document.getElementById('direct-downloads-list'),
  keysDeliveryContainer: document.getElementById('keys-delivery-container'),

  // Order Tracker Modal
  navTrackBtn: document.getElementById('nav-track-order-link'),
  footerTrackBtn: document.getElementById('footer-track-order-link'),
  trackerModal: document.getElementById('tracker-modal'),
  trackerCloseBtn: document.getElementById('tracker-close-btn'),
  trackerForm: document.getElementById('tracker-form'),
  trackerQueryInput: document.getElementById('tracker-query-input'),
  btnSubmitTrack: document.getElementById('btn-submit-track'),
  trackerStatusMessage: document.getElementById('tracker-status-message'),
  trackerResultsContainer: document.getElementById('tracker-results-container'),
  
  // Library Modal
  libraryModal: document.getElementById('library-modal'),
  libraryCloseBtn: document.getElementById('library-close-btn'),
  libraryContentContainer: document.getElementById('library-content-container'),
  
  // Toast Notification
  toastContainer: document.getElementById('toast-notification-container')
};

// ====================================================
// INITIALIZATION
// ====================================================
document.addEventListener('DOMContentLoaded', () => {
  // Clean starter pack from previous session
  try {
    const raw = localStorage.getItem('vexora_orders');
    if (raw) {
      const orders = JSON.parse(raw).filter(o => o.orderId !== 'VX-STARTER-PACK');
      localStorage.setItem('vexora_orders', JSON.stringify(orders));
    }
  } catch {}

  setupEventListeners();
  updateCurrencyUI();
  loadHeroGame();
  renderCatalog();
  updateCartUI();
  updateLibraryBadge();
});

// ====================================================
// CURRENCY & FORMATTING ENGINE
// ====================================================
function formatPrice(usdAmount) {
  if (usdAmount === 0) return 'Free';
  if (state.currency === 'INR') {
    const inr = Math.round(usdAmount * UPI_CONFIG.usdToInrRate);
    return `₹${inr.toLocaleString('en-IN')}`;
  }
  return `$${usdAmount.toFixed(2)}`;
}

function calculateInrValue(usdAmount) {
  return Math.round(usdAmount * UPI_CONFIG.usdToInrRate);
}

function toggleCurrency() {
  state.currency = state.currency === 'INR' ? 'USD' : 'INR';
  localStorage.setItem('vexora_currency', state.currency);
  updateCurrencyUI();
  loadHeroGame();
  renderCatalog();
  updateCartUI();
  showToast(`Currency switched to ${state.currency} (${state.currency === 'INR' ? '₹' : '$'})`);
}

function updateCurrencyUI() {
  if (dom.currencyToggleBtn) {
    const tag = dom.currencyToggleBtn.querySelector('.curr-tag');
    if (tag) tag.textContent = state.currency === 'INR' ? '₹ INR' : '$ USD';
  }
}

// ====================================================
// EVENT LISTENERS CONFIGURATION
// ====================================================
function setupEventListeners() {
  // Currency Toggle
  if (dom.currencyToggleBtn) {
    dom.currencyToggleBtn.addEventListener('click', toggleCurrency);
  }

  // Library Modal open/close
  if (dom.navLibraryBtn) {
    dom.navLibraryBtn.addEventListener('click', openLibraryModal);
  }
  if (dom.libraryCloseBtn) {
    dom.libraryCloseBtn.addEventListener('click', closeLibraryModal);
  }
  if (dom.libraryModal) {
    dom.libraryModal.addEventListener('click', (e) => {
      if (e.target === dom.libraryModal) closeLibraryModal();
    });
  }

  // Order Tracker Modal open/close (Nav dock & Footer)
  const trackButtons = [dom.navTrackBtn, dom.footerTrackBtn];
  trackButtons.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openTrackerModal();
      });
    }
  });
  if (dom.trackerCloseBtn) {
    dom.trackerCloseBtn.addEventListener('click', closeTrackerModal);
  }
  if (dom.trackerModal) {
    dom.trackerModal.addEventListener('click', (e) => {
      if (e.target === dom.trackerModal) closeTrackerModal();
    });
  }
  if (dom.trackerForm) {
    dom.trackerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleTrackOrder();
    });
  }
  if (dom.btnManualPollStatus) {
    dom.btnManualPollStatus.addEventListener('click', () => {
      if (state.currentOrderId) checkOrderStatusNow(state.currentOrderId, true);
    });
  }

  // Secret Owner Private Hotkey (Ctrl + Shift + A) to open Admin Console
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      window.open('admin.html', '_blank');
    }
  });

  // Mobile menu toggle
  const navDock = document.querySelector('.nav-dock');
  if (dom.mobileToggle && navDock) {
    dom.mobileToggle.addEventListener('click', () => {
      dom.mobileToggle.classList.toggle('active');
      navDock.classList.toggle('active');
    });
  }

  // Nav Items Smooth Scroll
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

  // Deals Filter Trigger
  const dealsLink = document.getElementById('nav-deals-link');
  if (dealsLink) {
    dealsLink.addEventListener('click', (e) => {
      e.preventDefault();
      state.sortBy = 'discount-desc';
      if (dom.catalogSortSelect) dom.catalogSortSelect.value = 'discount-desc';
      renderCatalog();
      const storeSection = document.getElementById('store');
      if (storeSection) storeSection.scrollIntoView({ behavior: 'smooth' });
      showToast("Filtered by biggest game discounts!");
    });
  }

  // Search shortcut '/'
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      if (dom.navSearchInput) {
        dom.navSearchInput.focus();
        dom.navSearchInput.select();
      }
    }
  });

  // Search input handler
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
      
      dom.genreFiltersContainer.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      targetButton.classList.add('active');
      targetButton.setAttribute('aria-selected', 'true');
      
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

  // Load More & Load All
  if (dom.loadMoreBtn) {
    dom.loadMoreBtn.addEventListener('click', () => {
      state.visibleCount += state.pageSize;
      renderCatalog();
    });
  }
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

  // Checkout Modal Triggers
  if (dom.cartCheckoutBtn) dom.cartCheckoutBtn.addEventListener('click', openCheckoutModal);
  if (dom.checkoutCloseBtn) dom.checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
  if (dom.checkoutModal) {
    dom.checkoutModal.addEventListener('click', (e) => {
      if (e.target === dom.checkoutModal && state.checkoutStep !== 3) {
        closeCheckoutModal();
      }
    });
  }

  // Coupon Handlers
  if (dom.btnApplyCoupon) dom.btnApplyCoupon.addEventListener('click', handleApplyCoupon);
  if (dom.btnRemoveCoupon) dom.btnRemoveCoupon.addEventListener('click', handleRemoveCoupon);
  if (dom.checkoutCouponInput) {
    dom.checkoutCouponInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleApplyCoupon();
      }
    });
  }

  // Checkout Stepper Navigation Buttons
  if (dom.btnGotoStep2) dom.btnGotoStep2.addEventListener('click', proceedToStep2);
  if (dom.btnBacktoStep1) dom.btnBacktoStep1.addEventListener('click', () => setCheckoutStep(1));
  if (dom.btnGotoStep3) dom.btnGotoStep3.addEventListener('click', () => setCheckoutStep(3));
  if (dom.btnBacktoStep2) dom.btnBacktoStep2.addEventListener('click', () => setCheckoutStep(2));
  
  // Step 2 Quick Copy Buttons
  if (dom.btnCopyVpa) {
    dom.btnCopyVpa.addEventListener('click', () => {
      navigator.clipboard.writeText(UPI_CONFIG.vpa);
      showToast("UPI ID (chiragpatil1106@fam) copied to clipboard!");
    });
  }
  if (dom.btnCopyAmount) {
    dom.btnCopyAmount.addEventListener('click', () => {
      const { inrTotal } = getFinalOrderAmounts();
      navigator.clipboard.writeText(inrTotal.toString());
      showToast(`Amount ₹${inrTotal} copied!`);
    });
  }

  // Step 2 Scanner Toggle (Dynamic vs Static)
  if (dom.btnToggleDynamicQr && dom.btnToggleStaticQr) {
    dom.btnToggleDynamicQr.addEventListener('click', () => {
      dom.btnToggleDynamicQr.classList.add('active');
      dom.btnToggleStaticQr.classList.remove('active');
      dom.dynamicQrBox.style.display = 'block';
      dom.staticQrBox.style.display = 'none';
    });

    dom.btnToggleStaticQr.addEventListener('click', () => {
      dom.btnToggleStaticQr.classList.add('active');
      dom.btnToggleDynamicQr.classList.remove('active');
      dom.dynamicQrBox.style.display = 'none';
      dom.staticQrBox.style.display = 'block';
    });
  }

  // Step 3 UTR Demo Autofill & Screenshot Handlers
  if (dom.btnDemoAutofill) {
    dom.btnDemoAutofill.addEventListener('click', () => {
      const sampleUtr = '42' + Math.floor(1000000000 + Math.random() * 9000000000);
      dom.utrInputNumber.value = sampleUtr;
      showToast(`Generated Test UTR: ${sampleUtr}`);
    });
  }

  if (dom.utrScreenshotUpload) {
    dom.utrScreenshotUpload.addEventListener('change', handleProofUpload);
  }
  if (dom.btnRemoveProof) {
    dom.btnRemoveProof.addEventListener('click', handleRemoveProof);
  }

  // Step 3 UTR Form Verification Submit
  if (dom.utrFormElement) {
    dom.utrFormElement.addEventListener('submit', (e) => {
      e.preventDefault();
      executeUtrVerification();
    });
  }

  // Step 4 Success Handlers
  if (dom.btnCopyAllKeys) {
    dom.btnCopyAllKeys.addEventListener('click', copyAllGeneratedKeys);
  }
  if (dom.btnDownloadInvoice) {
    dom.btnDownloadInvoice.addEventListener('click', triggerInvoicePrint);
  }
  if (dom.btnViewLibrary) {
    dom.btnViewLibrary.addEventListener('click', () => {
      closeCheckoutModal();
      openLibraryModal();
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
  if (dom.gameDetailModal) {
    dom.gameDetailModal.addEventListener('click', (e) => {
      if (e.target === dom.gameDetailModal) closeGameDetailModal();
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
    dom.heroBuyBtn.addEventListener('click', () => addToCart(featuredGame.id));
  }
  // Filter slider arrows navigation
  const filterScrollLeft = document.getElementById('filter-scroll-left');
  const filterScrollRight = document.getElementById('filter-scroll-right');
  if (filterScrollLeft && dom.genreFiltersContainer) {
    filterScrollLeft.addEventListener('click', () => {
      dom.genreFiltersContainer.scrollBy({ left: -220, behavior: 'smooth' });
    });
  }
  if (filterScrollRight && dom.genreFiltersContainer) {
    filterScrollRight.addEventListener('click', () => {
      dom.genreFiltersContainer.scrollBy({ left: 220, behavior: 'smooth' });
    });
  }

  // Mouse wheel horizontal scrolling on filter slider
  if (dom.genreFiltersContainer) {
    dom.genreFiltersContainer.addEventListener('wheel', (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        dom.genreFiltersContainer.scrollLeft += e.deltaY;
      }
    }, { passive: false });
  }

  // Quick Filter Chips
  document.querySelectorAll('.quick-filter-chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
      const type = e.currentTarget.dataset.quick;
      document.querySelectorAll('.quick-filter-chip').forEach(c => c.classList.remove('active'));
      e.currentTarget.classList.add('active');

      if (type === 'hot') {
        state.sortBy = 'featured';
        if (dom.catalogSortSelect) dom.catalogSortSelect.value = 'featured';
        showToast("Filtered by Hot & Trending Games!");
      } else if (type === 'deals') {
        state.sortBy = 'discount-desc';
        if (dom.catalogSortSelect) dom.catalogSortSelect.value = 'discount-desc';
        showToast("Filtered by Biggest Flash Discounts!");
      } else if (type === 'top-rated') {
        state.sortBy = 'rating-desc';
        if (dom.catalogSortSelect) dom.catalogSortSelect.value = 'rating-desc';
        showToast("Filtered by 4.8+ Top Rated Games!");
      }
      renderCatalog();
    });
  });
}

// ====================================================
// DYNAMIC HERO CAROUSEL & SHOWCASE
// ====================================================
const HERO_SHOWCASE_GAMES = [
  {
    title: "Black Myth: Wukong",
    tagline: "Destiny calls. Set out as the Destined One in an epic journey through Chinese mythology.",
    heroImage: "assets/wukong_banner.jpg",
    cover: "assets/wukong_banner.jpg",
    price: 59.99,
    discount: 15,
    rating: 4.9,
    badge: "15% OFF",
    platform: "Steam Key",
    originalGameId: "black-myth-wukong"
  },
  {
    title: "Grand Theft Auto V",
    tagline: "Welcome to Los Santos. Experience the highest-rated open world crime adventure of all time.",
    heroImage: "assets/gta_v_banner.png",
    cover: "assets/gta_v_banner.png",
    price: 29.99,
    discount: 50,
    rating: 4.9,
    badge: "50% OFF",
    platform: "Rockstar / Steam",
    originalGameId: "grand-theft-auto-v"
  },
  {
    title: "Cyberpunk 2077: Phantom Liberty",
    tagline: "Freedom always comes at a price. Infiltrate Dogtown in an intense spy-thriller expansion.",
    heroImage: "assets/hero_cyber_overdrive.png",
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
    price: 49.99,
    discount: 33,
    rating: 4.8,
    badge: "33% OFF",
    platform: "Steam Key",
    originalGameId: "cyberpunk-2077"
  },
  {
    title: "Forza Horizon 5",
    tagline: "Your ultimate Horizon Adventure awaits! Explore the vibrant and ever-evolving open world of Mexico.",
    heroImage: "assets/forza_6_banner.png",
    cover: "assets/forza_6_banner.png",
    price: 59.99,
    discount: 20,
    rating: 4.9,
    badge: "20% OFF",
    platform: "PC • Xbox",
    originalGameId: "forza-horizon-5"
  }
];

let heroCurrentIndex = 0;
let heroRotationInterval = null;
let heroProgressInterval = null;
let heroProgress = 0;

function setupHeroCarousel() {
  const dock = document.getElementById('hero-slider-dock');
  if (dock) {
    dock.innerHTML = '';
    HERO_SHOWCASE_GAMES.forEach((game, idx) => {
      const item = document.createElement('div');
      item.className = `hero-dock-item ${idx === heroCurrentIndex ? 'active' : ''}`;
      item.title = game.title;
      item.innerHTML = `<img src="${game.cover}" alt="${game.title}" onerror="this.src='${FALLBACK_COVER}'">`;
      item.addEventListener('click', () => {
        heroCurrentIndex = idx;
        renderHeroGame(idx);
        restartHeroAutoRotation();
      });
      dock.appendChild(item);
    });
  }

  renderHeroGame(heroCurrentIndex);
  startHeroAutoRotation();
}

function renderHeroGame(index) {
  const game = HERO_SHOWCASE_GAMES[index];
  if (!game) return;

  dom.heroBannerBg.src = game.heroImage;
  dom.heroBannerBg.alt = `${game.title} Showcase`;
  dom.heroBannerTitle.textContent = game.title;
  dom.heroBannerTagline.textContent = game.tagline;

  const finalPrice = game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price;
  dom.heroBannerPrice.textContent = formatPrice(finalPrice);
  
  if (game.discount > 0) {
    dom.heroBannerOldPrice.textContent = formatPrice(game.price);
    dom.heroBannerOldPrice.style.display = 'inline';
    dom.heroBannerBadge.textContent = game.badge || `${game.discount}% OFF`;
  } else {
    dom.heroBannerOldPrice.style.display = 'none';
    dom.heroBannerBadge.textContent = 'Featured';
  }

  dom.heroBannerRating.textContent = game.rating;

  // Update Dock active state
  document.querySelectorAll('.hero-dock-item').forEach((item, idx) => {
    item.classList.toggle('active', idx === index);
  });

  // Rebind Hero Action buttons
  const matchedCatalogGame = gamesData.find(g => g.title.toLowerCase() === game.title.toLowerCase()) || gamesData[0];
  
  if (dom.heroBuyBtn && matchedCatalogGame) {
    dom.heroBuyBtn.onclick = () => addToCart(matchedCatalogGame.id);
  }
  if (dom.heroDetailsBtn && matchedCatalogGame) {
    dom.heroDetailsBtn.onclick = () => openGameDetailModal(matchedCatalogGame);
  }
}

function startHeroAutoRotation() {
  clearInterval(heroRotationInterval);
  clearInterval(heroProgressInterval);
  heroProgress = 0;

  const progressFill = document.getElementById('hero-progress-fill');

  // Update progress every 100ms
  heroProgressInterval = setInterval(() => {
    heroProgress += (100 / 60); // 6 seconds total
    if (progressFill) {
      progressFill.style.width = `${Math.min(heroProgress, 100)}%`;
    }
  }, 100);

  // Switch game every 6 seconds
  heroRotationInterval = setInterval(() => {
    heroProgress = 0;
    heroCurrentIndex = (heroCurrentIndex + 1) % HERO_SHOWCASE_GAMES.length;
    renderHeroGame(heroCurrentIndex);
  }, 6000);
}

function restartHeroAutoRotation() {
  heroProgress = 0;
  const progressFill = document.getElementById('hero-progress-fill');
  if (progressFill) progressFill.style.width = '0%';
  startHeroAutoRotation();
}

function loadHeroGame() {
  setupHeroCarousel();
}

// ====================================================
// CATALOG FILTERING & SORTING
// ====================================================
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
      break;
  }

  return sorted;
}

// ====================================================
// CATALOG RENDER & PAGINATION
// ====================================================
function renderCatalog() {
  dom.gamesGridContainer.innerHTML = '';
  
  const allFilteredGames = getFilteredAndSortedGames();
  const totalCount = allFilteredGames.length;
  const visibleGames = allFilteredGames.slice(0, state.visibleCount);
  const currentShown = visibleGames.length;

  if (dom.showingCountEl) dom.showingCountEl.textContent = currentShown;
  if (dom.totalCountEl) dom.totalCountEl.textContent = totalCount;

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

  visibleGames.forEach(game => {
    const finalUsd = game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price;
    const card = document.createElement('article');
    card.className = 'game-card';
    card.id = `game-card-${game.id}`;
    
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
            <span class="game-card-price">${formatPrice(finalUsd)}</span>
            ${game.discount > 0 && game.price > 0 ? `<span class="game-card-old-price">${formatPrice(game.price)}</span>` : ''}
          </div>
          <button class="game-card-btn-add" aria-label="Add ${game.title} to cart">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    `;

    const cardImg = card.querySelector('.game-card-img');
    cardImg.onerror = () => { cardImg.src = FALLBACK_COVER; };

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

// ====================================================
// CART STATE ACTIONS & UI UPDATE
// ====================================================
function openCartDrawer() {
  dom.shoppingCartDrawer.classList.add('active');
  dom.cartOverlayBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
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
  let subtotalUsd = 0;
  let totalDiscountUsd = 0;
  let totalUsd = 0;

  state.cart.forEach(item => {
    const game = gamesData.find(g => g.id === item.gameId);
    if (!game) return;

    const originalPrice = game.price * item.quantity;
    const finalPrice = (game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price) * item.quantity;

    subtotalUsd += originalPrice;
    totalDiscountUsd += (originalPrice - finalPrice);
    totalUsd += finalPrice;
  });

  return { subtotalUsd, totalDiscountUsd, totalUsd };
}

function getFinalOrderAmounts() {
  const { subtotalUsd, totalDiscountUsd, totalUsd } = calculateCartTotals();
  let couponSavingsUsd = 0;
  
  if (state.appliedCoupon && PROMO_CODES[state.appliedCoupon]) {
    const pct = PROMO_CODES[state.appliedCoupon].discountPercent;
    couponSavingsUsd = totalUsd * (pct / 100);
  }

  const finalPayableUsd = Math.max(0, totalUsd - couponSavingsUsd);
  const inrTotal = calculateInrValue(finalPayableUsd);

  return {
    subtotalUsd,
    totalDiscountUsd,
    couponSavingsUsd,
    finalPayableUsd,
    inrTotal
  };
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  dom.cartBadgeCount.textContent = totalCount;
  dom.cartBadgeCount.style.display = totalCount > 0 ? 'flex' : 'none';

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
          <div class="cart-item-price">${formatPrice(finalPrice)}</div>
          <div class="cart-item-quantity">
            <button class="qty-btn dec-qty" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn inc-qty" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
        <button class="cart-item-remove" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i></button>
      `;

      cartItemEl.querySelector('.dec-qty').addEventListener('click', () => updateQuantity(item.gameId, -1));
      cartItemEl.querySelector('.inc-qty').addEventListener('click', () => updateQuantity(item.gameId, 1));
      cartItemEl.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(item.gameId));

      dom.cartItemsList.appendChild(cartItemEl);
    });
  }

  const { subtotalUsd, totalDiscountUsd, totalUsd } = calculateCartTotals();
  dom.cartSubtotalVal.textContent = formatPrice(subtotalUsd);
  dom.cartDiscountVal.textContent = `-${formatPrice(totalDiscountUsd)}`;
  dom.cartTotalVal.textContent = formatPrice(totalUsd);
}

// ====================================================
// DETAILED GAME MODAL HANDLERS
// ====================================================
function openGameDetailModal(game) {
  state.currentDetailedGame = game;

  dom.modalGameBanner.src = game.heroImage || game.cover;
  dom.modalGameBanner.alt = `${game.title} image`;
  dom.modalGameBanner.onerror = () => { dom.modalGameBanner.src = FALLBACK_COVER; };

  dom.modalGameTitle.textContent = game.title;
  dom.modalGameGenre.textContent = game.genre;
  dom.modalGameDesc.textContent = game.description;

  const finalPrice = game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price;
  dom.modalSidebarPrice.textContent = formatPrice(finalPrice);
  if (game.discount > 0 && game.price > 0) {
    dom.modalSidebarOldPrice.textContent = formatPrice(game.price);
    dom.modalSidebarOldPrice.style.display = 'inline';
  } else {
    dom.modalSidebarOldPrice.style.display = 'none';
  }

  dom.modalMetaDev.textContent = game.developer;
  dom.modalMetaDate.textContent = game.releaseDate;
  dom.modalMetaPlatforms.textContent = game.platforms ? game.platforms.join(', ') : 'PC';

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

  dom.specsTabMin.classList.add('active');
  dom.specsTabRec.classList.remove('active');
  dom.specsContentMinimum.classList.add('active');
  dom.specsContentRecommended.classList.remove('active');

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

  const newBuyBtn = dom.modalBtnBuy.cloneNode(true);
  dom.modalBtnBuy.parentNode.replaceChild(newBuyBtn, dom.modalBtnBuy);
  dom.modalBtnBuy = newBuyBtn;
  dom.modalBtnBuy.addEventListener('click', () => addToCart(game.id));

  dom.gameDetailModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeGameDetailModal() {
  dom.gameDetailModal.classList.remove('active');
  if (!dom.shoppingCartDrawer.classList.contains('active')) {
    document.body.style.overflow = '';
  }
}

// ====================================================
// COMPREHENSIVE UPI PURCHASING & CHECKOUT SYSTEM
// ====================================================
function openCheckoutModal() {
  closeCartDrawer();
  state.currentOrderId = 'VX-' + Math.floor(100000 + Math.random() * 900000);
  setCheckoutStep(1);
  renderCheckoutStep1();
  dom.checkoutModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  dom.checkoutModal.classList.remove('active');
  document.body.style.overflow = '';
  clearInterval(state.upiTimerInterval);
}

function setCheckoutStep(stepNumber) {
  state.checkoutStep = stepNumber;

  // Stepper UI indicators
  for (let i = 1; i <= 4; i++) {
    const node = document.getElementById(`step-node-${i}`);
    const line = document.getElementById(`step-line-${i}`);
    const content = document.getElementById(`checkout-step-${i}`);

    if (node) {
      node.classList.remove('active', 'completed');
      if (i === stepNumber) node.classList.add('active');
      else if (i < stepNumber) node.classList.add('completed');
    }

    if (line) {
      line.classList.toggle('active', i < stepNumber);
    }

    if (content) {
      content.classList.toggle('active', i === stepNumber);
    }
  }

  if (stepNumber === 2) {
    setupStep2UpiGateway();
  } else if (stepNumber === 3) {
    setupStep3UtrVerification();
  }
}

// ----------------------------------------------------
// STEP 1: BILLING DETAILS & ORDER SUMMARY
// ----------------------------------------------------
function renderCheckoutStep1() {
  dom.checkoutSummaryItems.innerHTML = '';
  
  state.cart.forEach(item => {
    const game = gamesData.find(g => g.id === item.gameId);
    if (!game) return;

    const finalPrice = (game.discount > 0 ? game.price * (1 - game.discount / 100) : game.price) * item.quantity;
    const row = document.createElement('div');
    row.className = 'summary-item-row';
    row.innerHTML = `
      <img src="${game.cover}" alt="${game.title}" class="summary-item-thumb" onerror="this.src='${FALLBACK_COVER}'">
      <div class="summary-item-info">
        <div class="summary-item-title">${game.title}</div>
        <div class="summary-item-meta">Qty: ${item.quantity} • ${game.genre}</div>
      </div>
      <div class="summary-item-price">${formatPrice(finalPrice)}</div>
    `;
    dom.checkoutSummaryItems.appendChild(row);
  });

  updateCheckoutSummaryTotals();
}

function updateCheckoutSummaryTotals() {
  const { subtotalUsd, totalDiscountUsd, couponSavingsUsd, finalPayableUsd, inrTotal } = getFinalOrderAmounts();

  dom.checkoutSubtotalVal.textContent = formatPrice(subtotalUsd);
  dom.checkoutDiscountVal.textContent = `-${formatPrice(totalDiscountUsd)}`;
  
  if (couponSavingsUsd > 0) {
    dom.checkoutCouponRow.style.display = 'flex';
    dom.checkoutCouponVal.textContent = `-${formatPrice(couponSavingsUsd)}`;
  } else {
    dom.checkoutCouponRow.style.display = 'none';
  }

  dom.checkoutTotalVal.textContent = formatPrice(finalPayableUsd);
  dom.checkoutInrEquiv.textContent = `≈ ₹${inrTotal.toLocaleString('en-IN')}`;
}

function handleApplyCoupon() {
  const code = (dom.checkoutCouponInput.value || '').trim().toUpperCase();
  if (!code) {
    showToast("Please enter a promo code.", true);
    return;
  }

  if (PROMO_CODES[code]) {
    state.appliedCoupon = code;
    dom.couponAppliedBadge.style.display = 'flex';
    dom.couponNameText.textContent = code;
    dom.couponPercentText.textContent = `${PROMO_CODES[code].discountPercent}% OFF`;
    updateCheckoutSummaryTotals();
    showToast(`Promo Code "${code}" applied successfully!`);
  } else {
    showToast("Invalid promo code. Try CHIRAG50 or VEXORA20", true);
  }
}

function handleRemoveCoupon() {
  state.appliedCoupon = null;
  dom.couponAppliedBadge.style.display = 'none';
  dom.checkoutCouponInput.value = '';
  updateCheckoutSummaryTotals();
  showToast("Promo code removed.");
}

async function proceedToStep2() {
  const name = dom.checkoutNameInput.value.trim();
  const email = dom.checkoutEmailInput.value.trim();
  const phone = dom.checkoutPhoneInput.value.trim();

  if (!name || !email) {
    showToast("Please fill in your Full Name and Email Address.", true);
    return;
  }

  // Basic email regex
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("Please enter a valid email address.", true);
    return;
  }

  state.customerData = { name, email, phone };

  const { subtotal, discount, inrTotal, finalPayableUsd } = getFinalOrderAmounts();
  const items = state.cart.map(c => {
    const g = gamesData.find(game => game.id === c.gameId);
    return {
      gameId: c.gameId,
      title: g?.title || c.gameId,
      price: g?.price || 0,
      quantity: c.quantity || 1,
      cover: g?.cover || ''
    };
  });

  try {
    const res = await fetch('/api/orders/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer: state.customerData,
        items,
        subtotal,
        discount,
        coupon: state.appliedCoupon,
        totalInr: inrTotal,
        totalUsd: finalPayableUsd
      })
    });
    if (res.ok) {
      const data = await res.json();
      if (data.orderId) {
        state.currentOrderId = data.orderId;
      }
    }
  } catch (err) {
    console.warn("Backend order creation warning:", err);
  }

  setCheckoutStep(2);
}

// ----------------------------------------------------
// STEP 2: UPI SCAN & PAY SCREEN
// ----------------------------------------------------
function setupStep2UpiGateway() {
  const { inrTotal } = getFinalOrderAmounts();

  // Populate Header & amounts
  dom.upiDisplayVpa.textContent = UPI_CONFIG.vpa;
  dom.upiPayableAmount.textContent = `₹${inrTotal.toLocaleString('en-IN')}`;
  dom.qrInstructionAmt.textContent = inrTotal.toLocaleString('en-IN');

  // Build Dynamic UPI Link
  // Standard NPCI format: upi://pay?pa=VPA&pn=NAME&am=AMOUNT&cu=INR&tn=NOTE
  const note = `Vexora Order ${state.currentOrderId}`;
  const upiUri = `upi://pay?pa=${encodeURIComponent(UPI_CONFIG.vpa)}&pn=${encodeURIComponent(UPI_CONFIG.payeeName)}&am=${inrTotal}&cu=INR&tn=${encodeURIComponent(note)}`;

  // Generate Dynamic QR Code
  dom.upiDynamicQrCode.innerHTML = '';
  try {
    if (typeof QRCode !== 'undefined') {
      new QRCode(dom.upiDynamicQrCode, {
        text: upiUri,
        width: 200,
        height: 200,
        colorDark: "#080810",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.M
      });
      // Ensure canvas & img elements have strict 200x200 dimensions
      setTimeout(() => {
        const qrEl = dom.upiDynamicQrCode.querySelector('canvas, img');
        if (qrEl) {
          qrEl.style.width = '200px';
          qrEl.style.height = '200px';
          qrEl.style.aspectRatio = '1 / 1';
          qrEl.style.objectFit = 'contain';
        }
      }, 50);
    } else {
      // Fallback to QR API
      const qrImg = document.createElement('img');
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;
      qrImg.alt = "Scan to pay via UPI";
      qrImg.style.width = '200px';
      qrImg.style.height = '200px';
      qrImg.style.aspectRatio = '1 / 1';
      qrImg.style.objectFit = 'contain';
      dom.upiDynamicQrCode.appendChild(qrImg);
    }
  } catch (err) {
    console.error("QR Code Error:", err);
    const qrImg = document.createElement('img');
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;
    qrImg.style.width = '200px';
    qrImg.style.height = '200px';
    qrImg.style.aspectRatio = '1 / 1';
    qrImg.style.objectFit = 'contain';
    dom.upiDynamicQrCode.appendChild(qrImg);
  }

  // Configure Deep Link App Chips
  dom.chipGenericUpi.href = upiUri;
  dom.chipGpay.href = `gpay://upi/pay?pa=${encodeURIComponent(UPI_CONFIG.vpa)}&pn=${encodeURIComponent(UPI_CONFIG.payeeName)}&am=${inrTotal}&cu=INR&tn=${encodeURIComponent(note)}`;
  dom.chipPhonepe.href = `phonepe://pay?pa=${encodeURIComponent(UPI_CONFIG.vpa)}&pn=${encodeURIComponent(UPI_CONFIG.payeeName)}&am=${inrTotal}&cu=INR&tn=${encodeURIComponent(note)}`;
  dom.chipPaytm.href = `paytmmp://pay?pa=${encodeURIComponent(UPI_CONFIG.vpa)}&pn=${encodeURIComponent(UPI_CONFIG.payeeName)}&am=${inrTotal}&cu=INR&tn=${encodeURIComponent(note)}`;
  dom.chipBhim.href = `bhim://pay?pa=${encodeURIComponent(UPI_CONFIG.vpa)}&pn=${encodeURIComponent(UPI_CONFIG.payeeName)}&am=${inrTotal}&cu=INR&tn=${encodeURIComponent(note)}`;

  // Start 10-minute session countdown
  startUpiCountdownTimer();
}

function startUpiCountdownTimer() {
  clearInterval(state.upiTimerInterval);
  state.upiSecondsRemaining = 600; // 10 minutes

  updateTimerDisplay();

  state.upiTimerInterval = setInterval(() => {
    state.upiSecondsRemaining--;
    if (state.upiSecondsRemaining <= 0) {
      clearInterval(state.upiTimerInterval);
      showToast("Payment session expired. Please refresh your cart.", true);
      setCheckoutStep(1);
    }
    updateTimerDisplay();
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(state.upiSecondsRemaining / 60).toString().padStart(2, '0');
  const secs = (state.upiSecondsRemaining % 60).toString().padStart(2, '0');
  dom.upiTimerDigits.textContent = `${mins}:${secs}`;
  const pct = (state.upiSecondsRemaining / 600) * 100;
  dom.upiTimerFill.style.width = `${pct}%`;
}

// ----------------------------------------------------
// STEP 3: UTR VERIFICATION & TRANSACTION VALIDATION
// ----------------------------------------------------
function setupStep3UtrVerification() {
  const { inrTotal } = getFinalOrderAmounts();
  dom.utrOrderIdDisplay.textContent = state.currentOrderId;
  dom.utrAmountDisplay.textContent = `₹${inrTotal.toLocaleString('en-IN')}`;
  dom.vstepAmt.textContent = inrTotal.toLocaleString('en-IN');
  dom.utrInputNumber.value = '';
}

function handleProofUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    state.uploadedProofUrl = event.target.result;
    dom.proofImgPreview.src = event.target.result;
    dom.proofFileName.textContent = file.name;
    dom.dropzonePrompt.style.display = 'none';
    dom.dropzonePreview.style.display = 'flex';
  };
  reader.readAsDataURL(file);
}

function handleRemoveProof(e) {
  e.stopPropagation();
  state.uploadedProofUrl = null;
  dom.utrScreenshotUpload.value = '';
  dom.dropzonePrompt.style.display = 'flex';
  dom.dropzonePreview.style.display = 'none';
}

async function executeUtrVerification() {
  const utr = dom.utrInputNumber.value.trim();

  if (!utr || utr.length < 6) {
    showToast("Please enter a valid 12-digit UTR / UPI Reference ID.", true);
    return;
  }

  // Show multi-stage animated verification
  dom.btnVerifyUtr.disabled = true;
  dom.verificationProgressBox.style.display = 'flex';
  
  // Stage 1
  dom.vstep1.className = 'v-step active';
  dom.vstep2.className = 'v-step';
  dom.vstep3.className = 'v-step';

  try {
    // Stage 1
    await new Promise(r => setTimeout(r, 600));
    dom.vstep1.className = 'v-step done';
    dom.vstep2.className = 'v-step active';

    // Submit payment to real backend
    const res = await fetch('/api/orders/submit-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: state.currentOrderId,
        utr: utr,
        paymentProof: state.uploadedProofUrl,
        customer: state.customerData
      })
    });

    const data = await res.json();
    if (!res.ok) {
      dom.btnVerifyUtr.disabled = false;
      dom.verificationProgressBox.style.display = 'none';
      showToast(data.error || "Failed to submit payment details.", true);
      return;
    }

    // Stage 2 & 3
    await new Promise(r => setTimeout(r, 600));
    dom.vstep2.className = 'v-step done';
    dom.vstep3.className = 'v-step active';
    await new Promise(r => setTimeout(r, 600));
    dom.vstep3.className = 'v-step done';

    dom.btnVerifyUtr.disabled = false;
    dom.verificationProgressBox.style.display = 'none';

    // Transition to Step 4 with live order tracking
    clearInterval(state.upiTimerInterval);
    renderOrderInStep4(data.order);
    setCheckoutStep(4);

    // Start auto polling for admin approval
    startOrderStatusPolling(data.order.orderId);

  } catch (err) {
    console.error("Payment submission error:", err);
    dom.btnVerifyUtr.disabled = false;
    dom.verificationProgressBox.style.display = 'none';
    showToast("Network error submitting payment. Please try again.", true);
  }
}

// ----------------------------------------------------
// STEP 4: REAL ORDER STATUS, LIVE POLLING & DIRECT DIGITAL DOWNLOADS
// ----------------------------------------------------
function startOrderStatusPolling(orderId) {
  if (state.orderPollingInterval) clearInterval(state.orderPollingInterval);
  state.orderPollingInterval = setInterval(() => {
    checkOrderStatusNow(orderId, false);
  }, 4000);
}

async function checkOrderStatusNow(orderId, showFeedback = false) {
  try {
    const res = await fetch(`/api/orders/${orderId}`);
    if (!res.ok) return;
    const { order } = await res.json();

    if (order.status === 'APPROVED') {
      if (state.orderPollingInterval) clearInterval(state.orderPollingInterval);
      handleOrderApproved(order);
    } else if (order.status === 'REJECTED') {
      if (state.orderPollingInterval) clearInterval(state.orderPollingInterval);
      handleOrderRejected(order);
    } else {
      if (showFeedback) showToast("Status: Awaiting approval by Chirag Patil in Admin Console.");
    }
  } catch (err) {
    if (showFeedback) showToast("Error connecting to server.", true);
  }
}

function renderOrderInStep4(order) {
  dom.successOrderId.textContent = `#${order.orderId}`;
  dom.successBuyerName.textContent = order.customer?.name || 'Customer';
  dom.successBuyerEmail.textContent = order.customer?.email || 'N/A';
  dom.successUtrCode.textContent = order.utr || 'Pending';
  dom.successTotalPaid.textContent = `₹${(order.totalInr || 0).toLocaleString('en-IN')}`;

  if (order.status === 'APPROVED') {
    handleOrderApproved(order);
  } else if (order.status === 'REJECTED') {
    handleOrderRejected(order);
  } else {
    // PENDING_VERIFICATION
    if (dom.checkoutStatusBanner) {
      dom.checkoutStatusBanner.className = 'order-status-banner pending';
      dom.statusBannerIcon.innerHTML = '<i class="fa-solid fa-hourglass-half fa-spin"></i>';
      dom.statusBannerTitle.textContent = 'Awaiting Merchant Payment Verification';
      dom.statusBannerDesc.textContent = `Your UPI payment reference (${order.utr}) has been submitted to Chirag Patil. As soon as Chirag confirms receipt in Google Pay / PhonePe, your direct digital game downloads will unlock right here automatically!`;
      if (dom.statusPollingIndicator) dom.statusPollingIndicator.style.display = 'inline-flex';
    }
    if (dom.directDownloadsHub) dom.directDownloadsHub.style.display = 'none';
    if (dom.keysDeliveryContainer) dom.keysDeliveryContainer.style.display = 'none';
  }
}

function handleOrderApproved(order) {
  if (dom.checkoutStatusBanner) {
    dom.checkoutStatusBanner.className = 'order-status-banner approved';
    dom.statusBannerIcon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    dom.statusBannerTitle.textContent = 'Payment Verified & Game Downloads Unlocked!';
    dom.statusBannerDesc.textContent = 'Payment confirmed in Chirag Patil UPI account. Your official high-speed digital game downloads and activation licenses are ready below.';
    if (dom.statusPollingIndicator) dom.statusPollingIndicator.style.display = 'none';
  }

  // Populate Direct Game Downloads Hub
  if (dom.directDownloadsHub && dom.directDownloadsList) {
    dom.directDownloadsHub.style.display = 'block';
    dom.directDownloadsList.innerHTML = '';

    (order.downloadPackages || []).forEach(pkg => {
      const card = document.createElement('div');
      card.className = 'download-game-card';
      const itemMeta = (order.items || []).find(i => (i.gameId || i.id) === pkg.gameId) || {};
      const cover = itemMeta.cover || FALLBACK_COVER;

      card.innerHTML = `
        <div class="dl-card-main-row">
          <div class="dl-game-identity">
            <img src="${cover}" alt="${pkg.title}" class="dl-game-cover" onerror="this.src='${FALLBACK_COVER}'">
            <div>
              <div class="dl-game-name">${pkg.title}</div>
              <div class="dl-meta-pills">
                <span class="dl-pill size"><i class="fa-solid fa-hard-drive"></i> ${pkg.fileSize || 'Direct Setup'}</span>
                <span class="dl-pill"><i class="fa-solid fa-code-branch"></i> ${pkg.version || 'Full Retail'}</span>
              </div>
            </div>
          </div>
          <div class="dl-actions-group">
            <a href="${pkg.downloadUrl}" target="_blank" class="btn-direct-download" download>
              <i class="fa-solid fa-cloud-arrow-down"></i> Direct Download Game
            </a>
            ${pkg.mirrorUrl ? `
              <a href="${pkg.mirrorUrl}" target="_blank" class="btn-mirror-download">
                <i class="fa-solid fa-link"></i> Backup Mirror
              </a>
            ` : ''}
          </div>
        </div>

        ${pkg.licenseKey ? `
          <div class="dl-key-box">
            <div>
              <span style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; display: block;">Game License / Activation Key:</span>
              <span class="dl-key-code">${pkg.licenseKey}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-copy-key-item" style="padding: 6px 12px; font-size: 12px;" data-key="${pkg.licenseKey}">
              <i class="fa-regular fa-copy"></i> Copy Key
            </button>
          </div>
        ` : ''}

        ${pkg.instructions ? `
          <details style="cursor: pointer;">
            <summary style="font-size: 13px; color: var(--primary); font-weight: 600;">
              <i class="fa-solid fa-circle-info"></i> View Installation & Setup Instructions
            </summary>
            <div class="dl-instructions-box" style="margin-top: 8px;">${pkg.instructions}</div>
          </details>
        ` : ''}
      `;

      card.querySelectorAll('.btn-copy-key-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const k = e.currentTarget.dataset.key;
          navigator.clipboard.writeText(k);
          showToast(`Copied key for ${pkg.title}!`);
        });
      });

      dom.directDownloadsList.appendChild(card);
    });
  }

  // Populate Key Cards in backup container
  if (dom.keysDeliveryContainer && dom.successKeysList) {
    dom.keysDeliveryContainer.style.display = 'block';
    dom.successKeysList.innerHTML = '';
    (order.downloadPackages || []).forEach(pkg => {
      if (!pkg.licenseKey) return;
      const card = document.createElement('div');
      card.className = 'key-card-item';
      card.innerHTML = `
        <div class="key-game-meta">
          <div>
            <div class="key-game-title">${pkg.title}</div>
            <span class="key-platform-badge"><i class="fa-solid fa-gamepad"></i> Direct License</span>
          </div>
        </div>
        <div class="key-code-box">
          <span class="key-code-text">${pkg.licenseKey}</span>
          <button type="button" class="btn-copy-single-key" title="Copy License Key" data-key="${pkg.licenseKey}">
            <i class="fa-regular fa-copy"></i>
          </button>
        </div>
      `;
      card.querySelector('.btn-copy-single-key').addEventListener('click', (e) => {
        const keyVal = e.currentTarget.dataset.key;
        navigator.clipboard.writeText(keyVal);
        showToast(`Copied key for ${pkg.title}!`);
      });
      dom.successKeysList.appendChild(card);
    });
  }

  // Empty cart and save order to local library
  state.cart = [];
  updateCartUI();
  saveOrderToHistory(order);
  updateLibraryBadge();
  showToast("🎉 Payment verified! Your direct game downloads are unlocked.");
}

function handleOrderRejected(order) {
  if (dom.checkoutStatusBanner) {
    dom.checkoutStatusBanner.className = 'order-status-banner rejected';
    dom.statusBannerIcon.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
    dom.statusBannerTitle.textContent = 'Payment Verification Rejected';
    dom.statusBannerDesc.textContent = order.adminNote || 'Payment could not be verified in Chirag Patil UPI account. Please verify your UTR and contact support.';
    if (dom.statusPollingIndicator) dom.statusPollingIndicator.style.display = 'none';
  }
}

// ====================================================
// ORDER TRACKER & RE-DOWNLOAD HUB
// ====================================================
function openTrackerModal() {
  if (dom.trackerModal) {
    dom.trackerModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (dom.trackerQueryInput) dom.trackerQueryInput.focus();
  }
}

function closeTrackerModal() {
  if (dom.trackerModal) {
    dom.trackerModal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

async function handleTrackOrder() {
  const query = (dom.trackerQueryInput?.value || '').trim();
  if (!query) {
    showToast("Please enter an Order ID or Email to track.", true);
    return;
  }

  if (dom.trackerStatusMessage) {
    dom.trackerStatusMessage.style.display = 'block';
    dom.trackerStatusMessage.style.background = 'rgba(0, 240, 255, 0.1)';
    dom.trackerStatusMessage.style.color = 'var(--primary)';
    dom.trackerStatusMessage.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Searching database for orders...';
  }
  if (dom.trackerResultsContainer) dom.trackerResultsContainer.innerHTML = '';

  try {
    const res = await fetch(`/api/orders/track/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (!res.ok || !data.success || data.count === 0) {
      if (dom.trackerStatusMessage) {
        dom.trackerStatusMessage.style.background = 'rgba(255, 51, 102, 0.1)';
        dom.trackerStatusMessage.style.color = '#ff3366';
        dom.trackerStatusMessage.textContent = 'No matching orders found. Please verify your Order ID or Email.';
      }
      return;
    }

    if (dom.trackerStatusMessage) {
      dom.trackerStatusMessage.style.background = 'rgba(0, 255, 136, 0.1)';
      dom.trackerStatusMessage.style.color = '#00ff88';
      dom.trackerStatusMessage.textContent = `Found ${data.count} order(s) for "${query}"`;
    }

    dom.trackerResultsContainer.innerHTML = data.orders.map(order => {
      const isApproved = order.status === 'APPROVED';
      const statusClass = order.status.toLowerCase().replace('_', '-');
      const statusText = order.status === 'PENDING_VERIFICATION' ? 'Awaiting Payment Verification' : order.status;

      return `
        <div style="background: rgba(22, 26, 44, 0.9); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
            <div>
              <strong style="color: var(--primary); font-family: monospace; font-size: 15px;">${order.orderId}</strong>
              <span style="font-size: 12px; color: var(--text-muted); margin-left: 8px;">${new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <span class="status-tag ${statusClass}" style="padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">${statusText}</span>
          </div>

          <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 8px;">
            Items: <strong>${(order.items || []).map(i => i.title).join(', ')}</strong> &bull; Total: <strong style="color: #00ff88;">₹${order.totalInr}</strong>
          </div>

          ${isApproved && order.downloadPackages && order.downloadPackages.length > 0 ? `
            <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.06);">
              <div style="font-size: 12px; color: #00ff88; font-weight: 700; margin-bottom: 6px;">
                <i class="fa-solid fa-cloud-arrow-down"></i> Unlocked Game Downloads:
              </div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${order.downloadPackages.map(pkg => `
                  <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.3); padding: 8px 12px; border-radius: 8px; gap: 8px; flex-wrap: wrap;">
                    <span style="font-weight: 600; font-size: 13px;">${pkg.title} (${pkg.fileSize || 'Direct Setup'})</span>
                    <div style="display: flex; gap: 6px;">
                      <a href="${pkg.downloadUrl}" target="_blank" class="btn btn-primary" style="padding: 5px 10px; font-size: 12px;" download>
                        <i class="fa-solid fa-download"></i> Download
                      </a>
                      ${pkg.mirrorUrl ? `
                        <a href="${pkg.mirrorUrl}" target="_blank" class="btn btn-secondary" style="padding: 5px 10px; font-size: 12px;">
                          <i class="fa-solid fa-link"></i> Mirror
                        </a>
                      ` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : !isApproved ? `
            <div style="font-size: 12px; color: #ffaa00; margin-top: 6px;">
              <i class="fa-solid fa-clock"></i> Payment is under review by Chirag Patil. Downloads will unlock as soon as approved.
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

  } catch (err) {
    if (dom.trackerStatusMessage) {
      dom.trackerStatusMessage.style.background = 'rgba(255, 51, 102, 0.1)';
      dom.trackerStatusMessage.style.color = '#ff3366';
      dom.trackerStatusMessage.textContent = 'Server connection error. Please try again.';
    }
  }
}

function generateLicenseKey() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const seg = () => {
    let s = '';
    for (let i = 0; i < 4; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
    return s;
  };
  return `VX${seg().substring(2)}-${seg()}-${seg()}-${seg()}`;
}

function copyAllGeneratedKeys() {
  const keyNodes = dom.successKeysList.querySelectorAll('.key-code-text');
  const keys = Array.from(keyNodes).map(node => node.textContent).join('\n');
  if (keys) {
    navigator.clipboard.writeText(keys);
    showToast("All activation keys copied to clipboard!");
  }
}

// ====================================================
// PERSISTENCE: MY GAME LIBRARY & ORDER HISTORY
// ====================================================
function getOrderHistory() {
  try {
    const raw = localStorage.getItem('vexora_orders');
    if (!raw) return [];
    let data = JSON.parse(raw);
    // Filter out any previous starter pack entries
    data = data.filter(o => o.orderId !== 'VX-STARTER-PACK');
    return data;
  } catch {
    return [];
  }
}

function getAllOwnedGames() {
  const orders = getOrderHistory();
  const allGames = [];
  orders.forEach(ord => {
    (ord.items || []).forEach(item => {
      allGames.push({
        ...item,
        orderId: ord.orderId,
        orderDate: ord.date,
        utr: ord.utr
      });
    });
  });
  return allGames;
}

function saveOrderToHistory(order) {
  const orders = getOrderHistory();
  orders.unshift(order);
  localStorage.setItem('vexora_orders', JSON.stringify(orders));
}

function updateLibraryBadge() {
  const allGames = getAllOwnedGames();
  if (dom.libraryBadgeCount) {
    dom.libraryBadgeCount.textContent = allGames.length;
    dom.libraryBadgeCount.style.display = allGames.length > 0 ? 'inline-flex' : 'none';
  }
  const libGamesCount = document.getElementById('lib-games-count');
  if (libGamesCount) {
    libGamesCount.textContent = allGames.length;
  }
}

function openLibraryModal() {
  state.libraryActiveTab = state.libraryActiveTab || 'games';
  setupLibraryControls();
  renderLibraryContent();
  dom.libraryModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLibraryModal() {
  dom.libraryModal.classList.remove('active');
  document.body.style.overflow = '';
}

function setupLibraryControls() {
  // Browse Store Header Button
  const browseStoreBtn = document.getElementById('btn-lib-browse-store');
  if (browseStoreBtn) {
    browseStoreBtn.onclick = () => {
      closeLibraryModal();
      const storeSection = document.getElementById('store');
      if (storeSection) storeSection.scrollIntoView({ behavior: 'smooth' });
    };
  }

  // Tabs
  const tabGames = document.getElementById('lib-tab-games');
  const tabKeys = document.getElementById('lib-tab-keys');
  const tabOrders = document.getElementById('lib-tab-orders');

  [tabGames, tabKeys, tabOrders].forEach(tabEl => {
    if (tabEl) {
      tabEl.onclick = (e) => {
        const tab = e.currentTarget.dataset.tab;
        state.libraryActiveTab = tab;
        document.querySelectorAll('.lib-tab-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        renderLibraryContent();
      };
    }
  });

  // Search
  const searchInput = document.getElementById('lib-search-input');
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.librarySearch = e.target.value.toLowerCase().trim();
      renderLibraryContent();
    };
  }

  // Launcher modal close
  const launcherCloseBtn = document.getElementById('launcher-close-btn');
  const launcherModal = document.getElementById('launcher-modal');
  if (launcherCloseBtn) {
    launcherCloseBtn.onclick = () => launcherModal.classList.remove('active');
  }
  if (launcherModal) {
    launcherModal.onclick = (e) => {
      if (e.target === launcherModal) launcherModal.classList.remove('active');
    };
  }
}

function renderLibraryContent() {
  const allGames = getAllOwnedGames();
  const orders = getOrderHistory();
  const container = dom.libraryContentContainer;
  container.innerHTML = '';

  const q = state.librarySearch || '';
  const filteredGames = allGames.filter(g => !q || g.title.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q));

  const libGamesCount = document.getElementById('lib-games-count');
  if (libGamesCount) libGamesCount.textContent = allGames.length;

  if (allGames.length === 0) {
    container.innerHTML = `
      <div class="library-empty-state">
        <i class="fa-solid fa-ghost" style="font-size: 52px; color: rgba(157, 78, 221, 0.3); margin-bottom: 16px;"></i>
        <h3 style="color: white; font-size: 20px; margin-bottom: 8px;">Your Library is Empty</h3>
        <p style="color: var(--text-muted); max-width: 480px; margin: 0 auto 20px auto; font-size: 14px; line-height: 1.6;">
          You haven't purchased any games yet. Explore our 110+ game catalog, pay with UPI (<strong>chiragpatil1106@fam</strong>), and your game keys, launcher entries, and receipts will appear here automatically!
        </p>
        <button class="btn btn-primary" id="lib-explore-btn">
          <i class="fa-solid fa-cart-shopping"></i> Explore 110+ Games Catalog
        </button>
      </div>
    `;
    const expBtn = container.querySelector('#lib-explore-btn');
    if (expBtn) {
      expBtn.onclick = () => {
        closeLibraryModal();
        const storeSection = document.getElementById('store');
        if (storeSection) storeSection.scrollIntoView({ behavior: 'smooth' });
      };
    }
    return;
  }

  // TAB 1: GAMES GRID VIEW (LIBRARY-WISE)
  if (state.libraryActiveTab === 'games') {
    const grid = document.createElement('div');
    grid.className = 'lib-games-grid';

    if (filteredGames.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 40px;">No games match "${q}"</p>`;
    } else {
      filteredGames.forEach(game => {
        const card = document.createElement('div');
        card.className = 'lib-game-card';
        card.innerHTML = `
          <div class="lib-card-cover-box">
            <img src="${game.cover || FALLBACK_COVER}" alt="${game.title}" class="lib-card-cover" onerror="this.src='${FALLBACK_COVER}'">
            <div class="lib-play-overlay">
              <button class="btn-quick-play" title="Play ${game.title}" data-game-id="${game.gameId}">
                <i class="fa-solid fa-play"></i>
              </button>
            </div>
          </div>
          <div class="lib-card-body">
            <div class="lib-card-title">${game.title}</div>
            <div class="lib-card-meta">
              <span>${game.genre}</span>
              <span style="color: #10b981;"><i class="fa-solid fa-circle-check"></i> Ready</span>
            </div>
            <div class="lib-card-key-row">
              <span class="lib-card-key-val">${game.key}</span>
              <button type="button" class="btn-copy-mini btn-copy-game-key" title="Copy Key" data-key="${game.key}">
                <i class="fa-regular fa-copy"></i>
              </button>
            </div>
            <div class="lib-card-actions">
              <button type="button" class="btn btn-primary btn-sm btn-play-game" data-game-id="${game.gameId}">
                <i class="fa-solid fa-play"></i> Play
              </button>
              <a href="https://store.steampowered.com/account/registerkey" target="_blank" class="btn btn-secondary btn-sm" title="Redeem on Steam">
                <i class="fa-brands fa-steam"></i>
              </a>
            </div>
          </div>
        `;

        card.querySelectorAll('.btn-quick-play, .btn-play-game').forEach(btn => {
          btn.addEventListener('click', () => launchGameHUD(game));
        });

        card.querySelector('.btn-copy-game-key').addEventListener('click', (e) => {
          navigator.clipboard.writeText(e.currentTarget.dataset.key);
          showToast(`Copied key for ${game.title}!`);
        });

        grid.appendChild(card);
      });
    }

    container.appendChild(grid);
  }

  // TAB 2: KEY VAULT
  else if (state.libraryActiveTab === 'keys') {
    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = '12px';

    allGames.forEach(game => {
      const row = document.createElement('div');
      row.className = 'key-card-item';
      row.innerHTML = `
        <div class="key-game-meta">
          <img src="${game.cover}" alt="${game.title}" class="key-game-cover" onerror="this.src='${FALLBACK_COVER}'">
          <div>
            <div class="key-game-title">${game.title}</div>
            <span class="key-platform-badge">${game.platform || 'PC Key'}</span>
          </div>
        </div>
        <div class="key-code-box">
          <span class="key-code-text">${game.key}</span>
          <button type="button" class="btn-copy-single-key" title="Copy Key" data-key="${game.key}">
            <i class="fa-regular fa-copy"></i>
          </button>
        </div>
      `;

      row.querySelector('.btn-copy-single-key').addEventListener('click', (e) => {
        navigator.clipboard.writeText(e.currentTarget.dataset.key);
        showToast("License key copied!");
      });

      list.appendChild(row);
    });

    container.appendChild(list);
  }

  // TAB 3: ORDER INVOICES
  else if (state.libraryActiveTab === 'orders') {
    orders.forEach(ord => {
      const group = document.createElement('div');
      group.className = 'library-order-group';
      
      const formattedDate = new Date(ord.date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });

      let gamesListStr = (ord.items || []).map(i => i.title).join(', ');

      group.innerHTML = `
        <div class="library-order-header">
          <div>
            <span>Order <strong>#${ord.orderId}</strong> • ${formattedDate}</span>
            <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">Games: ${gamesListStr}</div>
          </div>
          <div style="text-align: right;">
            <div>Paid: <strong style="color: var(--primary);">₹${(ord.totalInr || 0).toLocaleString('en-IN')}</strong> via UPI</div>
            <div style="font-size: 11px; font-family: monospace; color: var(--text-muted);">UTR: ${ord.utr || 'N/A'}</div>
          </div>
        </div>
        <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
          <button type="button" class="btn btn-outline btn-sm btn-print-single-invoice" data-order-id="${ord.orderId}">
            <i class="fa-solid fa-file-invoice-dollar"></i> Print / Download Invoice
          </button>
        </div>
      `;

      group.querySelector('.btn-print-single-invoice').addEventListener('click', () => {
        triggerInvoicePrint(ord);
      });

      container.appendChild(group);
    });
  }
}

// ====================================================
// GAME LAUNCHER HUD SIMULATION
// ====================================================
function launchGameHUD(game) {
  const launcherModal = document.getElementById('launcher-modal');
  if (!launcherModal) return;

  document.getElementById('launcher-game-bg').src = game.heroImage || game.cover || FALLBACK_COVER;
  document.getElementById('launcher-game-genre').textContent = game.genre.toUpperCase();
  document.getElementById('launcher-game-title').textContent = game.title;
  document.getElementById('launcher-game-platform').innerHTML = `<i class="fa-brands fa-windows"></i> ${game.platform || 'PC • Steam Edition'}`;
  document.getElementById('launcher-game-key').textContent = game.key;

  const copyBtn = document.getElementById('btn-copy-launcher-key');
  copyBtn.onclick = () => {
    navigator.clipboard.writeText(game.key);
    showToast(`License Key copied for ${game.title}!`);
  };

  const launchBtn = document.getElementById('btn-launch-game-exec');
  launchBtn.onclick = () => {
    launchBtn.disabled = true;
    launchBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Initializing Direct3D & Game Engine...';
    setTimeout(() => {
      launchBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Running Session... Enjoy Gaming!';
      showToast(`🎮 ${game.title} launched successfully! Have fun playing.`);
      setTimeout(() => {
        launchBtn.disabled = false;
        launchBtn.innerHTML = '<i class="fa-solid fa-play"></i> Launch Game';
      }, 3000);
    }, 1200);
  };

  launcherModal.classList.add('active');
}

// ====================================================
// INVOICE RECEIPT GENERATOR & PRINT
// ====================================================
function triggerInvoicePrint(specificOrder = null) {
  const orders = getOrderHistory();
  const currentOrder = specificOrder || orders[0];
  if (!currentOrder) {
    showToast("No active order found.", true);
    return;
  }

  document.getElementById('inv-no').textContent = currentOrder.orderId;
  document.getElementById('inv-date').textContent = new Date(currentOrder.date).toLocaleDateString('en-IN');
  document.getElementById('inv-customer-name').textContent = (currentOrder.customer && currentOrder.customer.name) || 'Chirag Patil';
  document.getElementById('inv-customer-email').textContent = (currentOrder.customer && currentOrder.customer.email) || 'gamer@example.com';
  document.getElementById('inv-utr-number').textContent = currentOrder.utr || '428990123456';
  
  const tbody = document.getElementById('inv-table-body');
  tbody.innerHTML = '';

  (currentOrder.items || []).forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${item.title}</strong> (${item.genre})</td>
      <td>${item.platform || 'PC'}</td>
      <td style="font-family: monospace;">${item.key}</td>
      <td>1</td>
      <td>$${(item.priceUsd || 0).toFixed(2)}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('inv-subtotal').textContent = `$${(currentOrder.totalUsd || 0).toFixed(2)}`;
  document.getElementById('inv-discount').textContent = currentOrder.coupon ? `Applied (${currentOrder.coupon})` : '$0.00';
  document.getElementById('inv-total-inr').textContent = `₹${(currentOrder.totalInr || 0).toLocaleString('en-IN')}`;

  window.print();
}

// ====================================================
// DYNAMIC TOAST NOTIFICATIONS
// ====================================================
function showToast(message, isError = false) {
  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'toast-error' : ''}`;
  toast.innerHTML = `
    <i class="fa-solid ${isError ? 'fa-triangle-exclamation' : 'fa-circle-check'}"></i>
    <span>${message}</span>
  `;

  dom.toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('active');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('active');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3200);
}
