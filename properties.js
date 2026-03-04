var shoppingCart = {
    book: 3,
    sunglass: 1,
    keyboard: 5, 
    mouse: 1,
    pen: 25

}

var penCount = shoppingCart.pen;
// console.log(penCount);
// console.log(shoppingCart);
var penCount2 = shoppingCart["pen"];
// console.log(penCount2)
// var properties = Object.keys(shoppingCart);
var properties2 = Object.values(shoppingCart);
// console.log(properties2);

var propertyName = "mouse";
var propertValue = shoppingCart[propertyName];
console.log(propertyName, propertValue);

// set property Values
shoppingCart.mouse = 15;
shoppingCart.mouse = 29999;
console.log(shoppingCart);
shoppingCart[propertyName] = 89;
console.log(shoppingCart);