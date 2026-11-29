// Array
let stu = ["Ruchi","Muskan","Kashish","Kalyani","Manoj","Swati"];
console.log(stu);  
console.log(typeof(stu)); 
console.log(stu.length);
console.log(stu[0]);

let nums = [2,3,4,5,5];
console.log(nums);  
console.log(typeof(nums)); 
console.log(nums.length);
console.log(nums[0]);

let mixed = ["Ruchi",55,5.6]; //MIxed values
console.log( mixed);  
console.log(typeof( mixed)); 
console.log( mixed.length);
console.log( mixed[0]);
console.log( mixed[0].length);
console.log( mixed[0][0]);

let empArr = [];//EMpty Array
console.log( empArr);  
console.log(typeof(empArr)); 
console.log( empArr.length);
console.log( empArr[0]);


//Strings are immutable (changes are not possilble )
let w = "ruchi";
let R =w[0]='p';
console.log(R);
console.log(w);

// Arrays are mutable (changes are possible)
let fruits = ["apple","banana","papaya"];
console.log( fruits);  
fruits[0] = "pineapple";
fruits[1] = "litchi";
fruits[10] = "orange";
console.log( fruits);  
console.log( fruits.length);
console.log( fruits[5]);  

// Array Methods
let arr = ["virat","jemi","smriti","msd","harry"];
console.log(arr);
              
console.log(arr.push("abhi"));                  //push : add to end
console.log(arr);
console.log(arr.unshift("hardik"));          //unshift : add to start
console.log(arr);
console.log(arr.pop());                     //pop : delete from end & return it
console.log(arr);
console.log(arr.shift());                    //shift : delete from start & return it
console.log(arr);

console.log(arr.indexOf("smriti"));          // indexOf : return index of value
console.log(arr.indexOf("harleen"));
console.log(arr.includes("smriti"));         // includes : return true if value is present
console.log(arr.includes("harleen"));

let brr = ["apple","banana","coconut"];         //concat : merge tw0 array
let crr = ["date","elephant","fruit"];
let drr = brr.concat(crr);
console.log(brr);
console.log(crr);
console.log(drr);

console.log(drr.reverse());                          //reverse   : for reverse array
console.log(brr.reverse());
console.log(crr.reverse());

console.log(brr); //change also reflect in original array
console.log(crr);
console.log(drr);

// slice method : copy a portion of array
let err = ["virat","jemi","smriti","msd","harry"];
console.log(err);
console.log(err.slice(2));
console.log(err.slice(1,4));
console.log(err.slice(-3));

// splice method : start , delete , item0....itemN  //change in original array
let ru = ["ruchi","nisha","bharti","amisha","swati"];
console.log(ru.splice(4));
console.log(ru);
console.log(ru.splice(0,1));
console.log(ru);
console.log(ru.splice(0,1,"muskan","riya"));
console.log(ru);
console.log(ru.splice(1,0,"rani"));
console.log(ru);


//sort method
console.log(ru.sort());

let num = [4,3,2,1,4,6,5,6];//no ke liye perfect nhi h
console.log(num.sort());



// Array Refrences
let frr = ['a','b','c'];
let grr = frr;
console.log(frr);
grr.push('d');
console.log(grr);
console.log(frr);

// COnstant Array
const hrr = [1,2,3];
console.log(hrr);
console.log(hrr.push(4));
console.log(hrr);
console.log(hrr.pop());
console.log(hrr);
/*hrr = [1,2,3];*/    //error


// Nested Array
let nes = [[1,2],[3,4],[5,6]];
console.log(nes);
console.log(nes.length);
console.log(nes[0]);
console.log(nes[0][0]);

let ttt = [['X',null,'O'],[null,'X',null],['O',null,'x']];
console.log(ttt);