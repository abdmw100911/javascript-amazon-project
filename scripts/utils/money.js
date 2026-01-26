export function formatCurrency(priceCents){
    //converts cents to dollars with 2 decimal places
    //is used by amazon.js to display price in the products list
    //used by cart.js to display cart summary ,(price of products in cart)
    return (priceCents/100).toFixed(2);
}