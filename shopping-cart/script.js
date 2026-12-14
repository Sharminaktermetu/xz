
// ===================================
// 1. PRODUCT DATA
// ===================================

const products = [
  {
    id: 1,
    name: "Wireless Headphone",
    category: "Electronics",
    price: 1200,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 1800,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    price: 2200,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 4,
    name: "Classic Backpack",
    category: "Accessories",
    price: 950,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 5,
    name: "Modern Camera",
    category: "Electronics",
    price: 4500,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
  },
  {
    id: 6,
    name: "Sunglasses",
    category: "Fashion",
    price: 750,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  }
];


// ===================================
// 2. GET CART FROM LOCAL STORAGE
// ===================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ===================================
// 3. UPDATE CART COUNT
// ===================================

function updateCartCount() {

  const cartCount = document.getElementById("cart-count");

  if (cartCount) {

    let totalItems = 0;

    cart.forEach(function(item) {
      totalItems += item.quantity;
    });

    cartCount.innerText = totalItems;
  }

}


// ===================================
// 4. SAVE CART
// ===================================

function saveCart() {

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

}


// ===================================
// 5. ADD PRODUCT TO CART
// ===================================

function addToCart(productId) {

  const product = products.find(function(item) {
    return item.id === productId;
  });

  if (!product) return;

  const existingProduct = cart.find(function(item) {
    return item.id === productId;
  });

  if (existingProduct) {

    existingProduct.quantity++;

  } else {

    cart.push({
      ...product,
      quantity: 1
    });

  }

  saveCart();

  alert("Product added to cart!");

}


// ===================================
// 6. CREATE PRODUCT CARD
// ===================================

function createProductCard(product) {

  return `

    <div class="card bg-white shadow-sm border border-base-200">

      <figure class="p-3">

        <img
          src="${product.image}"
          alt="${product.name}"
          class="w-full h-56 object-cover rounded-xl"
        >

      </figure>

      <div class="card-body p-5">

        <p class="text-xs uppercase text-gray-400">
          ${product.category}
        </p>

        <h2 class="card-title">
          ${product.name}
        </h2>

        <p class="text-emerald-600 font-bold text-xl">
          ৳${product.price}
        </p>

        <button
          onclick="addToCart(${product.id})"
          class="btn btn-success text-white w-full">

          Add to Cart

        </button>

      </div>

    </div>

  `;

}


// ===================================
// 7. DISPLAY FEATURED PRODUCTS
// ===================================

const featuredContainer =
  document.getElementById("featured-products");

if (featuredContainer) {

  products.slice(0, 3).forEach(function(product) {

    featuredContainer.innerHTML +=
      createProductCard(product);

  });

}


// ===================================
// 8. DISPLAY ALL PRODUCTS
// ===================================

const productContainer =
  document.getElementById("product-list");

if (productContainer) {

  products.forEach(function(product) {

    productContainer.innerHTML +=
      createProductCard(product);

  });

}


// ===================================
// 9. DISPLAY SHOPPING CART
// ===================================

function displayCart() {

  const cartContainer =
    document.getElementById("cart-items");

  if (!cartContainer) return;

  cartContainer.innerHTML = "";

  let subtotal = 0;

  cart.forEach(function(item, index) {

    let itemTotal = item.price * item.quantity;

    subtotal += itemTotal;

    cartContainer.innerHTML += `

      <div class="card bg-white shadow-sm">

        <div class="card-body flex-row items-center gap-4">

          <img
            src="${item.image}"
            class="w-20 h-20 object-cover rounded-xl"
          >

          <div class="flex-1">

            <h2 class="font-bold">
              ${item.name}
            </h2>

            <p class="text-emerald-600">
              ৳${item.price}
            </p>

            <div class="flex items-center gap-3 mt-3">

              <button
                onclick="changeQuantity(${index}, -1)"
                class="btn btn-sm btn-outline">
                -
              </button>

              <span>${item.quantity}</span>

              <button
                onclick="changeQuantity(${index}, 1)"
                class="btn btn-sm btn-outline">
                +
              </button>

            </div>

          </div>

          <div class="text-right">

            <p class="font-bold">৳${itemTotal}</p>

            <button
              onclick="removeItem(${index})"
              class="btn btn-error btn-xs text-white mt-3">
              Remove
            </button>

          </div>

        </div>

      </div>

    `;

  });


  // Calculate shipping and total

  let shipping = cart.length > 0 ? 80 : 0;

  let total = subtotal + shipping;


  // Display calculations

  document.getElementById("subtotal").innerText =
    "৳" + subtotal;

  document.getElementById("shipping").innerText =
    "৳" + shipping;

  document.getElementById("total").innerText =
    "৳" + total;


  // Disable checkout if empty

  const checkoutBtn =
    document.getElementById("checkout-btn");

  if (checkoutBtn) {

    checkoutBtn.classList.toggle(
      "btn-disabled",
      cart.length === 0
    );

  }

}


