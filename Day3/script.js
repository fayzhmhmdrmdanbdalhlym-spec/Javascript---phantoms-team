//Task 1: even , odd
let number = 4;
if(number % 2 === 0){
    console.log("The number is even.");    
} else{
    console.log("The number is odd.");
}


//Task 2:تقدير الدرجه
let grade = 90;
if (grade >= 85 && grade <= 100){
    console.log("Excellent");
} else if (grade >= 77 && grade < 85){
    console.log("very Good");
} else if  (grade >= 65 && grade < 75){
    console.log("Good");
} else if (grade >= 60 && grade < 65){
    console.log("passed");
} else if (grade >= 0 && grade < 55){
    console.log("failed");
} else {
    console.log (`${grade} is out of range (0 to 100).`)
}    


//Task 3 : leap year
let year = 2027;
if (year % 400 === 0 || (year % 4  == 0 && year % 100 !== 0)){
    console.log(`${year} is a leap year .`);
} else {
    console.log(`${year}isn't a leap year.`);
}


//Task 4 :Day name using switch
let dayNum = 5;
switch (dayNum) {
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log(`${dayNum} isn't a correct day number(1 to 7).`);                
}


//Task 5:largest of three numbers
let num1 = 10;
let num2 = 20;
let num3 = 30;
if (num1 >= num2 && num1 >= num3) {
    console.log(`${num1} is the largest number.`);
} else if (num2 >= num1 && num2 >= num3) {
    console.log(`${num2} is the largest number.`);
} else {
    console.log(`${num3} is the largest number.`);
}