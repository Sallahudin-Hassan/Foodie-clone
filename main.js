const cartTab = document.querySelector(".cart-tab");
const cartBtn = document.querySelector(".cart-btn");
const closeBtn = document.querySelector(".close-btn");
const header = document.querySelector(".header");
const productsGrid = document.querySelector(".products-grid");
const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const cartItemCount = document.querySelector(".cart-item-count");
const hamburger = document.querySelector(".hamburger");
const hamburgerIcon = document.querySelector(".hamburger i");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuAll = document.querySelectorAll(".mobile-menu li a");


hamburger.addEventListener('click', () => {
 mobileMenu.classList.toggle('mobile-menu-active');

 hamburgerIcon.classList.toggle('ri-menu-line');
  hamburgerIcon.classList.toggle('ri-close-fill');
})

mobileMenuAll.forEach(link =>{
  link.addEventListener('click', ()=>{
   mobileMenu.classList.remove('mobile-menu-active');

   hamburgerIcon.classList.add('ri-menu-line');
    hamburgerIcon.classList.remove('ri-close-fill');
  })
})


window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    header.classList.add("navbar-native");
  } else {
    header.classList.remove("navbar-native");
  }
});

cartBtn.addEventListener("click", (e) => {
  e.preventDefault();
  cartTab.classList.add("cart-tab-active");
});
closeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  cartTab.classList.remove("cart-tab-active");
});

let products = [];
let cartProducts = [];



const updateTotals = ()=>{

  let totalPrice = 0;
  let totalquantity = 0;
  document.querySelectorAll('.item').forEach(item =>{

    const quantity = parseInt(item.querySelector('.quantity-value').textContent);
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('$',''))

    totalPrice += price;
    totalquantity += quantity;
  })

  cartTotal.textContent = `$${totalPrice.toFixed(2)}`
 cartItemCount.textContent = totalquantity;
}

const showProducts = () => {
  products.forEach((product) => {
    let orderCard = document.createElement("div");
    orderCard.classList.add("order-card");

    orderCard.innerHTML = `
      <div class="card-image">
          <img src="${product.image}">
        </div>
        <h4>${product.name}</h4>
        <h4 class="price">${product.price}</h4>
        <a href="#" class="btn add-to-cart-btn">Add to Cart</a>
      
      `;

    productsGrid.appendChild(orderCard);
    updateTotals()

    const addToCartBtn = orderCard.querySelector(".add-to-cart-btn");

    addToCartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addToCartItem(product);
    });
  });
};

const addToCartItem = (product) => {
  const existingProducts = cartProducts.find((item) => item.id === product.id);
  if (existingProducts) {
    alert("item already in your cart!");
    return;
  }

  cartProducts.push(product);
  updateTotals()

  const cartItem = document.createElement("div");
  cartItem.classList.add("item");

  cartItem.innerHTML = `
  <div class="item-img">
            <img src="${product.image}"/>
          </div>

          <div class="name-price">
                <h4>${product.name}</h4>
                <h4 class="item-total">${product.price}</h4>
          </div>

          <div class="increment-dicrement">
                <a href="#" class="quantity-btn"
                  ><i class="ri-subtract-line minus"></i
                ></a>
                <h4 class="quantity-value">1</h4>
                <a href="#" class="quantity-btn"><i class="ri-add-fill plus"></i></a>
          </div>
  `;

  cartList.appendChild(cartItem);
  updateTotals()

  let quantity = 1;
  let price = parseFloat(product.price.replace("$", ""));

  const plusBtn = cartItem.querySelector(".plus");
  const minusBtn = cartItem.querySelector(".minus");
  const quantityValue = cartItem.querySelector(".quantity-value");
  const itemTotal = document.querySelector(".item-total");

  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals()
  });

   minusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if(quantity > 1){
      quantity--;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals()
    }else{
      cartItem.classList.add('slide-out');

    setTimeout(()=>{
      cartItem.remove();
      cartProducts = cartProducts.filter(item => item.id !== product.id);
      updateTotals()
    },300)

    }
  });



};

const exportProducts = () => {
  fetch("products.json")
    .then((Response) => Response.json())
    .then((data) => {
      products = data;
      console.log(products);
      showProducts();
    });
};

exportProducts();



