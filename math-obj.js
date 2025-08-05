const mathObj = {
    abs: function(x) {
        return Math.abs(x);
    },
    isEven: function(x) {
        return x % 2 === 0;
    },
    isOdd: function(x) {
        return x % 2 !== 0;
    },
    isStrictlyPositive: function(x) {
        return x > 0;
    },
    min: function(a, b) {
        return Math.min(a, b);
    },
    max: function(a, b) {
        return Math.max(a, b);
    }
};