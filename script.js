// script.js - Nexus Vanilla JS

document.addEventListener('DOMContentLoaded', () => {

  // Navbar Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });
  }

  // Ensure missing product images have a stable fallback
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallback !== 'true') {
        img.dataset.fallback = 'true';
        img.src = 'https://images.unsplash.com/photo-1596122787821-95c4255bb936?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc25lYWtlciUyMG1pbmltYWwlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzczMjA4MTQxfDA&ixlib=rb-4.1.0&q=80&w=1080';
      }
    });
  });

  // Mark active navigation item by current location
  const navLinks = document.querySelectorAll('.menu-item');
  const mobileNavLinks = document.querySelectorAll('.mobile-menu-item');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const normalizedPath = currentPath === '' ? 'index.html' : currentPath;

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === normalizedPath) {
      link.classList.add('active');
    }
  });
  mobileNavLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === normalizedPath) {
      link.classList.add('active');
    }
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  });

  // --- Interactive 3D Preview ---
  let selectedSize = '10';
  let selectedColor = 'red';

  const colors = [
    { name: 'red', hex: '#EF4444', label: 'Red', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1080&q=80' },
    { name: 'blue', hex: '#3B82F6', label: 'Blue', img: 'https://images.unsplash.com/photo-1584125073721-71adc0702886?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'green', hex: '#10B981', label: 'Green', img: 'https://images.unsplash.com/photo-1656872254631-1d6d14341be4?auto=format&fit=crop&w=1080&q=80' },
    { name: 'black', hex: '#000000', label: 'Black', img: 'https://images.unsplash.com/photo-1596122787821-95c4255bb936?auto=format&fit=crop&w=1080&q=80' }
  ];

  const colorGrid = document.getElementById('colorGrid');
  const product3dGlow = document.getElementById('product3dGlow');
  const product3dImg = document.getElementById('product3dImg');

  if (colorGrid && product3dImg) {
    colorGrid.innerHTML = '';
    
    colors.forEach((color, index) => {
      const btn = document.createElement('button');
      btn.className = `color-btn ${index === 0 ? 'active' : ''}`;
      btn.innerHTML = `
          <div class="color-swatch" style="background-color: ${color.hex}"></div>
          <div class="text-left">
            <div class="color-label">${color.label}</div>
            <div class="color-hex">${color.hex}</div>
          </div>
        `;

      btn.addEventListener('click', () => {
        selectedColor = color.name;
        console.log('Color selected:', color.name);
        Array.from(colorGrid.children).forEach(child => child.classList.remove('active'));
        btn.classList.add('active');
        
        // Immediate image swap for responsiveness, with a slight fade
        product3dImg.style.transition = 'opacity 0.2s';
        product3dImg.style.opacity = '0.5';
        product3dImg.src = color.img;
        product3dImg.onload = () => {
          product3dImg.style.opacity = '1';
        };

        if (product3dGlow) {
          if (color.name === 'black') product3dGlow.style.background = 'radial-gradient(circle, rgba(0,0,0,0.4), rgba(255,255,255,0.05))';
          else if (color.name === 'red') product3dGlow.style.background = 'radial-gradient(circle, rgba(239,68,68,0.4), transparent 70%)';
          else if (color.name === 'blue') product3dGlow.style.background = 'radial-gradient(circle, rgba(59,130,246,0.4), transparent 70%)';
          else if (color.name === 'green') product3dGlow.style.background = 'radial-gradient(circle, rgba(16,185,129,0.4), transparent 70%)';
        }
      });
      colorGrid.appendChild(btn);
    });
  }

  // Size selection on home 3D panel
  const sizeButtons = document.querySelectorAll('.size-btn');
  if (sizeButtons.length > 0) {
    selectedSize = sizeButtons[0].textContent.trim();
    sizeButtons[0].classList.add('active');

    sizeButtons.forEach((sizeBtn) => {
      sizeBtn.addEventListener('click', () => {
        sizeButtons.forEach((btn) => btn.classList.remove('active'));
        sizeBtn.classList.add('active');
        selectedSize = sizeBtn.textContent.trim();
      });
    });
  }

  // 3D Drag simulation - Refined
  const wrapper = document.getElementById('product3dWrapper');
  const box = document.getElementById('interactivePreviewBox');
  if (wrapper && box) {
    let isDragging = false;

    const handleStart = () => {
      isDragging = true;
      box.style.cursor = 'grabbing';
      wrapper.style.transition = 'none'; // Remove transition for instant response during drag
    };
    
    const handleEnd = () => {
      isDragging = false;
      box.style.cursor = 'grab';
      wrapper.style.transition = 'transform 0.5s ease-out'; // Smooth return
      wrapper.style.transform = `rotateX(0deg) rotateY(0deg)`;
    };

    const handleMove = (e) => {
      if (!isDragging) return;
      
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);
      
      if (clientX === undefined || clientY === undefined) return;

      const rect = box.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const factorX = (clientX - centerX) / (rect.width / 2);
      const factorY = (clientY - centerY) / (rect.height / 2);

      // Map to rotation angles - Increase range to manifest rotation clearly
      const rotateY = factorX * 45; 
      const rotateX = -factorY * 45;

      wrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    box.addEventListener('mousedown', handleStart);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('mousemove', handleMove);
    
    box.addEventListener('touchstart', (e) => { handleStart(); }, { passive: true });
    window.addEventListener('touchend', handleEnd);
    window.addEventListener('touchmove', (e) => { handleMove(e); }, { passive: true });
  }

  // Add functionality to 3D Preview buttons
  document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const span = btn.querySelector('span');
      const action = span ? span.textContent : "This";
      alert(`${action} feature coming soon in the pro version!`);
    });
  });

  // Flash Sale Countdown Logic
  const countdownEls = document.querySelectorAll('.countdown-val');
  if (countdownEls.length > 0) {
      let endTime = localStorage.getItem('nexus_sale_end');
      if (!endTime) {
          endTime = new Date().getTime() + (24 * 60 * 60 * 1000);
          localStorage.setItem('nexus_sale_end', endTime);
      }

      const updateCountdown = () => {
          const now = new Date().getTime();
          const diff = endTime - now;

          if (diff <= 0) {
              countdownEls.forEach(el => el.textContent = '00');
              return;
          }

          const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const s = Math.floor((diff % (1000 * 60)) / 1000);

          if (countdownEls[0]) countdownEls[0].textContent = h.toString().padStart(2, '0');
          if (countdownEls[1]) countdownEls[1].textContent = m.toString().padStart(2, '0');
          if (countdownEls[2]) countdownEls[2].textContent = s.toString().padStart(2, '0');
      };

      setInterval(updateCountdown, 1000);
      updateCountdown();
  }

  // Handle Newsletter Form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input) {
        console.log('Subscribing:', input.value);
        input.value = '';
        alert('Thank you for subscribing!');
      }
    });
  }

  // --- Shop Page Interactive ---
  const gridViewBtn = document.getElementById('gridViewBtn');
  const listViewBtn = document.getElementById('listViewBtn');
  const productsContainer = document.getElementById('productsContainer');
  const priceRange = document.getElementById('priceRange');
  const priceVal = document.getElementById('priceVal');

  if (gridViewBtn && listViewBtn && productsContainer) {
    gridViewBtn.addEventListener('click', () => {
      productsContainer.classList.remove('list-view');
      productsContainer.classList.add('grid-view');
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
    });

    listViewBtn.addEventListener('click', () => {
      productsContainer.classList.remove('grid-view');
      productsContainer.classList.add('list-view');
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
    });
  }

  // --- Cart Functionality ---
  let cart = JSON.parse(localStorage.getItem('nexus_cart')) || [];
  const cartBtn = document.querySelector('.cart-btn');
  const cartBadge = document.querySelector('.cart-badge');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartClose = document.getElementById('cartClose');
  const cartItemsContainer = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');

  function updateCartBadge() {
    if (cartBadge) {
      const count = cart.reduce((acc, item) => acc + item.quantity, 0);
      cartBadge.textContent = count;
      cartBadge.style.display = count > 0 ? 'flex' : 'none';
    }
  }

  function saveCart() {
    localStorage.setItem('nexus_cart', JSON.stringify(cart));
    updateCartBadge();
    renderCart();
  }

  function renderCart() {
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<div class="text-center opacity-60 mt-10">Your cart is empty.</div>';
      if (cartTotalEl) cartTotalEl.textContent = '$0.00';
      return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
      const itemPrice = parseFloat(item.price.replace('$', ''));
      total += itemPrice * item.quantity;
      
      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          ${item.size ? `<div class="cart-item-size">Size: ${item.size}</div>` : ''}
          ${item.color ? `<div class="cart-item-color">Color: ${item.color}</div>` : ''}
          <div class="cart-item-price">${item.price} x ${item.quantity}</div>
          <button class="cart-item-remove" data-index="${index}">Remove</button>
        </div>
      `;
      cartItemsContainer.appendChild(itemEl);
    });

    if (cartTotalEl) cartTotalEl.textContent = `$${total.toFixed(2)}`;

    // Add remove listeners
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = e.target.getAttribute('data-index');
        removeFromCart(index);
      });
    });
  }

  function addToCart(product) {
    const existing = cart.find(item => item.name === product.name && item.size === product.size && item.color === product.color);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    openCart();
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
  }

  function openCart() {
    if (cartSidebar) document.body.classList.add('cart-open');
  }

  function closeCart() {
    if (cartSidebar) document.body.classList.remove('cart-open');
  }

  const checkoutButtons = Array.from(document.querySelectorAll('.checkout-btn'));
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutClose = document.getElementById('checkoutClose');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutSuccess = document.getElementById('checkoutSuccess');
  const checkoutOk = document.getElementById('checkoutOk');

  function openCheckout() {
    if (checkoutModal) {
      checkoutModal.classList.add('open');
      checkoutModal.setAttribute('aria-hidden', 'false');
    } else {
      alert('Checkout form is not available on this page. Please proceed from Home.');
    }
  }

  function closeCheckout() {
    if (checkoutModal) {
      checkoutModal.classList.remove('open');
      checkoutModal.setAttribute('aria-hidden', 'true');
    }
    if (checkoutSuccess) {
      checkoutSuccess.hidden = true;
    }
    if (checkoutForm) {
      checkoutForm.style.display = 'block';
      checkoutForm.reset();
    }
  }

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
  checkoutButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      closeCart();
      openCheckout();
    });
  });
  if (checkoutClose) checkoutClose.addEventListener('click', closeCheckout);
  if (checkoutOk) checkoutOk.addEventListener('click', closeCheckout);
  if (checkoutModal) {
    checkoutModal.addEventListener('click', (e) => {
      if (e.target === checkoutModal) closeCheckout();
    });
  }

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(checkoutForm);
      const name = formData.get('name')?.toString().trim();
      const phone = formData.get('phone')?.toString().trim();
      const address = formData.get('address')?.toString().trim();
      const paymentMethod = formData.get('paymentMethod')?.toString().trim();
      if (!name || !phone || !address || !paymentMethod) {
        alert('Please fill all required fields.');
        return;
      }
      // Simulate submission and clear cart
      cart = [];
      saveCart();
      checkoutForm.style.display = 'none';
      if (checkoutSuccess) checkoutSuccess.hidden = false;
    });
  }

  // Bind Add to Cart buttons
  function bindAddToCart() {
    document.querySelectorAll('.sp-add-btn, .cart-add-btn, .arrival-buy-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.shop-product-card, .custom-box, .arrival-card');
        if (!card) return;

        const name = card.querySelector('.sp-name, .custom-product-name, .arrival-name, .product-name')?.textContent?.trim() || 'Sneaker';
        const price = card.querySelector('.sp-price, .custom-price, .arrival-price, .product-price')?.textContent?.trim() || '$0';

        let img = card.querySelector('.sp-image, .arrival-image, .product-image')?.src;
        if (!img) {
          img = document.querySelector('#product3dImg')?.src || '';
        }

        addToCart({ name, price, img, size: selectedSize, color: selectedColor });
      });
    });
  }

  // --- Shop Filtering ---
  function initShopFilters() {
    const checkboxes = document.querySelectorAll('.custom-checkbox');
    const products = document.querySelectorAll('.shop-product-card');
    
    function applyFilters() {
      const activeCategories = Array.from(checkboxes)
        .filter(cb => cb.checked && cb.nextElementSibling.textContent !== 'All')
        .map(cb => cb.nextElementSibling.textContent.toLowerCase());
      
      const maxPrice = priceRange ? parseInt(priceRange.value) : 1000;
      const isAllChecked = Array.from(checkboxes).find(cb => cb.nextElementSibling.textContent === 'All')?.checked;

      products.forEach(product => {
        const category = product.querySelector('.sp-category').textContent.toLowerCase();
        const priceText = product.querySelector('.sp-price').textContent;
        const price = parseInt(priceText.replace('$', ''));
        
        const categoryMatch = isAllChecked || activeCategories.length === 0 || activeCategories.includes(category);
        const priceMatch = price <= maxPrice;

        if (categoryMatch && priceMatch) {
          product.style.display = 'block';
        } else {
          product.style.display = 'none';
        }
      });
    }

    checkboxes.forEach(cb => cb.addEventListener('change', () => {
      // If "All" is clicked, uncheck others. If others are clicked, uncheck "All"
      const label = cb.nextElementSibling.textContent;
      if (label === 'All' && cb.checked) {
        checkboxes.forEach(other => { if (other !== cb) other.checked = false; });
      } else if (label !== 'All' && cb.checked) {
        const allCb = Array.from(checkboxes).find(o => o.nextElementSibling.textContent === 'All');
        if (allCb) allCb.checked = false;
      }
      applyFilters();
    }));

    if (priceRange) {
      priceRange.addEventListener('input', (e) => {
        if (priceVal) priceVal.textContent = `$${e.target.value}${e.target.value == 300 ? '+' : ''}`;
        applyFilters();
      });
    }
  }

  // Collection Explore behavior
  document.querySelectorAll('.collection-explore-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.collection-card');
      const collectionName = card?.querySelector('.collection-name')?.textContent?.trim() || '';
      if (collectionName) {
        // redirect to shop with collection filter key
        window.location.href = `shop.html?collection=${encodeURIComponent(collectionName)}`;
      } else {
        window.location.href = 'shop.html';
      }
    });
  });

  // Initialize
  updateCartBadge();
  renderCart();
  bindAddToCart();
  if (productsContainer) initShopFilters();

  // If this is shop page with collection query, show context
  const collectionParam = new URLSearchParams(window.location.search).get('collection');
  if (collectionParam) {
    const heading = document.querySelector('.shop-title, .collections-title');
    if (heading) {
      heading.textContent = `Collection: ${decodeURIComponent(collectionParam)}`;
    }
    const collectionFilter = collectionParam.toLowerCase();
    document.querySelectorAll('.shop-product-card').forEach(product => {
      const name = product.querySelector('.sp-name')?.textContent?.toLowerCase() || '';
      if (!name.includes(collectionFilter.split(' ')[0])) {
        product.style.display = 'none';
      }
    });
  }

  // Handle All Newsletter Forms (Global)
  document.querySelectorAll('[id^="newsletterForm"]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input) {
        input.value = '';
        alert('Thank you for subscribing!');
      }
    });
  });

  // Handle Contact Page Form
  const contactPageForm = document.getElementById('contactPageForm');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactPageForm.reset();
      alert('Thank you for your message! We will get back to you soon.');
    });
  }

  // Handle New Arrivals Filter Tabs
  const naFilterBtns = document.querySelectorAll('.na-filter-btn');
  naFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      naFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

});
