console.log("Conditional  if Statements");
let Age = 23;
if(Age >=18){
    console.log("Elegible for vote");
}
if(Age <18){
    console.log(" Not Elegible for vote");
}


let first_name ="Ruchi";
if(first_name=="Ruchi"){
    console.log(`Welcome ${first_name}`);
}


console.log("Conditional  else-if Statements");
let marks = 67;
if(marks>=80){
    console.log("Grade A");
}else if(marks>=60){
    console.log("Grade B");
}else if(marks>=33){
    console.log("Grade C");
}
else if(marks<33){
    console.log("Grade Fail");
}


console.log("Conditional  if-else Statements");
let color = "Green";
if(color==="Red"){
    console.log("Stop");
}else if(color==="Yellow"){
    console.log("Slow Down");
}else if(color==="Green"){
    console.log("Go");
}else{
    console.log("Traffic light is broken");
}


console.log("Conditional  Nested if else");
let mark = 60;
if(mark>=33){
    console.log("Pass");
    if(mark>=80){
        console.log("Outstanding");
    }else{
        console.log("Grade A");
    }
}
else{
    console.log("Better luck next time");
}

/****************************************************************************************************** */

console.log("Switch statement");
let Girls = "Kalyani Rathore";
switch(Girls){
    case "1":
        console.log("Muskan Rathore");
        break;
    case "2":
        console.log("Ruchi Rathore");
        break;
    case "3":
        console.log("Kashish Rathore");
        break;
    case "4":
        console.log("Kalyani Rathore");
        break;
    case "5":
        console.log("Neha Rathore");
        break;
    default:
        console.log("Enter correct name");
}