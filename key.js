function getValueFromKey(obj, key) {
    if (obj && typeof obj === 'object' && key in obj) {
        return obj[key];
    }
    return undefined;
}

function addKeyValuePairs(obj, pairs) {
    if (obj && typeof obj === 'object' && pairs && typeof pairs === 'object') {
        return { ...obj, ...pairs };
    }
    return obj;
}

const location = {
  city: 'Tallinn',
  country: 'Estonia',
}


console.log(getValueFromKey(location, 'city'))
console.log(getValueFromKey(location, 'continent'))
console.log(addKeyValuePairs(location, { airports: ['TLL']}))
console.log(addKeyValuePairs(location, { highestElevation: 64 }))