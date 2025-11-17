const form = document.getElementById("addForm");
const currentList = document.getElementById("currentList");

function loadCurrentProducts() {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  if (products.length === 0) {
    currentList.innerHTML = "<p style='color:#666'>No products yet.</p>";
    return;
  }
  currentList.innerHTML = "<ul>" + products.map(p => `<li>${p.name} — ${p.category} — $${p.price}</li>`).join("") + "</ul>";
}

form.onsubmit = function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value.trim();
  const reviews = document.getElementById("reviews").value.trim();
  const image = document.getElementById("image").value.trim() || 
  const category = document.getElementById("category").value;

  if (!name || !price || !reviews || !category) {
    alert("Please fill all required fields.");
    return;
  }

  const products = JSON.parse(localStorage.getItem("products")) || [];
  products.push({ name, price, reviews, image, category });
  localStorage.setItem("products", JSON.stringify(products));
  alert("Product added.");
  form.reset();
  loadCurrentProducts();
};
loadCurrentProducts();
