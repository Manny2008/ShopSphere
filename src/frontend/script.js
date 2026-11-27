const productGrid = document.getElementById("productGrid");
const errorMessage = document.getElementById("errorMessage");
const cartCount = document.getElementById("cartCount");

let cart = 0;

const productIcons = {
  "Wireless Headphones": "🎧",
  "Smart Watch": "⌚",
  "Running Shoes": "👟",
  "Backpack": "🎒"
};

async function loadProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error("Product request failed");
    }

    const products = await response.json();

    if (!Array.isArray(products)) {
      throw new Error("Invalid product response");
    }

    displayProducts(products);
  } catch (error) {
    productGrid.innerHTML = "";
    errorMessage.textContent =
      "Unable to load products. Please check the server.";
    console.error("Product loading error:", error);
  }
}

function displayProducts(products) {
  productGrid.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const visual = document.createElement("div");
    visual.className = "product-visual";
    visual.textContent = productIcons[product.name] || "🛍️";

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
    price.textContent = "₹" + Number(product.price).toLocaleString("en-IN");

    const button = document.createElement("button");
    button.className = "add-button";
    button.textContent = "Add to cart";
    button.disabled = product.stock <= 0;

    button.addEventListener("click", () => {
      cart++;
      cartCount.textContent = cart;
    });

    const stock = document.createElement("p");
    stock.className = "stock";
    stock.textContent = "Stock: " + product.stock;

    bottom.append(price, button);
    details.append(heading, category, bottom, stock);
    card.append(visual, details);
    productGrid.append(card);
  });
}

document.getElementById("cartButton").addEventListener("click", () => {
  alert("Items added to cart: " + cart + "\nDemo cart only.");
});

loadProducts();
