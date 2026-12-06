// This Print
console.log("Hello World");
console.log("Faiza");

// Variable 
const student ="Faiza";
let age = 19;
let city = "Damanhour"
let isStudent = true;
let job = "student";
let height = 1.65;
let hobby = "programming";
console.log("my name is" + student + ",I am " + age + " years old, from " + city + " , student: " + isStudent);

// تجربه const
const country = "Egypt";
// جربت اغير country وظهر خطا TypeError
// لان const مينفعش تتغير بعد التعريف للقيم 
// country = "Damanhour";

// الفرق بين let و const
// let متغير قابل لتغيير قيمته لاحقا ويقتصر وجوده داخل الكتله البرمجيه و اعاده التعين مسموحه ايضا و  ويمكن تعريفها دون قيمه اوليه فتكون قيميتها undefind
// constقيمه ثابته لايمكن تغيرها او اعاده تعينيها بعد ربطها اول مره وتخضع لنفس قواعد النطاق الكتلي لlet وغير مسموح اعاده تعينيها مره اخري تسبب خطا 
// متي نختار كل منهما ؟ يفضل استخدام const افتراضيا لمعظم القيم,واستخدام let عندما نعلم ان القيمه ستتغير اثناء التنفيذ.


// typeof
console.log(typeof student);         // string
console.log(typeof age);            // number
consple.log(typeof isStudent);     // boolean
console.log(typeof balance);      // number

let emptyValue;
let nothing = null;
console.log(typeof emptyValue);    // undefind
console.log(typeof nothing);       // object

//Conversion
console.log(Number("25")); 
console.log(String(100));
console.log(Number("abc"));

// Console.log Commands
console.log("My name is Faiza");
console.log("My goal this month: learn JavaScript");
console.log("Date: 4 December 2026");
console.log("I study IT in Borg El Arab");
console.log("I am learning with the Phantoms team");

let userName = prompt("What is your name?");
alert("Hello " + userName);
