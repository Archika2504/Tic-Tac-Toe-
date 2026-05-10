/*console.log("Hello, World! This is the first JavaScript file.");
console.log("This file is named 'First.js' and it serves as an example of a simple JavaScript program.");
console.log("You can run this file using Node.js or in a web browser console.");
console.log("Feel free to modify this code and experiment with JavaScript!");

const Product={
    name:"pencil",
    price:10,
    quamtity:100,
    rating:4.5,
    offer:5
};

console.log(Product);

let num=prompt("Enter a number:");
if(num%5===0){
    console.log(num+" is a multiple of 5.");
}
else{
    console.log(num+" is not a multiple of 5.");
}
*/
let student=[63,97,45,75,34,94];
let sum=0;
for(let i=0;i<student.length;i++){
    sum=student[i]+sum;
}
console.log("Average of student scores:", sum/student.length);