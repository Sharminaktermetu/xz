
// =====================================
// 1. DOM ELEMENTS
// =====================================

const productContainer = document.getElementById("product-container");
const cartContainer = document.getElementById("cart-container");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");


// =====================================
// 2. CART ARRAY
// =====================================

// Get cart data from LocalStorage
let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];


// =====================================
// 3. DISPLAY PRODUCTS
// =====================================

function displayProducts() {

  productContainer.innerHTML = "";

  products.forEach((product) => {

    productContainer.innerHTML += `
      <div class="card bg-base-100 shadow-xl overflow-hidden">

        <figure class="h-52 bg-gray-100">
          <img
            src="${product.image}"
            alt="${product.name}"
            class="w-full h-full object-cover"
          />
        </figure>

        <div class="card-body">

          <p class="text-sm text-primary">
            ${product.category}
          </p>

          <h2 class="card-title">
            ${product.name}
          </h2>

          <h3 class="text-xl font-bold">
            ৳ ${product.price}
          </h3>

          <div class="card-actions mt-3">

            <button
              onclick="addToCart(${product.id})"
              class="btn btn-primary w-full"
            >
              Add to Cart
            </button>

          </div>

        </div>

      </div>
    `;

  });

}


// =====================================
// 4. ADD TO CART
// =====================================

function addToCart(productId) {

  // Find selected product
  const selectedProduct = products.find(
    (product) => product.id === productId
  );

  // Check existing product
  const existingProduct = cart.find(
    (item) => item.id === productId
  );

  if (!selectedProduct) return;

  if (existingProduct) {

    // Increase quantity
    existingProduct.quantity += 1;

  } else {

    // Add new product
    cart.push({
      ...selectedProduct,
      quantity: 1
    });

  }

  // Update everything
  updateCart();

}


// =====================================
// 5. DISPLAY CART
// =====================================

function displayCart() {

  cartContainer.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {

    cartContainer.innerHTML = `
      <div class="text-center p-8 bg-base-100 rounded-xl">
        <h3 class="text-xl font-semibold">
          Your Cart is Empty!
        </h3>

        <p class="text-gray-500 mt-2">
          Add some products to your cart.
        </p>
      </div>
    `;

  }

  cart.forEach((item) => {

    const itemTotal = item.price * item.quantity;

    total += itemTotal;

    cartContainer.innerHTML += `

      <div class="flex flex-wrap items-center gap-4 bg-base-100 p-4 rounded-xl shadow">

        <!-- Product Image -->
        <img
          src="${item.image}"
          alt="${item.name}"
          class="w-20 h-20 object-cover rounded-lg"
        />

        <!-- Product Details -->
        <div class="flex-1 min-w-32">

          <h3 class="font-bold">
            ${item.name}
          </h3>

          <p class="text-sm text-gray-500">
            ৳ ${item.price} x ${item.quantity}
          </p>

          <p class="font-semibold text-primary">
            ৳ ${itemTotal}
          </p>

        </div>

        <!-- Quantity Controls -->
        <div class="flex items-center gap-2">

          <button
            onclick="changeQuantity(${item.id}, -1)"
            class="btn btn-sm btn-outline"
          >
            -
          </button>

          <span class="font-bold">
            ${item.quantity}
          </span>

          <button
            onclick="changeQuantity(${item.id}, 1)"
            class="btn btn-sm btn-outline"
          >
            +
          </button>

        </div>

        <!-- Remove Button -->
        <button
          onclick="removeFromCart(${item.id})"
          class="btn btn-error btn-sm"
        >
          Remove
        </button>

      </div>

    `;

  });

  // Show total price
  cartTotal.innerText = total;

}


// =====================================
// 6. CHANGE QUANTITY
// =====================================

function changeQuantity(productId, amount) {

  const selectedItem = cart.find(
    (item) => item.id === productId
  );

  if (!selectedItem) return;

  selectedItem.quantity += amount;

  // Remove if quantity is zero
  if (selectedItem.quantity <= 0) {

    removeFromCart(productId);
    return;

  }

  updateCart();

}


// =====================================
// 7. REMOVE FROM CART
// =====================================

function removeFromCart(productId) {

  cart = cart.filter(
    (item) => item.id !== productId
  );

  updateCart();

}


// =====================================
// 8. UPDATE CART COUNTER
// =====================================
function updateCartCount() {

  const cartCount = document.getElementById("cart-count");

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  cartCount.innerText = totalItems;

}


// =====================================
// 9. SAVE CART TO LOCALSTORAGE
// =====================================

function saveCart() {

  localStorage.setItem(
    "shoppingCart",
    JSON.stringify(cart)
  );

}


// =====================================
// 10. UPDATE ALL CART DATA
// =====================================

function updateCart() {

  saveCart();

  displayCart();

  updateCartCount();

}


// =====================================
// 11. INITIALIZE WEBSITE
// =====================================

displayProducts();

displayCart();

updateCartCount();
