function sumNestedArray(arr) {

    return arr
        .flat(Infinity)
        .filter(item => typeof item === 'number')
        .reduce((sum, num) => sum + num, 0);
}
