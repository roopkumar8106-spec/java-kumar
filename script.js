// JavaScript Tasks

//Create a variable using var and store your name.
var name = "Kumar"

//Print your name using console.log().
var name = "Kumar";
console.log(name)

//Create a variable using let and store your age.
let age = "23"

//Change the value of age and print it.
 age = "23";
console.log(age)

//Create a constant variable for country name.
const country = "India"

//Print the country name.
console.log(country);

//Try redeclaring var variable and observe output.
var city = "Delhi";
var city = "Mumbai";

console.log(city);

//Try redeclaring let variable and observe error.
city = "Delhi";
city = "Mumbai";

console.log(city);

//Try reassigning const variable and observe error.
 city = "Delhi";
console.log(city);

// 10. Write difference between var and let.
//var is older and can create unexpected behavior due to function scope and redeclaration.

var x = 10;

if (true) {
    var x = 20;
    console.log(x); // 20
}

console.log(x); // 20

//Use let for modern JavaScript programming because it provides better scope control.

let y = 10;

if (true) {
    let y = 20;
    console.log(y); // 20
}

console.log(y); // 10

// 11. Write difference between let and const.
//Use let when the value may change.


age = 25;

console.log(age);
//Use const when the value should remain constant.
const pi = 3.14;

// pi = 3.1415; // Error

console.log(pi);

// 12. Predict output

var a = 10
a = 20
var a = 30

console.log(a)

30


// 13. Predict output

let b = 50
b = 60

console.log(b)
60

//14. Predict output

const c = 100

console.log(c)

100

// 15. Use console.log() to print "Hello World".
console.log("Hello World");

// 16. Use alert() to show "Welcome User".
alert("Welcome User");

// 17. Use confirm() to ask user:// "Do you like JavaScript?"
confirm("Do you like JavaScript?");

// 18. Use prompt() to ask user name.
prompt("Enter your name:");

// 19. Print prompt value in console.
 name = prompt("Enter your name:");

console.log(name);

// 20. Use document.writeln() to print "Batch 33".
document.writeln("Batch 33");

// 21. Create variable studentName and store your name.
let studentName = "Roop Kumar";

// 22. Create variable studentAge and store your age.
let studentAge = 23;

// 23. Print both variables together.
 studentName = "Roop Kumar";
 studentAge = 23;

console.log(studentName, studentAge);

// 24. Create a variable for mobile number.
let mobileNumber = "8106704469";

// 25. Print mobile number using console.log().
 mobileNumber = "8106704469";

console.log(mobileNumber);

// 26. Create variable using var for favorite color.
var favoriteColor = "Black";

// 27. Reassign another color value.
 favoriteColor = "Black";

favoriteColor = "black";

console.log(favoriteColor);

// 28. Create variable using let for marks.
let marks = 85;

// 29. Change marks value and print it.
 marks = 85;

marks = 90;

console.log(marks);

// 30. Create const variable for PI value.
const PI = 3.14;

// 31. Print PI value.
console.log(PI);

// 32. Predict output

var x = 5
var x = 15

console.log(x)

15

// 33. Predict output
y = 35
console.log(y)

35


// 35. Create alert box with your college name.
alert("ABC College");

// 36. Ask user age using prompt().
prompt("Enter your age:");

// 37. Print user age in console.
 age = prompt("Enter your age:");

console.log(age);

//38. Ask user confirmation:
// "Did you complete HTML?"

confirm("Did you complete HTML?");

// 39. Print confirm result in console.
 result = confirm("Did you complete HTML?");

console.log(result);

// 40. Print "JavaScript Class" using document.writeln().
document.writeln("JavaScript Class");

// 41. Create 3 variables:
// city, state, country.
 city = "Viskhapatnam";
 state = "Andhra Pradesh";
  

 

 // 42. Print all variables together.
 city = "Viskhapatnam";
 state = "Andhra Pradesh";


console.log(city, state, country);

// 43. Create one example for var.
var message = "Hello JavaScript";

console.log(message);

// 44. Create one example for let.
let score = 90;

console.log(score);

// 45. Create one example for const.
const companyName = "OpenAI";

console.log(companyName);

//46. Predict output

var num = 100
num = 200

console.log(num)

200

// 47. Predict output

let price = 500
price = 700

console.log(price)

700

// 48. Predict output

const password = 12345

console.log(password)

12345

// 49. Write rules of var.
//Rules of var in JavaScript
//var variables can be redeclared.
//var variables can be reassigned.
//var has function scope.
//var is hoisted and initialized with undefined.
//var can be declared without assigning a value.

var name = "Roop";

var name = "Kumar"; // Redeclaration allowed

name = "JavaScript"; // Reassignment allowed

console.log(name);

// 50. Write rules of let and const.
//Rules of let
//let variables cannot be redeclared in the same scope.
//let variables can be reassigned.
//let has block scope.
//let is hoisted but not initialized.
//let can be declared without a value.

 age = 20;

age = 25;

console.log(age);




