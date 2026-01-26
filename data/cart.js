export let cart = [{
  productId:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
  quantity:2
}, {
  productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",
  quantity:1
}];

export function addToCart(productId){
    //function to add clicked product to cart array

    //if a product already exists in the cart
    let matchingItem;

    //comparing productId of the clicked product to the productId of products inside the cart, the matching product is stored inside matchingItem
    cart.forEach((cartItem)=>{
      if(productId === cartItem.productId){
        matchingItem = cartItem;
      }
    })

    //getting the Quantity of the product selected by user
    const quantitySelectorElem = document.querySelector(`.js-quantity-selector-${productId}`);

    const quantitySelected = Number(quantitySelectorElem.value);

    //updating the cartQuantity with the quantity of products selected by user
    //if matchingiItem === true, this block is exected , and quantity of the existing product is increased as selected by user
    if(matchingItem){
      matchingItem.quantity += quantitySelected;
    } 
    else{
      //adding new product object containing product id and quantity into the cart 
      cart.push({
        productId : productId,
        quantity : quantitySelected
      });
    }
    //we switched from productname to productid , because multiple products can have the same name
  }

  //function to remove item from cart
  //used when 'delete' is clicked in cart summary part
  export function removeFromCart(delProductId){
    cart = cart.filter((cartItem)=>{
      //if this condition is true, the cartitem is stored in cart
      //this filters out the product to be deleted
      return cartItem.productId != delProductId;
    });
  }