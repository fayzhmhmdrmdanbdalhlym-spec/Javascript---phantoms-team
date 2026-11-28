//Task 1 : Calculator for two numbers
 
let a =20; 
let x =10;
console.log(`:${a+x}`);
console.log(`:${a-x}`);
console.log(`:${a*x}`);
console.log(`:${a/x}`);
//تمت طباعه نتيجه كل  عمليه وخزنت الراقمين في a,x
// استخدمت backticks عشان احط المتغيرات داخل الجمله .


//Task 2 : مساحه ومحيط الدايرة
let radius = 10;
let area = Math.PI * radius * radius;
let circumference = 2 * Math.PI* radius;
console.log(`:${area.toFixed(2)}`);
console .log(`:${circumference.toFixed(2)}`);
//Math.PI بيدي قيمه باي جاهزه
//toFixed(2)بتخلي الرقم يطلع برقمين بعد العلامه.


//Task 3 : Calculator BMI(موشر كتله الجسم)
// كتبت وزني بالكيلو وطولي بالمتر
let Weight = 60;
let hieght = 1.66;

//القانون : الوزن مقسوم علي الطول في نفسه
let bmi = Weight / (hieght*hieght);
console.log(`BMI:${bmi.toFixed(2)}`);
//الطول لازم يتكتب بالمتر ,بمعني 1.66 مش 166
//ولو كتبته بالسنتيمتر النتيجه هتطلع صغيره اوي وبالتالي هتطلع خطا.

//Task 4 : Difference between === and ==
console.log(10=="10");   //true
console.log(10==="10");  //false
console.log(0==false);   //true
console.log(0===false);  //false
console.log(null == undefined); //true
//MY conclusion:
//== بتقارن القيمه بس وبتحاول تحول النوع لوحدها,وده ممكن يعمل نتايج غريبه
//=== بتقارن القيمه والنوع مع بعض ,يعني انها ادق و امن 
//علشان كده انا بفضل استخدم===دايما .



