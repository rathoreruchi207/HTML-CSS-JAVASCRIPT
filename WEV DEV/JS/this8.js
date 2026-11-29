const student = {
    name : "Ruchi",
    age: 19,
    eng :95,
    math:98,
    phy:97,
    getAvg(){
        console.log(this);
        let avg = (this.eng + this.math + this.phy) / 3;
        console.log(`${this.name} got avg marks = ${avg}`);
    }
}
console.log(student.getAvg());


// function getAvg(){
//     console.log(this);
// }
// console.log(getAvg());
// console.log(alert("hello"));
// console.log(window.alert("hii"));
// console.log(getAvg());



// Try and catch
console.log("Hello Ruchu");
// let a =6;
try{
    console.log(a);
}catch(err){
    console.log("caught an error.........");
    console.log(err);
}
console.log("Hello Ruchu");


// Arrow Functions
const fun=(a,b)=>{
console.log(a+b);
}

const cube=(n)=>{
    return n*n*n;
}



// Implicit return in Arrow Functions
const add=(a,b)=>(a+b);

const mul=(a,b)=>(a*b);


// Set Timeout
// console.log("Hii there!");
// setTimeout( () => {
//     console.log("Apna college");
// },4000);
// console.log("Welcome to");



// Set interval
// let id = setInterval( () => {
//     console.log("Ruchi ");
// },2000);
// console.log(id);

// let id1 = setInterval( () => {
//     console.log("Rathore");
// },3000);
// console.log(id1);


// This with arrow functions
const students = {
    name :"Ram",
    marks :95,
    prop : this,//global scope
    getName : function() {
        console.log(this);
        return this.name;
    },
    getMarks : () => {
        console.log(this);//parent scope
        return this.marks;
    },
    getInfo1 : function(){
        setTimeout( () => {
            console.log(this);
        },2000);
    },
    getInfo2 : function(){
        setTimeout( function () {
            console.log(this);
        },2000);
    }
};
console.log(students.getName());
console.log(students.getMarks());
console.log(students.getInfo1());
console.log(students.getInfo2());



// print mahadev 5 times in 2s interval
let id1 = setInterval( () => {
    console.log("Mahadev");
},2000);

setInterval( () => {
    clearInterval(id1);
    console.log("CLearinterval ran");
},10000);
