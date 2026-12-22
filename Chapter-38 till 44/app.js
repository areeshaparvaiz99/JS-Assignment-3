/* Question 1
function power(a, b) {
    var result = 1;
    for (var i = 1; i <= b; i++) {
        result = result * a;
    }
    return result;
}
document.write("2 raised to 3 is: " + power(2, 3) + "<br><br>");

// Question 2
function leapYear(year) {
    if (year % 4 == 0) {
        document.write(year + " is a leap year<br><br>");
    } else {
        document.write(year + " is not a leap year<br><br>");
    }
}
var year = +prompt("Enter year");
leapYear(year);

// Question 3
function calculateS(a, b, c) {
    var S = (a + b + c) / 2;
    return S;
}
function areaOfTriangle(a, b, c) {
    var S = calculateS(a, b, c);
    var area = S * (S - a) * (S - b) * (S - c);
    return area;
}
document.write("Area of triangle: " + areaOfTriangle(5, 6, 7) + "<br><br>");

// Question 4
function average(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}
function percentage(m1, m2, m3) {
    var total = m1 + m2 + m3;
    return (total / 300) * 100;
}
function mainFunction() {
    var m1 = +prompt("Enter marks of subject 1");
    var m2 = +prompt("Enter marks of subject 2");
    var m3 = +prompt("Enter marks of subject 3");
    document.write("Average: " + average(m1, m2, m3) + "<br>");
    document.write("Percentage: " + percentage(m1, m2, m3) + "%<br><br>");
}
mainFunction();

// Question 5
function myIndexOf(str, char) {
    for (var i = 0; i < str.length; i++) {
        if (str[i] == char) {
            return i;
        }
    }
    return -1;
}
document.write("Index of 'n' is: " + myIndexOf("Pakistani", "n") + "<br><br>");

// Question 6
function deleteVowels(sentence) {
    var result = "";
    for (var i = 0; i < sentence.length; i++) {
        var char = sentence[i].toLowerCase();
        if (char != "a" && char != "e" && char != "i" && char != "o" && char != "u") {
            result = result + sentence[i];
        }
    }
    return result;
}
document.write(deleteVowels("Hello World") + "<br><br>");

// Question 7
function countVowels(sentence) {
    var count = 0;
    for (var i = 0; i < sentence.length - 1; i++) {
        var first = sentence[i].toLowerCase();
        var second = sentence[i + 1].toLowerCase();
        switch (first) {
            case "a":
            case "e":
            case "i":
            case "o":
            case "u":
                switch (second) {
                    case "a":
                    case "e":
                    case "i":
                    case "o":
                    case "u":
                        count++;
                        document.write(first + second + " ");
                        break;
                }
                break;
        }
    }
    document.write("<br>Total occurrences: " + count + "<br><br>");
}
countVowels("Pleases read this application and give me gratuity");

// Question 8
function inMeters(km) {
    document.write(km + " km in meters: " + (km * 1000) + "<br>");
}
function inFeet(km) {
    document.write(km + " km in feet: " + (km * 3280.84) + "<br>");
}
function inInches(km) {
    document.write(km + " km in inches: " + (km * 39370.1) + "<br>");
}
function inCentimeters(km) {
    document.write(km + " km in centimeters: " + (km * 100000) + "<br><br>");
}
var distance = +prompt("Enter distance between two cities in km");
inMeters(distance);
inFeet(distance);
inInches(distance);
inCentimeters(distance);

// Question 9
var hours = +prompt("Enter total hours worked");
if (hours > 40) {
    var overtime = hours - 40;
    var pay = overtime * 12;
    document.write("Overtime pay: Rs. " + pay + "<br><br>");
} else {
    document.write("No overtime<br><br>");
}

// Question 10
var amount = +prompt("Enter amount to withdraw!");
var hundred = Math.floor(amount / 100);
var remaining = amount % 100;
var fifty = Math.floor(remaining / 50);
remaining = remaining % 50;
var ten = Math.floor(remaining / 10);
document.write("you will have " + hundred + " hundred notes " + fifty + " fifty notes " + ten + " ten notes.");
*/