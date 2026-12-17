
/* =========================================
   DISHA STORE
   Shopping Cart + WhatsApp Checkout
========================================= */

const STORE_WHATSAPP = "201062798611";
const CART_STORAGE_KEY = "disha-shopping-cart";


// =========================================
// 1. PRODUCTS
// =========================================

const products = [
  {
    id: "wideleg-black",
    name: "Wide-Leg / وايد ليج",
    category: "men",
    color: "أسود",
    description: "بنطلون رياضي واسع Wide Leg، بخصر مطاطي ورباط أبيض وجيوب جانبية.",
    image: "disha_wideleg_black.jpg",
    price: 0,
    sizes: ["M", "L", "XL", "XXL"]
  },

  {
    id: "wideleg-navy",
    name: "Wide-Leg / وايد ليج",
    category: "men",
    color: "كحلي",
    description: "بنطلون رياضي واسع Wide Leg، بخصر مطاطي ورباط أبيض وجيوب جانبية.",
    image: "disha_wideleg_navy.jpg",
    price: 0,
    sizes: ["M", "L", "XL", "XXL"]
  },

  {
    id: "wideleg-olive",
    name: "Wide-Leg / وايد ليج",
    category: "men",
    color: "زيتي",
    description: "بنطلون رياضي واسع Wide Leg، بخصر مطاطي ورباط أبيض وجيوب جانبية.",
    image: "disha_wideleg_olive.jpg",
    price: 0,
    sizes: ["M", "L", "XL", "XXL"]
  },

  {
    id: "wideleg-brown",
    name: "Wide-Leg / وايد ليج",
    category: "men",
    color: "بني",
    description: "بنطلون رياضي واسع Wide Leg، بخصر مطاطي ورباط أبيض وجيوب جانبية.",
    image: "disha_wideleg_brown.jpg",
    price: 0,
    sizes: ["M", "L", "XL", "XXL"]
  },

  {
    id: "wideleg-gray",
    name: "Wide-Leg / وايد ليج",
    category: "men",
    color: "رصاصي",
    description: "بنطلون رياضي واسع Wide Leg، بخصر مطاطي ورباط أبيض وجيوب جانبية.",
    image: "disha_wideleg_gray.jpg",
    price: 0,
    sizes: ["M", "L", "XL", "XXL"]
  }
];


// =========================================
// 2. PAGE ELEMENTS
// =========================================

const productsGrid = document.getElementById("productsGrid");
const orderModal = document.getElementById("orderModal");
const cartModal = document.getElementById("cartModal");

const orderProductInfo = document.getElementById("orderProductInfo");
const orderColor = document.getElementById("orderColor");
const orderSize = document.getElementById("orderSize");
const orderQuantity = document.getElementById("orderQuantity");

const cartItemsElement = document.getElementById("cartItems");
const cartCountElement = document.getElementById("cartCount");
const cartTotalQuantityElement = document.getElementById("cartTotalQuantity");
const cartTotalPriceElement = document.getElementById("cartTotalPrice");

let selectedProduct = null;
let currentFilter = "all";


// =========================================
// 3. LOAD CART
// =========================================

function loadCart() {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(savedCart)) return [];

    return savedCart.filter(item => {
      const product = products.find(p => p.id === item.productId);

      return product &&
        product.sizes.includes(item.size) &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) >= 1 &&
        Number(item.quantity) <= 5;
    }).map(item => ({
      productId: item.productId,
      color: item.color,
      size: item.size,
      quantity: Number(item.quantity)
    }));

  } catch (error) {
    return [];
  }
}

let cart = loadCart();

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}


// =========================================
// 4. TEXT HELPERS
// =========================================

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function formatPrice(price) {
  if (!price || Number(price) <= 0) {
    return "السعر عند التواصل";
  }

  return Number(price).toLocaleString("ar-EG") + " جنيه";
}


// =========================================
// 5. RENDER PRODUCTS
// =========================================

function renderProducts() {
  productsGrid.innerHTML = "";

  const filteredProducts = products.filter(product => {
    return currentFilter === "all" ||
      product.category === currentFilter;
  });

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = `
      <p class="empty-message">
        لا توجد منتجات في هذا القسم حاليًا.
      </p>
    `;
    return;
  }

  filteredProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product";

    card.innerHTML = `
      <div class="product-image">

        <img
          src="${safeText(product.image)}"
          alt="${safeText(product.name)} - ${safeText(product.color)}"
          loading="lazy">

        <span class="color-badge">
          ${safeText(product.color)}
        </span>

      </div>

      <div class="product-info">

        <span class="product-category">
          MEN COLLECTION
        </span>

        <h3 class="product-name">
          ${safeText(product.name)}
        </h3>

        <p class="product-description">
          ${safeText(product.description)}
        </p>

        <div class="product-color">
          اللون:
          <strong>${safeText(product.color)}</strong>
        </div>

        <div class="product-sizes">
          المقاسات:
          <strong>M - L - XL - XXL</strong>
        </div>

        <div class="prices">
          <strong class="current-price">
            ${formatPrice(product.price)}
          </strong>
        </div>

        <button
          class="order-btn"
          type="button"
          data-add-cart-id="${safeText(product.id)}">
          أضف إلى السلة 🛒
        </button>

      </div>
    `;

    const productImage = card.querySelector("img");

    productImage.addEventListener("error", function() {
      this.alt = "تعذر تحميل صورة المنتج";
      this.style.minHeight = "220px";
    });

    productsGrid.appendChild(card);
  });
}


