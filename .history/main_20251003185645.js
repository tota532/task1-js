
//     q1

// var number =Number(window.prompt('Enter Number'));
// console.log(number)
    
//  q2


// var num =Number(window.prompt('Enter Number'));
// if (num % 3===0  && num % 4===0){
// console.log('Yes');
// }
// else {
//      console.log('No'); 
// }

// q3

// var num1 = +(window.prompt('Enter Number1'));
// var num2 = +(window.prompt('Enter Number2'));
//  function greater (num1,num2) {
//     if( num1 > num2 )
//         return num1;
//     else
//         return num2;

//  }
//  console.log(greater(num1, num2));


// q4

// var num = +(window.prompt('Enter Number'));
// if (num < 0) {
//     console.log('Negative');
// } else if (num > 0) {
//     console.log('Positive');
// } else {
//     console.log('Zero');
// }

// q5

// var num1 = +(window.prompt('Enter Number1'));
// var num2 = +(window.prompt('Enter Number2'));
// var num3 = +(window.prompt('Enter Number3'));

// function findMinMax(num1 ,num2, num3){

//       let max = num1;
//       let min = num1;


//     if(num2 > max){
//           max = num2;
//     }
      
//     if (num3 > max){
//          max = num3;
//     }
       
//     if(num2 < min){
//           min = num2;
//     }
//     if(num3 < min){
//           min = num3;
//     }
//     return{min ,max}
      
// }
// console.log(findMinMax(num1 ,num2,num3));


// q6

// var number = +(window.prompt('Enter Number'));
// if(number %2 ===0){
//     console.log('even');
// }
// else if(number %2 ===1) {
//     console.log('odd');
// }

// q7

// var char = (window.prompt('Enter Char'));
// char = char.toLowerCase();

// if (char === 'a' || char === 'e' || char === 'u' || char === 'i' || char === 'o') {

//   console.log('vowel');
// }
// else {
//     console.log('Consonant');
// }

//   q9

// var number = +(window.prompt('Enter Number'));
// for (var i =1; i<=number  ; i++){
//   console.log(i)  
// }

// q10
 
// var number = +(window.prompt('Enter Number'));
// for (var i =1; i<=12  ; i++){
//   console.log(number*i)  
// }

// q11

// var number = +(window.prompt('Enter Number'));
// for (var i =1; i<=number  ; i++){
//     if (i %2 ===0){
//         console.log(i)
//     }
  
// }


//  q12

// var number = +(window.prompt('Enter Number'));
// var exponent = +(window.prompt('Enter Exponent'));
 
//  var result = 1;

// for (var i = 1; i<=exponent  ; i++){
//      result *= number;

//         console.log(result)
    
  
// }


// q12


// var s1 = +(window.prompt("Enter marks of subject 1"));
// var s2 = +(window.prompt("Enter marks of subject 2"));
// var s3 = +(window.prompt("Enter marks of subject 3"));
// var s4 = +(window.prompt("Enter marks of subject 4"));
// var s5 = +(window.prompt("Enter marks of subject 5"));


// var total = s1 + s2 + s3 + s4 + s5;


// var average = total / 5;


// var percentage = (total / 500) * 100;

// console.log("Total marks = " + total);
// console.log("Average Marks = " + average);
// console.log("Percentage = " + percentage + "%");


// q13

// var month = +(window.prompt("Enter Month Number1-12"));
// var days;

// if (month === 1 || month === 3 || month === 5 || month === 7 || month === 8 || month === 10 || month === 12) {
//   days = 31;
// } else if (month === 4 || month === 6 || month === 9 || month === 11) {
//   days = 30;
// } else if (month === 2) {
//   days = 28; 
// }

// console.log( "Days in Month:" +days);


// q14

// var physics = +(window.prompt("Enter Physics marks:"));
// var chemistry = +(window.prompt("Enter Chemistry marks:"));
// var biology = +(window.prompt("Enter Biology marks:"));
// var math = +(window.prompt("Enter Mathematics marks:"));
// var computer = +(window.prompt("Enter Computer marks:"));

// var total = physics + chemistry + biology + math + computer;
// var percentage = (total / 500) * 100;

// var grade;

// if (percentage >= 90) {
//   grade = "A";
// }
//  else if (percentage >= 80) {
//   grade = "B";
// } 
// else if (percentage >= 70) {
//   grade = "C";
// }
//  else if (percentage >= 60) {
//   grade = "D";
// }
//  else if (percentage >= 40) {
//   grade = "E";
// }
//  else {
//   grade = "F";
// }

// console.log("Total Marks = " + total);
// console.log("Percentage = " + percentage + "%");
// console.log("Grade = " + grade);


//   q15
// ---- switch case ----

// var month = +(window.prompt("Enter month number (1-12):"));
// var days;

// switch (month) {
//   case 1:
//   case 3: 
//   case 5: 
//   case 7: 
//   case 8: 
//   case 10:
//   case 12: 
//     days = 31;
//     break;

//   case 4: 
//   case 6: 
//   case 9: 
//   case 11: 
//     days = 30;
//     break;

//   case 2:
//     days = 28;
//     break;

//   default:
//     days = "NO month";
// }

// console.log("Days in Month: " + days);


// q16

// var char = window.prompt("Enter a character:"); 
// char = char.toLowerCase();

// switch (char) {
//   case "a":
//   case "e":
//   case "i":
//   case "o":
//   case "u":
//     console.log("Vowel");
//     break;

//   default:
//     console.log("Consonant");
// }


// q17

// var num1 = +(window.prompt("Enter number1"));
// var num2 = +(window.prompt("Enter number2"));

// switch (true) {
//   case (num1 > num2):
//     console.log("Maximum = " + num1);
//     break;

//   case (num2 > num1):
//     console.log("Maximum = " + num2);
//     break;

//   default:
//     console.log("Both numbers are equal = " + num1);
//     break;
// }

// q18

// var num = +(window.prompt("Ente Number"));

// switch (num % 2) {
//   case 0:
//     console.log("Even");
//     break;

//   case 1:
//     console.log("Odd");
//     break;

//   default:
//     console.log("No input");
// }

// q19

// var num = +(window.prompt("Enter number"));

// switch (true) {
//   case (num > 0):
//     console.log("Positive");
//     break;

//   case (num < 0):
//     console.log("Negative");
//     break;

//   case (num === 0):
//     console.log("Zero");
//     break;

//   default:
//     console.log("Invalid input");
// }

// q20

// var num1 = +(window.prompt("Enter number1"));
// var operator = window.prompt("Enter operator");
// var num2 = +(window.prompt("Enter number2"));

// switch (operator) {
//   case "+":
//     console.log(num1 + num2);
//     break;

//   case "-":
//     console.log(num1 - num2);
//     break;

//   case "*":
//     console.log(num1 * num2);
//     break;

//   case "/":
//     if (num2 !== 0) {
//       console.log(num1 / num2);
//     } else {
//       console.log("Error Division by zero");
//     }
//     break;

//   default:
//     console.log("Invalid operator");
// }