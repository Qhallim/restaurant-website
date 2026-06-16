function includeHTML() {
  var z, i, elmnt, file, xhttp;
  /* Loop through a collection of all HTML elements: */
  z = document.getElementsByTagName("*");
  for (i = 0; i < z.length; i++) {
    elmnt = z[i];
    /*search for elements with a certain atrribute:*/
    file = elmnt.getAttribute("include-html");
    if (file) {
      /* Make an HTTP request using the attribute value as the file name: */
      xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function () {
        if (this.readyState == 4) {
          if (this.status == 200) { elmnt.innerHTML = this.responseText; }
          if (this.status == 404) { elmnt.innerHTML = "Page not found."; }
          /* Remove the attribute, and call this function once more: */
          elmnt.removeAttribute("include-html");
          includeHTML();
        }
      }
      xhttp.open("GET", file, true);
      xhttp.send();
      /* Exit the function: */
      return;
    }
  }
}

window.addEventListener('load', (event) => {


  console.log('The page has fully loaded');
  // Your code here

  includeHTML();

});

//CART
let cart = JSON.parse(localStorage.getItem("cart")) || [];

//Cart FUnctions

//Save Cart
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

//Add to Cart
function addToCart(name, price, image) {

  let item = cart.find(i => i.name === name);

  if (item) {
    item.qty++;
  }
  else {
    cart.push({
      name,
      price,
      image,
      qty: 1
    });
  }


  saveCart();
  updateCartCount();
  showToast(`${name} added to cart!`);
}
//Link Cart
document.addEventListener("click", function (e) {

  if (e.target.classList.contains("add-to-cart")) {

    let name = e.target.dataset.name;
    let price = parseFloat(e.target.dataset.price);
    let image = e.target.dataset.image;

    addToCart(name, price, image);
  }
});

//Update Count
function updateCartCount() {
  let count = cart.reduce((sum, item) => sum + item.qty, 0);

  let el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

updateCartCount();

//Render
function renderCart() {

  let container = document.querySelector(".cart-box");

  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {

    container.innerHTML = `
            <div class="cart-empty">
                <h2>Your cart is empty</h2>
                <p>Go to the menu to add items.</p>
                <a href="/pages/menu.html" class="cart-btn">
                    Go to Menu
                </a>
            </div>
        `;

    return;
  }

  let total = 0;

  cart.forEach((item, index) => {

    total += item.price * item.qty;

    container.innerHTML += `
            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    class="cart-item-image"
                >

                <div class="cart-item-info">

                    <h3>${item.name}</h3>

                    <p>$${item.price.toFixed(2)}</p>

                    <div class="qty-controls">
                        <button onclick="changeQty(${index}, -1)">-</button>

                        <span>${item.qty}</span>

                        <button onclick="changeQty(${index}, 1)">+</button>
                    </div>

                    <button onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>
        `;
  });

  container.innerHTML += `
        <div class="cart-total">

            <h2>Total: $${total.toFixed(2)}</h2>

            <button onclick="clearCart()">
                Clear Cart
            </button>

            <button>
                Checkout
            </button>

        </div>
    `;
}

function changeQty(index, change) {
  cart[index].qty += change;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  updateCartCount();
  renderCart();
}

//Remove
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCart();
}

//Clear
function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
  renderCart();
}

//Renderer Caller
document.addEventListener("DOMContentLoaded", function () {
  renderCart();
});


//Toast
function showToast(message) {

  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

//Image Slider
let currentSlide = 0;

function initDots() {
  const slides = document.querySelectorAll(".slide");
  const dotsContainer = document.querySelector(".slider-dots");

  if (!slides.length || !dotsContainer) return;

  dotsContainer.innerHTML = "";

  slides.forEach((_, i) => {

    const dot = document.createElement("span");

    dot.classList.add("dot");

    dot.addEventListener("click", () => {
      goToSlide(i);
    });

    dotsContainer.appendChild(dot);
  });

  updateDots();
}

function updateDots() {

  const dots = document.querySelectorAll(".dot");

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function showSlide(index) {

  const slides = document.querySelectorAll(".slide");

  if (!slides.length) return;

  if (index >= slides.length) currentSlide = 0;
  if (index < 0) currentSlide = slides.length - 1;

  slides.forEach(slide => slide.classList.remove("active"));

  slides[currentSlide].classList.add("active");

  updateDots();
}

function changeSlide(direction) {
  currentSlide += direction;
  showSlide(currentSlide);
}

function goToSlide(index) {
  currentSlide = index;
  showSlide(currentSlide);
}

// autoplay
setInterval(() => {
  changeSlide(1);
}, 5000);

// init on load
document.addEventListener("DOMContentLoaded", () => {
  initDots();
});

function toggleMenu() {
  const navList = document.querySelector(".nav-list");

  if (!navList) return;

  navList.classList.toggle("active");
}