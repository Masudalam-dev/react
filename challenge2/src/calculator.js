function add(n1, n2) {
    return n1 + n2;
}

function substract(n1, n2) {
    return n1 - n2;
}

function multiply(n1, n2) {
    return n1 * n2
}

function divide(n1, n2) {
    return n1 / n2;
}

// export {add, substract, multiply, divide} method one with using higher order function

function calculation(num1, num2, calc) {
    return calc(num1, num2);
}

export default calculation;
export {add, substract, multiply, divide}