// =========================================
// 6. PRODUCT FILTERS
// =========================================

function filterProducts(category) {
  currentFilter = category;

  document.querySelectorAll(".filters button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === category
    );
  });

  renderProducts();
}

document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", function() {
    filterProducts(this.dataset.filter);
  });
});


// =========================================
// 7. OPEN ADD-TO-CART WINDOW
// =========================================

function openOrderModal(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) {
    alert("عذرًا، لم يتم العثور على المنتج.");
    return;
  }

  selectedProduct = product;

  orderProductInfo.innerHTML = `
    <div class="order-product-details">
      <h3>${safeText(product.name)}</h3>
      <p>اللون: ${safeText(product.color)}</p>
      <p>${safeText(product.description)}</p>
      <strong>${formatPrice(product.price)}</strong>
    </div>
  `;

  orderColor.innerHTML = `
    <option value="${safeText(product.color)}">
      ${safeText(product.color)}
    </option>
  `;

  orderSize.innerHTML = "";

  product.sizes.forEach(size => {
    const option = document.createElement("option");
    option.value = size;
    option.textContent = size;
    orderSize.appendChild(option);
  });

  orderQuantity.value = "1";

  orderModal.style.display = "flex";
}


// =========================================
// 8. PRODUCT BUTTON EVENTS
// =========================================

productsGrid.addEventListener("click", function(event) {
  const button = event.target.closest("[data-add-cart-id]");

  if (!button) return;

  openOrderModal(button.dataset.addCartId);
});


// =========================================
// 9. ADD PRODUCT TO CART
// =========================================

function addToCart() {
  if (!selectedProduct) {
    alert("اختر منتجًا أولًا.");
    return;
  }

  const color = orderColor.value;
  const size = orderSize.value;
  const quantity = Number(orderQuantity.value);

  if (!color || !size) {
    alert("من فضلك اختر اللون والمقاس.");
    return;
  }

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
    alert("اختر كمية صحيحة.");
    return;
  }

  const existingItem = cart.find(item =>
    item.productId === selectedProduct.id &&
    item.color === color &&
    item.size === size
  );

  if (existingItem) {
    if (existingItem.quantity + quantity > 5) {
      alert("الحد الأقصى 5 قطع من نفس المنتج والمقاس.");
      return;
    }

    existingItem.quantity += quantity;

  } else {
    cart.push({
      productId: selectedProduct.id,
      color: color,
      size: size,
      quantity: quantity
    });
  }

  saveCart();
  updateCart();

  closeModal("orderModal");

  alert("تمت إضافة المنتج إلى سلتك بنجاح 🛒");
}


// =========================================
// 10. CART TOTALS
// =========================================

function getCartQuantity() {
  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}

function getCartPrice() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.productId);
    return total + (Number(product?.price) || 0) * item.quantity;
  }, 0);
}

function updateCart() {
  const totalQuantity = getCartQuantity();

  cartCountElement.textContent = totalQuantity;
  cartTotalQuantityElement.textContent = totalQuantity;

  const hasUnknownPrice = cart.some(item => {
    const product = products.find(p => p.id === item.productId);
    return !product || Number(product.price) <= 0;
  });

  cartTotalPriceElement.textContent = hasUnknownPrice
    ? "يتم التأكيد عند التواصل"
    : formatPrice(getCartPrice());

  renderCartItems();
}


// =========================================
// 11. RENDER CART ITEMS
// =========================================

