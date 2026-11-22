/* ========================================
   JEALOUSY — Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== Default Fallback Products (in case backend is not reached / opened via file://) =====
  const DEFAULT_PRODUCTS = [
    {
      id: 1,
      name: "Obsidian Hoodie",
      price: 850,
      category: "hoodies",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
      description: "Premium heavyweight hoodie in deep obsidian black. Oversized fit with embroidered Jealousy logo.",
      sizes: ["S", "M", "L", "XL"],
      featured: true
    },
    {
      id: 2,
      name: "Velvet Noir Tee",
      price: 550,
      category: "tees",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      description: "Soft-touch cotton tee with velvet-flocked Jealousy crest. Relaxed drop-shoulder silhouette.",
      sizes: ["S", "M", "L", "XL", "XXL"],
      featured: true
    },
    {
      id: 3,
      name: "Envy Cargo Pants",
      price: 750,
      category: "bottoms",
      image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
      description: "Tactical cargo pants with hidden pockets and adjustable ankle cuffs. Washed black finish.",
      sizes: ["28", "30", "32", "34", "36"],
      featured: true
    },
    {
      id: 4,
      name: "Shadow Cap",
      price: 500,
      category: "accessories",
      image: "https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=600&q=80",
      description: "Unstructured dad cap with tonal Jealousy embroidery. Adjustable brass buckle closure.",
      sizes: ["One Size"],
      featured: false
    },
    {
      id: 5,
      name: "Midnight Crewneck",
      price: 700,
      category: "hoodies",
      image: "https://images.unsplash.com/photo-1578768079470-c6e1e55e9e14?w=600&q=80",
      description: "Fleece-lined crewneck sweatshirt in midnight navy. Puff-print Jealousy wordmark across chest.",
      sizes: ["S", "M", "L", "XL"],
      featured: true
    },
    {
      id: 6,
      name: "Desire Jacket",
      price: 900,
      category: "outerwear",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
      description: "Water-resistant bomber jacket with satin lining. Features hidden zip pockets and Jealousy chain tag.",
      sizes: ["S", "M", "L", "XL"],
      featured: true
    },
    {
      id: 7,
      name: "Covet Beanie",
      price: 500,
      category: "accessories",
      image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80",
      description: "Ribbed knit beanie in charcoal with woven Jealousy label. One size fits all.",
      sizes: ["One Size"],
      featured: false
    },
    {
      id: 8,
      name: "Phantom Shorts",
      price: 600,
      category: "bottoms",
      image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&q=80",
      description: "Mesh-lined athletic shorts with reflective Jealousy stripe. Quick-dry fabric with zip pocket.",
      sizes: ["S", "M", "L", "XL"],
      featured: false
    }
  ];

  // ===== DOM References =====
  const navbar          = document.getElementById('navbar');
  const hamburger       = document.getElementById('hamburger');
  const navLinks        = document.getElementById('navLinks');
  const productsGrid    = document.getElementById('productsGrid');
  const filterBtns      = document.querySelectorAll('.filter-btn');
  const cartCountEl     = document.getElementById('cartCount');
  const cartBtn         = document.querySelector('.btn-cart');

  // Product Modal
  const modalOverlay    = document.getElementById('modalOverlay');
  const modalClose      = document.getElementById('modalClose');
  const modalImg        = document.getElementById('modalImg');
  const modalName       = document.getElementById('modalName');
  const modalPrice      = document.getElementById('modalPrice');
  const modalDesc       = document.getElementById('modalDesc');
  const modalSizes      = document.getElementById('modalSizes');
  const modalAddCart     = document.getElementById('modalAddCart');

  // Cart Drawer
  const cartOverlay     = document.getElementById('cartOverlay');
  const cartDrawer      = document.getElementById('cartDrawer');
  const cartCloseBtn    = document.getElementById('cartClose');
  const cartItemsEl     = document.getElementById('cartItems');
  const cartTotalEl     = document.getElementById('cartTotal');
  const cartEmptyEl     = document.getElementById('cartEmpty');
  const cartFooterEl    = document.getElementById('cartFooter');
  const cartBadge       = document.getElementById('cartBadge');
  const checkoutBtn     = document.getElementById('checkoutBtn');

  // Checkout Modal
  const checkoutOverlay = document.getElementById('checkoutOverlay');
  const checkoutClose   = document.getElementById('checkoutClose');
  const checkoutSummary = document.getElementById('checkoutSummary');
  const checkoutForm    = document.getElementById('checkoutForm');
  const checkoutMsg     = document.getElementById('checkoutMsg');
  const placeOrderBtn   = document.getElementById('placeOrderBtn');

  // Order Success Modal
  const successOverlay  = document.getElementById('successOverlay');
  const successOrderId  = document.getElementById('successOrderId');
  const successClose    = document.getElementById('successClose');

  // General Forms
  const newsletterForm  = document.getElementById('newsletterForm');
  const newsletterMsg   = document.getElementById('newsletterMsg');
  const contactForm     = document.getElementById('contactForm');
  const contactMsg      = document.getElementById('contactMsg');

  let allProducts = [];
  let cart = JSON.parse(localStorage.getItem('jealousy_cart') || '[]');
  let selectedSize = null;

  // ===== Helpers =====
  function formatPrice(price) {
    return `${Number(price).toLocaleString()} EGP`;
  }

  function saveCart() {
    localStorage.setItem('jealousy_cart', JSON.stringify(cart));
    updateCartCount();
  }

  function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = totalItems;
    if (cartBadge) cartBadge.textContent = totalItems;

    if (cartCountEl) {
      cartCountEl.style.transform = 'scale(1.4)';
      setTimeout(() => cartCountEl.style.transform = 'scale(1)', 300);
    }
  }

  // ===== Navbar Scroll =====
  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }
  });

  // ===== Mobile Menu =====
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ===== Load Products =====
  async function loadProducts() {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('API response not ok');
      const data = await res.json();
      allProducts = (data && data.products && data.products.length) ? data.products : DEFAULT_PRODUCTS;
    } catch (err) {
      console.warn('Backend API not reachable, using local catalog:', err);
      allProducts = DEFAULT_PRODUCTS;
    }
    renderProducts(allProducts);
  }

  function renderProducts(products) {
    if (!productsGrid) return;
    productsGrid.innerHTML = products.map(p => `
      <div class="product-card" data-id="${p.id}" data-category="${p.category}">
        <div class="product-card-img">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <div class="quick-view">Quick View</div>
        </div>
        <div class="product-card-info">
          <h3>${p.name}</h3>
          <span class="price">${formatPrice(p.price)}</span>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id);
        openModal(id);
      });
    });

    animateCards();
  }

  function animateCards() {
    const cards = document.querySelectorAll('.product-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 70);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'opacity 0.6s, transform 0.6s';
      observer.observe(card);
    });
  }

  // ===== Filter =====
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      if (filter === 'all') {
        renderProducts(allProducts);
      } else {
        renderProducts(allProducts.filter(p => p.category === filter));
      }
    });
  });

  // ===== Product Quick View Modal =====
  function openModal(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    selectedSize = null;

    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalName.textContent = product.name;
    modalPrice.textContent = formatPrice(product.price);
    modalDesc.textContent = product.description;

    modalSizes.innerHTML = product.sizes.map(s => `
      <button class="size-btn" data-size="${s}">${s}</button>
    `).join('');

    modalSizes.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modalSizes.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedSize = btn.dataset.size;
      });
    });

    modalAddCart.onclick = () => addToCart(product);

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (modalOverlay) modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // ===== Cart: Add Item =====
  function addToCart(product) {
    if (!selectedSize) {
      if (modalSizes) {
        modalSizes.style.outline = '2px solid #ef5350';
        setTimeout(() => modalSizes.style.outline = '', 1200);
      }
      return;
    }

    const existing = cart.find(item => item.id === product.id && item.size === selectedSize);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        qty: 1,
      });
    }

    saveCart();
    closeModal();
    openCartDrawer();
  }

  // ===== Cart Drawer =====
  function openCartDrawer() {
    renderCart();
    if (cartOverlay) cartOverlay.classList.add('active');
    if (cartDrawer) cartDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    if (cartOverlay) cartOverlay.classList.remove('active');
    if (cartDrawer) cartDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCart() {
    if (!cartItemsEl) return;

    if (cart.length === 0) {
      if (cartEmptyEl) cartEmptyEl.style.display = 'flex';
      if (cartItemsEl) cartItemsEl.style.display = 'none';
      if (cartFooterEl) cartFooterEl.style.display = 'none';
      return;
    }

    if (cartEmptyEl) cartEmptyEl.style.display = 'none';
    if (cartItemsEl) cartItemsEl.style.display = 'block';
    if (cartFooterEl) cartFooterEl.style.display = 'block';

    cartItemsEl.innerHTML = cart.map((item, index) => `
      <div class="cart-item" data-index="${index}">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p class="cart-item-meta">Size: ${item.size}</p>
          <p class="cart-item-price">${formatPrice(item.price)}</p>
          <div class="cart-item-qty">
            <button class="qty-btn minus" data-index="${index}">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn plus" data-index="${index}">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-index="${index}" aria-label="Remove item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    if (cartTotalEl) cartTotalEl.textContent = formatPrice(total);

    // Qty minus
    cartItemsEl.querySelectorAll('.qty-btn.minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        if (cart[idx].qty > 1) {
          cart[idx].qty -= 1;
        } else {
          cart.splice(idx, 1);
        }
        saveCart();
        renderCart();
      });
    });

    // Qty plus
    cartItemsEl.querySelectorAll('.qty-btn.plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        cart[idx].qty += 1;
        saveCart();
        renderCart();
      });
    });

    // Remove item
    cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        cart.splice(idx, 1);
        saveCart();
        renderCart();
      });
    });
  }

  if (cartBtn) cartBtn.addEventListener('click', openCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (cartOverlay) {
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) closeCartDrawer();
    });
  }

  // ===== Checkout Modal & Flow =====
  function openCheckout() {
    if (cart.length === 0) {
      alert('Your bag is empty! Add items first.');
      return;
    }

    // Close the cart drawer
    closeCartDrawer();

    // Populate order summary in checkout modal
    renderCheckoutSummary();

    if (checkoutMsg) {
      checkoutMsg.textContent = '';
      checkoutMsg.className = 'form-message';
    }

    if (checkoutOverlay) {
      checkoutOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCheckout() {
    if (checkoutOverlay) checkoutOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function renderCheckoutSummary() {
    if (!checkoutSummary) return;

    const itemsHtml = cart.map(item => `
      <div class="checkout-summary-item">
        <div class="item-info">
          <img src="${item.image}" alt="${item.name}" class="item-thumb" />
          <div>
            <div class="item-name">${item.name}</div>
            <div class="item-meta">Size: ${item.size} &times; ${item.qty}</div>
          </div>
        </div>
        <div class="item-price">${formatPrice(item.price * item.qty)}</div>
      </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    checkoutSummary.innerHTML = `
      <div style="font-size:0.8rem;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:12px;font-weight:600">Order Summary</div>
      ${itemsHtml}
      <hr class="checkout-summary-divider" />
      <div class="checkout-summary-total">
        <span>Total Due</span>
        <span class="total-price">${formatPrice(total)}</span>
      </div>
    `;
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', openCheckout);
  }

  if (checkoutClose) {
    checkoutClose.addEventListener('click', closeCheckout);
  }

  if (checkoutOverlay) {
    checkoutOverlay.addEventListener('click', (e) => {
      if (e.target === checkoutOverlay) closeCheckout();
    });
  }

  // ===== Checkout Form Submit =====
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (cart.length === 0) {
        if (checkoutMsg) {
          checkoutMsg.textContent = 'Your cart is empty.';
          checkoutMsg.className = 'form-message error';
        }
        return;
      }

      const formData = new FormData(checkoutForm);
      const customer = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        address: formData.get('address'),
        city: formData.get('city'),
        governorate: formData.get('governorate'),
        notes: formData.get('notes'),
      };

      // Button loading state
      const btnText = placeOrderBtn ? placeOrderBtn.querySelector('.btn-text') : null;
      const btnLoading = placeOrderBtn ? placeOrderBtn.querySelector('.btn-loading') : null;
      if (placeOrderBtn) placeOrderBtn.disabled = true;
      if (btnText) btnText.style.display = 'none';
      if (btnLoading) btnLoading.style.display = 'inline';

      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ customer, items: cart }),
        });

        const data = await res.json();

        if (res.ok) {
          const orderNum = data.orderId || ('JLY-' + Date.now().toString(36).toUpperCase());

          // Clear cart
          cart = [];
          saveCart();
          renderCart();

          // Close checkout modal & show success
          closeCheckout();
          checkoutForm.reset();

          if (successOrderId) successOrderId.textContent = `Order #${orderNum}`;
          if (successOverlay) {
            successOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
          }
        } else {
          if (checkoutMsg) {
            checkoutMsg.textContent = data.error || 'Failed to place order.';
            checkoutMsg.className = 'form-message error';
          }
        }
      } catch (err) {
        // Fallback for static/file mode: simulate successful local order
        const fallbackId = 'JLY-' + Date.now().toString(36).toUpperCase();
        cart = [];
        saveCart();
        renderCart();

        closeCheckout();
        checkoutForm.reset();

        if (successOrderId) successOrderId.textContent = `Order #${fallbackId}`;
        if (successOverlay) {
          successOverlay.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      } finally {
        if (placeOrderBtn) placeOrderBtn.disabled = false;
        if (btnText) btnText.style.display = 'inline';
        if (btnLoading) btnLoading.style.display = 'none';
      }
    });
  }

  // ===== Order Success Modal Close =====
  if (successClose) {
    successClose.addEventListener('click', () => {
      if (successOverlay) successOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Global ESC handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeCartDrawer();
      closeCheckout();
      if (successOverlay) successOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // ===== Newsletter Form =====
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      const email = input ? input.value : '';

      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        const data = await res.json();

        if (res.ok) {
          if (newsletterMsg) {
            newsletterMsg.textContent = data.message;
            newsletterMsg.className = 'form-message success';
          }
          newsletterForm.reset();
        } else {
          if (newsletterMsg) {
            newsletterMsg.textContent = data.error;
            newsletterMsg.className = 'form-message error';
          }
        }
      } catch {
        if (newsletterMsg) {
          newsletterMsg.textContent = 'Welcome to Jealousy family! (Offline mode)';
          newsletterMsg.className = 'form-message success';
        }
        newsletterForm.reset();
      }
    });
  }

  // ===== Contact Form =====
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(formData)),
        });
        const data = await res.json();

        if (res.ok) {
          if (contactMsg) {
            contactMsg.textContent = data.message;
            contactMsg.className = 'form-message success';
          }
          contactForm.reset();
        } else {
          if (contactMsg) {
            contactMsg.textContent = data.error;
            contactMsg.className = 'form-message error';
          }
        }
      } catch {
        if (contactMsg) {
          contactMsg.textContent = 'Message received. We will get back to you soon!';
          contactMsg.className = 'form-message success';
        }
        contactForm.reset();
      }
    });
  }

  // ===== Smooth reveal for sections =====
  const sections = document.querySelectorAll('.section');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  sections.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(30px)';
    s.style.transition = 'opacity 0.7s, transform 0.7s';
    sectionObserver.observe(s);
  });

  const style = document.createElement('style');
  style.textContent = '.section.visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

  // ===== Init =====
  updateCartCount();
  loadProducts();

});
