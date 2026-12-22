/* Question 1
function showDate() {
    var date = new Date();
    document.write(date + "<br><br>");
}
showDate();

// Question 2
function greet(firstName, lastName) {
    alert("Hello " + firstName + " " + lastName);
}
var fName = prompt("Enter your first name");
var lName = prompt("Enter your last name");
greet(fName, lName);

// Question 3
function add(num1, num2) {
    return num1 + num2;
}
var a = +prompt("Enter first number");
var b = +prompt("Enter second number");
var sum = add(a, b);
document.write("Sum is: " + sum + "<br><br>");

// Question 4
function calculator(num1, num2, operator) {
    var result;
    if (operator == "+") {
        result = num1 + num2;
    } else if (operator == "-") {
        result = num1 - num2;
    } else if (operator == "*") {
        result = num1 * num2;
    } else if (operator == "/") {
        result = num1 / num2;
    } else {
        result = "Invalid operator";
    }
    return result;
}
var n1 = +prompt("Enter first number for calculator");
var n2 = +prompt("Enter second number for calculator");
var op = prompt("Enter operator + - * /");
document.write("Result: " + calculator(n1, n2, op) + "<br><br>");

// Question 5
function square(num) {
    return num * num;
}
document.write("Square of 5 is: " + square(5) + "<br><br>");

// Question 6
function factorial(num) {
    var fact = 1;
    for (var i = 1; i <= num; i++) {
        fact = fact * i;
    }
    return fact;
}
document.write("Factorial of 5 is: " + factorial(5) + "<br><br>");

// Question 7
function counting(start, end) {
    for (var i = start; i <= end; i++) {
        document.write(i + "<br>");
    }
    document.write("<br>");
}
var startNum = +prompt("Enter start number");
var endNum = +prompt("Enter end number");
counting(startNum, endNum);

// Question 8
function calculateHypotenuse(base, perpendicular) {
    function calculateSquare(num) {
        return num * num;
    }
    var result = calculateSquare(base) + calculateSquare(perpendicular);
    return Math.sqrt(result);
}
var base = +prompt("Enter base");
var perp = +prompt("Enter perpendicular");
document.write("Hypotenuse is: " + calculateHypotenuse(base, perp) + "<br><br>");

// Question 9
function area(width, height) {
    return width * height;
}
document.write("Area as value: " + area(5, 10) + "<br>");
var w = 7;
var h = 4;
document.write("Area as variables: " + area(w, h) + "<br><br>");

// Question 10
function palindrome(str) {
    var reverse = "";
    for (var i = str.length - 1; i >= 0; i--) {
        reverse = reverse + str[i];
    }
    if (str == reverse) {
        document.write(str + " is palindrome<br><br>");
    } else {
        document.write(str + " is not palindrome<br><br>");
    }
}
palindrome("madam");

// Question 11
function titleCase(str) {
    var words = str.split(" ");
    var result = "";
    for (var i = 0; i < words.length; i++) {
        var first = words[i].slice(0,1).toUpperCase();
        var rest = words[i].slice(1);
        result = result + first + rest + " ";
    }
    return result;
}
document.write(titleCase("the quick brown fox") + "<br><br>");

// Question 12
function longestWord(str) {
    var words = str.split(" ");
    var longest = "";
    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}
document.write("Longest word: " + longestWord("Web Development Tutorial") + "<br><br>");

// Question 13
function countLetter(str, letter) {
    var count = 0;
    for (var i = 0; i < str.length; i++) {
        if (str[i] == letter) {
            count++;
        }
    }
    return count;
}
document.write("Count of 'o': " + countLetter("JSResourceS.com", "o") + "<br><br>");

// Question 14
function calcCircumference(radius) {
    var circumference = 2 * 3.142 * radius;
    document.write("The circumference is " + circumference + "<br>");
}
function calcArea(radius) {
    var area = 3.142 * radius * radius;
    document.write("The area is " + area + "<br>");
}
calcCircumference(5);
calcArea(5);
*/