// Task 1: Multiplication table
const number = Number(prompt("Enter a number"));
for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}

// Task 2: sum of for number from 1 to 100
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum = sum + i;
}
console.log(sum)

// Task 3: FizzBuzz
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// For or While
// while: باستخدمها لما اكرر طول ما الشرط صح ومش عارفه العدد بالظبط.
// For: باستخدمها لما بكون عارفه هكرر العمليه كام مره من الاول.

// حاجات اتعلمتها من loop.
// 1. اللوب for بتتكون من 3 حاجات: البداية والشرط والزيادi وبتوفر عليا أكتب نفس السطر كذا مرة.
// 2. لازم أغيّر المتغير جوه while، اللوب هتفضل شغالة للأبد.
// 3. في FizzBuzz ترتيب الشروط مهم لازم أفحص القسمة على 3 و 5 مع بعض الأول.

