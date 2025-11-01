console.log('#5. JavaScript homework ')


let counter = (function () {
    let count = 0;
    return function (n) {
        if (n !== undefined) count = n;
        return count++;
    };
})();

let counterFactory = (function () {
    let value = 0git commit -m "first commit";
    return {
        value: function (n) { if (n !== undefined) value = n; return value; },
    };
})();
function myMul(a, b) { return a * b; }
const myDouble = myMul.bind(null, 2);
const myTriple = myMul.bind(null, 3);

module.exports = { counter, counterFactory, myDouble, myTriple };
