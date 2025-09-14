

const cartBtn = document.getElementById("cart-btn");
const cartOverlay = document.getElementById("cart-overlay");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutForm = document.getElementById("checkout-form");
const orderForm = document.getElementById("order-form");
const orderSuccess = document.getElementById("order-success");
const clearCartBtn = document.getElementById("clear-cart");

let cart = [];

// Open Cart
cartBtn.addEventListener("click", () => {
  cartOverlay.style.display = "block";
});

// Close Cart
closeCartBtn.addEventListener("click", () => {
  cartOverlay.style.display = "none";
});

// Add to Cart
document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const productCard = e.target.closest(".product-card");
    const name = productCard.querySelector("h4").innerText;
    const price = parseInt(productCard.querySelector(".price").innerText.replace("₹",""));
    const image = productCard.querySelector("img").src;

    const product = { name, price, image };
    cart.push(product);

    renderCart();
  });
});

// Render Cart
function renderCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.style.display = "flex";
    div.style.alignItems = "center";
    div.style.justifyContent = "space-between";
    div.style.marginBottom = "10px";
    div.innerHTML = `
      <img src="${item.image}" width="50" style="margin-right:10px"/>
      <div>
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
      </div>
      <button onclick="removeItem(${index})">❌</button>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartTotal.innerText = total;
  cartCount ? cartCount.innerText = cart.length : null;
}

// Remove Item
function removeItem(index) {
  cart.splice(index,1);
  renderCart();
}

// Clear Cart
clearCartBtn.addEventListener("click", () => {
  cart = [];
  renderCart();
  checkoutForm.style.display = "none";
});

// Checkout Button
checkoutBtn.addEventListener("click", () => {
  if(cart.length === 0){
    alert("Cart is empty!");
    return;
  }
  checkoutForm.style.display = "block";
});

// Handle Order Form
orderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  if(!name || !email || !phone || !address){
    alert("Please fill all fields!");
    return;
  }

  cart = [];
  renderCart();
  checkoutForm.style.display = "none";
  orderSuccess.style.display = "block";

  setTimeout(() => {
    orderSuccess.style.display = "none";
    cartOverlay.style.display = "none";
  }, 3000);

  orderForm.reset();
});


// Open Cart (slide in)
cartBtn.addEventListener("click", () => {
  cartOverlay.classList.add("active");
});

// Close Cart (slide out)
closeCartBtn.addEventListener("click", () => {
  cartOverlay.classList.remove("active");
});


const minSlider = document.getElementById("min-price");
const maxSlider = document.getElementById("max-price");
const minValueLabel = document.getElementById("min-value");
const maxValueLabel = document.getElementById("max-value");

function updateSlider() {
  let minVal = parseInt(minSlider.value);
  let maxVal = parseInt(maxSlider.value);

  if (minVal > maxVal) {
    [minVal, maxVal] = [maxVal, minVal];
  }

  minValueLabel.innerText = minVal;
  maxValueLabel.innerText = maxVal;

  filterProductsByPrice(minVal, maxVal);
}

minSlider.addEventListener("input", updateSlider);
maxSlider.addEventListener("input", updateSlider);

function filterProductsByPrice(min, max) {
  document.querySelectorAll(".product-card").forEach(card => {
    const price = parseInt(card.querySelector(".price").innerText.replace("₹",""));
    card.style.display = price >= min && price <= max ? "block" : "none";
  });
}





// ===== PRODUCT SEARCH & FILTER =====

// Get elements
const searchInput = document.getElementById("global-search");
const minPriceInput = document.getElementById("min-price");
const maxPriceInput = document.getElementById("max-price");
const productCards = document.querySelectorAll(".product-card");

// Update price values display
minPriceInput.addEventListener("input", () => {
  minValueLabel.textContent = minPriceInput.value;
  filterProducts();
});

maxPriceInput.addEventListener("input", () => {
  maxValueLabel.textContent = maxPriceInput.value;
  filterProducts();
});

// Search filter
searchInput.addEventListener("keyup", () => {
  filterProducts();
});

// Main filter function
function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  const minPrice = parseInt(minPriceInput.value);
  const maxPrice = parseInt(maxPriceInput.value);

  productCards.forEach(card => {
    const title = card.querySelector("h4").textContent.toLowerCase();
    const priceText = card.querySelector(".price").textContent.replace("₹", "").trim();
    const price = parseInt(priceText);

    const matchesSearch = title.includes(searchText);
    const matchesPrice = price >= minPrice && price <= maxPrice;

    if (matchesSearch && matchesPrice) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// Run once at start
filterProducts();




document.addEventListener("DOMContentLoaded", function () {
  const videos = document.querySelectorAll(".slides video");
  let currentIndex = 0;

  function showVideo(index) {
    videos.forEach((video, i) => {
      video.classList.remove("active");
      video.pause();
      video.currentTime = 0;
      if (i === index) {
        video.classList.add("active");
        video.play();
      }
    });
  }

  // Show first video
  showVideo(currentIndex);

  // Move to next when one ends
  videos.forEach((video, i) => {
    video.addEventListener("ended", () => {
      currentIndex = (i + 1) % videos.length;
      showVideo(currentIndex);
    });
  });
});






const loginBtn = document.getElementById("login-btn");
  const authModal = document.getElementById("auth-modal");
  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");
  const switchToLogin = document.getElementById("switch-to-login");
  const switchToRegister = document.getElementById("switch-to-register");
  const formTitle = document.getElementById("form-title");
  const userNameDisplay = document.getElementById("user-name");

  // open modal
  loginBtn.addEventListener("click", () => {
    authModal.style.display = "flex";
  });

  // switch login
  switchToLogin.addEventListener("click", () => {
    registerForm.style.display = "none";
    loginForm.style.display = "block";
    formTitle.textContent = "Login";
    switchToLogin.style.display = "none";
    switchToRegister.style.display = "block";
  });

  // switch register
  switchToRegister.addEventListener("click", () => {
    registerForm.style.display = "block";
    loginForm.style.display = "none";
    formTitle.textContent = "Register";
    switchToLogin.style.display = "block";
    switchToRegister.style.display = "none";
  });

  // register submit
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let name = document.getElementById("reg-name").value;
    let email = document.getElementById("reg-email").value;
    let pass = document.getElementById("reg-pass").value;
    let cpass = document.getElementById("reg-cpass").value;

    if(pass !== cpass){
      alert("Passwords do not match!");
      return;
    }

    localStorage.setItem("user", JSON.stringify({name, email, pass}));
    alert("Registered successfully! Please login.");
    registerForm.reset();
    switchToLogin.click();
  });

  // login submit
  // login submit
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let email = document.getElementById("login-email").value;
  let pass = document.getElementById("login-pass").value;
  let user = JSON.parse(localStorage.getItem("user"));

  if(user && user.email === email && user.pass === pass){
    alert("Login successful!");
    authModal.style.display = "none";
    loginBtn.style.display = "none";
    userNameDisplay.style.display = "inline";
    userNameDisplay.textContent = "👤 Welcome, " + user.name + "!";
  } else {
    alert("Invalid credentials!");
  }
});
