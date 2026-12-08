// Q1

// var name = prompt("Enter Your name ");
// var age = Number(prompt("Enter Your age "));
// var birthYear = 2026 - age;
// console.log("Hello " + name + " ! You are " + age + " Years old and you were born around " + birthYear);

//////////////////////////////////////////////////////////////////////

// Q2

// var egp = Number(prompt("Enter amount in EGP "));
// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;
// console.log("EGP = $" + usd.toFixed(2) + " USD");
// console.log("EGP = " + eur.toFixed(2) + " EUR");
// console.log("EGP = " + gbp.toFixed(2) + " GBP");

//////////////////////////////////////////////////////////////////////

// Q3

// var num = Number(prompt("Enter Your Number "));

// if (num % 2 == 0) {
//   console.log(num + " is an even number");
// } else {
//   console.log(num + " is an odd number");
// }

//////////////////////////////////////////////////////////////////////

// Q4

// var hour = Number(prompt("Enter the hour "));

// if (hour >= 0 && hour <= 11) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//   console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//   console.log("Good evening!");
// } else {
//   console.log("Invalid hour");
// }

//////////////////////////////////////////////////////////////////////

// Q5

// var scoreOne = Number(prompt("Enter the scoreOne "));
// var scoreTwo = Number(prompt("Enter the scoreTwo "));
// var scoreThree = Number(prompt("Enter the scoreThree "));

// var avg = (scoreOne + scoreTwo + scoreThree) / 3;

// if (avg >= 50) {
//   console.log("Average: " + avg.toFixed(2) + " , Status: Pass");
// } else {
//   console.log("Average: " + avg.toFixed(2) + " , Status: Fail");
// }

//////////////////////////////////////////////////////////////////////

// Q6

// var num1 = Number(prompt("Enter Your num1 "));
// var num2 = Number(prompt("Enter Your num2 "));
// var operator = prompt("Enter Your Operator (+,-,*,/) ");

// switch (operator) {
//   case "+":
//     console.log(num1 + operator + num2 + "=" + (num1 + num2));
//     break;
//   case "-":
//     console.log(num1 + operator + num2 + "=" + (num1 - num2));
//     break;
//   case "*":
//     console.log(num1 + operator + num2 + "=" + num1 * num2);
//     break;
//   case "/":
//     console.log(num1 + operator + num2 + "=" + num1 / num2);
//     break;
//   default:
//     console.log("Invalid Operator");
// }

////////////////////////////////////////////////////////////////////

// Q7

// var num = prompt(Number("Enter Your Number "));

// for (var i = 1; i <= 10; i++) {
//   console.log(num + "x" + i + "=" + num * i);
// }

/////////////////////////////////////////////////////////////////////

// Q8

// for (var i = 2; i <= 10; i += 2) {
//   console.log(i);
// }

////////////////////////////////////////////////////////////////////

// Q9

// var result = 1;
// for (var i = 5; i >= 1; i--) {
//   result *= i;
// }
// console.log(result);

/////////////////////////////////////////////////////////////////////

// Q10

// var i = 1;
// while (i * i <= 50) {
//   i++;
// }

// console.log(i);

//////////////////////////////////////////////////////////////////////

// Q11

// var num1 = Number(prompt("Enter Your num1 "));
// var num2 = Number(prompt("Enter Your num2 "));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1 = " + num1 + " , num2 = " + num2);

//////////////////////////////////////////////////////////////////////

// Q12

// var age = Number(prompt("Enter Your age "));
// var hasTicket = Boolean(prompt("Enter hasTicket "));

// if (age >= 18 || hasTicket == "yes") {
//   console.log("Access granted: true");
// } else {
//   console.log("Access granted: false");
// }

//////////////////////////////////////////////////////////////////////

// Q13

// var num1 = Number(prompt("Enter your num1 "));
// var num2 = Number(prompt("Enter Your num2 "));
// var num3 = Number(prompt("Enter Your num3 "));

// if (num1 >= num2) {
//   if (num1 >= num3) {
//     console.log("Largest number is : " + num1);
//   } else {
//     console.log("Largest number is : " + num3);
//   }
// } else {
//   if (num2 >= num3) {
//     console.log("Largest number is : " + num2);
//   } else {
//     console.log("Largest number is : " + num3);
//   }
// }

//////////////////////////////////////////////////////////////////////

// Q14

// var hours = Number(prompt("Enter the hours "));
// var rate = Number(prompt("Enter the rate "));
// var regular = 0;
// var overtime = 0;

// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
// } else {
//   regular = hours * rate;
// }

// var total = regular + overtime;

// console.log("Regular: $" + regular + " , Overtime: $" + overtime + " , Total: $" + total);

/////////////////////////////////////////////////////////////////////

// Q15................

// var weight = Number(prompt("Enter the weight (kg) "));
// var height = Number(prompt("Enter the height (m) "));
// var bmi = weight / (height * height);
// var categorize = "";

// if (bmi < 18.5) {
//   categorize = "UnderWeight";
// } else if (bmi <= 24.9) {
//   categorize = "NormalWeight";
// } else if (bmi <= 29.9) {
//   categorize = "OverWeight";
// } else {
//   categorize = "Obese(30+)";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + categorize);

/////////////////////////////////////////////////////////////////////

// Q16

// var amount = Number(prompt("Enter Your amount "));
// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }
// var finalPrice = amount + tax - discount;

// console.log("Subtotal: $"+amount + " , Tax: $"+tax + " , Discount: $"+discount + " , FinalPrice: $"+finalPrice);

/////////////////////////////////////////////////////////////////////

// Q17

// var operation = prompt("Enter Your operation(1:Balance , 2:Withdraw , 3:Deposit) ");
// var amount = Number(prompt("Enter the amount "));
// var currentBalance = 500;

// switch (operation) {
//   case "1":
//     console.log("Your Balance is: $"+currentBalance);
//     break;
//   case "2":
//     currentBalance -= amount;
//     console.log("Withdraw $"+amount+"." + " New balance: $"+currentBalance);
//     break;
//   case "3":
//     currentBalance += amount;
//     console.log("Deposited $"+amount+"." + " New balance: $"+currentBalance);
//     break;
//   default:
//     console.log("Invalid Operation");
//     break;
// }

//////////////////////////////////////////////////////////////////////

// Q18

// for (i = 1; i <= 100; i++) {
//   if (i % 3 == 0 && i % 5 == 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 == 0) {
//     console.log("Fizz");
//   } else if (i % 5 == 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }

/////////////////////////////////////////////////////////////////////

// Q19

// var rows = Number(prompt("Enter the rows"));

// for (var i = 1; i <= rows; i++) {
//   var stars = "";
//   for (var j = 1; j <= i; j++) {
//     stars += "*";
//   }
//   console.log(stars);
// }

////////////////////////////////////////////////////////////////////

// Q20

// var num = prompt("Enter Your num ");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }
// console.log("Sum of digits: " + sum);

//////////////////////////////////////////////////////////////////////
