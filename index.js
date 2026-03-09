//1.ways to print in javascript

//console.log("Hello world");
//alert("me");
//document.write("this is document write");

//2.Javascript console API

//console.log("Hello world", 4 + 6, "Another log");
//console.warn("this is warning");
//console.error("This is a error");

//3.JavaScript  variables

// what are variables? -- Containers to store data values

var number1 = 34;
var number2 = 56;
//console.log(number1 + number2);


//4.Data types in javascript
//Number
var num1 = 455;
var num2 = 56.76;

//String
var str1 = "this is a string";
var str2 = 'this is also a string';

//objects

var marks = {
    ravi: 34,
    shubman: 78,
    harry: 99.977
}

//console.log(marks);

//Booleans

var a = true;
var b = false;
//console.log(a, b);

var und = undefined; // we have created a variable  and nothing is inside it
//console.log(und);

var n = null;
//console.log(n);  //nothing can be kept here


var arr = [1, 2, "bhavana", 4, 5]
//console.log(arr);

//operators in javascript
//Arithmetic operators
var a = 100;
var b = 10;
// console.log("the value of a+b is ", a + b);
// console.log("the value of a-b is ", a - b);
// console.log("the value of a*b is ", a * b);
// console.log("the value of a/b is ", a / b);

//Assignment operators

var c = b;
//c += 2;
// c -= 2;
//c *= 2;
// c /= 2;
// console.log(c);


//Comparision operators

// var x = 34;
// var y = 56;
// console.log(x == y);
// console.log(x >= y);
// console.log(x <= y);
// console.log(x > y);
// console.log(x < y);
// console.log(x != y);

//logical operators
// Logical AND

// console.log(true && true)
// console.log(true && false)
// console.log(false && true)
// console.log(false && false)

// Logical OR

// console.log(true || true)
// console.log(true || false)
// console.log(false || true)
// console.log(false || false)

// Logical NOT

// console.log(!true)
// console.log(!false)

// Functions in Javascript
//these follows DRY- do not repeat yourself principle

function avg(a, b) {
    return (a + b) / 2;
}
c1 = avg(4, 6);
c2 = avg(14, 16);
// console.log(c1, c2);

// conditionals in javascript
/*
var age = 11;
//single if statement

// if(age > 18)
// {
//     console.log("You can drink rasna water");
// }

//if -else statement

// if(age > 18)
// {
//     console.log("You can drink rasna water");
// }
// else
// {
//     console.log("You can not drink rasna water");
// }

//if-else-ladder statement

if(age > 32)
{
    console.log("you are not a kid");
}
else if(age > 26)
{
    console.log("bacche nahi rahe");
}
else if(age > 22)
{
    console.log("yes bacche nahi rahe");
}
else if(age > 18)
{
    console.log("18 bacche nahi rahe");
}
else{
    console.log("bacche rahe");
}
*/

var arr = [1, 2, 3, 4, 5, 6, 7];
// console.log(arr);
//  for(i=0;i<arr.length;i++)
//  {
//     if(i==2)
//     {
//         // break;
//         continue;
//     }
//      console.log(arr[i]);
//  }

// arr.forEach(function(element)
// {
//     console.log(element);
// })


// let j = 0;
// const ac = 0;
// while(j < arr.length)
// {
//     console.log(arr[j]);
//     j++;
// }

// do
// {
//     console.log(arr[j]);
//     j++;
// }while(j < arr.length);


let myArr = ["Fan", "Camera", 34, null, true];
//Array Methods
//console.log(myArr.length);
//myArr.pop(); // removes last element of array
// myArr.push("Harry"); // add element at the end of array
// myArr.shift()//removes first element of array
// const newLen = myArr.unshift("harry")// add element at the start of array
// console.log(newLen);
// console.log(myArr);



// String Methods in JavaScript

let myLovelyString = "Bhavana is a good girl good";
// console.log(myLovelyString.length);
// console.log(myLovelyString.indexOf("good"));
// console.log(myLovelyString.lastIndexOf("good"));

//console.log(myLovelyString.slice(0,3));
// console.log(myLovelyString.replace("Bhavana","pandu"));

let myDate = new Date();
// console.log(myDate.getTime()); //gives time in seconds
// console.log(myDate.getFullYear());  //give the year number
// console.log(myDate.getDay()); //gives day number (counting starts from sunday and starts from 0)
// console.log(myDate.getMinutes()); 


//DOM Manipulation in JavaScript

let elem = document.getElementById('click');
// console.log(elem);

let elemClass = document.getElementsByClassName('container');
// console.log(elemClass);
// elemClass[0].style.background = 'yellow';
elemClass[0].classList.add('bg-primary');
elemClass[0].classList.add('text-success');

// console.log(elem.innerHTML);
// console.log(elem.innerText);


// console.log(elemClass[0].innerHTML);
// console.log(elemClass[0].innerText);

tn = document.getElementsByTagName('div');
// console.log(tn); 
createdElement = document.createElement('p');
createdElement.innerText = "This is a created para";
tn[0].appendChild(createdElement);
createdElement2 = document.createElement('b');
createdElement2.innerText = "This is a created bold";
tn[0].replaceChild(createdElement2, createdElement);
// removeChild(element); ---> removes an element

// selecting using query

// sel = document.querySelector('.container')
// console.log(sel);
// sel = document.querySelectorAll('.container')
// console.log(sel);


// function clicked()
// {
//     console.log('the button was clicked');
// }

// window.onload = function()
// {
//     console.log('the document was loaded')
// }
//Events in javascript

// firstContainer.addEventListener('click', function(){
//     document.querySelectorAll('.container')[1].innerHTML = '<b> we have clicked </b>'
//     console.log("Clicked on container")
// })

// firstContainer.addEventListener('mouseover', function(){
//     console.log("Mouse on container")
// })

// firstContainer.addEventListener('mouseout', function(){
//     console.log("Mouse out  container")
// })

// let prevHTML =   document.querySelectorAll('.container')[1].innerHTML;
// firstContainer.addEventListener('mouseup', function(){
//     document.querySelectorAll('.container')[1].innerHTML = prevHTML;
//     console.log("Mouse up when clicked on container")
// })

// firstContainer.addEventListener('mousedown', function(){
//     document.querySelectorAll('.container')[1].innerHTML = '<b> we have clicked </b>'
//     console.log("Mouse down when clicked on container")
// })

//Arrow functions

// function summ(a,b)
// {
//     return a+b;
// }


summ = (a,b) => 
{
    return a+b;
}

logKaro =() =>
{
    document.querySelectorAll('.container')[1].innerHTML = '<b> set interva fired </b>'
    console.log('I am your log');
}
//SetTimeout and SetInterval in JavaScript

// clr = setTimeout(logKaro, 5000);

// clr = setInterval(logKaro, 2000);

// use clearInterval/clearTimeout to cancel setInterval/setTimeout



//JavaScript localstorage

// localStorage.setItem('name','pandu');
// localStorage
// localStorage.getItem('name');
//localStorage.removeItem('name')


//JSON

// obj = {name: "pandu", length: 1, a: {this: 'tha"t'}}
// jso = JSON.stringify(obj);
// console.log(typeof jso);
// console.log(jso);
// parsed = JSON.parse(`{"name":"pandu","length":1,"a":{"this":"that"}}`)
// console.log(parsed);


//Template literals also known as Backticks

a=34;
console.log(`this is my ${a}`)


