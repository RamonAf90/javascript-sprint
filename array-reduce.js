function getTotalFromShoppingBasket(basket) {
  return basket.reduce((total, item) => {
    return total + item.price;
  }, 0);
}

function getAverageAge(people) {
    if (people.length === 0) return 0;
    const totalAge = people.reduce((sum, person) => {
        return sum + person.age;
    }, 0);
    return totalAge / people.length;
}

function concatenateObjects(objects) {
  return objects.reduce((result, item) => {
    if (!result[item.key]) {
      result[item.key] = [];
    }
    result[item.key].push(item.value);
    return result;
  }, {});
}
