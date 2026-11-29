function hello(){
    console.log("hello");
}
hello();


function print(){
    for(let i=1;i<=5;i++ ){
        console.log(i);
    }
}
print();


// function isAdult(){
//     let age = 18;
//     if(age>=18){
//         console.log("Adult");
//     }else{
//         console.log("NotAdult");
//     }
// }
// isAdult();


function rollDice(){
    let ran = Math.floor(Math.random()*6)+1;
    console.log(ran);
}
rollDice();
rollDice();
rollDice();
rollDice();


// Functions with Arguments
function printInfo(name , age){
    console.log(`${name}'s age is ${age}.`)
}
printInfo("Ruchi",19);


// function sum(a,b){
//     console.log(a+b);
// }
// sum(1,2);


function average(a,b,c){
    let ave = (a+b+c)/3;
    console.log(ave);
}
average(10,10,10);


function table(a){
   for(let i=a;i<=a*10;i+=a){
       console.log(i);
   }
}
table(2);


// Return Keyword
function sum(a,b){
    return a+b;
    console.log(a+b);
}
console.log(sum(sum(4,4),4));
// console.log(sum(4,4));


function isAdult(){
    let age = 18;
    if(age>=18){
        return "Adult";
    }else{
        return "NotAdult";
    }
}
console.log(isAdult());


function getsum(n){
    let sum =0;
    for(let i=1;i<=n;i++){
        sum = sum+i;
    }
    return sum;
}
console.log(getsum(10));


let str = ["hi","hello","bye","!"];
function concat(str){
    let result = "";
    for(let i=0;i<str.length;i++){
        result+=str[i];
    }
    return result;
}
console.log(concat(str));


// Scope of variables
let summ = 54;   //global scope
function calsum(a,b){
    let summ = a+b; // function scope
    console.log(summ);
}
calsum(1,2);
console.log(summ);


// Block Scope
{
    let a = 56;
    console.log(a);
}
//    console.log(a); //error


for(let i=1;i<=5;i++){
    console.log(i);
}
    // console.log(i); //error


// Lexical Scope
function outerFunc(){
    let x=5;
    let y=6;
    function innerFunc(){
         let b=10;
        console.log(x);
        console.log(y);
        console.log(b);
    }
    // console.log(b); //error becz b is  declared inside a fun & calling outside the function
    innerFunc();
}
console.log(outerFunc());
// console.log(innerFunc());////error becz innerfun is  declared inside a fun & calling outside the function



// Example
let greet = "hello";//global scope

function changeGreet(){
    let greet = "namaste";//function scope
    console.log(greet);

    function innerGreet(){
        console.log(greet);//Lexical scope
    }
    innerGreet();
}
console.log(greet);
changeGreet();


// FUnction Expressions
let hii = function(a,b){
    return a +b;
}
console.log(hii(3,4));




let helloo = function(){
    console.log("hey");
}
helloo = function(){
    console.log("hii");
}
console.log(helloo());


// Higher order function
function multipleGreet(func,count){//Higher order function
    for(let i=1;i<=count;i++){
        func();
    }
}
let greeting = function(){
    console.log("Greet");
}
multipleGreet(greeting,100);//1 way
multipleGreet(function() {console.log("Greetings")},100);// 2 way to write




// Higher order function return
function oddOrEvenFactory(request){
    if(request=="odd"){
        let odd = function(n){
            console.log(!(n%2==0));
        }
        return odd;
    }else if(request=="even"){
        return function(n){
            console.log((n%2==0));
        }
    }else{
        console.log("wrong request");
    }
}
let request = "even";
let ress = oddOrEvenFactory(request);
console.log(ress(6));



// Methods 
const  calculator={
    add: function(a,b){
        return a+b;
    },
    sub: function(a,b){
        return a-b;
    },
    mul: function(a,b){
        return a*b;
    }
};
console.log(calculator.add);
console.log(calculator.add(2,2));


// Method shorthand
const  calculators={
    add(a,b){
        return a+b;
    },
    sub(a,b){
        return a-b;
    },
    mul(a,b){
        return a*b;
    }
};
console.log(calculators.add);
console.log(calculators.add(2,2));

