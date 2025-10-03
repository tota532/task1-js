// Q1 - Print number
var num1 = +(prompt("Enter a number:"));
console.log(num1);

// Q2 - Divisible by 3 and 4
var num2 = +(prompt("Enter a number:"));
if (num2 % 3 === 0 && num2 % 4 === 0) {
    console.log("Yes");
} else {
    console.log("No");
}

// Q3 - Max of 2 numbers
var a = +(prompt("Enter first number:"));
var b = +(prompt("Enter second number:"));
console.log(a > b ? a : b);

// Q4 - Positive or Negative
var num4 = +(prompt("Enter a number:"));
if (num4 < 0) {
    console.log("negative");
} else {
    console.log("positive");
}

// Q5 - Max and Min of 3 numbers
var n1 = +(prompt("Enter first number:"));
var n2 = +(prompt("Enter second number:"));
var n3 = +(prompt("Enter third number:"));
console.log("Max element =", Math.max(n1, n2, n3));
console.log("Min element =", Math.min(n1, n2, n3));

// Q6 - Even or Odd
var num6 = +(prompt("Enter a number:"));
console.log(num6 % 2 === 0 ? "even" : "odd");

// Q7 - Vowel or Consonant
var ch = prompt("Enter a character:").toLowerCase();
if ("aeiou".includes(ch)) {
    console.log("vowel");
} else {
    console.log("consonant");
}

// Q8 - Print numbers from 1 to n
var num8 = +(prompt("Enter a number:"));
for (var i = 1; i <= num8; i++) {
    console.log(i);
}

// Q9 - Multiplication table up to 12
var num9 = +(prompt("Enter a number:"));
for (var i = 1; i <= 12; i++) {
    console.log(num9 * i);
}

// Q10 - Print even numbers from 1 to n
var num10 = +(prompt("Enter a number:"));
for (var i = 1; i <= num10; i++) {
    if (i % 2 === 0) console.log(i);
}

// Q11 - Power (x^y)
var base = +(prompt("Enter base:"));
var exp = +(prompt("Enter exponent:"));
console.log(base ** exp);

// Q12 - Total, Average, Percentage of 5 subjects
var total = 0;
for (var i = 1; i <= 5; i++) {
    total += +(prompt("Enter mark of subject " + i + ":"));
}
var avg = total / 5;
var perc = (total / 500) * 100;
console.log("Total marks =", total);
console.log("Average Marks =", avg);
console.log("Percentage =", perc);

// Q13 - Days in a month
var month = +(prompt("Enter month number:"));
switch (month) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        console.log("Days in Month: 31"); break;
    case 4: case 6: case 9: case 11:
        console.log("Days in Month: 30"); break;
    case 2:
        console.log("Days in Month: 28 or 29"); break;
    default:
        console.log("Invalid month");
}

// Q14 - Percentage and Grade
var phy = +(prompt("Enter Physics mark:"));
var chem = +(prompt("Enter Chemistry mark:"));
var bio = +(prompt("Enter Biology mark:"));
var math = +(prompt("Enter Math mark:"));
var comp = +(prompt("Enter Computer mark:"));
var totalMarks = phy + chem + bio + math + comp;
var percentage = (totalMarks / 500) * 100;
console.log("Percentage =", percentage);
if (percentage >= 90) console.log("Grade A");
else if (percentage >= 80) console.log("Grade B");
else if (percentage >= 70) console.log("Grade C");
else if (percentage >= 60) console.log("Grade D");
else if (percentage >= 40) console.log("Grade E");
else console.log("Grade F");

// *********** Using switch case ***********

// Q15 - Days in month (switch)
var m = +(prompt("Enter month number:"));
switch (m) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        console.log("31 Days"); break;
    case 4: case 6: case 9: case 11:
        console.log("30 Days"); break;
    case 2:
        console.log("28 or 29 Days"); break;
    default:
        console.log("Invalid month");
}

// Q16 - Vowel or Consonant (switch)
var letter = prompt("Enter a character:").toLowerCase();
switch (letter) {
    case "a": case "e": case "i": case "o": case "u":
        console.log("vowel"); break;
    default:
        console.log("consonant");
}

// Q17 - Max of 2 numbers (switch not practical, use if)
var x = +(prompt("Enter first number:"));
var y = +(prompt("Enter second number:"));
console.log(x > y ? x : y);

// Q18 - Even or Odd (switch)
var num18 = +(prompt("Enter a number:"));
switch (num18 % 2) {
    case 0: console.log("even"); break;
    case 1: console.log("odd"); break;
}

// Q19 - Positive, Negative or Zero (switch)
var num19 = +(prompt("Enter a number:"));
switch (true) {
    case (num19 > 0): console.log("Positive"); break;
    case (num19 < 0): console.log("Negative"); break;
    default: console.log("Zero");
}

// Q20 - Simple Calculator
var n1 = +(prompt("Enter first number:"));
var n2 = +(prompt("Enter second number:"));
var op = prompt("Enter operator (+, -, *, /):");
switch (op) {
    case "+": console.log(n1 + n2); break;
    case "-": console.log(n1 - n2); break;
    case "*": console.log(n1 * n2); break;
    case "/": console.log(n1 / n2); break;
    default: console.log("Invalid operator");
}