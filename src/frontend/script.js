const productGrid = document.getElementById("productGrid");
const errorMessage = document.getElementById("errorMessage");
const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyMessage = document.getElementById("emptyMessage");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutButton = document.getElementById("checkoutButton");
const checkoutMessage = document.getElementById("checkoutMessage");
const toast = document.getElementById("toast");

let products = [];
let cart = [];
let toastTimeout;

const productIcons = {
  "Wireless Headphones": "🎧",
  "Smart Watch": "⌚",
  "Running Shoes": "👟",
  "Backpack": "🎒"
};

function money(value) {
  return "₹" + Number(value).toLocaleString("en-IN");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2600);
}

async function loadProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error("Product request failed");
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid product response");
    }

    products = data;
    buildCategoryFilter();
    renderProducts();
    renderCart();
  } catch (error) {
    productGrid.innerHTML = "";
    errorMessage.textContent = "Unable to load products. Please check the server.";
    console.error("Product loading error:", error);
  }
}

function buildCategoryFilter() {
  const categories = [...new Set(products.map(product => product.category))];
  categoryFilter.innerHTML = '<option value="all">All categories</option>';

  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

const productImages = {
  "Wireless Headphones": "https://images.unsplash.com/photo-1505740420928-5e560c06d30?auto=format&fit=crop&w=700&q=85",
  "Smart Watch": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
  "Running Shoes": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",
  "Backpack": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
  "Bluetooth Speaker": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
  "Mechanical Keyboard": "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=700&q=85",
  "Wireless Mouse": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=700&q=85",
  "USB-C Charger": "https://images.unsplash.com/photo-1583863788434-e58a6c7e7a1a?auto=format&fit=crop&w=700&q=85",
  "Laptop Stand": "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85",
  "Gaming Headset": "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=700&q=85",
  "Classic Hoodie": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85",
  "Casual T-Shirt": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85",
  "Denim Jacket": "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=700&q=85",
  "Everyday Sneakers": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=85",
  "Sunglasses": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",
  "Leather Wallet": "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=85",
  "Travel Bottle": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85",
  "Minimalist Watch": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=85",
  "Cap": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=85",
  "Crossbody Bag": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=85"
};

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  productGrid.innerHTML = "";
  emptyMessage.hidden = filteredProducts.length !== 0;

  filteredProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const visual = document.createElement("div");
    visual.className = "product-visual";

    const image = document.createElement("img");
    image.src = productImages[product.name] || "";
    image.alt = product.name;
    image.loading = "lazy";

    image.onerror = () => {
      visual.textContent = productIcons[product.name] || "🛍️";
      visual.classList.add("image-fallback");
    };

    visual.appendChild(image);

    const details = document.createElement("div");
    details.className = "product-details";

    const heading = document.createElement("h3");
    heading.textContent = product.name;

    const category = document.createElement("p");
    category.className = "category";
    category.textContent = product.category;

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = money(product.price);

    const button = document.createElement("button");
    button.className = "add-button";
    button.textContent = product.stock <= 0 ? "Sold out" : "Add to cart";
    button.disabled = product.stock <= 0;

    button.addEventListener("click", () => addToCart(product.id));

    const stock = document.createElement("p");
    stock.className = "stock";
    stock.textContent = product.stock <= 5 && product.stock > 0
      ? `Only ${product.stock} left`
      : `Available: ${product.stock}`;

    bottom.append(price, button);
    details.append(heading, category, bottom, stock);
    card.append(visual, details);
    productGrid.append(card);
  });
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);

  if (!product || product.stock <= 0) {
    showToast("This product is currently unavailable.");
    return;
  }

  const existingItem = cart.find(item => item.productId === productId);

  if (existingItem) {
    if (existingItem.quantity >= product.stock) {
      showToast("You have reached the available stock limit.");
      return;
    }
    existingItem.quantity++;
  } else {
    cart.push({ productId, quantity: 1 });
  }

  renderCart();
  showToast(`${product.name} added to cart`);
}

function changeQuantity(productId, change) {
  const cartItem = cart.find(item => item.productId === productId);
  const product = products.find(item => item.id === productId);

  if (!cartItem || !product) return;

  const newQuantity = cartItem.quantity + change;

  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }

  if (newQuantity > product.stock) {
    showToast("Available stock limit reached.");
    return;
  }

  cartItem.quantity = newQuantity;
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.productId !== productId);
  renderCart();
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  cartCount.textContent = totalItems;
  cartSubtotal.textContent = money(totalPrice);
  cartTotal.textContent = money(totalPrice);

  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-cart";
    empty.textContent = "Your cart is empty.";
    cartItemsContainer.append(empty);
    checkoutButton.disabled = true;
    checkoutMessage.textContent = "";
    return;
  }

  checkoutButton.disabled = false;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return;

    const row = document.createElement("div");
    row.className = "cart-item";

    const icon = document.createElement("div");
    icon.className = "cart-item-icon";
    icon.textContent = productIcons[product.name] || "🛍️";

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("strong");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = money(product.price);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease quantity");
    minus.addEventListener("click", () => changeQuantity(product.id, -1));

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase quantity");
    plus.addEventListener("click", () => changeQuantity(product.id, 1));

    controls.append(minus, quantity, plus);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeFromCart(product.id));

    info.append(name, price, controls, remove);
    row.append(icon, info);
    cartItemsContainer.append(row);
  });
}

function openCart() {
  cartOverlay.hidden = false;
  document.body.classList.add("cart-open");
}

function hideCart() {
  cartOverlay.hidden = true;
  document.body.classList.remove("cart-open");
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);

cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) hideCart();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !cartOverlay.hidden) hideCart();
});

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);

checkoutForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (cart.length === 0) {
    checkoutMessage.textContent = "Your cart is empty.";
    return;
  }

  checkoutButton.disabled = true;
  checkoutButton.textContent = "Processing order...";
  checkoutMessage.textContent = "";

  try {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map(item => ({
          productId: item.productId,
          quantity: item.quantity
        }))
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Order could not be placed.");
    }

    const order = data.order;

    cart = [];
    await loadProducts();
    renderCart();

    checkoutMessage.textContent =
      `Order #${order.id} confirmed! Total: ${money(order.total)}.`;

    checkoutMessage.className = "checkout-message success-message";
    checkoutForm.reset();

    showToast(`Order #${order.id} placed successfully!`);

    cartItemsContainer.innerHTML = "";

    const confirmation = document.createElement("div");
    confirmation.className = "order-confirmation";

    const check = document.createElement("div");
    check.className = "confirmation-icon";
    check.textContent = "✓";

    const heading = document.createElement("h3");
    heading.textContent = "Order confirmed!";

    const orderNumber = document.createElement("p");
    orderNumber.textContent = `Order #${order.id}`;

    const orderTotal = document.createElement("strong");
    orderTotal.textContent = `Total: ${money(order.total)}`;

    const status = document.createElement("p");
    status.textContent = "Synthetic demo order successfully recorded.";

    confirmation.append(check, heading, orderNumber, orderTotal, status);
    cartItemsContainer.append(confirmation);

    cartSubtotal.textContent = money(0);
    cartTotal.textContent = money(0);
    checkoutButton.textContent = "Order placed";

  } catch (error) {
    checkoutMessage.textContent = error.message;
    checkoutMessage.className = "checkout-message error-message";
    showToast(error.message);
    checkoutButton.disabled = false;
    checkoutButton.textContent = "Place demo order";
  }
});

loadProducts();
