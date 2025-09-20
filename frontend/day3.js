// // alert("Hellooo");

// // let age = 19;
// // let name = "Ikram";
// // const email = "234g1a3397@srit.ac.in";


// // console.log(age);
// // console.log(name);
// // console.log(email);
// // let msg = "Hello";

// // const greet = (msg,name) =>{
// //     console.log(msg+",I am "+name);
// // }  

// // greet(msg,name);
// // function add(a,b){
// //     return a+b;
// // }

// // console.log(add(10,20));

// // let name = "Ikram";
// // let score = 76;
// // const func = (name,score) =>{
// //     console.log("Name: "+name );
// //     console.log("Score: "+score );
// //     console.log("Add: "+(score+10) );
// //     console.log("Sub: "+(score-10) );
// //     console.log("Mul: "+score*10 );
// //     console.log("Div: "+score/10 );
// // }
// // func(name,score);

// // area
// // var len = 53;
// // var bre = 34;
// // const area = (len,bre) =>{
// //     return len*bre;
// // }
// // let ar = area(len,bre);
// // console.log(ar)

// // Fact

// // let num = prompt("Enter any number: ");
// // const fact = (num)=>{
// //     let fact = 1;
// //     for(i=1;i<=num;i++){
// //         fact = fact*i;
// //     }
// //     return fact;
// // }
// // let ans = fact(num);
// // alert(ans);


// //Calculator
// const add = (a,b)=>{
//     return a+b;
// }
// const sub = (a,b)=>{
//     return a-b;
// }
// const mul = (a,b)=>{
//     return a*b;
// }
// const div = (a,b)=>{
//     return a/b;
// }
// const mod = (a,b)=>{
//     return a%b;
// }
// const calc = (a,b,op)=>{
//     if(op=='+'){
//         return add(a,b);
//     }else if(op=='-'){
//         return sub(a,b);
//     }else if(op=='*'){
//         return mul(a,b);
//     }
//     else if(op=='/'){
//         if(b===0){
//             return "Cannot divide by zero";
//         }
//         return div(a,b);
//     }
//     else if(op=='%'){
//         return mod(a,b);
//     }   
//     else{
//         return "Invalid Operator";
//     }   
// }
// let a = parseInt(prompt("Enter first number: "));
// let b = parseInt(prompt("Enter second number: "));
// let op = prompt("Enter operator: ");
// let ans = calc(a,b,op);
// alert(ans);


// function calculateCompoundInterest(P, r, t, n) {
  
//   r = r / 100; 
//   const A = P * Math.pow((1 + r / n), n * t); 
//   const CI = A - P; 
//     return CI;
// }

// const result = calculateCompoundInterest(10000, 10, 2, 4); 
// console.log("Compound Interest (CI): ₹" + result);


// // grades 
// let marks = parseInt(prompt("Enter your marks: "));
// const grades = (marks) =>{
//     if(marks>=90){
//         return "A";
//     }else if(marks>=80){
//         return "B";
//     }else if(marks>=70){
//         return "C";
//     }else if(marks>=60){
//         return "D";
//     }else if(marks>=50){
//         return "E";
//     }else{
//         return "F";
//     }
// }
// let grade = grades(marks);
// alert("Your grade is: "+grade);


// // //auto travel charge caliculator

// // let distance = parseInt(prompt("Enter distance in km: "));
// // const travelCharge = (distance) =>{
// //     if(distance<=10){ charge = 40; }
// //     else if(distance<=20){ charge = 10*12 + (distance-10)*7; }
// //     else if(distance<=30){ charge = 10*5 + 10*7 + (distance-20)*8; }
// //     else{ charge = 10*5 + 10*7 + 10*8 + (distance-30)*10; }
// //     return charge;
// // }

let charge = 30
j