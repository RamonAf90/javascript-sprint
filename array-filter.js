function filterOutOddNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}

function filterObjectsByNameLength(arr, length) {
  return arr.filter(function(obj) {
    return obj.name.length <= length;
  });
}

function compoundFilter(products) {
    return products.filter(product => 
    typeof product.code === "string" &&
    product.code.length > 5 &&
    !product.category.includes("special") &&
    product.price > 50 &&
    product.location !== "Underground"
  );
}


