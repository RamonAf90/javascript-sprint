function convert2DArrayToObjectArray(arr) {
 return arr.map(([key, value]) => ({ [key]: value }));
}

function convertArrayOfObjectsToStrings(arr) {
  return arr.map(obj => {
    const keyValuePairs = Object.entries(obj).map(
      ([key, value]) => `${capitalize(key)}: ${value}`
    );
    return keyValuePairs.join(", ");
  });
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function concatenateStrings(arr, maxLength) {
  return arr.map(str => {
    if (str.length > maxLength) {
      return str.slice(0, maxLength) + "...";
    }
    return str;
  });
}
