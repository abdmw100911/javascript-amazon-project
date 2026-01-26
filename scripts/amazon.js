/*main idea of javascript
1. save the data 
2. generate the html through the data 
3. make it interactive */

//importing cart variable from cart.js
import {cart,addToCart} from '../data/cart.js';

//importing products from product.js
import { products } from '../data/products.js';

//to convert cents to dollars with 2 decimal places
import { formatCurrency } from './utils/money.js';

//products array is used from products.js inside the data folder

//variable that will store html of all the products
let productsHtml='';

//looping through the array and generating html content
products.forEach((product)=>{
  productsHtml += `
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src=${product.image}>
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${(product.rating.stars) * 10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${formatCurrency(product.priceCents)}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart-button" 
          data-product-id = "${product.id}">
            Add to Cart
          </button>
        </div>
  `
  //data Attribute of html is used for adding correct products to cart 
}
)

  //target the product grid and change its html through javascript
  document.querySelector('.js-products-grid').innerHTML = productsHtml;

  function displayCart(){
    //calculating the total quantity of the cart to update the cart display
    let cartQuantity = 0;
    cart.forEach((item)=>{
      cartQuantity += item.quantity;
    });

    //update the display of cartQuantity on header
    const cartQuantityDisplayElem = document.querySelector('.js-cart-quantity-display');

    cartQuantityDisplayElem.innerHTML = cartQuantity;
  }

  // stores the timeoutId of the previous click , so previous timeout can be deleted before making a new one
  const addedTimeouts = {};

  function displayAdded(productId){
    const addedToCartElem = document
      .querySelector(`.js-added-to-cart-${productId}`);
    addedToCartElem.classList.add('added-to-cart-a');

    clearTimeout(addedTimeouts[productId]);
    addedTimeouts[productId] = setTimeout(()=>{
      addedToCartElem.classList.remove('added-to-cart-a');
    },2000);
  }

  //adding event listener to add to cart buttons
  //targeting all add to cart buttons
  document.querySelectorAll('.js-add-to-cart-button').
    forEach((buttonElem)=>{
      buttonElem.addEventListener('click',()=>{

        //data attribute of each button is accessed to identify the id of the product to be added in the cart
        const productId = buttonElem.dataset.productId;
        
        //calling addToCart to add the clicked product into cart
        addToCart(productId);

        //calling displayCart to update the header display once product is added 
        displayCart();

        //to display added message below the product added to cart
        displayAdded(productId);

      });
    })