function renderCartItems() {
  if (cart.length === 0) {
    cartItemsElement.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <h3>سلتك فارغة</h3>
        <p>ابدأ بإضافة المنتجات التي أعجبتك.</p>
      </div>
    `;

    return;
  }

  cartItemsElement.innerHTML = cart.map((item, index) => {
    const product = products.find(p => p.id === item.productId);

    if (!product) return "";

    return `
      <div class="cart-item" data-cart-index="${index}">

        <img
          src="${safeText(product.image)}"
          alt="${safeText(product.name)}">

        <div class="cart-item-info">

          <h3>${safeText(product.name)}</h3>

          <p>اللون: ${safeText(item.color)}</p>

          <label>المقاس</label>
          <select data-cart-size="${index}">
            ${product.sizes.map(size => `
              <option value="${safeText(size)}"
                ${size === item.size ? "selected" : ""}>
                ${safeText(size)}
              </option>
            `).join("")}
          </select>

          <label>الكمية</label>
          <select data-cart-quantity="${index}">
            ${[1, 2, 3, 4, 5].map(number => `
              <option value="${number}"
                ${number === item.quantity ? "selected" : ""}>
                ${number}
              </option>
            `).join("")}
          </select>

          <strong class="cart-item-price">
            ${formatPrice(product.price)}
          </strong>

          <button
            type="button"
            class="cart-remove-btn"
            data-remove-cart="${index}">
            حذف المنتج
          </button>

        </div>
      </div>
    `;
  }).join("");
}


// =========================================
// 12. CART EDITING EVENTS
// =========================================

cartItemsElement.addEventListener("change", function(event) {
  const sizeIndex = event.target.dataset.cartSize;
  const quantityIndex = event.target.dataset.cartQuantity;

  if (sizeIndex !== undefined) {
    const index = Number(sizeIndex);
    if (!cart[index]) return;

    cart[index].size = event.target.value;
    saveCart();
    updateCart();
  }

  if (quantityIndex !== undefined) {
    const index = Number(quantityIndex);
    if (!cart[index]) return;

    cart[index].quantity = Number(event.target.value);
    saveCart();
    updateCart();
  }
});

cartItemsElement.addEventListener("click", function(event) {
  const button = event.target.closest("[data-remove-cart]");

  if (!button) return;

  const index = Number(button.dataset.removeCart);

  if (!Number.isInteger(index) || !cart[index]) return;

  cart.splice(index, 1);

  saveCart();
  updateCart();
});


// =========================================
// 13. OPEN CART
// =========================================

function openCart() {
  updateCart();
  cartModal.style.display = "flex";
}


// =========================================
// 14. CLOSE MODALS
// =========================================

function closeModal(id) {
  const modal = document.getElementById(id);

  if (modal) {
    modal.style.display = "none";
  }
}

[orderModal, cartModal].forEach(modal => {
  modal.addEventListener("click", function(event) {
    if (event.target === modal) {
      closeModal(modal.id);
    }
  });
});


// =========================================
// 15. SEND ALL CART ITEMS TO WHATSAPP
// =========================================

function sendCartWhatsApp() {
  if (cart.length === 0) {
    alert("السلة فارغة. أضف بعض المنتجات أولًا.");
    return;
  }

  if (!/^20\d{10}$/.test(STORE_WHATSAPP)) {
    alert("رقم واتساب المتجر غير صحيح.");
    return;
  }

  let message = `
السلام عليكم، أريد تأكيد طلب من متجر DISHA.

تفاصيل المنتجات:
`;

  cart.forEach((item, index) => {
    const product = products.find(p => p.id === item.productId);

    if (!product) return;

    const priceText = product.price > 0
      ? formatPrice(product.price)
      : "يرجى تأكيد السعر";

    message += `

المنتج رقم ${index + 1}
اسم المنتج: ${product.name}
اللون: ${item.color}
المقاس: ${item.size}
الكمية: ${item.quantity}
سعر القطعة: ${priceText}
`;
  });

  const hasUnknownPrice = cart.some(item => {
    const product = products.find(p => p.id === item.productId);
    return !product || Number(product.price) <= 0;
  });

  message += `

إجمالي عدد القطع: ${getCartQuantity()}
`;

  if (hasUnknownPrice) {
    message += "الإجمالي المالي: يرجى تأكيد الأسعار.\n";
  } else {
    message += `الإجمالي المالي: ${formatPrice(getCartPrice())}\n`;
  }

  message += `
برجاء تأكيد توافر المنتجات وتفاصيل الطلب.
شكرًا لكم ❤️
`;

  const whatsappURL =
    "https://wa.me/" +
    STORE_WHATSAPP +
    "?text=" +
    encodeURIComponent(message.trim());

  window.open(whatsappURL, "_blank");
}


// =========================================
// 16. CURRENT YEAR
// =========================================

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


// =========================================
// 17. START STORE
// =========================================

renderProducts();
updateCart();

console.log("DISHA Store + Shopping Cart is running!");


/* DISHA INTRO CONTROLLER */

document.addEventListener("DOMContentLoaded", function () {
  const intro = document.getElementById("dishaIntro");
  const skipButton = document.getElementById("skipIntro");

  if (!intro) return;

  let introClosed = false;

  function closeIntro() {
    if (introClosed) return;

    introClosed = true;
    intro.classList.add("hide-intro");

    setTimeout(function () {
      intro.remove();
    }, 1100);
  }

  // الانتقال التلقائي للمتجر
  const introTimer = setTimeout(closeIntro, 7200);

  // تخطي المقدمة
  if (skipButton) {
    skipButton.addEventListener("click", function () {
      clearTimeout(introTimer);
      closeIntro();
    });
  }
});
