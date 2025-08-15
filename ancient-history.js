function classifyDate(date) {
    const now = new Date();
    const oneYearMs = 365 * 24 * 60 * 60 * 1000;
    const difference = date.getTime() - now.getTime();

    if (difference > oneYearMs) {
        return "distant future";
    } else if (difference > 0) {
        return "future";
    } else if (Math.abs(difference) > oneYearMs) {
        return "ancient";
    } else {
        return "past";
    }
}

console.log(classifyDate(new Date())); // past
console.log(classifyDate(new Date('2020-01-01'))); // ancient
console.log(classifyDate(new Date('2025-01-01'))); // future یا distant future بسته به امروز
console.log(classifyDate(new Date('2050-01-01'))); // distant future