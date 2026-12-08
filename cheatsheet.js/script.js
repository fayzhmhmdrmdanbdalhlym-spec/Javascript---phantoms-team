// JavaScript Week 1 Personal Cheatsheet
// 1. Variable
let studentName = "Faiza";
let age = 19;
const university = "Technology University";
console.log(studentName);
console.log(age);
console.log(university);

// 2. Data Types
let name = "Faiza";       // String
let number = 20;          // Number
let isStudent = true;     // Boolean
let city;                 // Undefined
let result = null;        // Null
console.log(typeof name);
console.log(typeof number);
console.log(typeof isStudent);
console.log(typeof city);
console.log(typeof result);

// 3. Difference between == and ===
console.log(5 == "5");    // true
console.log(5 === "5");   // false
// == compares values with type conversion.
// === compares values and data types.

// 4. Conditional Statements
let mark = 75;
if (mark >= 50) {
    console.log("Passed");
} else {
    console.log("Failed");
}

// 5. Else If
let grade = 85;

if (grade >= 90) {
    console.log("Excellent");
} else if (grade >= 80) {
    console.log("Very Good");
} else if (grade >= 50) {
    console.log("Passed");
} else {
    console.log("Failed");
}


// 6. Loops
// For Loop
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// While Loop
let counter = 1;
while (counter <= 5) {
    console.log(counter);
    counter++;
}

// 7. FizzBuzz Exercise
for (let i = 1; i <= 15; i++) {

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

// 8. Switch Statement
let day = 3;
switch (day) {
    case 1:
        console.log("Saturday");
        break;

    case 2:
        console.log("Sunday");
        break;

    case 3:
        console.log("Monday");
        break;

    case 4:
        console.log("Tuesday");
        break;

    case 5:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid Day");
}