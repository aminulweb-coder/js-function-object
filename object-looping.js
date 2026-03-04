var shoppingCart = {
    book: 3,
    sunglass: 1,
    keyboard: 5, 
    mouse: 1,
    pen: 25

}

var keys = Object.keys(shoppingCart);
var values = Object.values(shoppingCart);
console.log(keys);
console.log(values);

for(i = 0; i < keys.length; i++){
    // console.log(keys[i]);
    var propertyName = keys[i];
    var proprtyValue = shoppingCart[propertyName]
    console.log(propertyName, proprtyValue);
}

// for in loop
for(var propertyName in shoppingCart){
    var value = shoppingCart[propertyName]
    console.log(propertyName, value);
}
