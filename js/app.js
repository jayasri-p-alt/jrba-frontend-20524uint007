// AI-assisted (Gemini), checked by me
let allProducts = [];
let selectedCategory = "All";
let searchQuery = "";

const productGrid = document.getElementById("product-grid");
const filterButtonsContainer = document.getElementById("filter-buttons");
const searchInput = document.getElementById("search-input");
const resultCount = document.getElementById("result-count");
const statusEl = document.getElementById("status");

function formatINR(amount) {
  return Number(amount).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });
}

function getFilteredProducts() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return allProducts.filter(product => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      normalizedQuery === "" ||
      product.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productGrid.innerHTML = "";

  resultCount.textContent = `Showing ${filtered.length} of ${allProducts.length} products`;

  if (filtered.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No products match your search.";
    productGrid.appendChild(emptyMsg);
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;
    img.alt = product.name;

    const body = document.createElement("div");
    body.className = "card-body";

    const category = document.createElement("span");
    category.className = "category-badge";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatINR(product.price);

    body.appendChild(img);
    body.appendChild(category);
    body.appendChild(title);
    body.appendChild(price);

    if (!product.inStock) {
      const outOfStockLabel = document.createElement("p");
      outOfStockLabel.className = "stock-status";
      outOfStockLabel.textContent = "Out of stock";
      body.appendChild(outOfStockLabel);
    }

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-to-cart-btn";
    addBtn.textContent = "Add to cart";
    addBtn.disabled = !product.inStock;

    if (product.inStock) {
      addBtn.addEventListener("click", () => {
        if (typeof addToCart === "function") {
          addToCart(product);
        }
      });
    }

    body.appendChild(addBtn);
    card.appendChild(img);
    card.appendChild(body);
    productGrid.appendChild(card);
  });
}

function setActiveCategory(category) {
  selectedCategory = category;
  const buttons = filterButtonsContainer.querySelectorAll("button[data-category]");
  buttons.forEach(btn => {
    const isSelected = btn.dataset.category === category;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });
  renderProducts();
}

filterButtonsContainer.addEventListener("click", event => {
  const btn = event.target.closest("button[data-category]");
  if (!btn) return;
  setActiveCategory(btn.dataset.category);
});

searchInput.addEventListener("input", event => {
  searchQuery = event.target.value;
  renderProducts();
});

async function loadProducts() {
  statusEl.textContent = "Loading products...";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    allProducts = data;
    statusEl.textContent = "";
    renderProducts();
  } catch (error) {
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
  }
}

loadProducts();