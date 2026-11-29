const student = {
    name :"Ruchi",
    age :19,
    marks :94.4
};


const item = {
    price : 100.99,
    discount : 50,
    colors : ["red","blue"] 
};

let j = ["ruchi",24, 95.0]

// Thread/twitter post
const post = {
    username:"@ruchirathore",
    content : "This is my #firstpost",
    likes: 150,
    reposts : 5,
    tags : ["@betul","@bhopal"]
};

// Get Values through key
console.log(post["username"]);//1 method
console.log(post.username);// 2 method
console.log(post["tags"]);
console.log(post.tags);
console.log(post.tags[0]);

// let prop = "repost";
// undefined
// post[prop];
// undefined
// let prop = "reposts";
// undefined
// post[prop];
// 5


// JS can automatically convert objects key to strings;
// Even if we made the number as a key . the number will be converted to string
const obj = {
    1:"a",
    2:"b",
    true:"c",
    null:"d",
    undefined:"e"
};

// ADD and Update and Delete
const stu ={
    name:"Ruchi",
    age:19,
    marks:94.4,
    city:"Delhi"
};
console.log(stu);
stu.gender = "Female";
console.log(stu.gender);
console.log(stu);
stu.marks = "A";
console.log(stu.marks);
console.log(stu);
stu.marks = [99,98,97];
console.log(stu.marks);
console.log(stu);
delete stu.city;
console.log(delete stu.city);
console.log(stu);

// Object of Objects
const classInfo = {
    aman : {
        grade : "A",
        city : "Delhi"
    },
    shradha : {
        grade : "A+",
        city : "Pune"
    },
    karan : {
        grade : "O",
        city : "Mumbai"
    }
};
console.log(classInfo);
console.log(classInfo.aman);
console.log(classInfo.shradha);
console.log(classInfo.karan);
console.log(classInfo.shradha.city);
classInfo.shradha.city = "Betul";
console.log(classInfo.shradha);
console.log(classInfo);
console.log(classInfo.shradha.city);


// Arrays of Objects
const classInformation = [
    {
        name :"aman",
        grade : "A",
        city : "Delhi"
    },
    {
         name :"shradha",
        grade : "A+",
        city : "Pune"
    },
     {
         name :"karan",
        grade : "O",
        city : "Mumbai"
    }
];
console.log(classInformation);
console.log(classInformation[0]);
console.log(classInformation[2]);
console.log(classInformation[1]);
console.log(classInformation[0].name);
classInformation[1].city = "Betul";
console.log(classInformation[1]);
classInformation[1].gender = "Female";
console.log(classInformation[1]);

// Math object
console.log(Math.PI);
console.log(Math.E);
console.log(Math.abs(-12));
console.log(Math.pow(2,3));
console.log(Math.floor(5.99));
console.log(Math.floor(-5,5));
console.log(Math.ceil(5.9999));
console.log(Math.ceil(-5.5));
console.log(Math.random());


// Random Integer ; from 1 to 10
console.log("Random integer");
let num = Math.random();
console.log(num);
num = num * 10;
console.log(num);
num = Math.floor(num);
console.log(num);
num = num+1;
console.log(num);


let num1 = (Math.floor(Math.random()* 10)+1);
console.log(num1);


// Guessing Game
const max = prompt("enter the max no");
const random = Math.floor(Math.random()*max)+1;
let guess = prompt("guess the number");
while(true){
    if(guess=="quit"){
        console.log("user quit");
        break;
    }
    if(guess== random){
        console.log("you are right ! congrats !! random was " , random);
        break;
    }
    else if(guess<random){
        guess = prompt("Hint : your guess was too small. please try again");
    }
    else{
        guess = prompt("Hint : your guess was too large. please try again");
    }
}