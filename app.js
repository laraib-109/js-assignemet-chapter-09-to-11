// CHAPTER # 09 
// QUESTION # 01

let city = prompt("enter your city name ?");


if (city === "karachi") {
  document.write("Welcome to the city of light <br>")  
}

else{
document.write("write your city name here <br><br>")
};

// CHAPTER # 09 
// QUESTION # 02

let gender = prompt("Enter your gender?");

if(gender === "male"){
document.write(` Good Morning Sir ! <br> `)
}

else if(gender === "female"){
document.write(` Good Morning Ma'am ! <br> `)
}

else{
    alert("Good Morning ! <br><br>")
};


// CHAPTER # 09 
// QUESTION # 03

let signals = prompt( "Wrire colour of road traffic signals ");

if(signals === "red"){
document.write(`Must Stop <br>`)
}

else if(signals === "yellow"){
document.write("Ready to move <br>")
}

else if(signals === "green"){
document.write("Move now <br><br>")
}

else{
 document.write("write signals colour only <br><br>")   
};

// CHAPTER # 09 
// QUESTION # 04

let fuel = prompt("write remaning fuel in car in liters")

if(fuel <= "0.25l"){
document.write("Please refill the fuel in your car <br>")
}

else{
document.write("fuel is full no need to refill" + "<br><br>")  
};

// CHAPTER # 09 
// QUESTION # 05


var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}

 var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}

 var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}

if (c === 13){
alert("condition 2 is true");
}

if (++c < 14){
alert("condition 3 is true");
}

if(c === 14){
alert("condition 4 is true");
}

 var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
 if (true){
alert("True");
}

if (false){
alert("False");
}

 if("car" < "cat"){
alert("car is smaller than cat");
}

// CHAPTER # 10
// QUESTION # 06

let marks = prompt("enter obtained marks in 3 subjects?");
let total = prompt("enter total marks?");
let percentage = (marks / total) * 100 ;
let grade , remarks ;

if(percentage >= 80){

    grade = "A-one";
    remarks = "Excellent";
}

else if(percentage >= 70 ){

  grade = "A";
  remarks = "Good";
}


else if(percentage >= 60){

     grade = "B";
     remarks = "You need to improve";
}

else {
  grade = "Fail";
  remarks = "Sorry";
}

document.write("<h1> Marks Sheet : </h1>" + "<br>");
document.write(`Total Marks : ${ total } <br>`);
document.write(`Obtained Marks : ${ marks }<br>`);
document.write(`Percentage : ${ percentage }<br>`);
document.write(" Grade " + " : " + grade + "<br>");
document.write(" Remarks " + " : "  +  remarks + "<br><br>");

// CHAPTER # 10
// QUESTION # 07

let secretNum = 7;
let ask = +prompt("Guess a secret number ranging from 1 to 10");

if(ask === secretNum){
  document.write("Bingo! Correct answer. <br>")
}

else if(ask === secretNum  +1 ){
document.write("Close enough to the correct answer <br>")
}

else{
document.write(" Try Again <br><br>")
};

// CHAPTER # 10
// QUESTION # 08

let number = +prompt("Enter a number");

if(number % 3 === 0){
document.write(`Number is divisible by 3 <br>`)
}

else{
  document.write(`Number is not divisible by 3 <br><br>`)
};

// CHAPTER # 10
// QUESTION # 09

let num = +prompt("Enter a number");

if(num % 2 === 0){
  document.write("It is an even number <br>")
}

else{
  document.write("It is an odd number <br><br>")
};

// CHAPTER # 11
// QUESTION # 10

let temp = +prompt("what's temperature in your city?")

if(temp >= 40){
  document.write("It is too hot outside.<br>")
}

else if(temp >= 30){
  document.write("The Weather today is Normal.<br>")
}

else if(temp >= 20){
 document.write ("Today’s Weather is cool.<br>")
}

else if(temp >= 10){
  document.write("OMG! Today’s weather is so Cool.<br>")
}

else{
  document.write("Stay at home it's too freezing 🥶 <br><br>")
};


// CHAPTER # 11
// QUESTION # 11

let num1 = +prompt("enter first number");
let num2 = +prompt("enter second number");
let operate = prompt("enter operation to perform (+, -, /, *, %)");
let result;

if(operate === "+"){
 result = num1 + num2 
}

else if(operate === "-"){
 result = num1 - num2
}

else if(operate === "/"){
  result = num1 / num2
}

else if(operate === "*"){
  result = num1 * num2
}

else if(operate === "%"){
  result = num1 % num2
}

else{
alert("This is not a number")  
};


if(result !== undefined){
  document.write("<h2> RESULT = " +  result + "</h2>"+ result );
}