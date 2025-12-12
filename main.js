// console.log('Function');
// var w;

// 1. Function Declaration
// function myFirstFunction() {
//   // function body
//   console.log('Sawasdee');
//   console.log('From Thailand');
//   console.log('Bye Bye');
// }

// for (var i = 0; i < 10; i++) {
//   let g = 20;
// }

// execute, run, invoke a function
// myFirstFunction();
// myFirstFunction();
// myFirstFunction();
// myFirstFunction();
// myFirstFunction();
// myFirstFunction();
// myFirstFunction();
// myFirstFunction();
// myFirstFunction();
// myFirstFunction();
// myFirstFunction();

// 5*200;
// myFirstFunction;

// built-in function
// alert('Hello');

// function input(parameters), function argument
// function sayHi(person) {
//   console.log(`Hi ${person}`);
// }

// sayHi('Jane');

// function sum(input1, input2) {
//   // console.log(input1 + input2);
//   const result = input1 + input2;
//   console.log(result);
// }

// const r = sum(1, 5);
// console.log(r);

// sum(8);
// sum()

// sum(5, 9);
// function test(a, b, c, d, e, f) {}
// test(1, 5, 7, 8, 2, 4);

// default parameter
// function sayHi(name = 'guest') {
//   console.log(`Hi ${name}`);
// }

// sayHi('Jane'); // name===>undefined, `Hi undefined`
// // if no passing parameter ===> Hi guest

// function sum(input1, input2) {
//   // console.log(input1 + input2);
//   const result = input1 + input2;
//   return result;
// }

// const r = sum(1, 5); // 6

// const firstName = 'John';
// function printLog() {}
// function calculateArea() {}
// // alert()
// // prompt()
// // confirm()
// const x = prompt('enter your name', 'guest'); // guest
// console.log(x); // guest

// 2.Function Expression

// sum(6, 4);

// const sum = function (input1, input2) {
//   // function body
//   console.log('summmmm');
//   return input1 + input2;
// };

// console.log(a);
// let a = 50;

// const r = sum(6, 4);
// console.log(r);

// const r = sum(6, 4);
// console.log(r);

// Hoisting
// function sum(input1, input2) {
//   return input1 + input2;
// }

// 3.Arrow function
// const sum = (input1, input2) => {
//   // function body
//   const result = input1 + input2;
//   return result;
// };
// const sum1 = (input1, input2) => input1 + input2;
// // const r = sum1(8, 9);
// // console.log(r);
// const sum2 = (input1, input2) => {
//   input1 + input2;
// };
// const r = sum2(8, 9);
// console.log(r);

// const sayHi = name => {
//   console.log(`Hi ${name}`);
// };
// sayHi('Jack');

// 1995==>Browser only
// 2012==>Server(Node.js)
// function test(cb) {
//   // undefined()
//   // 'Hello'()
//   cb();
// }

// function log() {
//   console.log('Something');
// }

// const functRet = function () {
//   console.log('Funct Return');
// };

// function ret() {
//   return functRet;
// }

// function ret() {
//   return function () {
//     console.log('Funct Return');
//   };
// }

// const ret = () => () => console.log('Funct Return');

// test(ret());

// console.log('test'); // 3ms
// fs.readFile('a.txt', function (data) {}); // 2s ==> Hello
// console.log('after test'); // 4ms
// // 2s 7ms

// const a = 100;
// // console.log(a);
// // block scope (const, let)
// {
//   const b = 200;
//   console.log(b); // 200
//   console.log(a); // 100
// }

// if (a <0) {
//   const c = 90
// }
// console.log(c)

// global scope (var)
// function scope (var)

// var d = 20;
// console.log(d);
// {
//   var e = 55;
// }
// console.log(e);

// if (d > 0) {
//   let f = 111;
// }
// console.log(f);

// function print() {
//   var z = 0;
// }
// console.log(z);

// const, let (block scope)
// const c= 90; // global varaible, outer varaible
// {
//   const a = 77; // local varaible, outer varaible
//   {
//     const a = 0; // local varibale
//     console.log(a);
//   }
// }

// if (true) {
//   console.log(g);
// }

// console.log(w);
// // Hoisting
// var w = 100;
// console.log(w);

// console.log('sometEarth2527
