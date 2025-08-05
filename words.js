function splitByDelimiter(str, delimiter) {
    return str.split(delimiter);
}

function joinWithDelimiter(arr, delimiter) {
    return arr.join(delimiter);
}

console.log(splitByDelimiter('One, Two, Three', ', '))
console.log(joinWithDelimiter(['Four', 'Five', 'Six'], '-*-'))