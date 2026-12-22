/* Question 1
var num = +prompt("Enter a positive integer");
document.write("number: " + num + "<br>");
document.write("round off value: " + Math.round(num) + "<br>");
document.write("floor value: " + Math.floor(num) + "<br>");
document.write("ceil value: " + Math.ceil(num) + "<br><br>");

// Question 2
var num2 = +prompt("Enter a negative floating point number");
document.write("number: " + num2 + "<br>");
document.write("round off value: " + Math.round(num2) + "<br>");
document.write("floor value: " + Math.floor(num2) + "<br>");
document.write("ceil value: " + Math.ceil(num2) + "<br><br>");

// Question 3
var num3 = -4;
document.write("The absolute value of " + num3 + " is " + Math.abs(num3) + "<br><br>");

// question 4
var dice = Math.random() * 6;
var diceValue = Math.floor(dice) + 1;
document.write("random dice value: " + diceValue + "<br><br>");

// Question 5
var coin = Math.random() * 2;
var coinValue = Math.floor(coin) + 1;
document.write(coinValue + "<br>");
if (coinValue == 2) {
    document.write("random coin value: Heads<br><br>");
} else {
    document.write("random coin value: Tails<br><br>");
}

// Question 6
var random = Math.random() * 100;
var randomValue = Math.floor(random) + 1;
document.write("random number between 1 and 100: " + randomValue + "<br><br>");

// Question 7
var weight = prompt("Enter your weight in kilograms");
var userWeight = parseFloat(weight);
document.write("The weight of user is " + userWeight + " kilograms<br><br>");

// Question 8
var secret = Math.random() * 10;
var secretNumber = Math.floor(secret) + 1;
var guess = +prompt("Enter a number between 1 and 10");
if (guess == secretNumber) {
    alert("Congratulations! You guessed it right");
} else {
    alert("Try again!");
}
*/