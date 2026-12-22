/* Question 1
var date = new Date();
document.write(date + "<br><br>");

// Question 2
var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var currentMonth = date.getMonth();
alert("Current month: " + months[currentMonth]);

// Question 3
var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var currentDay = date.getDay();
alert("Today is " + days[currentDay]);

// Question 4
if (currentDay == 0 || currentDay == 6) {
    document.write("It's Fun day<br><br>");
}

// Question 5
var todayDate = date.getDate();
if (todayDate < 16) {
    document.write("First fifteen days of the month<br><br>");
} else {
    document.write("Last days of the month<br><br>");
}

// Question 6
var date2 = new Date();
var milli = date2.getTime();
var minutes = milli / (1000 * 60);
document.write("Current Date: " + date2 + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: " + milli + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + minutes + "<br><br>");

// Question 7
var hours = date.getHours();
if (hours < 12) {
    alert("It's AM");
} else {
    alert("It's PM");
}

// Question 8
var laterDate = new Date("December 31, 2020");
document.write("Later date: " + laterDate + "<br><br>");

// Question 9
var ramadanDate = new Date("June 18, 2015");
var today = new Date();
var diff = today.getTime() - ramadanDate.getTime();
var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
alert(daysPassed + " days have passed since 1st Ramadan, 2015");

// Question 10
var refDate = new Date("December 5, 2015 22:50:16");
var start2015 = new Date("January 1, 2015");
var diff2 = refDate.getTime() - start2015.getTime();
var seconds = Math.floor(diff2 / 1000);
document.write("On reference date " + refDate + ",<br>");
document.write(seconds + " seconds had passed since beginning of 2015<br><br>");

// Question 11
var date3 = new Date();
document.write("current date: " + date3 + "<br>");
date3.setHours(date3.getHours() - 1);
document.write("1 hour ago, it was " + date3 + "<br><br>");

// Question 12
var date4 = new Date();
alert("current date: " + date4);
date4.setFullYear(date4.getFullYear() - 100);
alert("100 years back, it was " + date4);

// Question 13
var age = +prompt("Enter your age");
var currentYear = new Date().getFullYear();
var birthYear = currentYear - age;
document.write("Your age is " + age + "<br>");
document.write("Your birth year is " + birthYear + "<br><br>");

// Question 14
var customerName = "ABC Customer";
var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var currentMonthName = monthNames[new Date().getMonth()];
var units = 410;
var chargesPerUnit = 16;
var netAmount = units * chargesPerUnit;
var lateSurcharge = 350;
var grossAmount = netAmount + lateSurcharge;

document.write("<h1>K-Electric Bill</h1>");
document.write("Customer Name: <b>" + customerName + "</b><br>");
document.write("Month: <b>" + currentMonthName + "</b><br>");
document.write("Number of units: <b>" + units + "</b><br>");
document.write("Charges per unit: <b>" + chargesPerUnit + "</b><br><br>");
document.write("Net Amount Payable (within Due Date): <b>" + netAmount.toFixed(2) + "</b><br>");
document.write("Late payment surcharge: <b>" + lateSurcharge.toFixed(2) + "</b><br>");
document.write("Gross Amount Payable (after Due Date): <b>" + grossAmount.toFixed(2) + "</b>");
*/