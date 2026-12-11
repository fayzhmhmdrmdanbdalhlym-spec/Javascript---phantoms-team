// Declaration
function areaDeclaration(radius) {
    return Math.PI * radius * radius;
}

// Expression
const areaExpression = function (radius) {
    return Math.PI * radius * radius;
};

// Arrow
const areaArrow = (radius) => Math.PI * radius * radius;

console.log(areaDeclaration(5));
console.log(areaExpression(5));
console.log(areaArrow(5));
// الناتج: 78.53981633974483 تلات مرات


// Declaration
function convertDeclaration(amount, rate = 50) {
    return amount * rate;
}

// Expression
const convertExpression = function (amount, rate = 50) {
    return amount * rate;
};

// Arrow
const convertArrow = (amount, rate = 50) => amount * rate;
console.log(convertDeclaration(10));      // 500 (استخدم الافتراضي 50)
console.log(convertExpression(10, 48));   // 480
console.log(convertArrow(10, 52));        // 520
// Declaration
function totalDeclaration(expenses) {
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i];
    }
    return total;
}

// Expression
const totalExpression = function (expenses) {
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i];
    }
    return total;
};

// Arrow
const totalArrow = (expenses) => {
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i];
    }
    return total;
};
const week = [100, 50, 75, 20, 60, 90, 30];
console.log(totalDeclaration(week));  // 425
console.log(totalExpression(week));   // 425
console.log(totalArrow(week));        // 425