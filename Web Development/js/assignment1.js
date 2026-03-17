   function numberDetails(num) {
    num = Number(num);

    if (isNaN(num)) {
        return "Invalid Input";
    }

    const evenOrOdd = num % 2 === 0 ? "even" : "odd";

    const sign = num === 0
        ? "zero"
        : num > 0
            ? "positive"
            : "negative";

    const isMultipleOfFive = num % 5 === 0;

    if (num === 0) {
        return num + " is zero and an " + evenOrOdd + " number";
    }

    if (isMultipleOfFive) {
        return num + " is a " + sign + " " + evenOrOdd + " number and a multiple of 5";
    }

    return num + " is a " + sign + " " + evenOrOdd + " number";
}

console.log(numberDetails(15));
console.log(numberDetails(-8));
console.log(numberDetails(0));
console.log(numberDetails("hello"));
console.log(numberDetails(25));
console.log(numberDetails(-5));