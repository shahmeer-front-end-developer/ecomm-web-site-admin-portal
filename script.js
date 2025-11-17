
const CATEGORIES = ["Phones","Computers","Accessories","Laptops","Monitors","Networking","PC Gaming"];


let products = JSON.parse(localStorage.getItem("products")) || [];

if (!products || products.length === 0) {
  products = [
    { name: "Alpha Phone X", price: "299", reviews: 120, image: "https://i.imgur.com/1Yc6h2F.png", category: "Phones" },
    { name: "Pro Gamer Headset", price: "49", reviews: 46, image: "https://i.imgur.com/rC5cJvX.png", category: "Accessories" },
    { name: "Office Laptop 14\"", price: "599", reviews: 88, image: "https://i.imgur.com/4AiXzf8.jpg", category: "Laptops" },
    { name: "Gaming Mouse", price: "29", reviews: 64, image: "https://i.imgur.com/7YlYw4C.png", category: "PC Gaming" },
    { name: "HD Monitor 24\"", price: "149", reviews: 32, image: "https://i.imgur.com/K3KJ3w4.png", category: "Monitors" },
    { name: "WiFi Router Pro", price: "89", reviews: 20, image: "https://i.imgur.com/8Km9tLL.png", category: "Networking" },
    { name: "Compact Desktop", price: "399", reviews: 12, image: "https://i.imgur.com/6Iej2c3.png", category: "Computers" }
  ];
  localStorage.setItem("products", JSON.stringify(products));
}


const grid = document.getElementById("product-grid");
const categoryButtons = document.querySelectorAll(".cat-btn");


function renderProducts(list) {
  grid.innerHTML = "";
  if (!list || list.length === 0) {
    grid.innerHTML = "<p style='text-align:center; grid-column:1/-1; color:#666;'>No products found in this category.</p>";
    return;
  }

  list.forEach((p, idx) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image || 'https://via.placeholder.com/300x200'}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="price">$${p.price}</div>
      <div class="reviews">⭐ ${p.reviews} Reviews</div>
      <div class="meta">
        <div class="cat-label">${p.category}</div>
        <button class="delete-btn" data-idx="${idx}">Delete</button>
      </div>
    `;
    grid.appendChild(card);
  });


  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const idx = Number(this.getAttribute("data-idx"));
     
      const filtered = getFilteredProducts();
      const found = filtered[idx];
     
      const mainIndex = products.findIndex(p => p.name === found.name && p.price === found.price && p.category === found.category);
      if (mainIndex > -1) {
        products.splice(mainIndex, 1);
        localStorage.setItem("products", JSON.stringify(products));
        applyActiveFilter(); 
      }
    });
  });
}

function getActiveCategory() {
  const active = document.querySelector(".cat-btn.active");
  return active ? active.getAttribute("data-cat") : "All";
}


function getFilteredProducts() {
  const cat = getActiveCategory();
  if (!cat || cat === "All") return products;
  return products.filter(p => p.category === cat);
}

function applyActiveFilter() {
  const list = getFilteredProducts();
  renderProducts(list);
}


categoryButtons.forEach(btn => {
  btn.addEventListener("click", function() {
    categoryButtons.forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    applyActiveFilter();
  });
});


renderProducts(products);
