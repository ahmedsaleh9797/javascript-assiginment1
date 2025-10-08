// question1
// // var num = +window.prompt("enter your number")
// // console.log(num);


// question2
// var num = +window.prompt("enter number divided by 3 &4")
// if(num%3===0&&num%4===0){
//     console.log("yes");
// }
// else {
// console.log("no");




// }
// question3
// var num1 = +window.prompt("enter your number")
// var num2 = +window.prompt("enter your number")
// if(num1>num2){

// console.log(num1);


// }
// else if(num2>num1) {
// console.log(num2);



// }

// question4
// var num1 = +window.prompt("enter your number")
// if(num1<0){

// console.log("negative");



// }
// else{

// console.log("positive");



// }




// question5
//  var num1 = +window.prompt("enter your number")
// var num2 = +window.prompt("enter your number")
// var num3 = +window.prompt("enter your number")
// if(num1>num2&&num1>num3&&num3>num2){

// console.log("max element = +num1");
// console.log("min element = +num2");



// }
// else if(num2>num1&&num2>num3&&num1>num3){

// console.log("max element = num2");
// console.log("min element = +num3");


// }
// else if(num3>num1&&num3>num2&&num2>num1){

// console.log("max element = +num3");
// console.log("min element = +num1");



// }

// question6
// var num1 = +window.prompt("enter your number")
// if(num1%2===0){
// console.log("even");





// }else{

// console.log("odd");




// }



// question8
// var char = window.prompt("enter your character")
// if (char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u'){


// console.log("vowel");

// }else{
// console.log("Consonant");






// }

// question 9
// var num = +window.prompt("enter your character")
// for(var i=1;i<=num;i++){

// console.log(i);






// }

// question10
// var num  = +window.prompt("enter your number")

// for(var i =1; i<=12;i++){
// var result =num*i;

// console.log(result);

// }




// question11
// var num  = +window.prompt("enter your number")

// for(var i=1;i<=num;i++){

// if(i%2==0){

// console.log(i);


// }

//     }





// question12
//  var num1  = +window.prompt("enter your number")
//  var num2  = +window.prompt("enter your number")


// var res=1
// for(var i=1; i<=num2;i++){

// res=res*num1;




// }

// console.log(res);







// question12
// var total=0
// var avg=1
// for(var i=1;i<=5;i++){
//  var num  = +window.prompt("- Enter Marks of five subjects:")

// total=total+num;
// avg=total/i;


// }
// console.log(total);
// console.log(avg);





// question13

// var month = window.prompt("Enter month number ");


// if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12) {
//     console.log("Days in Month: 31");
// }
// else if (month == 4 || month == 6 || month == 9 || month == 11) {
//    console.log("Days in Month: 30");
// }
// else if (month == 2) {
//     console.log("Days in Month: 28 or 29");
// }
// else {
//     console.log("Invalid month number");
// }




// question14

// var physics = +window.prompt("Enter marks for Physics:")
// var chemistry = +window.prompt("Enter marks for Chemistry:")
// var biology = +window.prompt("Enter marks for Biology:");
// var mathematics =+window.prompt("Enter marks for Mathematics:")
// var computer = +window.prompt("Enter marks for Computer:")



// var total = physics + chemistry + biology + mathematics + computer
// var percentage = (total / 500) * 100

// var grade;

// if (percentage >= 90) {
//     grade = "A";
// }
// else if (percentage >= 80) {
//     grade = "B";
// }
// else if (percentage >= 70) {
//     grade = "C";
// }
// else if (percentage >= 60) {
//     grade = "D";
// }
// else if (percentage >= 40) {
//     grade = "E";
// }
// else {
//     grade = "F";
// }


// console.log("Percentage: " + percentage );
// console.log("Grade: " + grade);




// /       switch case                     / 


// question1
// var month = +window.prompt("Enter month number ");
// switch(month){
// case 1:
// case 3 :
// case 5 :
// case 7 :
// case 8 :
// case 10 :
//  case 12 :       
// console.log("Days in Month: 31");
// break;
// case 4:
// case 6 :
// case 9 :
// case 11 :
// console.log("Days in Month: 30");
// break;
// case 2:
// console.log("Days in Month: 28 or 29");
// break;
// default:
// console.log("");


// }






// question2
// var char = window.prompt("Enter your character ");

// switch(char){
// case "a":
// case  "e" :
// case  "i" :
// case  "o" :
// case  "u" :
// console.log("vowel");
// break;
// default:
//     console.log("constant");
    


// }


// question3
// var num1 = +window.prompt("Enter your number ");
// var num2 = +window.prompt("Enter your number ");

// switch(true){
// case num1>num2:
//     console.log("maximum number is :"+num1);
//     break;
//     case num2>num1:
//         console.log("maximum number is :"+num2);
//         break;

// default:
//     console.log("");
    




// }




// question4
// var num = +window.prompt("Enter a number:");


// var remainder = num % 2; 


// switch (remainder) {
//   case 0:

//    console.log("The number is Even");
//     break;

//   case 1:
//   case -1: 
//     console.log("The number is Odd");
//     break;

//   default:
//     console.log("Invalid input");
// }




// question5
//  var num = +window.prompt("Enter a number:");
// switch (true) {
//     case num>0:
//         console.log("positive");
        
//         break;
//     case num<0:
//         console.log("negative");
//         break;
//      case num==0:
//         console.log("zero");
//            break;
// default:
//     console.log("invalid");
    
    
// }







var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var operator = prompt("Enter operator (+, -, *, /):");




switch (operator) {
  case '+':
    result = num1 + num2;
   console.log("Result: " + result);
    break;

  case '-':
    result = num1 - num2;
   console.log("Result: " + result);
    break;

  case '*':
    result = num1 * num2;
   console.log("Result: " + result);
    break;

  case '/':
    if (num2 == 0) {
      console.log("Error: Division by zero not allowed");
    } else {
      result = num1 / num2;
     console.log("Result: " + result);
    }
    break;

  default:
   console.log("Invalid operator");
    break;
}

