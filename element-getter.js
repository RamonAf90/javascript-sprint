function getFirstElement(array) {
  if ((Array.isArray(array) || typeof array === 'string') && array.length > 0) {
    return array[0];
  }
  return undefined;
}

function getLastElement(array) {
  if ((Array.isArray(array) || typeof array === 'string') && array.length > 0) {
    return array[array.length - 1];
  }
  return undefined;
}

function getElementByIndex(array, index) {
  if ((Array.isArray(array) || typeof array === 'string') && index >= 0 && index < array.length && array.length > 0) {
    return array[index];
  }
  return undefined;
}