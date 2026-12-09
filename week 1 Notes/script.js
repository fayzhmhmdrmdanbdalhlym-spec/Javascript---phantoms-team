//    ملاحظات JavaScript - للأسبوع الأول 
// 1- المتغيرات (Variables)
// المتغيرات دي بنستخدمها عشان نخزن فيها بيانات
let name = "Faiza";
let age = 19;
const university = "Technology University";
// let ينفع أغير القيمة بتاعته بعدين
// const مينفعش أدي له قيمة جديدة بعد ما أعرّفه

// 2- أنواع البيانات (Data Types)
// String يعني كلام أو نص
let studentName = "Faiza";
// Number يعني أرقام
let studentAge = 19;
// Boolean يعني صح أو غلط
let isStudent = true;
// Undefined يعني عملت متغير ولسه مدتلوش قيمة
let address;
// Null يعني أنا سايبة المتغير فاضي بقصدي
let result = null;

// typeof بنستخدمها عشان نعرف نوع البيانات
console.log(typeof studentName);
console.log(typeof studentAge);
console.log(typeof isStudent);
console.log(typeof address);
console.log(typeof result);
// 3- الفرق بين == و ===
// الاتنين بيقارنوا بين قيمتين
// == بيقارن القيمة وممكن يحوّل نوع البيانات
// === بيقارن القيمة ونوع البيانات كمان
console.log(5 == "5");   // النتيجة true
console.log(5 === "5");  // النتيجة false
// الأفضل أستخدم === عشان المقارنة تكون أدق

// 4- الشروط (Conditions)
// if يعني لو الشرط اتحقق نفذ الكود
// else if يعني لو الشرط الأول متحققش جرب شرط تاني
// else يعني لو كل الشروط اللي فاتت متحققتش
let mark = 80;
if (mark >= 90) {
    console.log("Excellent");
} else if (mark >= 50) {
    console.log("Passed");
} else {
    console.log("Failed");
}

// 5- الحلقات (Loops)
// الحلقات بنستخدمها عشان نكرر نفس الكود أكتر من مرة
// For Loop
// بنستخدمها لما نكون عارفين عدد مرات التكرار
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
// While Loop
// بتفضل تكرر الكود طول ما الشرط صحيح
let counter = 1;
while (counter <= 5) {
    console.log(counter);
    counter++;
}
// 6- تمرين FizzBuzz
// المطلوب نطبع الأرقام من 1 لحد 15
// لو الرقم بيقبل القسمة على 3 نطبع Fizz
// لو بيقبل القسمة على 5 نطبع Buzz
// لو بيقبل القسمة على الاتنين نطبع FizzBuzz
// ولو مش بيقبل نطبع الرقم نفسه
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

// 7- Switch Statement
// بنستخدم switch لما يكون عندنا قيمة
// وعايزين نقارنها بكذا اختيار
// case معناها الحالة أو الاختيار
// break بتوقف تنفيذ باقي الاختيارات
// default بتتنفذ لو مفيش اختيار مناسب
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
    case 6:
        console.log("Thursday");
        break;
    case 7:
        console.log("Friday");
        break;
    default:
        console.log("Invalid Day");
}
// The End