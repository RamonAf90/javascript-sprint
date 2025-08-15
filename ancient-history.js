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
