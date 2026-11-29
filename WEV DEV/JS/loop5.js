for(let i = 1;i<=5;i++){
    console.log(i);
}

// odd no
console.log("ODd NO")
for(let j=1;j<=15;j=j+2){
    console.log(j);
}

// odd no
console.log("Even NO")
for(let j=2;j<=15;j=j+2){
    console.log(j);
}

// Infinite Loop
// console.log(" Infinite Loop")
// for(let j=1;j<=5;j--){
//     console.log(j);
// }


// Table
// let n = prompt("Write your number");
// n = parseInt(n);            //parseInt is used to convert string into integer
// for(let i=n; i<=n*10; i=i+n){
//     console.log(i);
// }

// Nested Loop
for(let i=1;i<=3;i++){
    console.log(`Outer loop ${i}`);
    for(let j=1;j<=3;j++){
        console.log(j);
    }
}

// While loop
let k = 1;
while(k<=5){
    console.log(k);
    k++;
}

// Game
// const favMovie = "avatar";
// let guess = prompt("guess my favourite movie");
// while(guess != favMovie){
// if(guess=="quit"){
//     console.log("You quit");
//     break;
// }
//     guess = prompt("wrong guess. Please try again");
// }
// if(guess == favMovie){
//     console.log("COngrats!!");
// }

// Break statement
let i =1;
while(i<=5){
    if(i==3){
        break;
    }
    console.log(i);
    i++;
}


// Loop WIth Array
let fruits =["Apple","Banana","Orange","Litchi"];
fruits.push("Pineapple");
for(let i=0;i<fruits.length;i++){
    console.log(i , fruits[i]);
}

// Loop with Nested Array
let colors = [['R','B','G'],['y','o','p']];
for(let i =0;i<colors.length;i++){
    console.log(i , colors[i] ,colors[i].length);
    for(let j=0;j<colors[i].length;j++){
        console.log(`j =${j} , ${colors[i][j]}`);
    }
}

// For of Loop
console.log("FOr of loop");
let cricket = ["Smriti","jemi","Harry","shreyanka","harleen"];
for(crick of cricket){
    console.log(crick);
}

// with string
for(char of "Ruchi"){
    console.log(char);
}

console.log(" Nested FOr of loop");
let WomenCricket = [["Smriti","jemi","Harry"],["shreyanka","harleen"]];
for(cricket of WomenCricket){
    for(crick of cricket){
        console.log(crick);
    }
}

// Todo APp

let todo =[];
let req = prompt("Please enter your request");
while(true){
    if(req=="quit"){
        console.log("quitting app");
        break;
    }
    else if(req =="list"){
        console.log("----------");
        for(let i=0;i<todo.length;i++){
            console.log(i, todo[i]);
        }
        console.log("----------");
    }
    else if(req =="add"){
        let task=prompt("please enter the task you want to add");
        todo.push(task);
        console.log("task added");
    }
    else if(req =="delete"){
        let idx=prompt("please enter the task index");
        todo.splice(idx, 1);
        console.log("task deleted");
    }else{
        console.log("wrong request");
    }
    req = prompt("please enter your request");
}



