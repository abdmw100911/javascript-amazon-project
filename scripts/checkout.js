import { calcCartQuantity, cart, removeFromCart } from '../data/cart.js';
import { products } from '../data/products.js';
import { formatCurrency } from './utils/money.js';

displayCheckoutHeader();

let cartSummaryHtml = '';

cart.forEach((cartItem)=>{

  let matchingProduct;

  products.forEach((product)=>{
    if(cartItem.productId === product.id){
       matchingProduct = product;
    }
  });

  if (!matchingProduct) {
    return; // skip this cart item
  } 
    cartSummaryHtml += `
          <div class="cart-item-container js-cart-item-container-${cartItem.productId}">
            <div class="delivery-date">
              Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $${formatCurrency(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-link" data-del-product-id = ${cartItem.productId}>
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${cartItem.productId}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${cartItem.productId}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${cartItem.productId}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
    `
});

document.querySelector('.js-order-summary').innerHTML = cartSummaryHtml;

//making the delete button interactive
//this is done by targeting all the cart item container's delete link
//and then adding a eventlistener of click to them
document.querySelectorAll('.js-delete-link')
  .forEach((deleteLinkElem)=>{
    deleteLinkElem.addEventListener('click',()=>{
      //to identity product we added a data attribute (product id ) to each cart item's delete link
      //accessing the product id
      const delProductId = deleteLinkElem.dataset.delProductId;
      //to delete the item from the cart container we have to do 2 steps 
      //1. delete the item from cart array
      removeFromCart(delProductId);

      //2. update the html
      //add productid to the cart-item-container's, so that they can be targeted in js

      document.querySelector(`.js-cart-item-container-${delProductId}`).remove();

      //update the checkout items display on the header
      displayCheckoutHeader();
    });
});

function displayCheckoutHeader(){
  //update the checkout items display on the header
  document.querySelector('.js-checkout-items').innerHTML = calcCartQuantity();
}

