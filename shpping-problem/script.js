const products = [
  {
    id: 1,
    name: "Wireless Headphone",
    category: "Electronics",
    price: 1200,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    offer: 1000
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 1800,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    price: 200,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 4,
    name: "Classic Backpack",
    category: "Accessories",
    price: 950,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
  {
    id: 5,
    name: "Modern Camera",
    category: "Electronics",
    price: 4500,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
  },
  {
    id: 6,
    name: "Sunglasses",
    category: "Fashion",
    price: 750,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
  },
];

// const productId = document.getElementById("featured-products").innerHTML=
// `
// <div class="card bg-white shadow-sm border border-base-200">

//     <figure class="p-3">
//         <img
//             src=${products[0].image}
//             alt="Product Name"
//             class="w-full h-56 object-cover rounded-xl"
//         >
//     </figure>

//     <div class="card-body p-5">

//         <p class="text-xs uppercase text-gray-400">
//             ${products[0].category}
//         </p>

//         <h2 class="card-title">
//             ${products[0].name}
//         </h2>

//         <p class="text-emerald-600 font-bold text-xl">
//            ${products[0].price}
//         </p>

//         <button
//             onclick=${console.log('clicked')}
//             class="btn btn-success text-white w-full">
//             Add to Cart
//         </button>

//     </div>

// </div>

// `

// const featuredContainer =
//   document.getElementById("featured-products");

// if (featuredContainer) {

//   products.slice(0, 4).forEach(function(product) {

//     featuredContainer.innerHTML +=
//       createProductCard(product);

//   });

// }

const wantToShowProducts = document.getElementById("featured-products");

if (wantToShowProducts) {
  products.slice(0,4).forEach(function (product) {

 

    wantToShowProducts.innerHTML += createProductCard(product)

  });
}

const productPage = document.getElementById("product-list")

if (productPage) {
  products.forEach(function (product){

   productPage.innerHTML +=
    createProductCard(product)
  })
}


function createProductCard(product) {
    return  `
   <div class="card bg-white shadow-sm border border-base-200">

    <figure class="p-3">
        <img
            src=${product.image}
            alt="Product Name"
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
           ${product.offer?product.offer:product.price}
        </p>

        <button
            onclick=${console.log("clicked")}
            class="btn btn-success text-white w-full">
            Add to Cart
        </button>

    </div>

</div>`;
}