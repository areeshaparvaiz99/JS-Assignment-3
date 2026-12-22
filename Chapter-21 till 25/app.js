/* Question 1
var firstName = prompt("Enter your first name");
var lastName = prompt("Enter your last name");
var fullName = firstName + " " + lastName;
alert("Hello " + fullName);

// Question 2
var phone = prompt("Enter your favorite mobile phone model");
document.write("My favorite phone is: " + phone + "<br>");
document.write("Length of string: " + phone.length + "<br><br>");

// Question 3
var str = "Pakistani";
document.write("String: " + str + "<br>");
document.write("Index of 'n': " + str.indexOf("n") + "<br><br>");

// Question 4
var str2 = "Hello World";
document.write("String: " + str2 + "<br>");
document.write("Last index of 'l': " + str2.lastIndexOf("l") + "<br><br>");

// Question 5
var str3 = "Pakistani";
document.write("String: " + str3 + "<br>");
document.write("Character at index 3: " + str3.charAt(3) + "<br><br>");

// Question 6
var first = prompt("Enter first name");
var last = prompt("Enter last name");
var full = first.concat(" " + last);
alert("Hello " + full);

// Question 7
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br><br>");

// Question 8
var message = "Areesha and Zehra are best friends. They play ludo and too much gupsup together.";
var newMessage = message.replace(/and/g, "&");
document.write(newMessage + "<br><br>");

// Question 9
var value = "472";
document.write("Value: " + value + "<br>");
document.write("Type: " + typeof value + "<br>");
var value2 = Number(value);
document.write("Value: " + value2 + "<br>");
document.write("Type: " + typeof value2 + "<br><br>");

// Question 10
var input = prompt("Enter any word");
document.write("User input: " + input + "<br>");
document.write("Upper case: " + input.toUpperCase() + "<br><br>");

// Question 11
var input2 = prompt("Enter any word");
var firstChar = input2.slice(0,1).toUpperCase();
var rest = input2.slice(1).toLowerCase();
document.write("User input: " + input2 + "<br>");
document.write("Title case: " + firstChar + rest + "<br><br>");

// Question 12
var num = 35.36;
var result = num.toString().replace(".", "");
document.write("Number: " + num + "<br>");
document.write("Result: " + result + "<br><br>");

// Question 13
var username = prompt("Enter username");
for (var i = 0; i < username.length; i++) {
    var code = username.charCodeAt(i);
    if (code == 33 || code == 44 || code == 46 || code == 64) {
        alert("Please enter a valid username");
        break;
    }
}

// Question 14
var A = ["cake", "chicken bread", "cookie", "chips", "patties"];
var order = prompt("Welcome to Areesha's Bakery. What do you want to order sir/ma'am?");
order = order.toLowerCase();
var flag = false;
for (var i = 0; i < A.length; i++) {
    if (A[i] == order) {
        document.write(order + " is <b>available</b> at index " + i + " in our bakery<br><br>");
        flag = true;
        break;
    }
}
if (flag == false) {
    document.write("We are sorry. " + order + " is <b>not available</b> in our bakery<br><br>");
}

// Question 15
var password = prompt("Enter password");
var hasAlphabet = false;
var hasNumber = false;
for (var i = 0; i < password.length; i++) {
    var code = password.charCodeAt(i);
    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
        hasAlphabet = true;
    }
    if (code >= 48 && code <= 57) {
        hasNumber = true;
    }
}
if (password.length < 6) {
    document.write("Entered password: " + password + "<br>");
    document.write("Password must be at least 6 characters long<br>");
    document.write("Please enter a valid password<br><br>");
} else if (password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57) {
    document.write("Entered password: " + password + "<br>");
    document.write("Password can not begin with a number<br>");
    document.write("Please enter a valid password<br><br>");
} else if (hasAlphabet == false || hasNumber == false) {
    document.write("Entered password: " + password + "<br>");
    document.write("Please enter a valid password<br><br>");
}

// Question 16
var university = "University of Karachi";
var arr = university.split("");
for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}
document.write("<br>");

// Question 17
var input3 = prompt("Enter any word");
document.write("User input: " + input3 + "<br>");
document.write("Last character of input: " + input3.charAt(input3.length - 1) + "<br><br>");

// Question 18
var text = "The quick brown fox jumps over the lazy dog";
var lowerText = text.toLowerCase();
var words = lowerText.split(" ");
var count = 0;
for (var i = 0; i < words.length; i++) {
    if (words[i] == "the") {
        count++;
    }
}
document.write("Text: " + text + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'");
*/