// ===================================
// 10. CHANGE PRODUCT QUANTITY
// ===================================

function changeQuantity(index, amount) {

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {

    cart.splice(index, 1);

  }

  saveCart();

  displayCart();

}


// ===================================
// 11. REMOVE PRODUCT
// ===================================

function removeItem(index) {

  cart.splice(index, 1);

  saveCart();

  displayCart();

}


// ===================================
// 12. DISPLAY CHECKOUT SUMMARY
// ===================================

function displayCheckout() {

  const checkoutItems =
    document.getElementById("checkout-items");

  if (!checkoutItems) return;

  checkoutItems.innerHTML = "";

  let subtotal = 0;

  cart.forEach(function(item) {

    let itemTotal = item.price * item.quantity;

    subtotal += itemTotal;

    checkoutItems.innerHTML += `

      <div class="flex justify-between gap-3 text-sm">

        <span>
          ${item.name} × ${item.quantity}
        </span>

        <span class="font-semibold">
          ৳${itemTotal}
        </span>

      </div>

    `;

  });

  let shipping = cart.length > 0 ? 80 : 0;

  let total = subtotal + shipping;

  document.getElementById("checkout-subtotal").innerText =
    "৳" + subtotal;

  document.getElementById("checkout-shipping").innerText =
    "৳" + shipping;

  document.getElementById("checkout-total").innerText =
    "৳" + total;


  // Hide form if cart is empty

  const checkoutForm =
    document.getElementById("checkout-form");

  if (checkoutForm) {

    checkoutForm.style.display =
      cart.length === 0 ? "none" : "block";

  }

}


// ===================================
// 13. PLACE ORDER
// ===================================

const checkoutForm =
  document.getElementById("checkout-form");

if (checkoutForm) {

  checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) return;


    // Get customer information

    const name =
      document.getElementById("customer-name").value;

    const phone =
      document.getElementById("customer-phone").value;

    const address =
      document.getElementById("customer-address").value;

    const payment =
      document.getElementById("payment-method").value;


    // Calculate total

    let subtotal = 0;

    cart.forEach(function(item) {

      subtotal += item.price * item.quantity;

    });

    let shipping = 80;

    let total = subtotal + shipping;


    // Create order object

    const order = {

      customerName: name,

      phone: phone,

      address: address,

      paymentMethod: payment,

      products: cart,

      subtotal: subtotal,

      shipping: shipping,

      total: total

    };


    // Save order

    localStorage.setItem(
      "lastOrder",
      JSON.stringify(order)
    );


    // Clear cart

    cart = [];

    localStorage.removeItem("cart");

    updateCartCount();


    // Show success message

    document.getElementById("order-message").innerHTML = `

      <div class="alert alert-success">

        <div>

          <h3 class="font-bold">
            Order Placed Successfully!
          </h3>

          <p>
            Thank you, ${name}!
            Your total is ৳${total}.
          </p>

          <a href="index.html"
             class="btn btn-sm btn-success text-white mt-2">
            Back to Home
          </a>

        </div>

      </div>

    `;


    // Hide checkout form

    checkoutForm.style.display = "none";

    displayCheckout();

  });

}


// ===================================
// 14. INITIALIZE WEBSITE
// ===================================

updateCartCount();

displayCart();

displayCheckout();
